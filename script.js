const films = {
  monsoon: { title: 'Monsoon Letters', type: 'SHORT FILM · DRAMA · 18 MIN', description: 'A tender story about the letters we keep and the homes we find our way back to.' },
  blue: { title: 'Blue Between Us', type: 'DOCUMENTARY · 26 MIN', description: 'Along the changing coastline, a community shares what the sea has given — and what it asks in return.' },
  rang: { title: 'Rang of Home', type: 'PEOPLE & CULTURE · 12 MIN', description: 'A neighbourhood comes alive through the traditions, colours, and everyday rituals of its residents.' },
  chai: { title: 'One More Chai', type: 'SHORT FILM · SLICE OF LIFE · 15 MIN', description: 'Two strangers, one late train, and a conversation that almost did not happen.' },
  hands: { title: 'Hands That Remember', type: 'DOCUMENTARY · 21 MIN', description: 'An intimate portrait of a craft kept alive through patience, practice, and generations of care.' },
  postcards: { title: 'Postcards from Somewhere', type: 'PEOPLE & CULTURE · 9 MIN', description: 'Small observations from a city that is always becoming something new.' }
};

const cards = [...document.querySelectorAll('.film-card')];
const filters = [...document.querySelectorAll('.filter')];
filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    const category = button.dataset.filter;
    cards.forEach((card) => { card.hidden = category !== 'all' && card.dataset.category !== category; });
  });
});

const dialog = document.querySelector('#film-dialog');
const closeDialog = () => dialog.close();
document.querySelectorAll('[data-film]').forEach((button) => {
  button.addEventListener('click', () => {
    const film = films[button.dataset.film];
    document.querySelector('#dialog-title').textContent = film.title;
    document.querySelector('#dialog-type').textContent = film.type;
    document.querySelector('#dialog-description').textContent = film.description;
    dialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', closeDialog);
document.querySelector('.dialog-ok').addEventListener('click', closeDialog);
dialog.addEventListener('click', (event) => { if (event.target === dialog) closeDialog(); });
