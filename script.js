// ===== DOM Elements =====
const passwordInput = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthDisplay = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const copyButton = document.getElementById("copy-btn");
const strengthBar = document.querySelector(".strength-bar");
const strengthLabel = document.getElementById("strength-label");
const entropyValue = document.getElementById("entropyValue");
const commonWarning = document.getElementById("commonWarning");
const customPasswordInput = document.getElementById("customPassword");
const customPasswordFeedback = document.getElementById("customPasswordFeedback");

const previouslyGenerated = new Set();
const commonPasswords = ["123456", "password", "123456789", "qwerty", "abc123", "111111", "123123", "iloveyou"];

// ===== Update Length Display =====
lengthSlider.addEventListener("input", () => {
  lengthDisplay.textContent = lengthSlider.value;
});

// ===== Copy Password =====
copyButton.addEventListener("click", () => {
  const password = passwordInput.value;
  if (!password) return;
  navigator.clipboard.writeText(password).then(() => {
    copyButton.classList.replace("fa-copy", "fa-check");
    copyButton.style.color = "#48bb78";
    setTimeout(() => {
      copyButton.classList.replace("fa-check", "fa-copy");
      copyButton.style.color = "#000";
    }, 1500);
  });
});

// ===== Generate Password Based on Selected Options =====
function generatePassword() {
  const length = parseInt(lengthSlider.value);
  const useUppercase = uppercaseCheckbox.checked;
  const useLowercase = lowercaseCheckbox.checked;
  const useNumbers = numbersCheckbox.checked;
  const useSymbols = symbolsCheckbox.checked;

  let charset = "";
  if (useUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (useLowercase) charset += "abcdefghijklmnopqrstuvwxyz";
  if (useNumbers) charset += "0123456789";
  if (useSymbols) charset += "!@#$%^&*()-_=+[]{}|;:,.<>?/";

  if (!charset) {
    alert("Please select at least one character type.");
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }

  passwordInput.value = password;

  updateEntropy(password);
  updateStrengthMeter(password);
  checkCommonPassword(password);
}

// ===== Entropy Calculation =====
function updateEntropy(password) {
  let charsetSize = 0;
  if (/[a-z]/.test(password)) charsetSize += 26;
  if (/[A-Z]/.test(password)) charsetSize += 26;
  if (/[0-9]/.test(password)) charsetSize += 10;
  if (/[^a-zA-Z0-9]/.test(password)) charsetSize += 32;

  const entropy = password.length * Math.log2(charsetSize || 1);
  entropyValue.textContent = entropy.toFixed(2);
}

// ===== Strength Meter =====
function updateStrengthMeter(password) {
  const result = zxcvbn(password);
  const score = result.score;

  const levels = ["Weak", "Weak", "Medium", "Medium", "Strong"];
  const colors = ["#e53e3e", "#e53e3e", "#f6ad55", "#f6ad55", "#38a169"];

  strengthLabel.textContent = levels[score];
  strengthBar.style.width = `${(score + 1) * 20}%`;
  strengthBar.style.backgroundColor = colors[score];
}

// ===== Check for Common Passwords =====
function checkCommonPassword(password) {
  if (
    commonPasswords.includes(password.toLowerCase()) ||
    commonPasswords.some(p => password.toLowerCase().includes(p))
  ) {
    commonWarning.textContent = "⚠️ This password is too common!";
  } else {
    commonWarning.textContent = "";
  }
}

// ===== Reuse Checker =====
function checkUserPassword() {
  const input = customPasswordInput.value.trim();

  if (input === "") {
    customPasswordFeedback.innerText = "Please enter a password to check.";
    customPasswordFeedback.style.color = "#dc3545";
    return;
  }

  updateEntropy(input);

  if (previouslyGenerated.has(input) || commonPasswords.includes(input)) {
    customPasswordFeedback.innerText = "⚠️ This password has already been used or is too common!";
    customPasswordFeedback.style.color = "#dc3545";
  } else {
    customPasswordFeedback.innerText = "✅ This password is unique.";
    customPasswordFeedback.style.color = "#28a745";
    previouslyGenerated.add(input);
  }
}

// ===== Event Listener for Generate Button =====
document.getElementById("generate-btn").addEventListener("click", generatePassword);

// ===== Auto-generate on Page Load =====
window.addEventListener("DOMContentLoaded", generatePassword);
