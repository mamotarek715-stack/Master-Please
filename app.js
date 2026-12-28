
const addressInput = document.getElementById("address");
const openButton = document.getElementById("openBtn");
const hint = document.getElementById("hint");

function openAddress() {
  const raw = addressInput.value.trim();

  if (!raw) {
    hint.textContent = "اكتب كلمة بحث أو عنوان موقع أولاً.";
    addressInput.focus();
    return;
  }

  let destination;

  if (/^https?:\/\//i.test(raw)) {
    try {
      destination = new URL(raw);

      if (!destination.hostname.includes(".")) {
        throw new Error("Invalid address");
      }
    } catch {
      hint.textContent = "عنوان الموقع غير صحيح. راجعه وحاول مرة أخرى.";
      return;
    }
  } else if (/^[\w-]+(\.[\w-]+)+(:\d+)?(\/.*)?$/i.test(raw)) {
    destination = new URL("https://" + raw);
  } else {
    destination = new URL("https://duckduckgo.com/");
    destination.searchParams.set("q", raw);
  }

  hint.textContent = "جارٍ فتح الصفحة...";
  const newTab = window.open(destination.href, "_blank", "noopener,noreferrer");

  if (!newTab) {
    hint.textContent = "المتصفح منع فتح نافذة جديدة. اسمح بفتح النوافذ للموقع أو استخدم اختصارًا مباشرًا.";
  }
}

openButton.addEventListener("click", openAddress);

addressInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    openAddress();
  }
});

