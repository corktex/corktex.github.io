(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {

    // ── Menu toggle ──
    var menuButton = document.getElementById("cktx_menuButton");
    var navbarMenu = document.getElementById("cktx_navbarMenu");
    if (menuButton && navbarMenu) {
      menuButton.addEventListener("click", function (e) {
        navbarMenu.classList.toggle("cktx-header-menu-list--show");
        menuButton.classList.toggle("cktx-header-btn-nav--active");
        e.preventDefault();
      });
    }

    // ── Tabs ──
    var tabBars = document.querySelectorAll(".cktx-tabs-bar");
    for (var t = 0; t < tabBars.length; t++) {
      tabBars[t].addEventListener("click", function (e) {
        var tab = e.target;
        while (tab && !tab.classList.contains("cktx-tab")) {
          tab = tab.parentNode;
        }
        if (!tab) return;
        e.preventDefault();

        var bar = tab.parentNode;
        var container = bar.parentNode;
        var tabs = bar.querySelectorAll(".cktx-tab");
        var panels = container.querySelectorAll(".cktx-tab-panel");
        var targetId = tab.getAttribute("href").substring(1);

        for (var i = 0; i < tabs.length; i++) tabs[i].classList.remove("is-active");
        for (var j = 0; j < panels.length; j++) panels[j].classList.remove("is-active");

        tab.classList.add("is-active");
        var targetPanel = document.getElementById(targetId);
        if (targetPanel) targetPanel.classList.add("is-active");
      });
    }

    // ── PhotoSwipe v5 ──
    if (typeof PhotoSwipeLightbox !== "undefined") {
      var lightbox = new PhotoSwipeLightbox({
        gallery: ".my-gallery",
        children: "a",
        pswpModule: PhotoSwipe
      });

      // Captions from figcaption
      lightbox.on("uiRegister", function () {
        lightbox.pswp.ui.registerElement({
          name: "custom-caption",
          order: 9,
          isButton: false,
          appendTo: "root",
          onInit: function (el, pswp) {
            pswp.on("change", function () {
              var caption = "";
              var slide = pswp.currSlide;
              if (slide.data.element) {
                var fig = slide.data.element.closest("figure");
                if (fig) {
                  var fc = fig.querySelector("figcaption");
                  if (fc) caption = fc.innerHTML;
                }
              }
              el.innerHTML = caption;
            });
          }
        });
      });

      lightbox.init();
    }

  });
})();
