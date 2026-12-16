//Creating an array of tasks in global to store all the task inputs and storing them in localstorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

//Declaring value of leng (Length of tasks)
let leng = tasks.length;

//Declaring checkbox array
checkboxes = JSON.parse(localStorage.getItem("checkboxes") || []);
let checks = 0;

//Declaring variable for remaining tasks
let taskRem = checkboxes.filter((value) => value === false);
// let taskRem = []

//Getting the value of note
function saveNote() {
  let note = JSON.parse(localStorage.getItem("note")) || "";
  localStorage.setItem("note", note);
}

//Function to save check mark
function check(index) {
  tasks.forEach(function (task, index) {
    document.getElementById(`task-check${index}`).checked =
      checkboxes[index] === true;
    document
      .getElementById(`task-check${index}`)
      .addEventListener("change", function () {
        checks = this.checked;
        checkboxes.splice(index, 1, checks);
        localStorage.setItem("checkboxes", JSON.stringify(checkboxes));
        taskRem = checkboxes.filter((value) => value === false);
        document.getElementById("task-display").innerHTML = "";
        display();
      });
  });
}

//Declaring dialog from the tag dialog in html for task enter
const dialog = document.getElementById("task-input");
function addTask() {
  document.getElementById("dialoghead").innerHTML =
    `Enter your ${taskRem.length + 1} task`;
  dialog.showModal();
}

//Displaying tasks stored in localstorage
function display() {
  let taskRem = checkboxes.filter((value) => value === false);
  document.getElementById("task-display").innerHTML = "";
  if (leng == 0) {
    document.getElementById("task-counter").innerHTML = "You have no task";
  } else if (leng == 1) {
    document.getElementById("task-counter").innerHTML =
      `You have ${taskRem.length} task`;
  } else {
    document.getElementById("task-counter").innerHTML =
      `You have ${taskRem.length} tasks`;
  }
  tasks.forEach(function (task, index) {
    document.getElementById("task-display").innerHTML +=
      `<label for='task-check${index}' class='task-label' id='task-label${index}'> <input type='checkbox' id='task-check${index}' class='task-check'> <div class='task-name'>` +
      task +
      `</div> <button onclick='taskRemove(${index})' id='taskRemove' class='taskRemove'>X</button> <br> </label> `;
    document.getElementById("note").value = localStorage.getItem("note") || "";
    document.getElementById(`task-check${index}`).checked =
      checkboxes[index] === true;
    document.getElementById(`task-check${index}`).checked;
  });
  check();
}
//Removes a specific task
function taskRemove(index) {
  document.getElementById(`task-label${index}`).remove();
  tasks.splice(index, 1);
  checkboxes.splice(index, 1);
  let taskRem = checkboxes.filter((value) => value === false);
  leng = tasks.length;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("checkboxes", JSON.stringify(checkboxes));
  if (leng == 1) {
    document.getElementById("task-counter").innerHTML = `You have 1 task`;
  } else if (leng == 0) {
    document.getElementById("task-counter").innerHTML = "You have no task";
  } else {
    document.getElementById("task-counter").innerHTML =
      `You have ${taskRem.length} tasks`;
  }
}

//Shows the task adding input as well as displays number of tasks and tasks
function add() {
  var task = document.getElementById("task").value;
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  task = document.getElementById("task").value = "";
  tasks.forEach(function (task, index) {
    document.getElementById("task-display").innerHTML +=
      `<label for='task-check${index}' class='task-label' id='task-label${index}'> <input type='checkbox' id='task-check${index}' class='task-check'> <div class='task-name'>` +
      task +
      `</div> <button onclick='taskRemove(${index})' id='taskRemove' class='taskRemove'>X</button> <br> </label> `;
    document.getElementById("note").value = localStorage.getItem("note") || "";
  });
  dialog.close();
  checkboxes.push(false);
  localStorage.setItem("checkboxes", JSON.stringify(checkboxes));
  display();
  check();
}

//Closes dialog box
function closeTask() {
  dialog.close();
}

//Lets users enter tasks by pressing enter
document.getElementById("task").addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    add();
  }
});

//Saves each time a note is entered
document.getElementById("note").addEventListener("input", function () {
  localStorage.setItem("note", note.value);
});

//Calls the display function
display();

function openNote() {
  document.getElementById("note").classList.toggle("noteToggle");
}
