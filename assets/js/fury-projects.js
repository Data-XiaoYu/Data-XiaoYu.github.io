/* Inject the two featured research projects into the homepage cover. */
(function () {
  var MARK = 'data-fury-projects';
  var cards = [
    '<a class="hero-project" href="/projects/depfuse.html">',
      '<span class="hero-project-head">',
        '<span class="hero-project-kicker">Research Project 01</span>',
        '<span class="hero-project-arrow" aria-hidden="true">&#8599;</span>',
      '</span>',
      '<span class="hero-project-title">DEPFuse</span>',
      '<span class="hero-project-desc">差异证据保留 · 红外–可见光图像融合</span>',
      '<span class="hero-project-meta"><span>AAAI-27</span><span>CES · ACR · DDP</span></span>',
    '</a>',
    '<a class="hero-project" href="/projects/qsfusion.html">',
      '<span class="hero-project-head">',
        '<span class="hero-project-kicker">Research Project 02</span>',
        '<span class="hero-project-arrow" aria-hidden="true">&#8599;</span>',
      '</span>',
      '<span class="hero-project-title">QSFusion</span>',
      '<span class="hero-project-desc">质量引导 + 语义引导 · 红外–可见光图像融合</span>',
      '<span class="hero-project-meta"><span>Reference-free</span><span>ASG · GAE · MCI</span></span>',
    '</a>'
  ].join('');

  function mount() {
    var home = document.querySelector('.home-blog');
    if (!home) return;
    var hero = home.querySelector('.hero');
    if (!hero) return;
    if (home.querySelector('.hero-projects')) return;
    var wrap = document.createElement('div');
    wrap.className = 'hero-projects';
    wrap.setAttribute(MARK, '1');
    wrap.innerHTML = cards;
    hero.insertAdjacentElement('afterend', wrap);
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(function () {
      queued = false;
      mount();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule);
  } else {
    schedule();
  }
  var app = document.getElementById('app');
  if (app && window.MutationObserver) {
    new MutationObserver(schedule).observe(app, { childList: true, subtree: true });
  }
})();
