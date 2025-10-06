const screen = document.querySelector(".mainScreen");
const mainScreen = document.querySelector(".fullScreen");
const iconsContainer = document.querySelector(".icons");
const icons = document.querySelectorAll(".icon");
const timeEl = document.querySelector(".time");
const dateEl = document.querySelector(".date");
const batteryIcon = document.querySelector(".battery i");
const volumeIcon = document.querySelector(".volume i");
const wifiIcon = document.querySelector(".wifi i");
let toolTip = document.getElementById("toolTip");
const contextMenu = document.querySelector(".context-menu");
const weatherBox = document.querySelector(".weathers");
const tempEl = document.querySelector(".we-text p:first-child");
const conditionEl = weatherBox.querySelector(".we-text p:last-child");
const iconEl = weatherBox.querySelector("img");
const weatherCard = document.querySelector(".weather-card");
const cardTemp = weatherCard.querySelector(".temp");
const weatherCardCondition = weatherCard.querySelector(".condition");
const weatherCardIcon = weatherCard.querySelector(".weather-icon");
const weatherCardLocation = weatherCard.querySelector(".location");
const dateTimeEl = document.querySelector(".date-time");
const calendarPopup = document.querySelector(".calendar-popup");
const calendarHeader = document.getElementById("calendar-month-year");
const calendarGrid = document.querySelector(".calendar-grid");
const calcWindow = document.getElementById("calculator");
const calcClose = document.getElementById("calcClose");
const calcDisplay = document.getElementById("calcDisplay");
const calcButtons = document.querySelectorAll("button");
const calcTitleBar = calcWindow.querySelector(".title-bar");
const notesIcon = [...icons].find(
  (i) => i.querySelector("p").textContent === "Notes"
);
const notepad = document.querySelector(".notepadWindow");
const noteCloseBtn = notepad.querySelector(".noteCloseBtn");
const noteArea = notepad.querySelector(".noteArea");
const terminalIcon = document.querySelector('.icon img[alt=""]');
const terminalWindow = document.querySelector(".terminal");
const terminalCloseBtn = document.querySelector(".terminal .close-btn");
const terminalBody = document.querySelector(".terminal-body");
const contextItems = document.querySelectorAll(".context-menu .menu-item");
const startBtn = document.querySelector(".start-btn");
const startMenu = document.querySelector(".startMenu");
const powerBtn = document.querySelector(".power");
const systemLife = document.querySelector(".systemLife");
const systemSlide = document.querySelector(".systemSlide");
const batteryPercent = document.getElementById("batteryPercent");
const brightnessSlider = document.querySelector(".brightnessSlider");
const instaApp = document.querySelector(".instagramApp");
const instCloseBtn = instaApp.querySelector(".closeBtn");
const instHeader = instaApp.querySelector(".appHeader");

const API_KEY = "80876b35e2724401a8d45929250310";

function IconsDragging() {
  let currentIcon = null;
  let offsetX, offsetY;

  const cellWidth = 102;
  const cellHeight = 85;

  icons.forEach((icon, index) => {
    const col = Math.floor(index / 6);
    const row = index % 6;
    icon.style.left = col * cellWidth + "px";
    icon.style.top = row * cellHeight + "px";

    // Enable dragging
    icon.addEventListener("mousedown", (e) => {
      currentIcon = icon;
      offsetX = e.clientX - icon.getBoundingClientRect().left;
      offsetY = e.clientY - icon.getBoundingClientRect().top;

      icon.style.zIndex = 1000;

      function onMouseMove(ev) {
        if (currentIcon) {
          currentIcon.style.left = ev.pageX - offsetX + "px";
          currentIcon.style.top = ev.pageY - offsetY + "px";
        }
      }
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener(
        "mouseup",
        (ev) => {
          document.removeEventListener("mousemove", onMouseMove);

          // Snap to nearest grid
          let snapX = Math.round((ev.pageX - offsetX) / cellWidth) * cellWidth;
          let snapY =
            Math.round((ev.pageY - offsetY) / cellHeight) * cellHeight;

          // prevent outside screen
          snapX = Math.max(0, Math.min(snapX, screen.clientWidth - cellWidth));
          snapY = Math.max(
            0,
            Math.min(snapY, screen.clientHeight - cellHeight)
          );

          currentIcon.style.left = snapX + "px";
          currentIcon.style.top = snapY + "px";

          currentIcon.style.zIndex = "";
          currentIcon = null;
        },
        { once: true }
      );
    });
  });
}

