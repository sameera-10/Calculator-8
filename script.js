let expression = document.getElementById("expression");
let result = document.getElementById("result");

function append(val) {
  expression.innerText += val;
  calculateLive();
}

function clearAll() {
  expression.innerText = "";
  result.innerText = "";
}

function backspace() {
  expression.innerText = expression.innerText.slice(0, -1);
  calculateLive();
}

function calculateLive() {
  if (expression.innerText.trim() === "") {
    result.innerText = "";
    return;
  }
  try {
    let exp = expression.innerText.replace(/%/g, "/100");
    let res = eval(exp);
    result.innerText = isNaN(res) ? "" : res;
  } catch {
    result.innerText = "";
  }
}

function finalResult() {
  try {
    let exp = expression.innerText.replace(/%/g, "/100");
    expression.innerText = eval(exp);
    result.innerText = "";
  } catch {
    expression.innerText = "Error";
    result.innerText = "";
  }
}

/* Keyboard support */
document.addEventListener("keydown", (e) => {
  if ((e.key >= '0' && e.key <= '9') || "+-*/.%".includes(e.key)) {
    append(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    finalResult();
  } else if (e.key === "Backspace") {
    backspace();
  } else if (e.key === "Escape") {
    clearAll();
  } else if (e.key === "^") {
    append("**");
  }
});