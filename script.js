const MAX_CHARACTERS = 500;
const HISTORY_LIMIT = 10;
const STORAGE_KEYS = {
  state: "qr-generator-state-v1",
  history: "qr-generator-history-v1"
};

const state = {
  qrType: "url",
  size: "medium",
  foregroundColor: "#111827",
  backgroundColor: "#ffffff",
  theme: "light",
  lastInput: "",
  history: []
};

const elements = {};

function init() {
  cacheElements();
  bindEvents();
  loadPreferences();
  updateTypeVisibility();
  updateCharacterCounter();
  renderHistory();
  autoFocusInput();
  showToast("Welcome! Start by entering your data and generating a QR code.", "success");
}

function cacheElements() {
  elements.form = document.getElementById("qr-form");
  elements.typeSelect = document.getElementById("qr-type");
  elements.dataInput = document.getElementById("data-input");
  elements.messageBox = document.getElementById("form-message");
  elements.qrPreview = document.getElementById("qr-preview");
  elements.loadingOverlay = document.getElementById("loading-overlay");
  elements.sizeSelect = document.getElementById("size");
  elements.foregroundColor = document.getElementById("foreground-color");
  elements.backgroundColor = document.getElementById("background-color");
  elements.themeToggle = document.getElementById("theme-toggle");
  elements.charCounter = document.getElementById("char-counter");
  elements.helperText = document.getElementById("helper-text");
  elements.historySearch = document.getElementById("history-search");
  elements.historyList = document.getElementById("history-list");
  elements.generateBtn = document.getElementById("generate-btn");
  elements.clearBtn = document.getElementById("clear-btn");
  elements.downloadPngBtn = document.getElementById("download-png-btn");
  elements.downloadJpgBtn = document.getElementById("download-jpg-btn");
  elements.copyDataBtn = document.getElementById("copy-data-btn");
  elements.copyImageBtn = document.getElementById("copy-image-btn");
  elements.printBtn = document.getElementById("print-btn");
  elements.wifiFields = document.getElementById("wifi-fields");
  elements.smsFields = document.getElementById("sms-fields");
  elements.vcardFields = document.getElementById("vcard-fields");
  elements.wifiSsid = document.getElementById("wifi-ssid");
  elements.wifiPassword = document.getElementById("wifi-password");
  elements.wifiEncryption = document.getElementById("wifi-encryption");
  elements.smsPhone = document.getElementById("sms-phone");
  elements.smsBody = document.getElementById("sms-body");
  elements.vcardName = document.getElementById("vcard-name");
  elements.vcardPhone = document.getElementById("vcard-phone");
  elements.vcardEmail = document.getElementById("vcard-email");
  elements.vcardOrg = document.getElementById("vcard-org");
  elements.vcardNote = document.getElementById("vcard-note");
}

function bindEvents() {
  elements.form.addEventListener("submit", handleFormSubmit);
  elements.typeSelect.addEventListener("change", handleTypeChange);
  elements.dataInput.addEventListener("input", handleInputChange);
  elements.clearBtn.addEventListener("click", clearAll);
  elements.downloadPngBtn.addEventListener("click", () => downloadQr("png"));
  elements.downloadJpgBtn.addEventListener("click", () => downloadQr("jpg"));
  elements.copyDataBtn.addEventListener("click", copyActiveData);
  elements.copyImageBtn.addEventListener("click", copyQrImage);
  elements.printBtn.addEventListener("click", printQr);
  elements.themeToggle.addEventListener("click", toggleTheme);
  elements.sizeSelect.addEventListener("change", handlePreferenceChange);
  elements.foregroundColor.addEventListener("input", handlePreferenceChange);
  elements.backgroundColor.addEventListener("input", handlePreferenceChange);
  elements.historySearch.addEventListener("input", renderHistory);

  [elements.wifiSsid, elements.wifiPassword, elements.wifiEncryption, elements.smsPhone, elements.smsBody, elements.vcardName, elements.vcardPhone, elements.vcardEmail, elements.vcardOrg, elements.vcardNote].forEach((element) => {
    if (element) {
      element.addEventListener("input", handlePreferenceChange);
    }
  });
}

