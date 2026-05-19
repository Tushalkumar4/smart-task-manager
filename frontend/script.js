window.onload = function () {

  loadTasks();

  Notification.requestPermission();

};

function addTask() {

  const username =
    document.getElementById("username").value;

  const title =
    document.getElementById("taskTitle").value;

  const details =
    document.getElementById("taskDetails").value;

  const time =
    document.getElementById("taskTime").value;

  if (
    username === "" ||
    title === "" ||
    details === "" ||
    time === ""
  ) {

    alert("Please fill all fields");

    return;
  }

  const task = {
    username,
    title,
    details,
    time
  };

  saveTask(task);

  displayTask(task);

  setReminder(task);

  clearFields();

}

function displayTask(task) {

  const taskList =
    document.getElementById("taskList");

  const taskCard =
    document.createElement("div");

  taskCard.classList.add("task-card");

  taskCard.innerHTML = `
  
    <h2>${task.title}</h2>

    <p><strong>Name:</strong> ${task.username}</p>

    <p><strong>Details:</strong> ${task.details}</p>

    <p><strong>Task Time:</strong> ${task.time}</p>

    <button class="delete-btn">
      Delete
    </button>

  `;

  taskCard
    .querySelector(".delete-btn")
    .addEventListener("click", () => {

      taskCard.remove();

      deleteTask(task);

    });

  taskList.appendChild(taskCard);

}

function saveTask(task) {

  let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.push(task);

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}

function loadTasks() {

  let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(task => {

    displayTask(task);

    setReminder(task);

  });

}

function deleteTask(taskToDelete) {

  let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

  tasks = tasks.filter(task =>
    task.title !== taskToDelete.title
  );

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}

function clearFields() {

  document.getElementById("username").value = "";

  document.getElementById("taskTitle").value = "";

  document.getElementById("taskDetails").value = "";

  document.getElementById("taskTime").value = "";

}

function setReminder(task) {

  const taskTime =
    new Date(task.time).getTime();

  const now =
    new Date().getTime();

  const delay =
    taskTime - now;

  if (delay > 0) {

    setTimeout(() => {

      showReminder(task);

    }, delay);

  }

}

function showReminder(task) {

  const popup =
    document.getElementById("reminderPopup");

  const sound =
    document.getElementById("alarmSound");

  document.getElementById(
    "popupTitle"
  ).innerText = task.title;

  document.getElementById(
    "popupDetails"
  ).innerText = task.details;

  popup.style.display = "flex";

  document.body.classList.add(
    "alarm-bg"
  );

  sound.play();

}

function stopAlarm() {

  const popup =
    document.getElementById("reminderPopup");

  const sound =
    document.getElementById("alarmSound");

  popup.style.display = "none";

  document.body.classList.remove(
    "alarm-bg"
  );

  sound.pause();

  sound.currentTime = 0;

}