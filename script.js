// Valve Partners site script: contact form, visit counter, footer year
const SB_URL = "https://mefvxxoytleyfjbwtxix.supabase.co";
const SB_KEY = "sb_publishable_Ex6vMImvvkTdQsFYprve7g_awiuqxEs";   // public key: can only add form entries and count visits
const MAIL_KEY = "b88fef65-1434-4f2b-8b2d-9b9cb760e7f0";   // public by design: it can only send to our own address
const opened = Date.now();

let savedRow = "";   // the last message the database accepted
const form = document.getElementById("contact-form");
if (form) {
  const status = document.getElementById("form-status");
  form.addEventListener("input", (e) => {
    const box = e.target.closest("fieldset") || e.target, note = document.getElementById(`err-${box.name}`);
    if (note && e.target.value.trim()) { note.remove(); box.classList.remove("bad"); box.style.borderColor = ""; box.removeAttribute("aria-invalid"); box.removeAttribute("aria-describedby"); }
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get("name") || "").trim();
    const email = (data.get("email") || "").trim();
    const message = (data.get("message") || "").trim();
    const phone = (data.get("phone") || "").trim();   // optional
    const topic = data.get("need") || "Not picked";
    const customer = data.get("customer") || "";   // Yes or No

    if (data.get("_honey")) { form.reset(); status.textContent = "Thank you.  Your message was sent."; return; }   // only automated senders fill the hidden box
    // every missing box gets a red edge and its own message, so Send never looks dead
    form.querySelectorAll(".err").forEach((x) => x.remove());
    form.querySelectorAll(".bad").forEach((x) => { x.classList.remove("bad"); x.style.borderColor = ""; x.removeAttribute("aria-invalid"); x.removeAttribute("aria-describedby"); });
    const wrong = [];
    const flag = (box, text) => {
      if (!box) return;
      const note = document.createElement("span");
      note.className = "err"; note.id = `err-${box.name}`; note.textContent = text; note.style.color = "#B71C1C"; box.style.borderColor = "#C62828"; // also red on pages without these styles
      box.classList.add("bad"); box.setAttribute("aria-invalid", "true"); box.setAttribute("aria-describedby", note.id);
      box.after(note); wrong.push(box);
    };
    const need = form.querySelector("select[name=need]");
    if (need && !need.value) flag(need, "Choose what it's about.");
    const cust = form.querySelector("fieldset[name=customer]");
    if (cust && !customer) flag(cust, "Choose yes or no.");
    if (!name) flag(form.querySelector("input[name=name]"), "Enter your name.");
    if (!email) flag(form.querySelector("input[name=email]"), "Enter your email.");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) flag(form.querySelector("input[name=email]"), "Check your email.  It should look like name@example.com.");
    if (!message) flag(form.querySelector("textarea[name=message]"), "Write a short message.");
    if (wrong.length) {
      status.className = "no";
      status.textContent = "Not sent yet.  Fill in the boxes marked in red.";
      (wrong[0].querySelector("input") || wrong[0]).focus();
      return;
    }
    if (Date.now() - opened < 3000) {   // nobody fills the form in three seconds
      status.className = "no"; status.textContent = "That was quick.  Please press Send message again.";
      return;
    }
    status.className = "";

    const send = form.querySelector("button[type=submit]");
    send.disabled = true; send.textContent = "Sending...";
    status.textContent = "";

    const extra = [customer && `Existing customer: ${customer}`, phone && `Phone: ${phone}`].filter(Boolean).join("\n");
    const row = { site: "valve", name, email, topic, message: extra ? `${message}\n\n${extra}` : message, page: location.pathname };
    // a second press after a failed email sends only the email, the saved copy isn't stored twice
    const mark = JSON.stringify(row);
    const db = mark === savedRow ? true : fetch(`${SB_URL}/rest/v1/contact_requests`, {
      method: "POST", signal: AbortSignal.timeout(20000),
      headers: { apikey: SB_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(row),
    }).then((r) => r.ok).catch(() => false);
    const sendMail = () => fetch("https://api.web3forms.com/submit", {
      method: "POST", signal: AbortSignal.timeout(20000),
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: MAIL_KEY, subject: "Valve Partners Website: New Message!", from_name: "Valve Partners",
        replyto: email, Name: name, Email: email, ...(phone ? { Phone: phone } : {}), "What it's about": topic, ...(customer ? { "Existing customer": customer } : {}), Message: message, Page: location.pathname }),
    }).then(async (r) => r.ok && (await r.json()).success === true).catch(() => false);
    // the email tells us a message came in, so it gets a second try
    const mail = sendMail().then((ok) => ok || new Promise((go) => setTimeout(go, 1500)).then(sendMail));

    const [saved, mailed] = await Promise.all([db, mail]);
    savedRow = saved ? mark : "";
    send.disabled = false; send.textContent = "Send message";
    if (mailed) { location.href = "thank-you.html"; return; }
    status.className = "no";
    status.textContent = saved
      ? "We saved your message, but our email alert failed.  Please also email info@valvepartners.com, so we see it right away."
      : "Sorry, the message didn't go through.  Please try again in a minute, or email info@valvepartners.com.";
  });
}

// Visit counter: one count per page per browser session, not on the page-not-found page.  No cookies, no personal data.
if (!document.querySelector("base") && !/^(localhost|127\.)/.test(location.hostname) && location.protocol.startsWith("http")) {
  const path = location.pathname.replace(/index\.html$/, "") || "/";
  let seen = false;
  try { const k = "valve-hit:" + path; seen = !!sessionStorage.getItem(k); sessionStorage.setItem(k, "1"); } catch (e) {}
  if (!seen) fetch(`${SB_URL}/rest/v1/rpc/count_hit`, {
    method: "POST", keepalive: true,
    headers: { apikey: SB_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ p_site: "valve", p_path: path }),
  }).catch(() => {});
}

// Footer year: stays right after New Year without a new version of the site
const yr = document.getElementById("yr");
if (yr && new Date().getFullYear() > +yr.textContent) yr.textContent = new Date().getFullYear();
