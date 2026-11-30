// Task no 1
let userInput = document.getElementById("userinput");
let saveBtn = document.getElementById("savebtn");
saveBtn.addEventListener("click", function () {
  const value = userInput.value;
  localStorage.setItem("UserInput", value);
});

// Task no 2
let showData = document.getElementById("showData");
showData.textContent = localStorage.getItem("UserInput");

// Task no 3
saveBtn.addEventListener("click", function () {
  let paraValue = userInput.value;
  showData.textContent = paraValue;
});

// Task no 4

let reomveBtn = document.getElementById("removeBtn");
reomveBtn.addEventListener("click", function () {
  localStorage.clear();
  showData.textContent = "";
});

// Task no 5
const darkBtn = document.getElementById("darkBtn");

if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark-Mode");
}

darkBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-Mode");
});
const isDark = document.body.classList.contains("dark-mode");

localStorage.setItem("darkMode", isDark);