function updateDateTime() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let amPm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  minutes = minutes < 10 ? "0" + minutes : minutes;

  const formattedTime = `${hours}:${minutes} ${amPm}`;
  timeEl.textContent = formattedTime;

  // Format date (DD-MM-YYYY)
  let day = String(now.getDate()).padStart(2, "0");
  let month = String(now.getMonth() + 1).padStart(2, "0");
  let year = now.getFullYear();
  const formattedDate = `${day}-${month}-${year}`;
  dateEl.textContent = formattedDate;
}

function fullCalendar() {
  dateTimeEl.addEventListener("click", () => {
    calendarPopup.style.display =
      calendarPopup.style.display === "block" ? "none" : "block";
    generateCalendar();
  });

  function generateCalendar() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const today = now.getDate();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    calendarHeader.textContent = `${monthNames[month]} ${year}`;

    calendarGrid.innerHTML = "";

    // Add weekday labels
    for (let d = 0; d < 7; d++) {
      const dayLabel = document.createElement("div");
      dayLabel.textContent = dayNames[d];
      dayLabel.style.fontWeight = "bold";
      dayLabel.style.color = "#ccc";
      calendarGrid.appendChild(dayLabel);
    }

    //   Empty slots before 1st day
    for (let i = 0; i < firstDay; i++) {
      const empty = document.createElement("div");
      calendarGrid.appendChild(empty);
    }

    // Fill dates with weekday labels
    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(year, month, d);
      const weekday = dayNames[dateObj.getDay()];

      const dayCell = document.createElement("div");
      dayCell.textContent = `${weekday} ${d}`;
      if (d === today) dayCell.classList.add("today");
      calendarGrid.appendChild(dayCell);
    }
  }
}

function BVWTTip() {
  let tooltipTimer = null;

  navigator.getBattery().then((battery) => {
    function updateBattery() {
      let level = Math.round(battery.level * 100);
      let charging = battery.charging;
      batteryPercent.textContent = `${level}`;

      if (charging) {
        batteryIcon.className = "ri-battery-charge-fill";
      } else if (level >= 90) {
        batteryIcon.className = "ri-battery-fill";
      } else if (level >= 20) {
        batteryIcon.className = "ri-battery-low-line";
      } else {
        batteryIcon.className = " ri-battery-line";
      }
      document
        .querySelector(".battery")
        .setAttribute(
          "data-info",
          `Battery: ${level}% ${charging ? "(Charging)" : ""}`
        );
    }
    updateBattery();

    battery.addEventListener("levelchange", updateBattery);
    battery.addEventListener("chargingchange", updateBattery);
  });

  document.querySelector(".volumeSlider").addEventListener("input", (e) => {
    console.log("Volume:", e.target.value);
  });
  document.querySelector(".brightnessSlider").addEventListener("input", (e) => {
    console.log("Brightness:", e.target.value);
  });

  let volume = 70;
  function updateVolume() {
    if (volume === 0) volumeIcon.className = "ri-volume-mute-line";
    else if (volume <= 80) volumeIcon.className = "ri-volume-down-line";
    else volumeIcon.className = "ri-volume-up-line";

    document
      .querySelector(".volume")
      .setAttribute("data-info", `Volume: ${volume}%`);
  }
  updateVolume();

  function updateWifi() {
    if (navigator.onLine) {
      wifiIcon.className = "ri-wifi-line";
      document
        .querySelector(".wifi")
        .setAttribute("data-info", "WiFi Connected");
    } else {
      wifiIcon.className = "ri-wifi-off-line";
      document
        .querySelector(".wifi")
        .setAttribute("data-info", "No Connection");
    }
  }
  updateWifi();
  window.addEventListener("online", updateWifi);
  window.addEventListener("offline", updateWifi);

  // toolTip hover
  document.querySelectorAll(".systemLife span").forEach((icon) => {
    icon.addEventListener("mouseenter", () => {
      console.log("Enterd");

      tooltipTimer = setTimeout(() => {
        toolTip.innerText = icon.getAttribute("data-info");
        toolTip.classList.add("show");

        let rect = icon.getBoundingClientRect();
        toolTip.style.right = window.innerWidth - rect.right + 10 + "px";
      }, 1000);
    });

    icon.addEventListener("mouseleave", () => {
      clearTimeout(tooltipTimer);
      toolTip.classList.remove("show");
    });
  });

  //
  systemLife.addEventListener("click", (e) => {
    e.stopPropagation();
    systemSlide.classList.toggle("show");
  });

  document.addEventListener("click", (e) => {
    if (!systemSlide.contains(e.target) && !systemLife.contains(e.target)) {
      systemSlide.classList.remove("show");
    }
  });

  document.querySelectorAll(".tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      tile.classList.toggle("active");

      const name = tile.querySelector("p").innerText.trim();
      if (tile.classList.contains("active")) {
        console.log(`${name} turned ON`);
      } else {
        console.log(`${name} turned OFF`);
      }
    });
  });

  brightnessSlider.addEventListener("input", (e) => {
    const brightnessValue = e.target.value;
    const normalized = brightnessValue / 100; // convert to 0–1
    mainScreen.style.filter = `brightness(${normalized + 0.3})`; // keep some minimum brightness
    console.log("Brightness:", brightnessValue);
  });
}

