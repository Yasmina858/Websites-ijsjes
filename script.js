// Pas de teksten hieronder gerust aan voor je eigen ijssalon.
const toast = document.getElementById('toast');
let toastTimer;

document.querySelectorAll('.choose').forEach((button) => {
  button.addEventListener('click', () => {
    toast.textContent = button.dataset.flavour + ' toegevoegd aan je favorieten!';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
  });
});
