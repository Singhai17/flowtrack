const API = "http://127.0.0.1:5000";

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTask");
const list = document.getElementById("taskList");

let completed = 0;
let total = 0;

// Load tasks on start
fetch(`${API}/tasks`)
  .then(res => res.json())
  .then(tasks => {
    tasks.forEach(t => renderTask(t));
  });

addBtn.onclick = async () => {
  if (!input.value.trim()) return;

  const res = await fetch(`${API}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: input.value })
  });

  const task = await res.json();
  renderTask(task);
  input.value = "";
};

function renderTask(task) {
  total++;
  if (task.completed) completed++;

  const li = document.createElement("li");
  li.className = "task";
  if (task.completed) li.classList.add("completed");

  li.innerHTML = `
    <span>${task.title}</span>
    <button>✔</button>
  `;

  list.prepend(li);
  gsap.to(li, { opacity: 1, y: 0, duration: 0.4 });

  li.querySelector("button").onclick = async () => {
    if (li.classList.contains("completed")) return;

    await fetch(`${API}/tasks/${task.id}`, { method: "PUT" });
    li.classList.add("completed");
    completed++;
    updateProgress();

    gsap.fromTo(li, { scale: 1 }, { scale: 0.95, yoyo: true, repeat: 1 });
  };

  updateProgress();
}

function updateProgress() {
  const percent = Math.round((completed / total) * 100);
  document.getElementById("progressText").textContent = `${percent}% completed`;
  gsap.to(".progress-fill", {
    width: percent + "%",
    duration: 0.6,
    ease: "power3.out"
  });
}