function wallpaperPersonalize() {
  const wallpapers = [
    "wallpaper/wallpaper-1-abstract-autumn-beauty.jpg",
    "wallpaper/wallpaper-2-morskie-oko.jpg",
    "wallpaper/wallpaper-3-painting-mountain.jpg",
    "wallpaper/wallpaper-4-lone-tree.jpg",
    "wallpaper/wallpaper-5-vibrant-autumn-maple.jpg",
    "wallpaper/wallpaper-6-dreamy-rainbow.jpg",
    "wallpaper/wallpaper-7-luxurious-villa-with.jpg",
    "wallpaper/wallpaper-8-fresh-green-leaf-up-close.jpg",
    "wallpaper/wallpaper-9-photorealistic-tree-with.jpg",
    "wallpaper/wallpaper-10-hot-air-balloon.jpg",
    "wallpaper/wallpaper-11-top-view-paper-autumn.jpg",
    "wallpaper/wallpaper-12-landscape-with.jpg",
    "wallpaper/wallpaper-13-windows.jpg",
    "wallpaper/wallpaper-14-girlJapan.jpg",
    "wallpaper/wallpaper-15.jpg",
    "wallpaper/wallpaper-16.jpg",
    "wallpaper/wallpaper-17.jpg",
    "wallpaper/wallpaper-18.jpg",
    "wallpaper/wallpaper-19.jpg",
    "wallpaper/wallpaper-20.jpg",
    "wallpaper/wallpaper-21.png",
    "wallpaper/wallpaper-22.jpeg",
    "wallpaper/wallpaper-23.jpg",
  ];
  document.addEventListener("contextmenu", (e) => {
    e.preventDefault();

    contextMenu.style.top = e.pageY + "px";
    contextMenu.style.left = e.pageX + "px";
    contextMenu.style.display = "block";
  });

  document.addEventListener("click", () => {
    contextMenu.style.display = "none";
  });

  contextMenu.addEventListener("click", (e) => {
    let item = e.target.closest("li");
    if (!item) return;

    let text = item.textContent.trim();

    if (text.includes("Personalize change")) {
      const random = Math.floor(Math.random() * wallpapers.length);
      screen.style.backgroundImage = `url("${wallpapers[random]}")`;
    }
    contextMenu.style.display = "none";
  });
}

