const form = document.querySelector('#order-form');
const status = document.querySelector('#order-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  form.reset();
  status.textContent = 'Поля перевірено. Дані не надіслано; замовлення не створено.';
});

form.addEventListener('input', () => {
  status.textContent = '';
});
