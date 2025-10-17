const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const taskList = document.getElementById('task-list');
const filter = document.getElementById('filter');

// Tambah tugas baru
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const taskText = taskInput.value.trim();
  const taskDate = dateInput.value;

  if (taskText === '' || taskDate === '') return;

  const li = document.createElement('li');
  li.innerHTML = `
    <div>
      <input type="checkbox" class="check">
      <span>${taskText} - <small>${taskDate}</small></span>
    </div>
    <button class="delete">Hapus</button>
  `;

  taskList.appendChild(li);
  taskInput.value = '';
  dateInput.value = '';
});

// Event untuk hapus & tandai selesai
taskList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete')) {
    e.target.parentElement.remove();
  } else if (e.target.classList.contains('check')) {
    e.target.closest('li').classList.toggle('completed');
  }
});

// Filter tugas berdasarkan status
filter.addEventListener('change', () => {
  const items = taskList.querySelectorAll('li');

  items.forEach(item => {
    item.style.display = 'flex'; // tampil default
    const completed = item.classList.contains('completed');

    if (filter.value === 'completed' && !completed) {
      item.style.display = 'none';
    } else if (filter.value === 'pending' && completed) {
      item.style.display = 'none';
    }
  });
});