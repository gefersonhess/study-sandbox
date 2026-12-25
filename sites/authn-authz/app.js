/* app.js — guided study site logic. Vanilla JS, no framework.
 * Progress persists in localStorage under one namespaced key.
 */
(function () {
  "use strict";

  var STORE_KEY = "authn-authz-study-progress-v1";

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveProgress(p) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) {}
  }
  var progress = loadProgress();

  function isDone(id) { return !!progress[id]; }
  function setDone(id, v) {
    if (v) progress[id] = 1; else delete progress[id];
    saveProgress(progress);
    renderProgressBar();
    renderNav();
  }

  // ---- collect all trackable item ids (sources + checkpoints) ----
  function allItemIds() {
    var ids = [];
    COURSE.stages.forEach(function (s) {
      s.sources.forEach(function (src) { ids.push(src.id); });
      ids.push(s.checkpoint.id);
    });
    return ids;
  }
  function stageItemIds(s) {
    var ids = s.sources.map(function (x) { return x.id; });
    ids.push(s.checkpoint.id);
    return ids;
  }
  function countDone(ids) {
    return ids.reduce(function (n, id) { return n + (isDone(id) ? 1 : 0); }, 0);
  }

  // ---- small DOM helpers ----
  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") e.className = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k === "text") e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---- checkable item (source or checkpoint) ----
  function checkItem(id, labelHtml, extraClass) {
    var wrap = el("label", { class: "check " + (extraClass || "") });
    var box = el("input", { type: "checkbox" });
    box.checked = isDone(id);
    box.addEventListener("change", function () {
      setDone(id, box.checked);
      wrap.classList.toggle("checked", box.checked);
    });
    if (box.checked) wrap.classList.add("checked");
    var span = el("span", { class: "check-label", html: labelHtml });
    wrap.appendChild(box);
    wrap.appendChild(span);
    return wrap;
  }

  // ---- global progress bar ----
  function renderProgressBar() {
    var all = allItemIds();
    var done = countDone(all);
    var pct = all.length ? Math.round((done / all.length) * 100) : 0;
    var fill = document.getElementById("pb-fill");
    var txt = document.getElementById("pb-text");
    if (fill) fill.style.width = pct + "%";
    if (txt) txt.textContent = done + " / " + all.length + " complete (" + pct + "%)";
  }

  // ---- sidebar nav ----
  function renderNav() {
    var nav = document.getElementById("nav");
    if (!nav) return;
    nav.innerHTML = "";
    var route = currentRoute();

    nav.appendChild(navLink("#/overview", "Overview", route.name === "overview"));

    COURSE.stages.forEach(function (s) {
      var ids = stageItemIds(s);
      var d = countDone(ids);
      var active = route.name === "stage" && route.id === s.id;
      var a = navLink("#/stage/" + s.id, "Stage " + s.id + " \u00b7 " + s.title, active);
      var badge = el("span", { class: "badge" + (d === ids.length ? " done" : ""), text: d + "/" + ids.length });
      a.appendChild(badge);
      nav.appendChild(a);
    });

    nav.appendChild(navLink("#/reading", "Stage 5 Reading List", route.name === "reading"));
    nav.appendChild(navLink("#/research", "Open Research Topics", route.name === "research"));
    nav.appendChild(navLink("#/blog", "Blog & Essay Ideas", route.name === "blog"));
    nav.appendChild(navLink("#/community", "Community & Opportunities", route.name === "community"));
  }
  function navLink(href, label, active) {
    var a = el("a", { href: href, class: "nav-link" + (active ? " active" : "") });
    a.appendChild(el("span", { class: "nav-text", text: label }));
    return a;
  }

  // ---- routing ----
  function currentRoute() {
    var h = (location.hash || "#/overview").replace(/^#/, "");
    var parts = h.split("/").filter(Boolean);
    if (parts[0] === "stage") return { name: "stage", id: parseInt(parts[1], 10) || 1 };
    if (parts[0] === "reading") return { name: "reading" };
    if (parts[0] === "research") return { name: "research" };
    if (parts[0] === "blog") return { name: "blog" };
    if (parts[0] === "community") return { name: "community" };
    return { name: "overview" };
  }

  function render() {
    var route = currentRoute();
    var main = document.getElementById("view");
    main.innerHTML = "";
    if (route.name === "stage") renderStage(main, route.id);
    else if (route.name === "reading") renderReading(main);
    else if (route.name === "research") renderResearch(main);
    else if (route.name === "blog") renderBlog(main);
    else if (route.name === "community") renderCommunity(main);
    else renderOverview(main);
    renderNav();
    renderProgressBar();
    window.scrollTo(0, 0);
    if (window.mermaid) {
      try { window.mermaid.run({ querySelector: ".mermaid" }); } catch (e) {}
    }
  }

  // ---- views ----
  function renderOverview(main) {
    main.appendChild(el("h1", { text: COURSE.title }));
    main.appendChild(el("p", { class: "lede", text: COURSE.subtitle }));

    var goal = el("div", { class: "callout" });
    goal.appendChild(el("strong", { text: "Goal. " }));
    goal.appendChild(document.createTextNode(COURSE.intro.goal));
    main.appendChild(goal);

    var habit = el("div", { class: "callout accent" });
    habit.appendChild(el("strong", { text: "Core habit. " }));
    habit.appendChild(document.createTextNode(COURSE.intro.habit));
    main.appendChild(habit);

    main.appendChild(el("p", { class: "muted", text: COURSE.intro.note }));

    main.appendChild(el("h2", { text: "How the field fits together" }));
    main.appendChild(el("div", { class: "mermaid", text: COURSE.diagram }));

    main.appendChild(el("h2", { text: "The path" }));
    var grid = el("div", { class: "stage-grid" });
    COURSE.stages.forEach(function (s) {
      var ids = stageItemIds(s);
      var d = countDone(ids);
      var card = el("a", { class: "stage-card", href: "#/stage/" + s.id });
      card.appendChild(el("div", { class: "stage-num", text: "Stage " + s.id }));
      card.appendChild(el("h3", { text: s.title }));
      card.appendChild(el("div", { class: "stage-tag", text: s.tag }));
      var pr = el("div", { class: "mini-progress" });
      pr.appendChild(el("div", { class: "mini-fill", style: "width:" + (ids.length ? (d / ids.length * 100) : 0) + "%" }));
      card.appendChild(pr);
      card.appendChild(el("div", { class: "mini-text", text: d + " / " + ids.length }));
      grid.appendChild(card);
    });
    main.appendChild(grid);

    var reset = el("button", { class: "btn-ghost", text: "Reset all progress" });
    reset.addEventListener("click", function () {
      if (confirm("Clear all saved progress in this browser?")) {
        progress = {}; saveProgress(progress); render();
      }
    });
    main.appendChild(el("div", { class: "reset-row" }, [reset]));
  }

  function renderStage(main, id) {
    var s = COURSE.stages.find(function (x) { return x.id === id; });
    if (!s) { main.appendChild(el("p", { text: "Stage not found." })); return; }

    main.appendChild(el("div", { class: "crumb", text: "Stage " + s.id + " of " + COURSE.stages.length + " \u00b7 " + s.tag }));
    main.appendChild(el("h1", { text: s.title }));

    var why = el("div", { class: "callout" });
    why.appendChild(el("strong", { text: "Why this stage. " }));
    why.appendChild(document.createTextNode(s.why));
    main.appendChild(why);

    main.appendChild(el("h2", { text: "Core sources" }));
    main.appendChild(el("p", { class: "muted", text: "Check each off as you read. Links open in a new tab." }));
    var list = el("div", { class: "source-list" });
    s.sources.forEach(function (src) {
      var label = '<a href="' + esc(src.url) + '" target="_blank" rel="noopener">' + esc(src.title) + "</a>" +
        '<span class="src-note">' + esc(src.note) + "</span>";
      list.appendChild(checkItem(src.id, label, "source"));
    });
    main.appendChild(list);

    main.appendChild(el("h2", { text: "Key concepts to extract" }));
    var ul = el("ul", { class: "concepts" });
    s.concepts.forEach(function (c) { ul.appendChild(el("li", { text: c })); });
    main.appendChild(ul);

    main.appendChild(el("h2", { text: "Checkpoint" }));
    var cp = el("div", { class: "checkpoint" });
    cp.appendChild(checkItem(s.checkpoint.id, "<strong>Prove you got it.</strong> " + esc(s.checkpoint.text), "cp"));
    main.appendChild(cp);

    if (s.id === COURSE.stages.length) {
      var link = el("a", { class: "btn", href: "#/reading", text: "Open the annotated reading list \u2192" });
      main.appendChild(el("div", { class: "reset-row" }, [link]));
    }

    // prev / next guided nav
    var nav = el("div", { class: "pager" });
    if (s.id > 1) nav.appendChild(el("a", { class: "btn-ghost", href: "#/stage/" + (s.id - 1), text: "\u2190 Stage " + (s.id - 1) }));
    else nav.appendChild(el("a", { class: "btn-ghost", href: "#/overview", text: "\u2190 Overview" }));
    if (s.id < COURSE.stages.length) nav.appendChild(el("a", { class: "btn", href: "#/stage/" + (s.id + 1), text: "Stage " + (s.id + 1) + " \u2192" }));
    else nav.appendChild(el("a", { class: "btn", href: "#/reading", text: "Reading List \u2192" }));
    main.appendChild(nav);
  }

  function renderReading(main) {
    main.appendChild(el("div", { class: "crumb", text: "Deep dive \u00b7 landmark & frontier papers" }));
    main.appendChild(el("h1", { text: "Authentication & Authorization: Annotated Reading List" }));
    main.appendChild(el("p", { class: "lede", text: "Landmark definitions \u2192 deployed protocols \u2192 research frontier, across both authN and authZ." }));
    main.appendChild(el("p", { class: "muted", html: "Each paper: <strong>what it is</strong>, <strong>take-away</strong> (the one idea), and <strong>in practice</strong> (why a builder cares). Links verified 2026-12-19; [classic] items predate stable DOIs \u2014 find them via their venue or <a href='https://dblp.org' target='_blank' rel='noopener'>DBLP</a>." }));

    COURSE.readingTracks.forEach(function (t) {
      main.appendChild(el("h2", { text: "Track " + t.id + " \u2014 " + t.name }));
      main.appendChild(el("p", { class: "track-blurb", text: t.blurb }));
      t.papers.forEach(function (p) {
        var card = el("div", { class: "paper" });
        var head = p.url
          ? el("h3", { html: '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.cite) + "</a>" })
          : el("h3", { text: p.cite });
        card.appendChild(head);
        card.appendChild(trow3("what it is", p.what));
        card.appendChild(trow3("take-away", p.take));
        card.appendChild(trow3("in practice", p.kms));
        main.appendChild(card);
      });
    });

    main.appendChild(el("h2", { text: "Suggested sequenced reading order" }));
    var ol = el("ol", { class: "concepts" });
    COURSE.readingOrder.forEach(function (x) { ol.appendChild(el("li", { text: x })); });
    main.appendChild(ol);

    var cap = el("div", { class: "callout accent" });
    cap.appendChild(el("strong", { text: "Capstone exercise. " }));
    cap.appendChild(document.createTextNode(COURSE.capstone));
    main.appendChild(cap);
  }
  function row(k, v) {
    var r = el("div", { class: "paper-row" });
    r.appendChild(el("span", { class: "paper-key", text: k }));
    r.appendChild(el("span", { class: "paper-val", text: v }));
    return r;
  }
  function trow3(k, v) {
    var r = el("div", { class: "paper-row" });
    r.appendChild(el("span", { class: "paper-key", text: k }));
    r.appendChild(el("span", { class: "paper-val", text: v }));
    return r;
  }

  function renderResearch(main) {
    var ri = COURSE.researchIntro;
    main.appendChild(el("div", { class: "crumb", text: "For a Masters / PhD" }));
    main.appendChild(el("h1", { text: "Open Research Topics" }));
    main.appendChild(el("p", { class: "lede", text: ri.lede }));

    var mvp = el("div", { class: "callout" });
    mvp.appendChild(el("strong", { text: "Masters vs PhD. " }));
    mvp.appendChild(document.createTextNode(ri.mastersVsPhd));
    main.appendChild(mvp);

    main.appendChild(el("h2", { text: "Turning a topic into a proposal" }));
    var tips = el("ul", { class: "concepts" });
    ri.proposalTips.forEach(function (t) { tips.appendChild(el("li", { text: t })); });
    main.appendChild(tips);

    main.appendChild(el("h2", { text: "Directions (each genuinely active)" }));
    COURSE.researchTopics.forEach(function (t) {
      var card = el("div", { class: "topic" });
      var head = el("div", { class: "topic-head" });
      head.appendChild(el("h3", { text: t.title }));
      head.appendChild(el("span", { class: "heat", text: t.heat }));
      card.appendChild(head);
      card.appendChild(el("div", { class: "topic-meta", text: "Builds on: " + t.builds }));
      card.appendChild(trow("open question", t.question));
      card.appendChild(trow("why it's open", t.why));
      card.appendChild(trow("Masters angle", t.masters));
      card.appendChild(trow("PhD angle", t.phd));
      var anc = el("div", { class: "topic-anchors" });
      anc.appendChild(el("span", { class: "paper-key", text: "recent work" }));
      var ul = el("ul", { class: "anchor-list" });
      t.anchors.forEach(function (a) {
        ul.appendChild(el("li", { html: '<a href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.cite) + "</a>" }));
      });
      anc.appendChild(ul);
      card.appendChild(anc);
      main.appendChild(card);
    });

    var dis = el("div", { class: "callout accent" });
    dis.appendChild(el("strong", { text: "Honest caveat. " }));
    dis.appendChild(document.createTextNode(ri.disclaimer));
    main.appendChild(dis);
  }
  function trow(k, v) {
    var r = el("div", { class: "paper-row" });
    r.appendChild(el("span", { class: "paper-key", text: k }));
    r.appendChild(el("span", { class: "paper-val", text: v }));
    return r;
  }

  function renderBlog(main) {
    var b = COURSE.blog;
    main.appendChild(el("div", { class: "crumb", text: "Write to learn \u00b7 learn in public" }));
    main.appendChild(el("h1", { text: "Blog & Essay Ideas" }));
    main.appendChild(el("p", { class: "lede", text: b.lede }));
    var pr = el("div", { class: "callout accent" });
    pr.appendChild(el("strong", { text: "Why write. " }));
    pr.appendChild(document.createTextNode(b.principle));
    main.appendChild(pr);
    main.appendChild(el("h2", { text: "Three kinds of post" }));
    var tl = el("div", { class: "source-list" });
    b.types.forEach(function (t) {
      var c = el("div", { class: "resource" });
      c.appendChild(el("h3", { text: t.name }));
      c.appendChild(el("p", { class: "src-note", text: t.desc }));
      tl.appendChild(c);
    });
    main.appendChild(tl);
    main.appendChild(el("h2", { text: "Tips" }));
    var ul = el("ul", { class: "concepts" });
    b.tips.forEach(function (x) { ul.appendChild(el("li", { text: x })); });
    main.appendChild(ul);
    main.appendChild(el("h2", { text: "Topics to write" }));
    b.topics.forEach(function (p) {
      var card = el("div", { class: "topic" });
      var head = el("div", { class: "topic-head" });
      head.appendChild(el("h3", { text: p.title }));
      head.appendChild(el("span", { class: "heat", text: p.level }));
      card.appendChild(head);
      card.appendChild(el("div", { class: "topic-meta", text: p.type + " \u00b7 ties to: " + p.ties }));
      card.appendChild(brow("angle", p.angle));
      card.appendChild(brow("proves", p.proves));
      main.appendChild(card);
    });
    var s = el("div", { class: "callout" });
    s.appendChild(el("strong", { text: "Series idea. " }));
    s.appendChild(document.createTextNode(b.series.title + " \u2014 " + b.series.desc));
    main.appendChild(s);
  }
  function brow(k, v) {
    var r = el("div", { class: "paper-row" });
    r.appendChild(el("span", { class: "paper-key", text: k }));
    r.appendChild(el("span", { class: "paper-val", text: v }));
    return r;
  }
  function renderCommunity(main) {
    main.appendChild(el("h1", { text: "Community & Opportunities" }));
    main.appendChild(el("p", { class: "lede", text: "Academic understanding compounds when you plug into the field's live conversation. Reading, following venues, and commenting on standards drafts are all legitimate, visible ways to build a reputation." }));
    var list = el("div", { class: "source-list" });
    COURSE.community.forEach(function (c) {
      var card = el("div", { class: "resource" });
      card.appendChild(el("h3", { html: '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.name) + "</a>" }));
      card.appendChild(el("p", { class: "src-note", text: c.note }));
      list.appendChild(card);
    });
    main.appendChild(list);
  }

  // ---- boot ----
  window.addEventListener("hashchange", render);
  document.addEventListener("DOMContentLoaded", function () {
    if (window.mermaid) {
      try {
        window.mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "loose" });
      } catch (e) {}
    }
    render();
  });
})();