function weatherFun() {
  function setCardBackground(condition) {
    if (condition.includes("Rain"))
      weatherCard.style.background = "rgba(0,0,50,0.4)";
    else if (condition.includes("Cloud"))
      weatherCard.style.background = "rgba(80,80,80,0.3)";
    else if (condition.includes("Sunny") || condition.includes("Clear"))
      weatherCard.style.background = "rgba(255,200,0,0.3)";
    else weatherCard.style.background = "rgba(255,255,255,0.15)";
  }
  function getWeather(lat, lon) {
    fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${lat},${lon}&aqi=no`
    )
      .then((res) => res.json())
      .then((data) => {
        const temp = data.current.temp_c;
        const condition = data.current.condition.text;
        const icon = "https:" + data.current.condition.icon;
        const location = data.location.name;

        tempEl.textContent = `${temp}°C`;
        conditionEl.textContent = condition;
        iconEl.src = icon;

        cardTemp.textContent = `${temp}°C`;
        weatherCardCondition.textContent = condition;
        weatherCardIcon.src = icon;
        weatherCardLocation.textContent = location;

        setCardBackground(condition);
      })
      .catch((err) => {
        console.log("Weather fetch error:", err);
        conditionEl.textContent = "Unavailable";
      });
  }

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        getWeather(lat, lon);
      },
      (err) => {
        console.log("Location error:", err);
        conditionEl.textContent = "Location blocked";
      }
    );
  } else {
    conditionEl.textContent = "No GPS";
  }
}

function fullCalculator() {
  document.querySelectorAll(".icon").forEach((icon) => {
    icon.addEventListener("dblclick", () => {
      if (icon.querySelector("p").innerText === "Calculator")
        calcWindow.classList.remove("hidden");
    });
  });

  calcClose.addEventListener("click", () => {
    calcWindow.classList.add("hidden");
  });

  let expression = "";
  let resultShown = false;

  function updateDisplay() {
    calcDisplay.innerText = expression || "0";
  }

  function calculateResult() {
    try {
      let evalResult = eval(expression);
      calcDisplay.innerText = evalResult;
      expression = evalResult.toString();
      resultShown = true;
    } catch {
      calcDisplay.innerText = "Error";
      expression = "";
    }
  }

  calcButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.innerText.trim();

      if (!isNaN(value)) {
        if (resultShown) {
          expression = "";
          resultShown = false;
        }
        expression += value;
      } else if (value === "AC") {
        expression = "";
      } else if (value === "+/-") {
        // Flip sign of last number
        let match = expression.match(/(-?\d+\.?\d*)$/);
        if (match) {
          let num = parseFloat(match[1]) * -1;
          expression = expression.slice(0, -match[1].length) + num;
        }
      } else if (value === "%") {
        let match = expression.match(/(\d+\.?\d*)$/);
        if (match) {
          let num = parseFloat(match[1]) / 100;
          expression = expression.slice(0, -match[1].length) + num;
        }
      } else if (value === ".") {
        expression += ".";
      } else if (["+", "-", "x", "÷"].includes(value)) {
        if (resultShown) resultShown = false;
        expression += value === "x" ? "*" : value === "÷" ? "/" : value;
      } else if (value === "=") {
        calculateResult();
        return;
      }
      updateDisplay();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (calcWindow.classList.contains("hidden")) return; // only works when calculator open

    const key = e.key;

    // Allow numbers and basic operators
    if (!isNaN(key)) {
      if (resultShown) {
        expression = "";
        resultShown = false;
      }
      expression += key;
    } else if (["+", "-", "*", "/"].includes(key)) {
      if (resultShown) resultShown = false;
      expression += key;
    } else if (key.toLowerCase() === "x") {
      expression += "*";
    } else if (key === "Enter" || key === "=") {
      calculateResult();
      return;
    } else if (key === "Backspace") {
      expression = expression.slice(0, -1);
    } else if (key === "Escape") {
      expression = "";
    } else if (key === ".") {
      expression += ".";
    }
    else if (key === "%") {
    let match = expression.match(/(\d+\.?\d*)$/);
    if (match) {
      let num = parseFloat(match[1]) / 100;
      expression = expression.slice(0, -match[1].length) + num;
    }
  }
    updateDisplay();
  });

  let dragOffsetX = 0,
    dragOffsetY = 0;
  let isDragging = false;

  calcTitleBar.addEventListener("mousedown", (e) => {
    isDragging = true;

    dragOffsetX = e.clientX - calcWindow.getBoundingClientRect().left;
    dragOffsetY = e.clientY - calcWindow.getBoundingClientRect().top;
    calcWindow.style.zIndex = 13;

    function onMouseMove(ev) {
      if (isDragging) {
        calcWindow.style.left = ev.pageX - dragOffsetX + "px";
        calcWindow.style.top = ev.pageY - dragOffsetY + "px";
      }
    }

    function onMouseUp() {
      isDragging = false;
      calcWindow.style.zIndex = 12;
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    }
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  });
}

function fullNotes() {
  notesIcon.addEventListener("dblclick", () => {
    notepad.classList.remove("hidden");
  });

  noteCloseBtn.addEventListener("click", () => {
    notepad.classList.add("hidden");
  });
  const titleBar = notepad.querySelector(".titleBar");
  let isDragging = false,
    offsetX = 0,
    offsetY = 0;
  titleBar.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - notepad.offsetLeft;
    offsetY = e.clientY - notepad.offsetTop;
    notepad.style.zIndex = 1000; // bring front
  });
  document.addEventListener("mousemove", (e) => {
    if (isDragging) {
      notepad.style.left = e.clientX - offsetX + "px";
      notepad.style.top = e.clientY - offsetY + "px";
    }
  });
  document.addEventListener("mouseup", () => {
    isDragging = false;
  });
  const NOTE_KEY = "user_notepad_content";

  window.addEventListener("load", () => {
    const saved = localStorage.getItem(NOTE_KEY);
    if (saved !== null) {
      noteArea.value = saved;
    }
  });

  // Save whenever user types
  noteArea.addEventListener("input", () => {
    localStorage.setItem(NOTE_KEY, noteArea.value);
  });
}

function fullTerminal() {
  function openTerminal() {
    terminalWindow.classList.remove("hidden", "hide");
    setTimeout(() => terminalWindow.classList.add("show"), 10);

    terminalBody.innerHTML = "";
    addNewLine();
  }

  function closeTerminal() {
    terminalWindow.classList.remove("show");
    terminalWindow.classList.add("hide");

    // after animation ends, mark as hidden (for clean state)
    setTimeout(() => {
      if (terminalWindow.classList.contains("hide")) {
        terminalWindow.classList.add("hidden");
      }
    }, 300); // matches transition duration
  }

  document.querySelectorAll(".icon").forEach((icon) => {
    icon.addEventListener("dblclick", () => {
      if (icon.querySelector("p").innerText === "Terminal") {
        openTerminal();
      }
    });
  });

  contextItems.forEach((item) => {
    if (item.innerText.includes("Open in Terminal")) {
      item.addEventListener("click", () => {
        openTerminal();
        contextMenu.style.display = "none"; // hide context menu
      });
    }
  });

  terminalCloseBtn.addEventListener("click", () => {
    closeTerminal();
  });
  // --- Make terminal draggable like a real window ---
  let isDragging = false;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let terminalInputLine = null;

  const header = terminalWindow.querySelector(".terminal-header");
  header.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const rect = terminalWindow.getBoundingClientRect();
    // ensure the terminal can be positioned using left/top
    const pos = getComputedStyle(terminalWindow).position;
    if (pos !== "absolute" && pos !== "fixed") {
      terminalWindow.style.position = "absolute";
      terminalWindow.style.left = rect.left + "px";
      terminalWindow.style.top = rect.top + "px";
    }
    dragOffsetX = e.clientX - rect.left;
    dragOffsetY = e.clientY - rect.top;
    isDragging = true;

    terminalWindow.style.zIndex = 13;

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);

    // stop text selection while dragging
    document.body.style.userSelect = "none";
  });

  function onMouseMove(e) {
    if (!isDragging) return;
    terminalWindow.style.left = e.clientX - dragOffsetX + "px";
    terminalWindow.style.top = e.clientY - dragOffsetY + "px";
  }

  function onMouseUp() {
    if (!isDragging) return;
    isDragging = false;

    // restore z-index (empty -> back to stylesheet default)
    terminalWindow.style.zIndex = "";

    // remove handlers we added
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);

    // restore text selection
    document.body.style.userSelect = "";
  }

  function addNewLine() {
    const newLine = document.createElement("div");
    newLine.classList.add("input-line");
    newLine.innerHTML = `<span>C:\\Users\\You&gt;</span> <input type="text" class="terminal-input" autofocus />`;
    terminalBody.appendChild(newLine);
    terminalBody.scrollTop = terminalBody.scrollHeight;

    terminalInputLine = newLine.querySelector(".terminal-input");
    terminalInputLine.focus();

    terminalInputLine.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        handleCommand(terminalInputLine.value.trim());
        terminalInputLine.disabled = true;
      }
    });
  }

  function handleCommand(cmd) {
    const output = document.createElement("pre");
    output.style.margin = "4px 0";
    output.style.whiteSpace = "pre-wrap";

    switch (cmd.toLowerCase()) {
      case "help":
        output.textContent =
          "Supported commands:\nhelp - show this list\nclear - clear the terminal\necho [text] - print text\nabout - info about this terminal\nexit - close terminal";
        terminalBody.appendChild(output);
        break;

      case "clear":
        terminalBody.innerHTML = "";
        addNewLine();
        return;

      case "about":
        output.textContent =
          "Windows-like Terminal Simulation v1.0\nCreated by Sudhanshu 💻";
        terminalBody.appendChild(output);
        break;

      case "exit":
        closeTerminal();
        return;

      default:
        if (cmd.startsWith("echo ")) {
          output.textContent = cmd.slice(5);
        } else if (cmd !== "") {
          output.textContent = `'${cmd}' is not recognized as an internal or external command.`;
        }
        terminalBody.appendChild(output);
    }

    addNewLine();
  }
} // help, clear, echo[print], about, exit

function instagram() {
  // pending
  icons.forEach((icon) => {
    icon.addEventListener("dblclick", () => {
      if (icon.querySelector("p").innerText === "Instagram") {
        instaApp.classList.remove("hidden");
      }
    });
  });

  instCloseBtn.addEventListener("click", () => {
    instaApp.classList.add("hidden");
  });

  let isDragging = false,
    offsetX = 0,
    offsetY = 0;
  instHeader.addEventListener("mousedown", (e) => {
    isDragging = true;
    offsetX = e.clientX - instaApp.offsetLeft;
    offsetY = e.clientY - instaApp.offsetTop;
    instaApp.style.zIndex = 1000; // bring front
  });
  document.addEventListener("mousemove", (e) => {
    if (isDragging) {
      instaApp.style.left = e.clientX - offsetX + "px";
      instaApp.style.top = e.clientY - offsetY + "px";
    }
  });
  document.addEventListener("mouseup", () => {
    isDragging = false;
  });
}

function enableResize(app) {
  const resizer = document.createElement("div");
  resizer.classList.add("resizer");
  app.appendChild(resizer);

  resizer.style.position = "absolute";
  resizer.style.width = "12px";
  resizer.style.height = "12px";
  resizer.style.right = "0";
  resizer.style.bottom = "0";
  resizer.style.cursor = "nwse-resize";

  let isResizing = false;

  resizer.addEventListener("mousedown", (e) => {
    e.preventDefault();
    isResizing = true;
    app.classList.add("resizing");
  });

  document.addEventListener("mousemove", (e) => {
    if (!isResizing) return;
    app.style.width = e.clientX - app.offsetLeft + "px";
    app.style.height = e.clientY - app.offsetTop + "px";
  });

  document.addEventListener("mouseup", () => {
    isResizing = false;
    app.classList.remove("resizing");
  });
}

enableResize(instaApp);

function FullStartMenu() {
  startBtn.addEventListener("click", (e) => {
    startMenu.classList.toggle("active");
    e.stopPropagation();
  });

  // close when clicking outside
  document.addEventListener("click", (e) => {
    if (!startMenu.contains(e.target) && !startBtn.contains(e.target)) {
      startMenu.classList.remove("active");
    }
  });
  powerBtn.addEventListener("click", () => {
    alert("Power options coming soon..."); // placeholder
  });
}

function fullBrowser() {
  icons.forEach((icon) => {
    icon.addEventListener("dblclick", () => {
      const appName = icon.querySelector("p").innerText.trim();

      if (appName === "Sudh Browser") openMacBrowser();
    });
  });

  function openMacBrowser() {
    if (document.querySelector(".browser-window")) return;

    const browser = document.createElement("div");
    browser.classList.add("browser-window");
    browser.innerHTML = `
  <div class="topbar">
      <div class="mac-btn red"></div>
      <div class="mac-btn yellow"></div>
      <div class="mac-btn green"></div>
      <p>Sudh Browser</p>
    </div>
    <div class="browser-content">
      <div class="address-bar">
                  <img src="icons/sudhBrowser.png" alt="" />
        <input type="text" placeholder="Search or enter URL..." />
        <button>Go</button>
      </div>
      <div class="web-view">
        <h3>Welcome to Sudh Browser 🌐</h3>
        <p>Type anything above to search using SudhBing.</p>
      </div>
    </div>
    `;
    screen.appendChild(browser);

    setTimeout(() => browser.classList.add("active"), 10);

    browser.querySelector(".mac-btn.red").addEventListener("click", () => {
      browser.classList.add("closing");
      setTimeout(() => browser.remove(), 400);
    });
    const toolBar = browser.querySelector(".topbar");
    let isDragging = false,
      offsetX = 0,
      offsetY = 0;
    toolBar.addEventListener("mousedown", (e) => {
      isDragging = true;
      offsetX = e.clientX - browser.offsetLeft;
      offsetY = e.clientY - browser.offsetTop;
      browser.style.zIndex = 1000; // bring front
    });
    document.addEventListener("mousemove", (e) => {
      if (isDragging) {
        browser.style.left = e.clientX - offsetX + "px";
        browser.style.top = e.clientY - offsetY + "px";
      }
    });
    document.addEventListener("mouseup", () => {
      isDragging = false;
    });

    // Handle search
    const input = browser.querySelector(".address-bar input");
    const button = browser.querySelector(".address-bar button");
    const webView = browser.querySelector(".web-view");

    const search = () => {
      const query = input.value.trim();
      if (!query) return;
      let url = query;

      // If it's not a valid URL, treat it as a search term
      if (!/^https?:\/\//i.test(query)) {
        url = `https://bing.com/?q=${encodeURIComponent(query)}`;
      }

      // Simulate page loading
      webView.innerHTML = `
      <p style="font-size:0.9rem; color:#333;">Loading <b>${query}</b>...</p>
      <iframe src="${url}" sandbox="allow-same-origin allow-scripts allow-popups" referrerpolicy="no-referrer"></iframe>
    `;
    };

    button.addEventListener("click", search);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") search();
    });
  }
}

weatherFun();

fullCalendar();
fullCalculator();
fullNotes();
fullTerminal();
FullStartMenu();
instagram();
fullBrowser();

setInterval(() => {
  updateDateTime();
}, 1000);

IconsDragging();
BVWTTip();
wallpaperPersonalize();

/**icons */
// Volume mute: <i class="ri-volume-mute-line"></i>
// volume 1 - 80: <i class="ri-volume-down-line"></i>
// volume 81 - 100: <i class="ri-volume-up-line"></i>
// <iframe src="https://en.wikipedia.org/wiki/Main_Page" title="Sudh Browser"></iframe>