function handleFormSubmit(event) {
  event.preventDefault();
  generateQr();
}

function handleTypeChange() {
  state.qrType = elements.typeSelect.value;
  updateTypeVisibility();
  updateHelperText();
  savePreferences();
  autoFocusInput();
}

function handleInputChange() {
  state.lastInput = elements.dataInput.value;
  updateCharacterCounter();
  savePreferences();
}

function handlePreferenceChange() {
  syncStateFromFields();
  savePreferences();
}

function syncStateFromFields() {
  state.qrType = elements.typeSelect.value;
  state.size = elements.sizeSelect.value;
  state.foregroundColor = elements.foregroundColor.value;
  state.backgroundColor = elements.backgroundColor.value;
  state.theme = document.body.getAttribute("data-theme") || "light";
}

function updateTypeVisibility() {
  const type = state.qrType;
  elements.wifiFields.hidden = type !== "wifi";
  elements.smsFields.hidden = type !== "sms";
  elements.vcardFields.hidden = type !== "vcard";
  elements.dataInput.placeholder = getPlaceholderForType(type);
  elements.helperText.textContent = getHelperTextForType(type);
}

function updateHelperText() {
  elements.helperText.textContent = getHelperTextForType(state.qrType);
}

function getPlaceholderForType(type) {
  switch (type) {
    case "url":
      return "https://example.com";
    case "email":
      return "name@example.com";
    case "phone":
      return "+1 234 567 8900";
    case "sms":
      return "Use the phone + message fields below";
    case "wifi":
      return "Wi-Fi details will be built from the form fields";
    case "location":
      return "e.g. New York City or 40.7128,-74.0060";
    case "vcard":
      return "Contact details will be built from the form fields";
    default:
      return "Type your content here";
  }
}

function getHelperTextForType(type) {
  switch (type) {
    case "url":
      return "Enter a valid website URL such as https://example.com.";
    case "email":
      return "Enter a valid email address like name@example.com.";
    case "phone":
      return "Enter a phone number with country code if needed.";
    case "sms":
      return "Enter a phone number and the SMS body below.";
    case "wifi":
      return "Provide the Wi-Fi details to create credentials for scanning.";
    case "location":
      return "Enter a location name or latitude/longitude coordinates.";
    case "vcard":
      return "Fill in the contact fields to create a digital business card.";
    default:
      return "Enter a web address, text, or other supported value.";
  }
}

function updateCharacterCounter() {
  const count = elements.dataInput.value.length;
  elements.charCounter.textContent = `${count} / ${MAX_CHARACTERS}`;
  elements.charCounter.style.color = count > MAX_CHARACTERS ? "var(--danger)" : "var(--muted)";
}

function autoFocusInput() {
  const target = state.qrType === "wifi" ? elements.wifiSsid : state.qrType === "sms" ? elements.smsPhone : state.qrType === "vcard" ? elements.vcardName : elements.dataInput;
  target.focus();
}

function clearAll() {
  elements.form.reset();
  elements.dataInput.value = "";
  elements.qrPreview.innerHTML = "";
  elements.messageBox.textContent = "";
  elements.messageBox.className = "form-message";
  state.lastInput = "";
  state.qrType = "url";
  state.size = "medium";
  state.foregroundColor = "#111827";
  state.backgroundColor = "#ffffff";
  updateTypeVisibility();
  updateCharacterCounter();
  savePreferences();
  showToast("Inputs cleared.", "success");
}

function generateQr() {
  const payload = buildPayload();
  if (!payload.valid) {
    setMessage(payload.message, "error");
    showToast(payload.message, "error");
    return;
  }

  showLoading(true);

  window.setTimeout(() => {
    if (!window.QRCode) {
      showLoading(false);
      setMessage("QR library could not be loaded. Please refresh the page.", "error");
      showToast("QR library could not be loaded.", "error");
      return;
    }

    try {
      elements.qrPreview.innerHTML = "";
      const qrSize = getSizeValue(state.size);
      new window.QRCode(elements.qrPreview, {
        text: payload.value,
        width: qrSize,
        height: qrSize,
        colorDark: state.foregroundColor,
        colorLight: state.backgroundColor,
        correctLevel: window.QRCode.CorrectLevel.M
      });

      addToHistory(payload.value);
      setMessage("QR Generated Successfully", "success");
      showToast("QR Generated Successfully", "success");
      savePreferences();
    } catch (error) {
      setMessage("Unable to generate QR code. Please try again.", "error");
      showToast("Unable to generate QR code.", "error");
    } finally {
      showLoading(false);
    }
  }, 300);
}

