const countdownParts = {
  hours: document.querySelector('[data-time="hours"]'),
  minutes: document.querySelector('[data-time="minutes"]'),
  seconds: document.querySelector('[data-time="seconds"]')
};

const updateCountdown = () => {
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const remaining = Math.max(0, Math.floor((midnight.getTime() - now.getTime()) / 1000));
  countdownParts.hours.textContent = String(Math.floor(remaining / 3600)).padStart(2, '0');
  countdownParts.minutes.textContent = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
  countdownParts.seconds.textContent = String(remaining % 60).padStart(2, '0');
};

updateCountdown();
window.setInterval(updateCountdown, 1000);

const dialog = document.querySelector('#demo-dialog');
document.querySelector('[data-demo-checkout]').addEventListener('click', () => dialog.showModal());
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
document.querySelector('.dialog-ok').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
