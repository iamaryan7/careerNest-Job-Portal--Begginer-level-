/**
 * CareerNest - Job Portal & Resume Builder
 * Vanilla JavaScript application
 *
 * Features:
 * - Demo login / signup (localStorage)
 * - Job search with filters
 * - Save jobs
 * - Demo job applications
 * - Resume builder with live preview
 * - Print / Save as PDF
 */

// Helper to get element by ID
const $ = (x) => document.getElementById(x);

// LocalStorage key
const K = "careernest_demo";
let jobs = [{
    id: 1,
    t: "Junior Frontend Developer",
    co: "BrightLabs",
    loc: "Remote",
    type: "Full-time",
    pay: "₹3–5 LPA",
    skills: "HTML · CSS · JavaScript",
    desc: "Build accessible and responsive web experiences.",
  },
  {
    id: 2,
    t: "Java Developer Intern",
    co: "CodeHarbor",
    loc: "Pune",
    type: "Internship",
    pay: "₹12k / month",
    skills: "Java · OOP · SQL",
    desc: "Work with mentors on APIs and backend features.",
  },
  {
    id: 3,
    t: "UI Designer",
    co: "Northstar Creative",
    loc: "Mumbai",
    type: "Full-time",
    pay: "₹4–6 LPA",
    skills: "Figma · UI · Design systems",
    desc: "Design intuitive web and mobile experiences.",
  },
  {
    id: 4,
    t: "Web Development Trainee",
    co: "PixelWorks",
    loc: "Bengaluru",
    type: "Internship",
    pay: "₹15k / month",
    skills: "HTML · CSS · JavaScript",
    desc: "Learn by building real website features.",
  },
  {
    id: 5,
    t: "Content Writer",
    co: "WordSpring",
    loc: "Remote",
    type: "Contract",
    pay: "₹800 / article",
    skills: "Writing · Research · SEO",
    desc: "Create helpful articles and product content.",
  },
  {
    id: 6,
    t: "QA Tester",
    co: "QualityLoop",
    loc: "Pune",
    type: "Full-time",
    pay: "₹3–4 LPA",
    skills: "Manual testing · Bug reports",
    desc: "Test user journeys and report defects.",
  },
];
let d = JSON.parse(localStorage.getItem(K) || "null") || {
    saved: [],
    applied: [],
    resume: {},
    user: "Guest",
  },
  selected = null;

function save() {
  localStorage.setItem(K, JSON.stringify(d));
}

function msg(t) {
  $("toast").textContent = t;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 1800);
}

function card(j) {
  return `<article class="card"><div class="between"><span class="pill">${j.type}</span><button class="btn line" data-save="${j.id}">${d.saved.includes(j.id) ? "♥" : "♡"}</button></div><h3>${j.t}</h3><p><b>${j.co}</b> · ${j.loc}</p><p>${j.desc}</p><p class="muted">${j.skills}</p><div class="between"><b>${j.pay}</b><button class="btn" data-apply="${j.id}">Apply now</button></div></article>`;
}

function render() {
  let q = $("search").value.toLowerCase(),
    l = $("location").value,
    t = $("type").value,
    filtered = jobs.filter(
      (j) =>
      (j.t + j.co + j.skills + j.desc).toLowerCase().includes(q) &&
      (l === "All locations" || j.loc === l) &&
      (t === "All types" || j.type === t),
    );
  $("jobs").innerHTML =
    filtered.map(card).join("") ||
    '<div class="empty">No matching jobs found.</div>';
  $("savedjobs").innerHTML =
    jobs
    .filter((j) => d.saved.includes(j.id))
    .map(card)
    .join("") || '<div class="empty">No saved jobs yet.</div>';
  $("apps").innerHTML =
    d.applied
    .map((a) => {
      let j = jobs.find((x) => x.id === a.id);
      return j ?
        `<div class="card"><span class="pill">Applied · Demo</span><h3>${j.t}</h3><p>${j.co} · ${j.loc}</p><p>${a.note || "Application submitted."}</p></div>` :
        "";
    })
    .join("") || '<div class="empty">No applications submitted yet.</div>';
}

function page(p) {
  ["find", "saved", "applications", "resume"].forEach((x) =>
    $(x).classList.toggle("hidden", x !== p),
  );
  document
    .querySelectorAll(".nav")
    .forEach((n) => n.classList.toggle("active", n.dataset.page === p));
  if (p === "resume") preview();
}
document.querySelectorAll(".nav").forEach(
  (n) =>
  (n.onclick = (e) => {
    e.preventDefault();
    page(n.dataset.page);
  }),
);
document.addEventListener("click", (e) => {
  let s = e.target.closest("[data-save]"),
    a = e.target.closest("[data-apply]");
  if (s) {
    let id = +s.dataset.save;
    d.saved = d.saved.includes(id) ?
      d.saved.filter((x) => x !== id) :
      [...d.saved, id];
    save();
    render();
    msg("Saved jobs updated");
  }
  if (a) {
    selected = jobs.find((j) => j.id === +a.dataset.apply);
    $("jobtitle").textContent = selected.t + " at " + selected.co;
    $("apply").classList.remove("hidden");
  }
});
$("search").oninput = render;
$("location").onchange = render;
$("type").onchange = render;
$("resumeTop").onclick = () => page("resume");
["login", "signup"].forEach(
  (id) => ($(id).onclick = () => $("auth").classList.remove("hidden")),
);
$("continue").onclick = () => {
  d.user = $("user").value || "Demo User";
  save();
  $("auth").classList.add("hidden");
  msg("Welcome " + d.user);
};
$("submit").onclick = () => {
  if (selected && !d.applied.some((a) => a.id === selected.id))
    d.applied.push({
      id: selected.id,
      note: $("note").value
    });
  save();
  $("apply").classList.add("hidden");
  $("note").value = "";
  render();
  msg("Demo application submitted");
};
let ids = [
  "name",
  "title",
  "email",
  "phone",
  "place",
  "summary",
  "skills",
  "education",
  "experience",
];

function preview() {
  ids.forEach((id) => {
    if (d.resume[id] !== undefined && !$(id).value) $(id).value = d.resume[id];
  });
  $("pn").textContent = $("name").value || "Your Name";
  $("pt").textContent = $("title").value || "Professional Title";
  $("pc").textContent = [$("email").value, $("phone").value, $("place").value]
    .filter(Boolean)
    .join(" · ") || "Email · Phone · Location";
  $("ps").textContent = $("summary").value || "Your summary will appear here.";
  $("pk").textContent = $("skills").value || "Your skills will appear here.";
  $("pe").textContent =
    $("education").value || "Your education will appear here.";
  $("px").textContent =
    $("experience").value || "Your projects will appear here.";
}
document
  .querySelectorAll(".rf")
  .forEach((el) => el.addEventListener("input", preview));
$("saveResume").onclick = () => {
  ids.forEach((id) => (d.resume[id] = $(id).value));
  save();
  preview();
  msg("Resume details saved");
};
$("print").onclick = () => {
  preview();
  window.print();
};
document
  .querySelectorAll("[data-close]")
  .forEach(
    (b) => (b.onclick = () => $(b.dataset.close).classList.add("hidden")),
  );
render();
preview();