const form = document.getElementById('form');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const changePass = document.getElementById('changePass');
const avatar = document.getElementById('avatar');
const photoInput = document.getElementById('photoInput');
const toast = document.getElementById('toast');
let savedPhoto = '';
let timer;


function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove('show'), 2500);
}

function lockPassword() {
  password.readOnly = true;
  changePass.hidden = false;
}


changePass.addEventListener('click', () => {
  password.readOnly = false;
  password.value = '';
  password.placeholder = 'New password';
  password.focus();
  changePass.hidden = true;
});

photoInput.addEventListener('change', () => {
  const file = photoInput.files[0];
  if (file) avatar.style.backgroundImage = `url(${URL.createObjectURL(file)})`;
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const checks = [
    [fullName, fullName.value.trim().length >= 3, 'Enter your full name'],
    [email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value), 'Enter a valid email'],
    [phone, /^\+?[\d\s]{10,}$/.test(phone.value), 'Enter a valid phone number'],
    [password, password.value.length >= 8, 'Password needs 8+ characters'],
  ];

  checks.forEach(([input, ok]) => input.parentElement.classList.toggle('error', !ok));
  const failed = checks.find(([, ok]) => !ok);
  if (failed) return showToast(failed[2]);

  form.querySelectorAll('input:not([type="file"])').forEach((i) => (i.defaultValue = i.value));
  savedPhoto = avatar.style.backgroundImage;
  document.getElementById('userName').textContent = fullName.value.trim();
  lockPassword();
  showToast('Changes saved');
});

document.getElementById('cancel').addEventListener('click', () => {
  form.reset();
  avatar.style.backgroundImage = savedPhoto;
  form.querySelectorAll('.box').forEach((box) => box.classList.remove('error'));
  lockPassword();
});
