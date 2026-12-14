(function () {
  var NAME = "多模态图像融合";
  var PROJECT_URL = "/projects/";
  var TAG_MARK = "data-fury-project-tag";
  var CATEGORY_MARK = "data-fury-category";
  var DROPDOWN_MARK = "data-fury-category-dropdown";

  var CARD_CSS = `
.home-blog .hero-projects {
  box-sizing: border-box;
  min-width: 0;
  position: relative;
  z-index: 4;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  width: 100%;
  max-width: 1160px;
  margin: -62px auto 0;
  padding: 0 24px;
}
.home-blog .hero-project {
  box-sizing: border-box;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 22px 17px;
  border: 1px solid rgba(255, 255, 255, .7);
  border-radius: 18px;
  background: rgba(255, 255, 255, .94);
  box-shadow: 0 18px 45px rgba(8, 13, 20, .18);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  color: var(--fury-ink);
  text-decoration: none;
  transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
}
.home-blog .hero-project:hover {
  transform: translateY(-4px);
  border-color: var(--fury-accent-soft);
  box-shadow: 0 24px 60px rgba(8, 13, 20, .24);
  text-decoration: none;
}
.home-blog .hero-project-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.home-blog .hero-project-kicker {
  color: var(--fury-accent);
  font-size: .68rem;
  font-weight: 600;
  letter-spacing: .24em;
  text-transform: uppercase;
}
.home-blog .hero-project-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--fury-accent-soft);
  color: var(--fury-accent);
  font-size: 1rem;
  line-height: 1;
  transition: transform .25s ease, background .25s ease, color .25s ease;
}
.home-blog .hero-project:hover .hero-project-arrow {
  transform: translate(2px, -2px);
  background: var(--fury-accent);
  color: #fff;
}
.home-blog .hero-project-title {
  font-family: var(--fury-serif);
  font-size: 1.45rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: .01em;
  color: var(--fury-ink);
}
.home-blog .hero-project-desc {
  color: var(--fury-ink-2);
  font-size: .86rem;
  line-height: 1.55;
}
.home-blog .hero-project-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
}
.home-blog .hero-project-meta span {
  padding: 3px 9px;
  border: 1px solid var(--fury-line);
  border-radius: 999px;
  background: var(--fury-paper);
  color: var(--fury-muted);
  font-size: .68rem;
  font-weight: 500;
  letter-spacing: .02em;
}
.home-blog .home-blog-wrapper { margin-top: 30px !important; }
.fury-project-taxonomy { cursor: pointer; }
@media (max-width: 960px) {
  .home-blog .hero-projects {
    margin-top: -48px;
    gap: 14px;
    padding: 0 16px;
  }
  .home-blog .hero-project { padding: 16px 18px; }
  .home-blog .hero-project-title { font-size: 1.25rem; }
}
@media (max-width: 719px) {
  .home-blog .hero-projects {
    grid-template-columns: 1fr;
    margin-top: -36px;
    gap: 10px;
    padding: 0 16px;
  }
  .home-blog .hero-project { padding: 15px 18px 14px; border-radius: 16px; }
  .home-blog .hero-project-kicker { font-size: .62rem; letter-spacing: .2em; }
  .home-blog .hero-project-title { font-size: 1.2rem; }
  .home-blog .hero-project-desc { font-size: .8rem; }
  .home-blog .home-blog-wrapper { margin-top: 24px !important; }
}
`;

  function ensureStyles() {
    if (document.getElementById("fury-taxonomy-styles")) return;
    var style = document.createElement("style");
    style.id = "fury-taxonomy-styles";
    style.textContent = CARD_CSS;
    document.head.appendChild(style);
  }

  function goProjects(event) {
    if (event) event.preventDefault();
    window.location.assign(PROJECT_URL);
  }

  function makeTagFrom(source) {
    var tag;
    if (source) {
      tag = source.cloneNode(true);
      tag.textContent = NAME;
      tag.classList.remove("active");
    } else {
      tag = document.createElement("span");
      tag.textContent = NAME;
      tag.style.backgroundColor = "#f4a261";
      tag.style.color = "#fff";
    }
    tag.classList.add("fury-project-taxonomy");
    tag.setAttribute(TAG_MARK, "1");
    tag.setAttribute("role", "link");
    tag.setAttribute("tabindex", "0");
    tag.setAttribute("title", "DEPFuse / QSFusion");
    tag.setAttribute("aria-label", "查看多模态图像融合项目：DEPFuse 与 QSFusion");
    tag.style.cursor = "pointer";
    tag.addEventListener("click", goProjects);
    tag.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") goProjects(event);
    });
    return tag;
  }

  function mountHomeTags() {
    var home = document.querySelector(".home-blog");
    if (!home) return;
    var tags = home.querySelector(".info-wrapper .tags");
    if (!tags) return;

    if (!tags.querySelector("[" + TAG_MARK + "]")) {
      var spans = Array.prototype.slice.call(tags.querySelectorAll("span"));
      var source = spans.filter(function (s) { return !s.classList.contains("active"); }).pop() || spans[0] || null;
      tags.appendChild(makeTagFrom(source));
    }

    var baseCount = 0;
    for (var i = 0; i < tags.children.length; i++) {
      var child = tags.children[i];
      if (child.tagName === "SPAN" && !child.hasAttribute(TAG_MARK)) baseCount += 1;
    }
    var numbers = home.querySelectorAll(".info-wrapper .num h3");
    if (numbers.length >= 2) {
      var wanted = String(baseCount + 1);
      if (numbers[1].textContent.trim() !== wanted) numbers[1].textContent = wanted;
    }
  }

  function mountTagPageTag() {
    var tags = document.querySelector(".tags-wrapper > .tags");
    if (!tags || tags.querySelector("[" + TAG_MARK + "]")) return;
    var spans = Array.prototype.slice.call(tags.querySelectorAll("span"));
    var source = spans.filter(function (s) { return !s.classList.contains("active"); }).pop() || spans[0] || null;
    tags.appendChild(makeTagFrom(source));
  }

  function mountHomeCategory() {
    var home = document.querySelector(".home-blog");
    if (!home) return;
    var list = home.querySelector(".info-wrapper .category-wrapper");
    if (!list || list.querySelector("[" + CATEGORY_MARK + "]")) return;
    var item = list.querySelector(".category-item");
    if (!item) return;

    var clone = item.cloneNode(true);
    var link = clone.querySelector("a");
    var name = clone.querySelector(".category-name");
    var count = clone.querySelector(".post-num");
    if (!link || !name || !count) return;

    link.setAttribute("href", PROJECT_URL);
    name.textContent = NAME;
    count.textContent = "2";
    clone.setAttribute(CATEGORY_MARK, "1");
    clone.style.cursor = "pointer";
    list.appendChild(clone);
  }

  function mountCategoryDropdowns() {
    var wrappers = Array.prototype.slice.call(document.querySelectorAll(".dropdown-wrapper"));
    wrappers.forEach(function (wrapper) {
      var title = wrapper.querySelector(".dropdown-title");
      if (!title || title.textContent.indexOf("分类") === -1) return;
      var list = wrapper.querySelector(".nav-dropdown");
      if (!list || list.querySelector("[" + DROPDOWN_MARK + "]")) return;
      var item = list.querySelector(".dropdown-item");
      if (!item) return;

      var clone = item.cloneNode(true);
      var link = clone.querySelector("a");
      if (!link) return;
      link.setAttribute("href", PROJECT_URL);
      link.innerHTML = '<i class="iconfont undefined"></i>\n  ' + NAME;
      clone.setAttribute(DROPDOWN_MARK, "1");
      list.appendChild(clone);
    });
  }

  var scheduled = false;
  function apply() {
    scheduled = false;
    mountHomeTags();
    mountTagPageTag();
    mountHomeCategory();
    mountCategoryDropdowns();
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(apply);
  }

  ensureStyles();
  var app = document.getElementById("app");
  if (app) {
    new MutationObserver(schedule).observe(app, { childList: true, subtree: true });
  }
  [0, 150, 500, 1200].forEach(function (delay) {
    setTimeout(schedule, delay);
  });
})();
