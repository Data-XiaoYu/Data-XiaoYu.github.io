(function () {
  var TAG = "多模态图像融合";
  var TAG_URL = "/projects/";

  var PROJECTS = [
    {
      title: "DEPFuse",
      href: "/projects/depfuse.html",
      date: "2026/12",
      abstract: "差异证据保留 · 红外–可见光图像融合 · AAAI-27 · CES / ACR / DDP"
    },
    {
      title: "QSFusion",
      href: "/projects/qsfusion.html",
      date: "2026/12",
      abstract: "质量引导 + 语义引导 · 红外–可见光图像融合 · Reference-free · ASG / GAE / MCI"
    }
  ];

  function goProjects(event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    window.location.assign(TAG_URL);
  }

  function ensureStyles() {
    if (document.getElementById("fury-project-feed-styles")) return;
    var style = document.createElement("style");
    style.id = "fury-project-feed-styles";
    style.textContent = `
.abstract-item.fury-project-item .abstract {
  display: block;
  margin: 10px 0 8px;
  color: var(--fury-muted);
  font-size: .85rem;
  line-height: 1.65;
}
.abstract-item.fury-project-item .tag-item { cursor: pointer; }
`;
    document.head.appendChild(style);
  }

  function makeProjectItem(template, project) {
    var item = template.cloneNode(true);
    item.setAttribute("data-fury-project-item", "1");
    item.classList.add("fury-project-item");

    var title = item.querySelector(".title a");
    if (title) {
      title.setAttribute("href", project.href);
      title.textContent = project.title;
    }

    var abstract = item.querySelector(".abstract");
    if (abstract) abstract.textContent = project.abstract;

    var author = item.querySelector(".reco-account span");
    if (author) author.textContent = "Fury";

    var date = item.querySelector(".reco-date span");
    if (date) date.textContent = project.date;

    var tag = item.querySelector(".tag-item");
    if (tag) {
      tag.textContent = TAG;
      tag.setAttribute("role", "link");
      tag.setAttribute("tabindex", "0");
      tag.setAttribute("title", "查看多模态图像融合项目");
      tag.addEventListener("click", goProjects);
      tag.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") goProjects(event);
      });
    }

    return item;
  }

  function mountFeed() {
    var wrapper = document.querySelector(".home-blog .abstract-wrapper.blog-list");
    if (!wrapper) return;

    var template = wrapper.querySelector(".abstract-item:not([data-fury-project-item])");
    if (!template) return;

    var existing = wrapper.querySelectorAll("[data-fury-project-item]");
    if (existing.length === PROJECTS.length) return;
    Array.prototype.forEach.call(existing, function (item) { item.remove(); });

    var fragment = document.createDocumentFragment();
    PROJECTS.forEach(function (project) {
      fragment.appendChild(makeProjectItem(template, project));
    });
    wrapper.insertBefore(fragment, wrapper.firstChild);
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      mountFeed();
    });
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
