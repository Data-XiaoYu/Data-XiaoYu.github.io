(function () {
  var TAG = "多模态图像融合";
  var HREF = "/projects/";

  function makeProjectTag() {
    var a = document.createElement("a");
    a.className = "fury-project-tag";
    a.href = HREF;
    a.textContent = TAG;
    a.setAttribute("data-fury-project-tag", "1");
    a.setAttribute("aria-label", "查看多模态图像融合项目：DEPFuse 与 QSFusion");
    a.setAttribute("title", "DEPFuse / QSFusion");
    return a;
  }

  function mountHomeTag() {
    var home = document.querySelector(".home-blog");
    if (!home) return;

    var tags = home.querySelector(".info-wrapper .tags");
    if (!tags) return;

    if (!tags.querySelector("[data-fury-project-tag]")) {
      tags.appendChild(makeProjectTag());
    }

    var baseCount = 0;
    for (var i = 0; i < tags.children.length; i++) {
      if (!tags.children[i].hasAttribute("data-fury-project-tag")) baseCount += 1;
    }

    var numbers = home.querySelectorAll(".info-wrapper .num h3");
    if (numbers.length >= 2) {
      var wanted = String(baseCount + 1);
      if (numbers[1].textContent.trim() !== wanted) {
        numbers[1].textContent = wanted;
      }
    }
  }

  function mountTagPageTag() {
    var tags = document.querySelector(".tags-wrapper > .tags");
    if (tags && !tags.querySelector("[data-fury-project-tag]")) {
      tags.appendChild(makeProjectTag());
    }
  }

  var scheduled = false;
  function apply() {
    scheduled = false;
    mountHomeTag();
    mountTagPageTag();
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(apply);
  }

  var app = document.getElementById("app");
  if (app) {
    new MutationObserver(schedule).observe(app, { childList: true, subtree: true });
  }
  [0, 120, 400, 1000].forEach(function (delay) {
    setTimeout(schedule, delay);
  });
})();
