// ===============================
// SELECTORS
// ===============================
const selectMenu = document.querySelectorAll("select");
const timeBox = document.querySelector(".time");
const setAlarmBtn = document.querySelector(".alarm-btn");
const content = document.querySelector(".content");
const container = document.querySelector(".container");

// ===============================
// VARIABLES
// ===============================
let alarmTime = "";
let alarmState = "noset";
let isRinging = false;

const ringtone = new Audio("./files/ringtone.mp3");

// ===============================
// CREATE OPTIONS
// ===============================
for (let i = 23; i >= 0; i--) {
  const hour = String(i).padStart(2, "0");
  selectMenu[0].insertAdjacentHTML("beforeend", `<option>${hour}</option>`);
}

for (let i = 59; i >= 0; i--) {
  const min = String(i).padStart(2, "0");
  selectMenu[1].insertAdjacentHTML("beforeend", `<option>${min}</option>`);
}

// ===============================
// DIGITAL CLOCK
// ===============================
setInterval(() => {
  const date = new Date();
  const h = String(date.getHours()).padStart(2, "0");
  const m = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");

  timeBox.innerText = `${h}:${m}:${s}`;

  // Trigger Alarm
  if (alarmState === "set" && alarmTime === `${h}:${m}` && !isRinging) {
    startAlarm();
  }
}, 1000);

// ===============================
// BUTTON CLICK
// ===============================
setAlarmBtn.addEventListener("click", () => {
  if (alarmState === "noset") {
    alarmTime = `${selectMenu[0].value}:${selectMenu[1].value}`;

    if (alarmTime.includes("Hour") || alarmTime.includes("Minute")) {
      return alert("Please select a valid time");
    }

    alarmState = "set";
    content.classList.add("disable");
    setAlarmBtn.innerText = "Clear Alarm";
  } else {
    stopAlarm();
  }
});

// ===============================
// FUNCTIONS
// ===============================
function startAlarm() {
  isRinging = true;
  ringtone.loop = true;
  ringtone.play();

  container.classList.add("ringing");
  timeBox.classList.add("ring");
  setAlarmBtn.innerText = "Stop Alarm";
}

function stopAlarm() {
  ringtone.pause();
  ringtone.currentTime = 0;

  alarmState = "noset";
  isRinging = false;
  alarmTime = "";

  content.classList.remove("disable");
  container.classList.remove("ringing");
  timeBox.classList.remove("ring");
  setAlarmBtn.innerText = "Set Alarm";
}
