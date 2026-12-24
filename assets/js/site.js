/* =========================================================
   K-TECK 홈페이지 공통 스크립트
   - 헤더 스크롤 상태 / 모바일 메뉴 / 등장 애니메이션
   - 카카오톡 문의 버튼 (설정: assets/js/site-config.js)
   - 제품 목록 렌더링·필터·검색 (products.html)
   - 문의 폼 → 메일 작성
   ========================================================= */
(function () {
  "use strict";

  var CFG = window.KTECK_CONFIG || { company: {}, kakao: {}, links: {}, site: {} };
  var KAKAO_URL = (CFG.kakao.channelUrl || CFG.kakao.openChatUrl || "").trim();

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- header ---------- */
  function initHeader() {
    var header = $(".site-header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
      var top = $(".kakao-float__top");
      if (top) top.classList.toggle("is-on", window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = $(".nav-toggle");
    var drawer = $(".drawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", function () {
        var open = drawer.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.style.overflow = open ? "hidden" : "";
      });
      $$(".drawer a").forEach(function (a) {
        a.addEventListener("click", function () {
          drawer.classList.remove("is-open");
          document.body.style.overflow = "";
        });
      });
    }

    var top2 = $(".kakao-float__top");
    if (top2) top2.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- kakao float (기능 1) ---------- */
  function initKakao() {
    if (!KAKAO_URL) return;
    $$(".kakao-float__btn").forEach(function (btn) {
      btn.setAttribute("data-mode", "link");
      if (btn.tagName === "A") {
        btn.setAttribute("href", KAKAO_URL);
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener noreferrer");
      } else {
        btn.addEventListener("click", function () { window.open(KAKAO_URL, "_blank", "noopener,noreferrer"); });
      }
    });
  }

  /* ---------- 케이텍몰 · 연락처 링크 채우기 ---------- */
  function initLinks() {
    $$("[data-mall]").forEach(function (a) { a.href = CFG.links.mall || "#"; });
    $$("[data-legacy]").forEach(function (a) { a.href = CFG.links.legacy || "#"; });
    $$("[data-news]").forEach(function (a) { a.href = CFG.links.news || "#"; });
    $$("[data-directions]").forEach(function (a) { a.href = CFG.links.directions || "#"; });
    $$("[data-tel]").forEach(function (a) { a.href = "tel:" + String(CFG.company.tel || "").replace(/[^0-9+]/g, ""); });
    $$("[data-mail]").forEach(function (a) { a.href = "mailto:" + (CFG.company.email || ""); });
    $$("[data-kakao]").forEach(function (a) {
      if (!KAKAO_URL) return;
      a.href = KAKAO_URL;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    });
    $$("[data-mail-text]").forEach(function (el) { el.textContent = CFG.company.email || ""; });
    $$("[data-tel-text]").forEach(function (el) { el.textContent = CFG.company.tel || ""; });
    $$("[data-address]").forEach(function (el) { el.textContent = CFG.company.address || ""; });
    $$("[data-fax-text]").forEach(function (el) { el.textContent = CFG.company.fax || ""; });
    $$("[data-bizno]").forEach(function (el) {
      if (!CFG.company.bizNo) { el.style.display = "none"; return; }
      el.textContent = "사업자등록번호 " + CFG.company.bizNo;
    });
    $$("[data-hours]").forEach(function (el) {
      if (!CFG.company.hours) { el.style.display = "none"; return; }
      el.textContent = "상담시간 " + CFG.company.hours;
    });
    var year = $("[data-year]");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------- 제품 목록 필터 (products.html) ---------- */
  function initProducts() {
    var grid = $("#productGrid");
    if (!grid) return;

    var cards = $$(".pcard", grid);
    var chips = $$("#chips .chip");
    var search = $("#productSearch");
    var title = $("#resultTitle");
    var count = $("#resultCount");
    var empty = $("#empty");
    var state = { cat: "iaq", q: "" };

    var params = new URLSearchParams(window.location.search);
    if (params.get("cat") && chips.some(function (x) { return x.getAttribute("data-cat") === params.get("cat"); })) state.cat = params.get("cat");
    if (params.get("q")) state.q = params.get("q");
    if (search) search.value = state.q;

    function catLabel(key) {
      var c = chips.filter(function (x) { return x.getAttribute("data-cat") === key; })[0];
      if (!c) return "전체 제품";
      return c.textContent.replace(/\d+\s*$/, "").trim();
    }

    function syncChips() {
      chips.forEach(function (c) {
        c.classList.toggle("is-active", c.getAttribute("data-cat") === state.cat);
      });
    }

    function render() {
      var q = state.q.toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var cats = (card.getAttribute("data-cats") || "").split(" ");
        var hay = card.getAttribute("data-search") || "";
        var ok = (state.cat === "all" || cats.indexOf(state.cat) > -1) && (!q || hay.indexOf(q) > -1);
        card.style.display = ok ? "" : "none";
        if (ok) shown++;
      });
      if (title) title.textContent = state.cat === "all" ? "전체 제품" : catLabel(state.cat);
      if (count) count.textContent = shown + "종";
      if (empty) empty.style.display = shown ? "none" : "block";
      syncChips();
    }

    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        state.cat = c.getAttribute("data-cat");
        render();
      });
    });

    if (search) {
      search.addEventListener("input", function () { state.q = search.value.trim(); render(); });
    }

    render();
  }

  /* ---------- 문의 폼 → 메일 발송 (FormSubmit) ---------- */
  function initForm() {
    var form = $("#contactForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var btn = form.querySelector('button[type="submit"]');
      var note = $("#formNote");
      var subject = "[홈페이지 문의] " + (f.category.value || "제품 문의") + " — " + (f.name.value || "");
      if (btn) { btn.disabled = true; btn.textContent = "보내는 중…"; }
      fetch("https://formsubmit.co/ajax/" + CFG.company.email, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: f.name.value,
          phone: f.phone.value,
          email: f.email.value,
          category: f.category.value,
          message: f.message.value,
          _subject: subject,
          _template: "table",
          _captcha: "false"
        })
      }).then(function (r) { return r.json(); }).then(function (data) {
        if (data && (data.success === "true" || data.success === true)) {
          form.reset();
          if (note) { note.style.display = "block"; note.innerHTML = "<b>문의가 발송됐습니다.</b> 확인 후 연락드리겠습니다."; }
        } else { throw new Error("send failed"); }
      }).catch(function () {
        if (note) {
          note.style.display = "block";
          note.innerHTML = "발송에 실패했습니다. <b>" + CFG.company.email + "</b> 으로 직접 보내주시거나 전화로 문의해 주세요.";
        }
      }).finally(function () {
        if (btn) { btn.disabled = false; btn.textContent = "메일로 보내기"; }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeader();
    initReveal();
    initKakao();
    initLinks();
    initProducts();
    initForm();
  });
})();
