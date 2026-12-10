// verimun.com page script (moved out of the HTML so the CSP can drop unsafe-inline for scripts)

// Contact form: Formspree forwards each submission to lanceshaffer@verimun.com.
// The form's action attribute is the no-JavaScript fallback; this script sends the same data without leaving the page.
var ENDPOINT = "https://formspree.io/f/xdaozled";
var form = document.getElementById("contact"), statusEl = document.getElementById("f-status"), send = document.getElementById("f-send");
function say(msg, cls) { statusEl.textContent = msg; statusEl.className = "status" + (cls ? " " + cls : ""); }
form.addEventListener("submit", function (e) {
  e.preventDefault();
  var name = form.elements.name, email = form.elements.email, bad = null;
  [name, email].forEach(function (f) { f.removeAttribute("aria-invalid"); });
  if (!name.value.trim()) bad = name;
  else if (!email.validity.valid || !email.value.trim()) bad = email;
  if (bad) { bad.setAttribute("aria-invalid", "true"); bad.focus(); say(bad === name ? "Please add your name." : "Please add a work email we can reply to.", "err"); return; }
  if (!ENDPOINT) { say("Nothing was sent: this form isn't connected yet. Please email lanceshaffer@verimun.com instead.", "err"); return; }
  send.disabled = true; say("Sending...");
  fetch(ENDPOINT, { method: "POST", headers: { "Accept": "application/json" }, body: new FormData(form) })
    .then(function (r) {
      if (r.ok) { form.reset(); say("Thanks. We'll reply within two business days.", "ok"); return; }
      return r.json().catch(function () { return {}; }).then(function (d) {
        var msg = d && d.errors && d.errors.length ? d.errors.map(function (x) { return x.message; }).join(" ") : "";
        say(msg ? "That didn't go through: " + msg : "That didn't go through. Please try again in a minute.", "err");
      });
    })
    .catch(function () { say("That didn't go through. Please try again in a minute.", "err"); })
    .finally(function () { send.disabled = false; });
});