function buildPayload() {
  const value = elements.dataInput.value.trim();
  const type = state.qrType;

  if (!value && type !== "wifi" && type !== "sms" && type !== "vcard") {
    return { valid: false, message: "Please enter some content first.", value: "" };
  }

  if (value.length > MAX_CHARACTERS) {
    return { valid: false, message: "Text is too long. Please reduce it below 500 characters.", value: "" };
  }

  switch (type) {
    case "url": {
      const normalized = /^https?:\/\//i.test(value) ? value : `https://${value}`;
      if (!isValidUrl(normalized)) {
        return { valid: false, message: "Please enter a valid URL.", value: "" };
      }
      return { valid: true, value: normalized };
    }
    case "email": {
      if (!isValidEmail(value)) {
        return { valid: false, message: "Please enter a valid email address.", value: "" };
      }
      return { valid: true, value };
    }
    case "phone": {
      if (!isValidPhone(value)) {
        return { valid: false, message: "Please enter a valid phone number.", value: "" };
      }
      return { valid: true, value };
    }
    case "sms": {
      const phone = elements.smsPhone.value.trim();
      const body = elements.smsBody.value.trim();
      if (!isValidPhone(phone)) {
        return { valid: false, message: "Please enter a valid phone number for SMS.", value: "" };
      }
      if (!body) {
        return { valid: false, message: "Please enter an SMS message body.", value: "" };
      }
      return { valid: true, value: `sms:${phone}?body=${encodeURIComponent(body)}` };
    }
    case "wifi": {
      const ssid = elements.wifiSsid.value.trim();
      const password = elements.wifiPassword.value.trim();
      const encryption = elements.wifiEncryption.value;
      if (!ssid) {
        return { valid: false, message: "Please enter the Wi-Fi network name.", value: "" };
      }
      return {
        valid: true,
        value: `WIFI:T:${encryption === "nopass" ? "nopass" : encryption};S:${ssid};P:${password || ""};H:${false};`
      };
    }
    case "location": {
      if (!value) {
        return { valid: false, message: "Please enter a location or coordinates.", value: "" };
      }
      return { valid: true, value: `https://www.google.com/maps?q=${encodeURIComponent(value)}` };
    }
    case "vcard": {
      const name = elements.vcardName.value.trim();
      const phone = elements.vcardPhone.value.trim();
      const email = elements.vcardEmail.value.trim();
      const organization = elements.vcardOrg.value.trim();
      const note = elements.vcardNote.value.trim();
      if (!name && !phone && !email) {
        return { valid: false, message: "Please fill at least one contact field.", value: "" };
      }
      const lines = ["BEGIN:VCARD", "VERSION:3.0"];
      if (name) lines.push(`FN:${name}`);
      if (phone) lines.push(`TEL:${phone}`);
      if (email) lines.push(`EMAIL:${email}`);
      if (organization) lines.push(`ORG:${organization}`);
      if (note) lines.push(`NOTE:${note}`);
      lines.push("END:VCARD");
      return { valid: true, value: lines.join("\n") };
    }
    default:
      return { valid: true, value };
  }
}

function addToHistory(payload) {
  const item = {
    id: Date.now().toString(),
    type: state.qrType,
    payload,
    label: formatTypeLabel(state.qrType),
    favorite: false,
    createdAt: new Date().toLocaleString()
  };

  state.history.unshift(item);
  state.history = state.history.slice(0, HISTORY_LIMIT);
  localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.history));
  renderHistory();
}

