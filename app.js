const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const template = document.querySelector("#task-template");
const taskCount = document.querySelector("#task-count");
const clearCompleted = document.querySelector("#clear-completed");
const emptyState = document.querySelector("#empty-state");
const today = document.querySelector("#today");
const navCount = document.querySelector("#nav-count");
const STORAGE_KEY = "todo-list-tasks";

let tasks = loadTasks();

today.textContent = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  month: "short",
  day: "numeric",
}).format(new Date());

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function removeTaskAnimated(taskId) {
  const item = list.querySelector(`[data-id="${CSS.escape(taskId)}"]`);

  if (!item) {
    tasks = tasks.filter((task) => task.id !== taskId);
    saveTasks();
    render();
    return;
  }

  item.classList.add("task-removing");
  window.setTimeout(() => {
    tasks = tasks.filter((task) => task.id !== taskId);
    saveTasks();
    render();
  }, 220);
}

function render() {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const fragment = template.content.cloneNode(true);
    const item = fragment.querySelector(".task-item");
    const checkbox = fragment.querySelector('input[type="checkbox"]');
    const text = fragment.querySelector(".task-text");
    const deleteButton = fragment.querySelector(".delete-button");

    item.dataset.id = task.id;
    item.classList.toggle("completed", task.completed);
    item.classList.add("task-enter");
    item.style.animationDelay = `${Math.min(index * 45, 225)}ms`;
    checkbox.checked = task.completed;
    text.textContent = task.text;

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      item.classList.toggle("completed", task.completed);
      updateSummary();
    });

    deleteButton.addEventListener("click", () => removeTaskAnimated(task.id));
    list.appendChild(fragment);
  });

  updateSummary();
}

function updateSummary() {
  const remaining = tasks.filter((task) => !task.completed).length;
  taskCount.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  navCount.textContent = remaining;
  clearCompleted.disabled = !tasks.some((task) => task.completed);
  emptyState.classList.toggle("visible", tasks.length === 0);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    input.focus();
    return;
  }

  tasks.unshift({
    id: globalThis.crypto?.randomUUID?.() ?? String(Date.now()),
    text,
    completed: false,
  });

  input.value = "";
  saveTasks();
  render();
  input.focus();
});

clearCompleted.addEventListener("click", () => {
  const completedItems = [...list.querySelectorAll(".task-item.completed")];

  completedItems.forEach((item) => item.classList.add("task-removing"));

  window.setTimeout(() => {
    tasks = tasks.filter((task) => !task.completed);
    saveTasks();
    render();
  }, completedItems.length ? 220 : 0);
});

render();
