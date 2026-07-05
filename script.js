// =======================
// Greeting
// =======================

const greeting = document.querySelector("#greeting h2");

const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "🌞 Good Morning!";
}
else if (hour < 18) {
    greeting.textContent = "☀️ Good Afternoon!";
}
else {
    greeting.textContent = "🌙 Good Evening!";
}



// =======================
// Todo List
// =======================

const taskInput = document.querySelector("#todo input");
const addTaskBtn = document.querySelector("#todo button");
const taskList = document.querySelector("#todo ul");

addTaskBtn.addEventListener("click", function () {

    if (taskInput.value === "") {
        alert("Enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.textContent = taskInput.value;

    taskList.appendChild(li);

    taskInput.value = "";

});



// =======================
// Attendance Calculator
// =======================

const attendanceInputs = document.querySelectorAll("#attendance input");

const calculateBtn = document.querySelector("#attendance button");

const result = document.querySelector("#attendance p");

calculateBtn.addEventListener("click", function () {

    const attended = Number(attendanceInputs[0].value);

    const total = Number(attendanceInputs[1].value);

    if (total === 0) {
        result.textContent = "Invalid Input";
        return;
    }

    const percentage = (attended / total) * 100;

    result.textContent = "Attendance : " + percentage.toFixed(2) + "%";

});



// =======================
// Study Timer
// =======================

const timerDisplay = document.querySelector("#timer h3");

const timerButtons = document.querySelectorAll("#timer button");

let seconds = 0;

let interval;

function updateTimer() {

    seconds++;

    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");

    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");

    const secs = String(seconds % 60).padStart(2, "0");

    timerDisplay.textContent = `${hrs}:${mins}:${secs}`;

}

timerButtons[0].addEventListener("click", function () {

    clearInterval(interval);

    interval = setInterval(updateTimer, 1000);

});

timerButtons[1].addEventListener("click", function () {

    clearInterval(interval);

});

timerButtons[2].addEventListener("click", function () {

    clearInterval(interval);

    seconds = 0;

    timerDisplay.textContent = "00:00:00";

});



// =======================
// Notes
// =======================

const noteBox = document.querySelector("#notes textarea");

const saveBtn = document.querySelector("#notes button");

noteBox.value = localStorage.getItem("note") || "";

saveBtn.addEventListener("click", function () {

    localStorage.setItem("note", noteBox.value);

    alert("Note Saved!");

});



// =======================
// Random Quotes
// =======================

const quotes = [

    "Believe in yourself.",

    "Consistency beats talent.",

    "Small progress is still progress.",

    "Never stop learning.",

    "Discipline creates freedom."

];

const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

console.log(randomQuote);



// =======================
// Dark Mode
// =======================

const body = document.body;

const darkBtn = document.createElement("button");

darkBtn.textContent = "🌙 Dark Mode";

document.querySelector("header").appendChild(darkBtn);

darkBtn.addEventListener("click", function () {

    body.classList.toggle("dark");

});