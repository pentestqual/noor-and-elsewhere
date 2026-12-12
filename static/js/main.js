/* The Wandering Journal — interactions */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Scroll reveals */
  var reveals = document.querySelectorAll('[data-reveal], .stagger');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* Guide rail arrows */
  document.querySelectorAll('[data-rail]').forEach(function (rail) {
    var track = rail.querySelector('.rail-track');
    rail.querySelectorAll('.rail-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var dir = btn.dataset.dir === 'prev' ? -1 : 1;
        track.scrollBy({ left: dir * 340, behavior: reduced ? 'auto' : 'smooth' });
      });
    });
  });

  /* Composer */
  var BASE = (document.querySelector('meta[name="site-base"]') || {}).content || '/';
  var REPO = 'pentestqual/wandering-journal';
  var COVERS = ['default', 'welcome', 'ferry', 'zanzibar', 'patagonia', 'iceland', 'mexico', 'seoul', 'kyoto'];

  var modal = document.getElementById('composer');
  var form = document.getElementById('composer-form');
  var titleEl = document.getElementById('c-title');
  var destEl = document.getElementById('c-dest');
  var tagsEl = document.getElementById('c-tags');
  var descEl = document.getElementById('c-desc');
  var bodyEl = document.getElementById('c-body');
  var draftEl = document.getElementById('c-draft');
  var coverGrid = document.getElementById('cover-grid');
  var typeHint = document.getElementById('type-hint');
  var currentType = 'story';
  var currentCover = 'default';
  var LS_KEY = 'wj-entry-draft';

  /* Cover picker */
  var coverNone = document.createElement('label');
  coverNone.className = 'cover-opt';
  coverNone.innerHTML = '<input type="radio" name="cover" value="none"><img src="' + BASE + 'images/covers/default.svg" alt="No cover" title="No cover (default used)">';
  coverGrid.appendChild(coverNone);
  COVERS.forEach(function (name) {
    var lab = document.createElement('label');
    lab.className = 'cover-opt';
    var checked = name === currentCover ? ' checked' : '';
    lab.innerHTML = '<input type="radio" name="cover" value="' + name + '"' + checked + '><img src="' + BASE + 'images/covers/' + name + '.svg" alt="' + name + ' cover">';
    coverGrid.appendChild(lab);
  });
  coverGrid.addEventListener('change', function (e) {
    if (e.target.name === 'cover') { currentCover = e.target.value; }
  });

  /* Type toggle */
  var HINTS = { story: 'A personal story from the road.', guide: 'A practical destination guide or suggestion.' };
  form.querySelectorAll('.type-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      form.querySelectorAll('.type-btn').forEach(function (b) {
        b.classList.remove('is-active'); b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('is-active'); btn.setAttribute('aria-checked', 'true');
      currentType = btn.dataset.type;
      typeHint.textContent = HINTS[currentType];
    });
  });

  function slugify(s) {
    return s.toLowerCase().trim()
      .replace(/['".:,!?()]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'untitled';
  }

  function buildMd() {
    var today = new Date().toISOString().slice(0, 10);
    var fm = [
      '---',
      'title: "' + (titleEl.value.trim() || 'Untitled') + '"',
      'date: ' + today,
      'description: "' + (descEl.value.trim() || '') + '"'
    ];
    if (currentCover !== 'none') { fm.push('cover: /images/covers/' + currentCover + '.svg'); }
    if (destEl.value.trim()) { fm.push('destinations: ["' + destEl.value.trim() + '"]'); }
    var tagList = tagsEl.value.split(',').map(function (t) { return '"' + t.trim() + '"'; }).filter(function (t) { return t !== '""'; });
    if (tagList.length) { fm.push('tags: [' + tagList.join(', ') + ']'); }
    fm.push('draft: ' + draftEl.checked);
    fm.push('---');
    return fm.join('\n') + '\n\n' + bodyEl.value;
  }

  function saveLocal() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({
        type: currentType, cover: currentCover,
        title: titleEl.value, dest: destEl.value, tags: tagsEl.value,
        desc: descEl.value, body: bodyEl.value, draft: draftEl.checked
      }));
    } catch (e) { /* private mode */ }
  }

  function restoreLocal() {
    try {
      var d = localStorage.getItem(LS_KEY);
      if (!d) { return false; }
      var v = JSON.parse(d);
      currentType = v.type || 'story'; currentCover = v.cover || 'default';
      titleEl.value = v.title || ''; destEl.value = v.dest || ''; tagsEl.value = v.tags || '';
      descEl.value = v.desc || ''; bodyEl.value = v.body || ''; draftEl.checked = !!v.draft;
      form.querySelectorAll('.type-btn').forEach(function (b) {
        var on = b.dataset.type === currentType;
        b.classList.toggle('is-active', on); b.setAttribute('aria-checked', on);
      });
      typeHint.textContent = HINTS[currentType];
      var coverInput = coverGrid.querySelector('input[value="' + currentCover + '"]');
      if (coverInput) { coverInput.checked = true; }
      return true;
    } catch (e) { return false; }
  }

  function open(preset) {
    if (preset === 'story' || preset === 'guide') {
      form.querySelectorAll('.type-btn').forEach(function (b) {
        var on = b.dataset.type === preset;
        b.classList.toggle('is-active', on); b.setAttribute('aria-checked', on);
      });
      currentType = preset;
      typeHint.textContent = HINTS[currentType];
    }
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    titleEl.focus();
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-composer]').forEach(function (btn) {
    btn.addEventListener('click', function () { open(btn.dataset.composer); });
  });
  modal.querySelector('.composer-close').addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (e.target === modal) { close(); } });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) { close(); }
  });

  document.getElementById('c-publish').addEventListener('click', function () {
    if (!titleEl.value.trim()) { titleEl.focus(); return; }
    var md = buildMd();
    saveLocal();
    var section = currentType === 'guide' ? 'guides' : 'stories';
    var url = 'https://github.com/' + REPO + '/new/main/content/' + section +
      '?filename=' + encodeURIComponent(slugify(titleEl.value) + '.md') +
      '&value=' + encodeURIComponent(md);
    window.open(url, '_blank', 'noopener');
  });

  document.getElementById('c-copy').addEventListener('click', function () {
    var md = buildMd();
    saveLocal();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(md).then(function () {
        var b = document.getElementById('c-copy');
        b.textContent = 'Copied!';
        setTimeout(function () { b.textContent = 'Copy markdown'; }, 1600);
      });
    }
  });

  /* Keep draft when the form changes */
  form.addEventListener('input', saveLocal);
  restoreLocal();
})();