function renderHistory() {
  const query = elements.historySearch.value.trim().toLowerCase();
  const filtered = state.history.filter((item) => {
    return item.payload.toLowerCase().includes(query) || item.label.toLowerCase().includes(query);
  });

  if (!filtered.length) {
    elements.historyList.innerHTML = '<div class="history-item"><div class="history-main"><div class="history-text">No history yet. Generate a code to see it here.</div></div></div>';
    return;
  }

  elements.historyList.innerHTML = filtered
    .map((item) => {
      const shortPayload = item.payload.length > 40 ? `${item.payload.slice(0, 40)}...` : item.payload;
      return `
        <div class="history-item">
          <div class="history-main">
            <div class="history-type">${escapeHtml(item.label)}</div>
            <div class="history-text">${escapeHtml(shortPayload)}</div>
            <div class="helper-text">${escapeHtml(item.createdAt)}</div>
          </div>
          <div class="history-actions">
            <button class="icon-btn" type="button" data-action="favorite" data-id="${item.id}" aria-label="Favorite item">⭐</button>
            <button class="icon-btn" type="button" data-action="download" data-id="${item.id}" aria-label="Download item">⬇️</button>
            <button class="icon-btn" type="button" data-action="delete" data-id="${item.id}" aria-label="Delete item">🗑️</button>
          </div>
        </div>`;
    })
    .join("");

  elements.historyList.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", handleHistoryAction);
  });
}

function handleHistoryAction(event) {
  const button = event.currentTarget;
  const id = button.getAttribute("data-id");
  const action = button.getAttribute("data-action");
  const item = state.history.find((entry) => entry.id === id);

  if (!item) {
    return;
  }

  if (action === "delete") {
    state.history = state.history.filter((entry) => entry.id !== id);
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.history));
    renderHistory();
    showToast("History item removed.", "success");
  }

  if (action === "download") {
    elements.dataInput.value = item.payload;
    state.qrType = item.type;
    elements.typeSelect.value = item.type;
    updateTypeVisibility();
    updateCharacterCounter();
    savePreferences();
    generateQr();
  }

  if (action === "favorite") {
    item.favorite = !item.favorite;
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.history));
    renderHistory();
    showToast(item.favorite ? "Added to favorites." : "Removed from favorites.", "success");
  }
}

function savePreferences() {
  syncStateFromFields();
  const preferences = {
    qrType: state.qrType,
    size: state.size,
    foregroundColor: state.foregroundColor,
    backgroundColor: state.backgroundColor,
    theme: state.theme,
    lastInput: elements.dataInput.value,
    lastGeneratedPayload: elements.qrPreview.querySelector("canvas") ? elements.qrPreview.querySelector("canvas").outerHTML : ""
  };
  localStorage.setItem(STORAGE_KEYS.state, JSON.stringify(preferences));
}

function loadPreferences() {
  const storedState = localStorage.getItem(STORAGE_KEYS.state);
  const storedHistory = localStorage.getItem(STORAGE_KEYS.history);

  if (storedHistory) {
    try {
      state.history = JSON.parse(storedHistory);
    } catch (error) {
      state.history = [];
    }
  }

  if (!storedState) {
    return;
  }

  try {
    const parsed = JSON.parse(storedState);
    elements.typeSelect.value = parsed.qrType || "url";
    elements.sizeSelect.value = parsed.size || "medium";
    elements.foregroundColor.value = parsed.foregroundColor || "#111827";
    elements.backgroundColor.value = parsed.backgroundColor || "#ffffff";
    elements.dataInput.value = parsed.lastInput || "";
    state.lastInput = parsed.lastInput || "";
    state.qrType = parsed.qrType || "url";
    state.size = parsed.size || "medium";
    state.foregroundColor = parsed.foregroundColor || "#111827";
    state.backgroundColor = parsed.backgroundColor || "#ffffff";
    applyTheme(parsed.theme || "light");
  } catch (error) {
    console.error("Unable to read saved preferences", error);
  }
}

