/* Homepage controls. No remote data requests or third-party runtime dependencies. */
(() => {
  'use strict';

  // Preserve the original external-link behavior without a global base target,
  // which would also open same-page navigation in a new tab.
  document.querySelectorAll('a[href]').forEach(link => {
    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin && /^https?:$/.test(destination.protocol)) {
      link.target = '_blank';
      link.rel = [...new Set(`${link.rel} noopener`.trim().split(/\s+/))].join(' ');
    }
  });

  const controls = document.getElementById('publication-controls');
  if (controls) {
    const papers = [...document.querySelectorAll('.paper-box[data-paper-id]')];
    const earlierWork = document.getElementById('earlier-work-list');
    const earlierCount = earlierWork ? earlierWork.querySelectorAll('li').length : 0;
    const status = document.getElementById('publication-status');
    const empty = document.getElementById('publication-empty');
    const views = [...controls.querySelectorAll('[data-view]')];
    const topics = [...controls.querySelectorAll('[data-filter]')];
    let view = 'highlights';
    let topic = 'all';

    const apply = () => {
      let visibleCount = 0;
      papers.forEach(paper => {
        const matchesView = view === 'all' || paper.dataset.highlight === 'true';
        const matchesTopic = topic === 'all' || paper.dataset.interest === topic;
        paper.hidden = !(matchesView && matchesTopic);
        if (!paper.hidden) visibleCount++;
      });
      if (earlierWork) {
        earlierWork.hidden = !(view === 'all' && (topic === 'all' || topic === '3'));
        if (!earlierWork.hidden) visibleCount += earlierCount;
      }
      document.querySelectorAll('.interest-heading').forEach(heading => {
        const hasPapers = papers.some(paper => !paper.hidden && paper.dataset.interest === heading.dataset.interest);
        const hasEarlier = heading.dataset.interest === '3' && earlierWork && !earlierWork.hidden;
        heading.hidden = !hasPapers && !hasEarlier;
      });
      views.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
      topics.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === topic)));
      const scope = topic === 'all' ? '' : ' in this topic';
      status.textContent = `${visibleCount} ${view === 'highlights' ? 'highlighted ' : ''}${visibleCount === 1 ? 'publication' : 'publications'}${scope}`;
      empty.hidden = visibleCount > 0;
    };

    views.forEach(button => button.addEventListener('click', () => { view = button.dataset.view; apply(); }));
    topics.forEach(button => button.addEventListener('click', () => { topic = button.dataset.filter; apply(); }));
    empty.querySelector('[data-show-all]').addEventListener('click', () => {
      view = 'all';
      apply();
      views.find(button => button.dataset.view === 'all').focus();
    });
    apply();
    controls.hidden = false;
  }

  const noteControls = document.querySelector('[data-notes-controls]');
  const noteBoard = document.querySelector('[data-notes-board]');
  if (noteControls && noteBoard) {
    const groups = [...noteBoard.querySelectorAll('.note-group')];
    const notes = [...noteBoard.querySelectorAll('.chinese-note')];
    const recentList = noteBoard.querySelector('[data-notes-recent]');
    const status = noteControls.querySelector('[data-note-status]');
    const sorts = [...noteControls.querySelectorAll('[data-note-sort]')];
    const filters = [...noteControls.querySelectorAll('[data-note-filter]')];
    const categoryOf = id => groups.find(group => group.id === id)?.dataset.noteCategory;
    let category = 'all';
    if (location.hash) {
      try { category = categoryOf(decodeURIComponent(location.hash.slice(1))) || 'all'; }
      catch (_) { category = 'all'; }
    }
    let sort = 'category';

    const apply = () => {
      const match = note => category === 'all' || note.dataset.category === category;
      const visible = notes.filter(match);
      notes.forEach(note => { note.hidden = !match(note); });
      if (sort === 'recent') {
        groups.forEach(group => { group.hidden = true; });
        recentList.hidden = false;
        visible
          .sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order))
          .forEach(note => recentList.appendChild(note));
      } else {
        recentList.hidden = true;
        groups.forEach(group => {
          const items = notes.filter(note => note.dataset.category === group.dataset.noteCategory);
          items
            .sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order))
            .forEach(note => group.querySelector('ul').appendChild(note));
          group.hidden = !items.some(match);
        });
      }
      sorts.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.noteSort === sort)));
      filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.noteFilter === category)));
      const scope = category === 'all' ? '' : ` in ${category}`;
      status.textContent = `${visible.length} ${visible.length === 1 ? 'note' : 'notes'}${scope}`;
      noteBoard.scrollTop = 0;
      noteBoard.dispatchEvent(new Event('scroll'));
    };

    sorts.forEach(button => button.addEventListener('click', () => { sort = button.dataset.noteSort; apply(); }));
    filters.forEach(button => button.addEventListener('click', () => {
      category = button.dataset.noteFilter;
      if (category !== 'all') sort = 'category';
      apply();
    }));
    window.addEventListener('hashchange', () => {
      if (!location.hash) return;
      let next;
      try { next = categoryOf(decodeURIComponent(location.hash.slice(1))); }
      catch (_) { return; }
      if (!next) return;
      category = next;
      sort = 'category';
      apply();
    });
    apply();
    noteControls.hidden = false;
  }

  const sayButton = document.getElementById('name-say-btn');
  const audio = document.getElementById('name-say-audio');
  const audioStatus = document.getElementById('name-say-status');
  if (sayButton && audio) {
    const reset = () => { sayButton.classList.remove('is-playing'); };
    sayButton.addEventListener('click', async () => {
      try {
        audio.currentTime = 0;
        await audio.play();
        sayButton.classList.add('is-playing');
        audioStatus.textContent = 'Playing name pronunciation.';
      } catch (_) {
        reset();
        audioStatus.textContent = 'Name audio could not be played. Please try again.';
      }
    });
    audio.addEventListener('ended', () => { reset(); audioStatus.textContent = ''; });
    audio.addEventListener('error', reset);
  }

  const time = document.getElementById('contact-local-time');
  if (time) {
    const updateTime = () => {
      try {
        time.textContent = new Intl.DateTimeFormat('en-US', {
          timeZone: time.dataset.timezone || 'America/New_York',
          hour: 'numeric', minute: '2-digit', hour12: true
        }).format(new Date());
      } catch (_) { time.textContent = '—'; }
    };
    updateTime();
    setInterval(updateTime, 60000);
  }

  const nav = document.getElementById('site-nav');
  const toggle = nav && nav.querySelector('.nav-toggle');
  const closeNav = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  if (nav && toggle) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('keydown', event => {
      if (event.key === 'Escape') { closeNav(); toggle.focus(); }
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));
    document.addEventListener('click', event => { if (!nav.contains(event.target)) closeNav(); });
    window.matchMedia('(min-width: 768px)').addEventListener('change', closeNav);
  }

  // A link to a research philosophy opens the destination, including its ancestors.
  const revealHash = () => {
    if (!location.hash) return;
    let target;
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); }
    catch (_) { return; }
    if (!target) return;
    for (let parent = target.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === 'DETAILS') parent.open = true;
    }
    if (target.tagName === 'DETAILS') target.open = true;
    else if (target.nextElementSibling?.tagName === 'DETAILS') target.nextElementSibling.open = true;
  };
  window.addEventListener('hashchange', revealHash);
  revealHash();
})();
