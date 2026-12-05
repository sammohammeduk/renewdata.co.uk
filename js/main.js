// Renew Data site script
// Contact form: paste a form service endpoint (for example Formspree: https://formspree.io/f/xxxxxxx) to receive
// requests by email. Left empty, the form opens the visitor's email app with the message filled in instead.
const FORM_ENDPOINT = '';
const CONTACT_EMAIL = 'hello@renewdata.co.uk';

(function () {
  var btn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  var form = document.getElementById('cform');
  if (!form) return;
  var ok = document.getElementById('cok');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var d = new FormData(form);
    if (FORM_ENDPOINT) {
      var b = form.querySelector('button[type=submit]');
      b.disabled = true;
      fetch(FORM_ENDPOINT, { method: 'POST', body: d, headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); ok.hidden = false; form.reset(); })
        .catch(function () { ok.hidden = false; ok.textContent = 'Sorry, that did not send. Please email ' + CONTACT_EMAIL + '.'; })
        .finally(function () { b.disabled = false; });
      return;
    }
    var body = 'Name: ' + d.get('name') + '\nCompany: ' + d.get('company') + '\nEmail: ' + d.get('email') +
      '\nPlanning: ' + d.get('planning') + '\n\n' + d.get('message');
    window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Readiness call request') + '&body=' + encodeURIComponent(body);
    ok.hidden = false;
    ok.textContent = 'Your email app should now open with your request filled in. If it does not, email ' + CONTACT_EMAIL + '.';
  });
})();
