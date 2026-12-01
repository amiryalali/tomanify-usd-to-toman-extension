# Tomanify — Real-Time USD to Toman Chrome Extension

[English](#english) | [فارسی](#persian)

---

<a id="english"></a>

## English

**Tomanify** is a lightweight **Manifest V3** Chrome extension that detects USD prices on web pages in real time and displays instant **Toman** equivalents in a clean dark-mode badge alongside prices. Built for fast browsing on shopping stores, AI tool pricing pages, and international websites.

### Key Features

* **Instant USD-to-Toman Conversion**: Automatically scans page prices (`$20`, `$1,299.99`, `US$ 49`, `20 USD`, and split `.a-price` elements) and renders formatted Toman badges.
* **Live Sync Without Reload**: Changing the USD exchange rate or toggling the extension on/off updates open tabs immediately via `chrome.storage.local`.
* **Quick Calculator**: Built-in USD-to-Toman calculator inside the popup for fast manual checks.
* **Dynamic Page Support**: Uses a `MutationObserver` to detect newly loaded or scrolled content on modern web apps.
* **Minimal Dark UI**: High-contrast dark popup and emerald-accented price badges designed to stay legible without cluttering the page.

### Project Structure

```text
tomanify-usd-to-toman-extension/
├── manifest.json   # Chrome Extension Manifest V3 configuration
├── popup.html      # Dark-mode popup interface
├── popup.js        # Rate storage, quick calculator, and live sync logic
├── content.js      # Price detection, badge injection, and DOM observer
├── .gitignore      # Ignored system and archive files
└── README.md       # Documentation (EN / FA)
```

### Installation (Load Unpacked in Chrome)

1. **Clone or download the repository**:
   ```bash
   git clone https://github.com/amiryalali/tomanify-usd-to-toman-extension.git
   cd tomanify-usd-to-toman-extension
   ```

2. **Open Chrome Extensions**:
   * Navigate to `chrome://extensions` in Google Chrome (or a Chromium-based browser).
   * Enable **Developer mode** in the top-right corner.

3. **Load the extension**:
   * Click **Load unpacked**.
   * Select the `tomanify-usd-to-toman-extension` folder.

4. **Configure your exchange rate**:
   * Click the **Tomanify** icon in the toolbar.
   * Enter your desired rate for `1 USD` in Toman and test amounts with the quick calculator.

### How It Works

* **`manifest.json`**: Declares Manifest V3, `storage` permission, popup UI (`popup.html`), and `content.js` injected at `document_idle` across HTTP/HTTPS pages.
* **`popup.html` & `popup.js`**: Persists `rate` and `enabled` settings in `chrome.storage.local`, previews formatted Toman values, and provides a quick conversion input.
* **`content.js`**: Walks visible text nodes (skipping scripts, styles, inputs, code blocks, and media/iframe containers), matches USD patterns, injects `.tomanify-badge` elements, and re-scans when DOM mutations occur.

### Privacy & Permissions

* **No External Tracking or Servers**: Exchange rates are entered manually and stored locally in `chrome.storage.local`.
* **`storage` Permission**: Required solely to save your exchange rate and on/off state across browser sessions.

---

<div dir="rtl">

<a id="persian"></a>

## فارسی

**Tomanify** یک اکستنشن سبک مبتنی بر **Manifest V3** برای مرورگر کروم است که قیمت‌های دلاری را به‌صورت بلادرنگ در صفحات وب تشخیص می‌دهد و معادل **تومانی** آن‌ها را در قالب بج‌های تیره و خوانا کنار قیمت‌ها نمایش می‌دهد. این ابزار برای بررسی سریع قیمت در فروشگاه‌های خارجی، صفحات تعرفه ابزارهای هوش مصنوعی و سایت‌های بین‌المللی طراحی شده است.

### قابلیت‌های اصلی

* **تبدیل آنی دلار به تومان**: قیمت‌های صفحه (مانند `$20`، `$1,299.99`، `US$ 49`، `20 USD` و ساختار قیمت‌های چندبخشی `.a-price`) را شناسایی و بج تومانی تولید می‌کند.
* **همگام‌سازی زنده بدون نیاز به رفرش**: با تغییر نرخ دلار یا روشن/خاموش کردن اکستنشن، تب‌های باز از طریق `chrome.storage.local` فوراً به‌روزرسانی می‌شوند.
* **ماشین‌حساب سریع**: تبدیل سریع مبلغ دلاری به تومان مستقیماً داخل پنجره پاپ‌آپ.
* **پشتیبانی از صفحات داینامیک**: با استفاده از `MutationObserver` قیمت‌های بارگذاری‌شده هنگام اسکرول یا تغییر محتوای صفحه را نیز پوشش می‌دهد.
* **ظاهر دارک مینیمال**: پاپ‌آپ تیره با کنتراست بالا و بج‌های سبز زمردی بدون شلوغ کردن ظاهر صفحه.

### ساختار پروژه

<div dir="ltr">

```text
tomanify-usd-to-toman-extension/
├── manifest.json   # Chrome Extension Manifest V3 configuration
├── popup.html      # Dark-mode popup interface
├── popup.js        # Rate storage, quick calculator, and live sync logic
├── content.js      # Price detection, badge injection, and DOM observer
├── .gitignore      # Ignored system and archive files
└── README.md       # Documentation (EN / FA)
```

</div>

### روش نصب در کروم (Load Unpacked)

1. **دریافت مخزن یا قرار دادن فایل‌ها در یک پوشه**:

<div dir="ltr">

```bash
git clone https://github.com/amiryalali/tomanify-usd-to-toman-extension.git
cd tomanify-usd-to-toman-extension
```

</div>

2. **ورود به بخش اکستنشن‌های کروم**:
   * در مرورگر کروم (یا مرورگرهای مبتنی بر Chromium) وارد آدرس `chrome://extensions` شوید.
   * گزینه **Developer mode** را در گوشه بالا سمت راست روشن کنید.

3. **بارگذاری اکستنشن**:
   * روی دکمه **Load unpacked** کلیک کنید.
   * پوشه پروژه را انتخاب کنید.

4. **تنظیم نرخ دلار**:
   * روی آیکون **Tomanify** در نوار ابزار کلیک کنید.
   * نرخ مدنظر هر ۱ دلار به تومان را وارد کنید و در صورت نیاز از ماشین‌حساب سریع استفاده کنید.

### نحوه عملکرد

* **`manifest.json`**: ساختار Manifest V3، دسترسی `storage`، پنجره پاپ‌آپ (`popup.html`) و تزریق `content.js` پس از بارگذاری صفحه (`document_idle`) را تعریف می‌کند.
* **`popup.html` و `popup.js`**: نرخ دلار و وضعیت فعال بودن را در `chrome.storage.local` ذخیره می‌کند، پیش‌نمایش نرخ را نمایش می‌دهد و ماشین‌حساب سریع را مدیریت می‌کند.
* **`content.js`**: گره‌های متنی صفحه را پیمایش می‌کند (با نادیده گرفتن تگ‌هایی مثل `script`، `style`، `input`، `code` و `iframe`)، الگوهای دلاری را استخراج می‌کند، بج‌های `.tomanify-badge` را کنار آن‌ها قرار می‌دهد و تغییرات جدید DOM را رصد می‌کند.

### حریم خصوصی و دسترسی‌ها

* **بدون ارسال داده به سرور خارجی**: نرخ ارز به‌صورت دستی وارد شده و به‌صورت محلی در `chrome.storage.local` نگهداری می‌شود.
* **دسترسی `storage`**: صرفاً برای ذخیره نرخ تنظیم‌شده و وضعیت روشن/خاموش اکستنشن استفاده می‌شود.

</div>