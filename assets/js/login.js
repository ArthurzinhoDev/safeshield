// Seleção correta dos elementos
const loginForm = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');

// Mostrar / ocultar senha
togglePassword.addEventListener('click', () => {
  const type = passwordInput.type === 'password' ? 'text' : 'password';
  passwordInput.type = type;

  togglePassword.classList.toggle('fa-eye');
  togglePassword.classList.toggle('fa-eye-slash');
});

// Envio do formulário
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    alert('Preencha todos os campos.');
    return;
  }

  // Simulação de loading
  const btn = document.querySelector('.btn-entrar');
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Entrando...';

  setTimeout(() => {
    // REGRA ORIGINAL DE REDIRECIONAMENTO
    if (email.includes('admin') || password === 'admin123') {
      window.location.href = './index.html';
    } else {
      window.location.href = './usuario.html';
    }
  }, 1500);
});
