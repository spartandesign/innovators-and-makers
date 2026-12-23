// One menu for the whole book. To add a page, add one line to BOOK.
const BOOK = [
 {
  "unit": "Start here",
  "chapters": [
   {
    "n": "PDF",
    "title": "Use Your Doc and Turn It In",
    "file": "turn-in.html"
   },
   {
    "n": "!",
    "title": "Debugging Checklist",
    "file": "debug.html"
   },
   {
    "n": "4",
    "title": "Plan and Debug Toolkit",
    "file": "toolkit.html"
   },
   {
    "n": "?",
    "title": "Which micro:bit Do I Have?",
    "file": "which-microbit.html"
   },
   {
    "n": "★",
    "title": "The Final Project Choices",
    "file": "final-project.html"
   },
   {
    "n": "HB?",
    "title": "Hummingbird Code Help",
    "file": "hb-code.html"
   }
  ]
 },
 {
  "unit": "Class Orientation",
  "chapters": [
   {
    "n": "1",
    "title": "Get Set Up",
    "file": "setup.html"
   },
   {
    "n": "2",
    "title": "Work Safely",
    "file": "lab-safety.html"
   },
   {
    "n": "3",
    "title": "All About Me",
    "file": "about-me.html"
   }
  ]
 },
 {
  "unit": "Lesson 1 · Blink!",
  "chapters": [
   {
    "n": "1.1",
    "title": "The Brain",
    "file": "a1-1.html"
   },
   {
    "n": "1.2",
    "title": "What To Do",
    "file": "a1-2.html"
   },
   {
    "n": "1.3",
    "title": "How To Do It",
    "file": "a1-3.html"
   },
   {
    "n": "1.4",
    "title": "Crush the Bug",
    "file": "a1-4.html"
   },
   {
    "n": "1.5",
    "title": "The Blinking Message",
    "file": "p1-5.html"
   }
  ]
 },
 {
  "unit": "Lesson 2 · Ins and Outs",
  "chapters": [
   {
    "n": "2.1",
    "title": "Need Input",
    "file": "a2-1.html"
   },
   {
    "n": "2.2",
    "title": "Responding Output",
    "file": "a2-2.html"
   },
   {
    "n": "2.3",
    "title": "Get Connected",
    "file": "a2-3.html"
   }
  ]
 },
 {
  "unit": "Hummingbird",
  "chapters": [
   {
    "n": "HB1",
    "title": "Using the Outputs",
    "file": "hb-outputs.html"
   },
   {
    "n": "HB2",
    "title": "Using the Sensors",
    "file": "hb-sensors.html"
   },
   {
    "n": "✂",
    "title": "Cardboard Tools",
    "file": "tools.html"
   },
   {
    "n": "2.4",
    "title": "Secrets and Safes",
    "file": "p2-4.html"
   },
   {
    "n": "HB3",
    "title": "Box Rover: Build",
    "file": "box-rover.html"
   },
   {
    "n": "HB4",
    "title": "Going Further",
    "file": "going-further.html"
   },
   {
    "n": "HB5",
    "title": "Present Your Rover",
    "file": "hb-presentation.html"
   }
  ]
 },
 {
  "unit": "Lesson 3 · Physical World",
  "chapters": [
   {
    "n": "3.1",
    "title": "Clean Up Your Code",
    "file": "a3-1.html"
   },
   {
    "n": "3.2",
    "title": "Interactions",
    "file": "p3-2.html"
   }
  ]
 },
 {
  "unit": "Extra credit",
  "chapters": [
   {
    "n": "EC",
    "title": "Make Your Own Video Game",
    "file": "arcade.html"
   }
  ]
 }
];
(function () {
  const cur = document.body.dataset.chapter, flat = BOOK.flatMap(u => u.chapters), toc = document.getElementById("toc");
  const link = (c) => `<a href="${c.file}"${c.n === cur ? ' aria-current="page"' : ""}><span class="num">${c.n}</span><span>${c.title}</span></a>`;
  toc.innerHTML = `<p class="toc__head">Contents</p><div class="toc__unit"><a href="index.html"${cur === "index" ? ' aria-current="page"' : ""}><span class="num">▣</span><span>Home</span></a></div>` +
    BOOK.map(u => `<div class="toc__unit"><span class="unit-label">${u.unit}</span>${u.chapters.map(link).join("")}</div>`).join("");
  const i = flat.findIndex(c => c.n === cur), side = (c, k, t) => c ? `<a class="${k}" href="${c.file}"><span class="dir">${t}</span><span class="name">${c.n} ${c.title}</span></a>` : '<span class="ph"></span>';
  const pager = document.getElementById("pager");
  if (pager && i >= 0) pager.innerHTML = side(flat[i - 1], "prev", "← Previous") + side(flat[i + 1], "next", "Next →");
  document.getElementById("menuBtn").addEventListener("click", function () { this.setAttribute("aria-expanded", toc.classList.toggle("open")); });
})();

