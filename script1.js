const passwordEl = document.getElementById("password");
const strengthEl = document.getElementById("strength");
const entropyEl = document.getElementById("entropy");
const historyList = document.getElementById("history-list");

document.getElementById("generate").addEventListener("click", generatePassword);
document.getElementById("copy").addEventListener("click", copyPassword);
document.getElementById("save").addEventListener("click", saveToHistory);
document.getElementById("length").addEventListener("input", (e) => {
  document.getElementById("length-value").textContent = e.target.value;
});
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const icon = document.querySelector("#theme-toggle img");
  icon.src = document.body.classList.contains("dark")
    ? "https://img.icons8.com/ios-filled/24/sun--v1.png"
    : "https://img.icons8.com/ios-filled/24/moon-symbol.png";
});

function generatePassword() {
  const length = parseInt(document.getElementById("length").value);
  const platform = document.getElementById("platform").value;
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
  let password = "";

  while (password.length < length) {
    const char = charset.charAt(Math.floor(Math.random() * charset.length));
    password += char;
  }

  passwordEl.value = password;

  const entropy = calculateEntropy(password);
  entropyEl.textContent = entropy.toFixed(2);

  const strength = evaluateStrength(entropy);
  strengthEl.textContent = strength.label;
  document.getElementById("strength-meter").value = strength.value;
}

function copyPassword() {
  passwordEl.select();
  document.execCommand("copy");
  alert("Password copied to clipboard!");
}

function saveToHistory() {
  const platform = document.getElementById("platform").value;
  const password = passwordEl.value;
  const entropy = entropyEl.textContent;

  if (!password) return;

  const li = document.createElement("li");
  li.textContent = `${platform}: ${password} (Entropy: ${entropy} bits)`;
  historyList.appendChild(li);
}

function calculateEntropy(pw) {
  let poolSize = 0;
  if (/[a-z]/.test(pw)) poolSize += 26;
  if (/[A-Z]/.test(pw)) poolSize += 26;
  if (/[0-9]/.test(pw)) poolSize += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) poolSize += 32;
  return pw.length * Math.log2(poolSize || 1);
}

function evaluateStrength(entropy) {
  if (entropy < 40) return { label: "Weak", value: 30 };
  if (entropy < 60) return { label: "Medium", value: 60 };
  return { label: "Strong", value: 100 };
}