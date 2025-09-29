const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task');
const list = document.getElementById('list');

function load(){
  const data = JSON.parse(localStorage.getItem('todos')||'[]');
  list.innerHTML = '';
  data.forEach((t, i)=> addItem(t, i));
}

function save(){
  const tasks = Array.from(list.querySelectorAll('li span')).map(s => s.textContent);
  localStorage.setItem('todos', JSON.stringify(tasks));
}

function addItem(text, idx){
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text;
  const btn = document.createElement('button');
  btn.className = 'remove';
  btn.textContent = 'Delete';
  btn.onclick = ()=>{ li.remove(); save(); };
  li.append(span, btn);
  list.appendChild(li);
}

form.addEventListener('submit', e=>{
  e.preventDefault();
  addItem(taskInput.value);
  taskInput.value = '';
  save();
});

load();