// Sections that open and close with a tap. Without JavaScript, everything stays open.
(function () {
  const secs = [...document.querySelectorAll(".prose .sec")];
  if (secs.length < 3) return;
  const key = "im-open-" + location.pathname.split("/").pop();
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch (e) {}
  const items = [];
  const save = () => { try { localStorage.setItem(key, JSON.stringify(items.filter(i => i.isOpen()).map(i => i.id))); } catch (e) {} };
  // head = the element that holds the title, body = what opens and closes
  function fold(id, head, body, open) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "fold"; b.append(...head.childNodes); head.append(b);
    body.id = "fold-" + id; b.setAttribute("aria-controls", body.id);
    const item = { id, body, isOpen: () => !body.hidden, set(on) {
      body.hidden = !on; b.setAttribute("aria-expanded", on);
      if (!on) body.querySelectorAll("video").forEach(v => v.pause());
      label();
    } };
    b.addEventListener("click", () => { item.set(body.hidden); save(); });
    items.push(item); item.first = saved ? saved.includes(id) : open;
    return item;
  }
  const all = document.createElement("button");
  all.type = "button"; all.className = "speed";
  const label = () => { all.textContent = items.every(i => i.isOpen()) ? "Close all sections" : "Open all sections"; };
  const hasPlan = !!document.getElementById("days");
  secs.forEach((sec, n) => {
    const h = sec.querySelector("h2"), body = document.createElement("div");
    body.className = "sec__b"; body.append(...[...sec.children].slice(1)); sec.append(body);
    const item = fold(h.id, h, body, hasPlan ? h.id === "days" : n === 0);
    // Tapping Listen opens the section, so students can follow along.
    const l = sec.querySelector(".sec__h .listen");
    if (l) l.addEventListener("click", () => { item.set(true); save(); });
  });
  const days = [...document.querySelectorAll(".plan .session")];
  if (days.length > 1) days.forEach((d, n) => {
    const body = document.createElement("div"); body.append(...[...d.children].slice(1)); d.append(body);
    fold("day" + (n + 1), d.querySelector(".session__head"), body, n === 0);
  });
  items.forEach(i => i.set(i.first));
  document.body.classList.add("has-folds");
  const start = document.querySelector(".start");
  if (start) start.append(all);
  all.addEventListener("click", () => { const on = !items.every(i => i.isOpen()); items.forEach(i => i.set(on)); save(); });
  // Links to a section open it first.
  function show(hash) {
    let t = null;
    try { t = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) {}
    if (!t) return;
    const sec = t.closest(".sec");
    items.forEach(i => { if (i.body.contains(t) || (sec && sec.contains(i.body) && i.body.parentNode === sec)) i.set(true); });
    save(); t.scrollIntoView({ behavior: "instant", block: "start" });
  }
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (a) { e.preventDefault(); history.pushState(null, "", a.getAttribute("href")); show(a.getAttribute("href")); }
  });
  addEventListener("popstate", () => show(location.hash));
  addEventListener("hashchange", () => show(location.hash));
  show(location.hash);
  addEventListener("load", () => show(location.hash));
  let was = [];
  addEventListener("beforeprint", () => { was = items.filter(i => !i.isOpen()); was.forEach(i => i.set(true)); });
  addEventListener("afterprint", () => was.forEach(i => i.set(false)));
})();
