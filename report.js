// 1) سلايدر قبل / بعد
let compare = document.getElementById('compare');
let slider = document.getElementById('slider');

slider.addEventListener('input', () => {
  compare.style.setProperty('--pos', slider.value + '%');
});

// 2) زرار اللايك
let likeBtn = document.getElementById('likeBtn');
let likes = document.getElementById('likes');

likeBtn.addEventListener('click', () => {
  let liked = likeBtn.classList.toggle('liked');
  likeBtn.setAttribute('aria-pressed', liked);
  likes.textContent = Number(likes.textContent) + (liked ? 1 : -1);
});

// 3) إضافة تعليق
let form = document.getElementById('form');
let input = document.getElementById('commentInput');
let list = document.getElementById('list');
let count = document.getElementById('count');

form.addEventListener('submit', (e) => {
  e.preventDefault(); // عشان الصفحة متعملش reload
  let text = input.value.trim();
  if (!text) return;

  let li = document.createElement('li');
  li.innerHTML = `
    <span class="avatar">L</span>
    <div><strong>Lamis Ahmed</strong> <small>Just now</small><p></p></div>`;
  li.querySelector('p').textContent = text; // textContent أأمن من innerHTML
  list.appendChild(li);

  count.textContent = Number(count.textContent) + 1;
  input.value = '';
});

document.getElementById('commentsBtn').addEventListener('click', () => input.focus());

// 4) مشاركة البلاغ
let shareBtn = document.getElementById('shareBtn');

shareBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    shareBtn.textContent = 'Link copied';
  } catch {
    shareBtn.textContent = 'Could not copy the link';
  }
});
