// Sticky navbar glass effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 24);
});

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Interactive Mockup Tabs
const demoData = {
  revenue: {
    k1: ["Monthly Recurring Rev", "$184,240", "+24.8%", "up"],
    k2: ["Automated Runs", "12,480", "+41.2%", "up"],
    k3: ["Hours Saved / mo", "318 hrs", "99.4% SLA", "up"],
    title: "Live Revenue Forecast (Next 30 Days)",
    tag: "AI Confidence: 96.2%",
    line: "M0,108 L65,98 L130,86 L195,90 L260,72 L325,60 L390,64 L455,40 L520,28 L600,14",
    area: "M0,108 L65,98 L130,86 L195,90 L260,72 L325,60 L390,64 L455,40 L520,28 L600,14 L600,130 L0,130 Z",
    dot: [520, 28],
    msg: "Net expansion surged <strong>+24.8%</strong> this month, driven by annual upgrades from mid-market teams. I drafted a Slack digest and queued follow-ups for 14 expansion-ready accounts."
  },
  churn: {
    k1: ["At-Risk Accounts", "9", "-3 vs last wk", "up"],
    k2: ["MRR Protected", "$28,600", "Active watch", "warn"],
    k3: ["Avg Health Score", "87 / 100", "+6 pts", "up"],
    title: "Account Risk Trajectory (Last 10 Weeks)",
    tag: "3 Playbooks Active",
    line: "M0,26 L65,34 L130,44 L195,40 L260,62 L325,58 L390,78 L455,88 L520,94 L600,108",
    area: "M0,26 L65,34 L130,44 L195,40 L260,62 L325,58 L390,78 L455,88 L520,94 L600,108 L600,130 L0,130 Z",
    dot: [455, 88],
    msg: "Detected declining seat usage in <strong>3 Pro workspaces</strong> over the past 14 days. Automated check-in tasks have been assigned to Customer Success with renewal context attached."
  },
  ops: {
    k1: ["Queries Verified", "4,920", "100% read-only", "up"],
    k2: ["Avg Latency", "142 ms", "-38% faster", "up"],
    k3: ["Data Quality", "99.8%", "0 schema errors", "up"],
    title: "Self-Serve Team Queries (Weekly Volume)",
    tag: "SQL Copilot Active",
    line: "M0,112 L65,92 L130,96 L195,70 L260,74 L325,48 L390,52 L455,34 L520,38 L600,18",
    area: "M0,112 L65,92 L130,96 L195,70 L260,74 L325,48 L390,52 L455,34 L520,38 L600,18 L600,130 L0,130 Z",
    dot: [325, 48],
    msg: "Product managers answered <strong>1,240 questions</strong> in plain English this week without waiting on ad-hoc SQL tickets. Top metric asked: <em>trial-to-paid conversion by channel</em>."
  }
};

document.querySelectorAll(".mock-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mock-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const d = demoData[btn.dataset.prompt];
    if (!d) return;

    document.getElementById("kpi1Lbl").textContent = d.k1[0];
    document.getElementById("kpi1Val").textContent = d.k1[1];
    document.getElementById("kpi1Tr").textContent = d.k1[2];
    document.getElementById("kpi1Tr").className = `trend ${d.k1[3]}`;

    document.getElementById("kpi2Lbl").textContent = d.k2[0];
    document.getElementById("kpi2Val").textContent = d.k2[1];
    document.getElementById("kpi2Tr").textContent = d.k2[2];
    document.getElementById("kpi2Tr").className = `trend ${d.k2[3]}`;

    document.getElementById("kpi3Lbl").textContent = d.k3[0];
    document.getElementById("kpi3Val").textContent = d.k3[1];
    document.getElementById("kpi3Tr").textContent = d.k3[2];
    document.getElementById("kpi3Tr").className = `trend ${d.k3[3]}`;

    document.getElementById("chartTitle").textContent = d.title;
    document.getElementById("chartTag").textContent = d.tag;
    document.getElementById("mockLine").setAttribute("d", d.line);
    document.getElementById("mockArea").setAttribute("d", d.area);
    document.getElementById("mockDot").setAttribute("cx", d.dot[0]);
    document.getElementById("mockDot").setAttribute("cy", d.dot[1]);
    document.getElementById("aiOutput").innerHTML = d.msg;
  });
});

// Billing toggle
const billingSwitch = document.getElementById("billingSwitch");
const lblMonthly = document.getElementById("lblMonthly");
const lblAnnual = document.getElementById("lblAnnual");
billingSwitch?.addEventListener("click", () => {
  const isAnnual = billingSwitch.classList.toggle("annual");
  billingSwitch.setAttribute("aria-checked", String(isAnnual));
  lblMonthly.classList.toggle("active", !isAnnual);
  lblAnnual.classList.toggle("active", isAnnual);
  document.querySelectorAll(".p-val").forEach((el) => {
    el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
  });
});

// FAQ Accordion
document.querySelectorAll(".faq-q").forEach((qBtn) => {
  qBtn.addEventListener("click", () => {
    const item = qBtn.parentElement;
    const answer = item.querySelector(".faq-a");
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((it) => {
      it.classList.remove("open");
      it.querySelector(".faq-a").style.maxHeight = null;
    });
    if (!wasOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

// CTA Waitlist Form
const waitlistForm = document.getElementById("waitlistForm");
const formMsg = document.getElementById("formMsg");
waitlistForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("emailInput").value.trim();
  if (!email) return;
  formMsg.textContent = `Welcome aboard! We sent your workspace invite to ${email}.`;
  waitlistForm.reset();
});

// Scroll Reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
