function openEnvelope() {
  document.querySelector('.envelope').classList.add('open');
  document.getElementById('music').play();
  setTimeout(() => go('open'), 1200);
}

function go(id) {
  document.querySelectorAll('.state').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
