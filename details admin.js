const $ = id => document.getElementById(id);
const now = () => new Date().toLocaleString('en-US', {month:'short', day:'numeric', hour:'numeric', minute:'2-digit'});

// Image slider
const images = ['road.jpg'];
let current = 0;
function showImage(i) {
  current = (i + images.length) % images.length;
  $('photo').src = images[current];
  $('counter').textContent = `${current + 1}/${images.length}`;
}
$('prev').onclick = () => showImage(current - 1);
$('next').onclick = () => showImage(current + 1);

// Activity timeline
function addActivity(text) {
  const li = document.createElement('li');
  li.innerHTML = `<small>${now()}</small><br>`;
  li.append(text);
  $('activity').append(li);
}

// Status
const classes = {'Pending':'pending', 'In Progress':'progress', 'Resolved':'resolved'};
let status = 'Pending';
$('updateBtn').onclick = () => {
  const value = $('statusSelect').value;
  if (value === status) return;
  status = value;
  document.querySelectorAll('.status').forEach(el => {
    el.textContent = value;
    el.className = `status badge ${classes[value]}`;
  });
  addActivity(`Status changed to ${value}`);
};

// Upload image (click or drag and drop)
let selected = null;
function pick(file) {
  if (!file || !['image/jpeg', 'image/png'].includes(file.type)) return alert('Choose a JPG or PNG image');
  selected = file;
  $('fileName').textContent = file.name;
}
$('file').onchange = e => pick(e.target.files[0]);
$('drop').ondragover = e => { e.preventDefault(); $('drop').classList.add('over'); };
$('drop').ondragleave = () => $('drop').classList.remove('over');
$('drop').ondrop = e => {
  e.preventDefault();
  $('drop').classList.remove('over');
  pick(e.dataTransfer.files[0]);
};
$('uploadBtn').onclick = () => {
  if (!selected) return alert('Choose an image first');
  images.push(URL.createObjectURL(selected));
  showImage(images.length - 1);
  addActivity('Solution image uploaded');
  selected = null;
  $('file').value = '';
  $('fileName').textContent = 'Drag & Drop or Choose Image (JPG, PNG)';
};

// Notes
$('notes').oninput = () => $('chars').textContent = `${$('notes').value.length} / 500`;
$('saveBtn').onclick = () => {
  if (!$('notes').value.trim()) return alert('Write a note first');
  addActivity(`Admin note: ${$('notes').value.trim()}`);
  alert('Changes saved');
};

// Comments
const comments = [
  {name:'Rasd Admin', time:'Today 10:15 AM', text:'Thank you for reporting! We will look into this issue soon.', likes:12},
  {name:'Mona Hassan', time:'Yesterday, 11:30 PM', text:'This road is really dangerous at night too.', likes:8},
  {name:'Karim Adel', time:'Yesterday, 9:20 PM', text:'Hope it gets fixed soon!', likes:5}
];
function render() {
  $('comments').innerHTML = '';
  const list = $('sort').value === 'new' ? comments : [...comments].reverse();
  list.forEach(c => {
    const div = document.createElement('div');
    div.className = 'comment';
    div.innerHTML = '<span class="letter"></span><div><b></b> <small></small><p></p><button class="like"></button></div>';
    div.querySelector('.letter').textContent = c.name[0];
    div.querySelector('b').textContent = c.name;
    div.querySelector('small').textContent = c.time;
    div.querySelector('p').textContent = c.text;
    const like = div.querySelector('.like');
    like.textContent = `👍 ${c.likes}`;
    like.onclick = () => { c.likes += c.liked ? -1 : 1; c.liked = !c.liked; render(); };
    $('comments').append(div);
  });
  $('count').textContent = comments.length;
}
$('sort').onchange = render;
$('commentForm').onsubmit = e => {
  e.preventDefault();
  const text = $('commentInput').value.trim();
  if (!text) return;
  comments.unshift({name:'Admin', time:now(), text, likes:0});
  $('commentInput').value = '';
  render();
};
render();
