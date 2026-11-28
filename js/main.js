document.getElementById('year').textContent = new Date().getFullYear();

const burger = document.getElementById('burger');
const nav = document.getElementById('main-nav');
burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const company = document.getElementById('company').value.trim();
  const message = document.getElementById('message').value.trim();

  const subject = encodeURIComponent(`Demande de contact — ${name}`);
  const body = encodeURIComponent(
    `Nom: ${name}\nEmail: ${email}\nSociété: ${company}\n\nMessage:\n${message}`
  );
  window.location.href = `mailto:contact@bsway.ma?subject=${subject}&body=${body}`;
  note.textContent = "Votre client de messagerie va s'ouvrir pour envoyer votre message.";
});
