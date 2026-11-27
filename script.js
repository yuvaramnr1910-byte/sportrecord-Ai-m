const records = {
  "100m": { men: ["9.58 seconds", "Usain Bolt", "Jamaica", "2009"], women: ["10.49 seconds", "Florence Griffith-Joyner", "USA", "1988"], unit: "time" },
  "200m": { men: ["19.19 seconds", "Usain Bolt", "Jamaica", "2009"], women: ["21.34 seconds", "Florence Griffith-Joyner", "USA", "1988"], unit: "time" },
  "400m": { men: ["43.03 seconds", "Wayde van Niekerk", "South Africa", "2016"], women: ["47.60 seconds", "Marita Koch", "East Germany", "1985"], unit: "time" },
  "800m": { men: ["1:40.91", "David Rudisha", "Kenya", "2012"], women: ["1:53.28", "Jarmila Kratochvílová", "Czechoslovakia", "1983"], unit: "time" },
  "1500m": { men: ["3:26.00", "Hicham El Guerrouj", "Morocco", "1998"], women: ["3:48.68", "Faith Kipyegon", "Kenya", "2023"], unit: "time" },
  "3000m": { men: ["7:17.55", "Jakob Ingebrigtsen", "Norway", "2024"], women: ["8:06.11", "Wang Junxia", "China", "1993"], unit: "time" },
  "5000m": { men: ["12:35.36", "Joshua Cheptegei", "Uganda", "2020"], women: ["13:58.06", "Beatrice Chebet", "Kenya", "2023"], unit: "time" },
  "Shot Put": { men: ["23.56 m", "Ryan Crouser", "USA", "2023"], women: ["22.63 m", "Natalya Lisovskaya", "Soviet Union", "1987"], unit: "distance" },
  "Discus Throw": { men: ["75.56 m", "Mykolas Alekna", "Lithuania", "2024"], women: ["76.80 m", "Gabriele Reinsch", "East Germany", "1988"], unit: "distance" },
  "Pole Vault": { men: ["6.31 m", "Armand Duplantis", "Sweden", "2025"], women: ["5.06 m", "Yelena Isinbayeva", "Russia", "2009"], unit: "distance" },
  "Javelin Throw": { men: ["98.48 m", "Jan Železný", "Czech Republic", "1996"], women: ["72.28 m", "Barbora Špotáková", "Czech Republic", "2008"], unit: "distance" },
  "4×100 Relay": { men: ["36.84 seconds", "Jamaica team", "Jamaica", "2012"], women: ["40.82 seconds", "USA team", "USA", "2012"], unit: "time" },
  "4×400 Relay": { men: ["2:54.29", "USA team", "USA", "1993"], women: ["3:15.17", "Soviet Union team", "Soviet Union", "1988"], unit: "time" },
  "Long Jump": { men: ["8.95 m", "Mike Powell", "USA", "1991"], women: ["7.52 m", "Galina Chistyakova", "Soviet Union", "1988"], unit: "distance" },
  "High Jump": { men: ["2.45 m", "Javier Sotomayor", "Cuba", "1993"], women: ["2.10 m", "Yaroslava Mahuchikh", "Ukraine", "2024"], unit: "distance" },
  "Hurdles": { men: ["12.75 seconds (110m)", "Aries Merritt", "USA", "2012"], women: ["12.12 seconds (100m)", "Kendra Harrison", "USA", "2016"], unit: "time" }
};

let gender = "";
let eventName = "";

function chooseGender(g) {
  gender = g;
  document.getElementById("genderStep").classList.add("hidden");
  document.getElementById("eventStep").classList.remove("hidden");
}

const eventSelect = document.getElementById("event");
eventSelect.addEventListener("change", function() {
  const v = eventSelect.value;
  const wrap = document.getElementById("subWrap");
  const sub = document.getElementById("subEvent");

  wrap.classList.add("hidden");
  sub.innerHTML = "";

  if (v === "Swimming") {
    wrap.classList.remove("hidden");
    const swimList = ["50m Freestyle", "100m Freestyle", "200m Freestyle", "400m Freestyle", "800m Freestyle", "1500m Freestyle", "Backstroke", "Breaststroke", "Butterfly", "Individual Medley"];
    sub.innerHTML = swimList.map(function(x) { return "<option>" + x + "</option>"; }).join("");
  }

  if (v === "Hurdles") {
    wrap.classList.remove("hidden");
    const hurdleList = ["110m Hurdles (men)", "100m Hurdles (women)", "400m Hurdles"];
    sub.innerHTML = hurdleList.map(function(x) { return "<option>" + x + "</option>"; }).join("");
  }
});

function showRecord() {
  eventName = eventSelect.value;
  if (!eventName) {
    alert("Please select an event.");
    return;
  }

  const data = records[eventName];
  const sub = document.getElementById("subEvent").value;
  const recordOutput = document.getElementById("recordOutput");

  if (eventName === "Swimming") {
    recordOutput.innerHTML = "<h2>" + sub + "</h2><p class='warning'>Swimming record details have not been added to this version. The correct record depends on stroke, distance and 25m or 50m pool. No record holder or time is guessed.</p>";
  } else {
    const r = data[gender];
    const title = gender === "men" ? "MEN'S" : "WOMEN'S";
    recordOutput.innerHTML =
      "<h2>" + eventName + "</h2>" +
      "<div class='stat'><small>" + title + " WORLD RECORD</small><div class='record'>" + r[0] + "</div></div>" +
      "<div class='stat'><small>RECORD HOLDER</small><b>" + r[1] + "</b></div>" +
      "<div class='stat'><small>COUNTRY</small><b>" + r[2] + "</b></div>" +
      "<div class='stat'><small>YEAR</small><b>" + r[3] + "</b></div>";
  }

  document.getElementById("eventStep").classList.add("hidden");
  document.getElementById("resultStep").classList.remove("hidden");
}

function showTraining() {
  const current = document.getElementById("current").value.trim();
  const isDistance = records[eventName] && records[eventName].unit === "distance";

  const tips = isDistance ? [
    "Practise the correct event technique with a qualified coach.",
    "Build strength gradually with age-appropriate supervised exercises.",
    "Work on approach, balance and controlled execution.",
    "Record measured attempts and track progress each week.",
    "Warm up before practice and allow recovery between hard sessions."
  ] : [
    "Build a consistent easy-training base before adding speed work.",
    "Practise event-specific technique and pacing with a qualified coach.",
    "Add short, controlled speed sessions only when ready.",
    "Track your timing under similar conditions each week.",
    "Warm up, cool down, sleep well and schedule recovery days."
  ];

  const currentHtml = current ? "<div class='stat'><small>YOUR CURRENT RESULT</small><b>" + current + "</b></div>" : "";
  const listHtml = tips.map(function(t) { return "<li>" + t + "</li>"; }).join("");

  document.getElementById("trainingOutput").innerHTML =
    "<h2>Your improvement plan</h2>" +
    currentHtml +
    "<ol class='tips'>" + listHtml + "</ol>" +
    "<div class='warning'><b>Important:</b> A world record is an elite benchmark, not an immediate personal target. First aim to improve your own result safely in small steps. Training should match your age, fitness and experience. Do not train through pain.</div>";
}

function restart() {
  gender = "";
  eventName = "";
  eventSelect.value = "";
  document.getElementById("current").value = "";
  document.getElementById("resultStep").classList.add("hidden");
  document.getElementById("eventStep").classList.add("hidden");
  document.getElementById("genderStep").classList.remove("hidden");
  document.getElementById("trainingOutput").innerHTML = "";
}
