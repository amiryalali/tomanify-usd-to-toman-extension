const DEFAULT_RATE = 90000;

const toggleEnabled = document.getElementById("toggleEnabled");
const rateInput = document.getElementById("rateInput");
const ratePreview = document.getElementById("ratePreview");
const usdQuick = document.getElementById("usdQuick");
const quickResult = document.getElementById("quickResult");

function formatToman(amount) {
  return Math.round(amount).toLocaleString("fa-IR") + " تومان";
}

function updateUI(rate) {
  ratePreview.textContent =
    rate > 0 ? `هر ۱ دلار محاسبه می‌شود با: ${formatToman(rate)}` : "لطفاً نرخ معتبر وارد کنید";
  const usd = parseFloat(usdQuick.value);
  if (!isNaN(usd) && usd > 0 && rate > 0) {
    quickResult.textContent = formatToman(usd * rate);
  } else {
    quickResult.textContent = "۰ تومان";
  }
}

chrome.storage.local.get({ enabled: true, rate: DEFAULT_RATE }, (data) => {
  toggleEnabled.checked = data.enabled;
  rateInput.value = data.rate;
  updateUI(data.rate);
});

toggleEnabled.addEventListener("change", () => {
  chrome.storage.local.set({ enabled: toggleEnabled.checked });
});

rateInput.addEventListener("input", () => {
  const rate = parseFloat(rateInput.value);
  updateUI(rate);
  if (!isNaN(rate) && rate >= 1000) {
    chrome.storage.local.set({ rate });
  }
});

usdQuick.addEventListener("input", () => {
  updateUI(parseFloat(rateInput.value) || DEFAULT_RATE);
});