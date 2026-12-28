// Mobile menu
const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});

// "Hear it" button on the About page
const say = document.querySelector('[data-say]');
if (say && 'speechSynthesis' in window) {
  say.hidden = false;
  say.addEventListener('click', () => {
    const word = new SpeechSynthesisUtterance(say.dataset.say);
    word.lang = 'en-GB';
    word.rate = 0.85;
    speechSynthesis.cancel();
    speechSynthesis.speak(word);
  });
}

// Contact form: sends in the background, and still works without JavaScript
const form = document.querySelector('#contact-form');
if (form) {
  const status = form.querySelector('.status');
  const button = form.querySelector('button');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    button.disabled = true;
    status.className = 'status full';
    status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.classList.add('good');
      status.textContent = 'Message sent. Thank you, we will be in touch.';
    } catch {
      status.classList.add('bad');
      status.textContent = 'Your message did not send. Please try again, or email neoterictradingservices@gmail.com.';
    }
    button.disabled = false;
  });
}
