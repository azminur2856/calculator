let currentInput = "0";
let equation = "";
let history = [];
let isNewCalc = false;
let isEditMode = false;
let selectedIndices = new Set();

const mainDisplay = document.getElementById("main-display");
const equationDisplay = document.getElementById("equation-display");
const historyList = document.getElementById("history-list");

function updateUI() {
  mainDisplay.innerText = currentInput;
  equationDisplay.innerText = equation;
}

function appendNumber(num) {
  if (isNewCalc) {
    currentInput = num;
    equation = "";
    isNewCalc = false;
  } else {
    if (currentInput === "0") currentInput = num;
    else currentInput += num;
  }
  updateUI();
}

function appendOperator(op) {
  isNewCalc = false;
  const lastChar = currentInput.slice(-1);
  if (["+", "-", "*", "/"].includes(lastChar)) return;
  currentInput += op;
  updateUI();
}

function deleteLast() {
  if (isNewCalc) {
    equation = "";
    isNewCalc = false;
  }
  currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
  updateUI();
}

function calculate() {
  try {
    let expression = currentInput.replace(/×/g, "*").replace(/÷/g, "/");
    let result = eval(expression);
    equation = currentInput;
    const resStr = result.toString();
    history.unshift({ eq: equation, res: resStr });
    currentInput = resStr;
    isNewCalc = true;
    updateUI();
    renderHistory();
  } catch {
    mainDisplay.innerText = "Error";
  }
}

// HISTORY FUNCTIONS
function toggleHistory() {
  document.getElementById("history-sidebar").classList.toggle("active");
}

function toggleEditMode() {
  isEditMode = !isEditMode;
  document.getElementById("edit-btn").innerText = isEditMode ? "Done" : "Edit";
  document.getElementById("history-footer").style.display = isEditMode
    ? "flex"
    : "none";
  selectedIndices.clear();
  renderHistory();
  updateDeleteButton();
}

function handleItemClick(index) {
  if (!isEditMode) return;
  selectedIndices.has(index)
    ? selectedIndices.delete(index)
    : selectedIndices.add(index);
  renderHistory();
  updateDeleteButton();
}

function updateDeleteButton() {
  const btn = document.getElementById("delete-selected-btn");
  btn.innerText =
    selectedIndices.size > 0 ? `Delete (${selectedIndices.size})` : "Clear All";
}

function deleteSelected() {
  if (selectedIndices.size === 0) history = [];
  else history = history.filter((_, i) => !selectedIndices.has(i));
  selectedIndices.clear();
  if (history.length === 0 && isEditMode) toggleEditMode();
  renderHistory();
  updateDeleteButton();
}

function renderHistory() {
  historyList.innerHTML = history
    .map(
      (item, i) => `
        <div class="history-item ${
          isEditMode ? "editing" : ""
        }" onclick="handleItemClick(${i})">
            <div class="checkbox ${
              selectedIndices.has(i) ? "selected" : ""
            }"></div>
            <div style="flex-grow:1; text-align:right;">
                <div style="color:#888; font-size:14px">${item.eq}</div>
                <div style="font-size:22px">${item.res}</div>
            </div>
        </div>`
    )
    .join("");
}

function clearAll() {
  currentInput = "0";
  equation = "";
  isNewCalc = false;
  updateUI();
}

// Fix for iOS Safari double-tap to zoom
let lastTouchEnd = 0;
document.addEventListener(
  "touchend",
  function (event) {
    const now = new Date().getTime();
    if (now - lastTouchEnd <= 300) {
      event.preventDefault(); // Prevents the zoom
      // Manually trigger click so the button still works
      event.target.click();
    }
    lastTouchEnd = now;
  },
  false
);
