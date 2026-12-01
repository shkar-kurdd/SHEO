// SHEO DEMO PAYMENT SYSTEM
// This is a demonstration only. No real payments are processed.

const params = new URLSearchParams(window.location.search);

const packageName = params.get("package") || "Premium Package";
const packagePrice = params.get("price") || "0.00";

let currentUser = null;
let selectedMethod = null;

const $ = (id) => document.getElementById(id);

$("packageName").textContent = packageName;
$("packagePrice").textContent = "$" + packagePrice;

function showStep(stepId) {
  document.querySelectorAll(".step").forEach(step => {
    step.classList.add("hidden");
  });

  $(stepId).classList.remove("hidden");
  $("message").textContent = "";
}

function showMessage(message) {
  $("message").textContent = message;
}

$("showLogin").addEventListener("click", () => {
  showStep("loginStep");
});

$("showRegister").addEventListener("click", () => {
  showStep("registerStep");
});

// REGISTER
$("registerForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = $("registerName").value.trim();
  const email = $("registerEmail").value.trim().toLowerCase();
  const password = $("registerPassword").value;

  if (!name || !email || password.length < 4) {
    showMessage("Please complete all fields correctly.");
    return;
  }

  const accounts = JSON.parse(
    sessionStorage.getItem("sheoDemoAccounts") || "{}"
  );

  if (accounts[email]) {
    showMessage("This email already has a demo account. Please login.");
    return;
  }

  // Demo-only storage. Never use a real password here.
  accounts[email] = { name, password };

  sessionStorage.setItem("sheoDemoAccounts", JSON.stringify(accounts));

  currentUser = { name, email };

  openPaymentMethods();
});

// LOGIN
$("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const email = $("loginEmail").value.trim().toLowerCase();
  const password = $("loginPassword").value;

  const accounts = JSON.parse(
    sessionStorage.getItem("sheoDemoAccounts") || "{}"
  );

  const account = accounts[email];

  if (!account || account.password !== password) {
    showMessage("Incorrect email or password. Try registering first.");
    return;
  }

  currentUser = { name: account.name, email };

  openPaymentMethods();
});

// PAYMENT METHODS
function openPaymentMethods() {
  $("welcomeUser").textContent = "Welcome, " + currentUser.name;
  showStep("methodsStep");
}

document.querySelectorAll(".method-button").forEach(button => {
  button.addEventListener("click", () => {
    selectedMethod = button.dataset.method;
    openCheckout();
  });
});

// CHECKOUT
function openCheckout() {
  $("checkoutUser").textContent = currentUser.name;
  $("checkoutPackage").textContent = packageName;
  $("checkoutMethod").textContent = selectedMethod;
  $("checkoutPrice").textContent = "$" + packagePrice;

  showStep("checkoutStep");
}

$("changeMethod").addEventListener("click", () => {
  showStep("methodsStep");
});

$("payNow").addEventListener("click", () => {
  if (!currentUser || !selectedMethod) {
    showMessage("Please complete the previous steps.");
    return;
  }

  const receiptNumber =
    "SHEO-" + Date.now().toString().slice(-9);

  const now = new Date();

  $("receiptNumber").textContent = receiptNumber;
  $("receiptName").textContent = currentUser.name;
  $("receiptPackage").textContent = packageName;
  $("receiptMethod").textContent = selectedMethod;
  $("receiptPrice").textContent = "$" + packagePrice;
  $("receiptDate").textContent = now.toLocaleString();

  showStep("successStep");
});

// PRINT RECEIPT
$("printReceipt").addEventListener("click", () => {
  window.print();
});