function applyTheme(theme) {
  document.body.setAttribute("data-theme", theme);
  state.theme = theme;
  const icon = elements.themeToggle.querySelector(".toggle-icon");
  const text = elements.themeToggle.querySelector(".toggle-text");
  if (theme === "dark") {
    icon.textContent = "☀️";
    text.textContent = "Light Mode";
  } else {
    icon.textContent = "🌙";
    text.textContent = "Dark Mode";
  }
}

function toggleTheme() {
  const nextTheme = document.body.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  savePreferences();
  showToast(`Switched to ${nextTheme} theme.`, "success");
}

function getSizeValue(size) {
  switch (size) {
    case "small":
      return 180;
    case "large":
      return 320;
    default:
      return 240;
  }
}

function setMessage(text, type) {
  elements.messageBox.textContent = text;
  elements.messageBox.className = `form-message ${type}`;
}

function showLoading(isLoading) {
  elements.loadingOverlay.hidden = !isLoading;
}

function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.getElementById("toast-stack").appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 2400);
}

function copyActiveData() {
  const payload = buildPayload();
  if (!payload.valid) {
    showToast(payload.message, "error");
    return;
  }

  navigator.clipboard.writeText(payload.value).then(() => {
    showToast("Copied", "success");
  }).catch(() => {
    showToast("Clipboard access was blocked.", "error");
  });
}

function copyQrImage() {
  const canvas = elements.qrPreview.querySelector("canvas");
  if (!canvas) {
    showToast("Generate a QR code first.", "error");
    return;
  }

  canvas.toBlob((blob) => {
    if (!blob || !navigator.clipboard || !window.ClipboardItem) {
      showToast("Copy to clipboard is not supported in this browser.", "error");
      return;
    }

    navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]).then(() => {
      showToast("QR image copied", "success");
    }).catch(() => {
      showToast("Image copy failed.", "error");
    });
  }, "image/png");
}

function downloadQr(format) {
  const canvas = elements.qrPreview.querySelector("canvas");
  if (!canvas) {
    showToast("Generate a QR code first.", "error");
    return;
  }

  let targetCanvas = canvas;
  let mimeType = "image/png";
  let fileName = "qrcode.png";

  if (format === "jpg") {
    targetCanvas = document.createElement("canvas");
    targetCanvas.width = canvas.width;
    targetCanvas.height = canvas.height;
    const context = targetCanvas.getContext("2d");
    context.fillStyle = state.backgroundColor;
    context.fillRect(0, 0, targetCanvas.width, targetCanvas.height);
    context.drawImage(canvas, 0, 0);
    mimeType = "image/jpeg";
    fileName = "qrcode.jpg";
  }

  const dataUrl = targetCanvas.toDataURL(mimeType, 0.95);
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = fileName;
  link.click();
  showToast(`Downloaded ${format.toUpperCase()}`, "success");
}

function printQr() {
  const canvas = elements.qrPreview.querySelector("canvas");
  if (!canvas) {
    showToast("Generate a QR code first.", "error");
    return;
  }

  const printWindow = window.open("", "_blank", "width=600,height=700");
  if (!printWindow) {
    showToast("Popup blocked while printing.", "error");
    return;
  }

  printWindow.document.write(`
    <html>
      <head>
        <title>Print QR Code</title>
        <style>
          body { font-family: Arial, sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; background: #fff; }
          .card { text-align: center; padding: 24px; border: 1px solid #ddd; border-radius: 16px; }
        </style>
      </head>
      <body>
        <div class="card">
          <h2>QR Code</h2>
          <img src="${canvas.toDataURL("image/png")}" alt="Generated QR code" />
        </div>
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
  showToast("Print dialog opened.", "success");
}

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value) {
  return /^\+?[0-9\s().-]{7,15}$/.test(value);
}

function formatTypeLabel(type) {
  switch (type) {
    case "url":
      return "URL";
    case "text":
      return "Text";
    case "email":
      return "Email";
    case "phone":
      return "Phone";
    case "sms":
      return "SMS";
    case "wifi":
      return "Wi-Fi";
    case "location":
      return "Location";
    case "vcard":
      return "vCard";
    default:
      return "QR";
  }
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

window.addEventListener("DOMContentLoaded", init);
