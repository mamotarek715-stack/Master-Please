
const addressInput = document.getElementById("address");
const openButton = document.getElementById("openBtn");
const hint = document.getElementById("hint");

function openDestination() {
  const raw = addressInput.value.trim();

  if (!raw) {
    hint.textContent = "اكتب كلمة للبحث أو عنوان موقع أولاً.";
    addressInput.focus();
    return;
  }

  let destination;

  if (/^https?:\/\//i.test(raw)) {
    destination = raw;
  } else if (/^(localhost|[\w-]+(\.[\w-]+)+)(:\d+)?([/?#].*)?$/i.test(raw)) {
    destination = "https://" + raw;
  } else {
    destination = "https://duckduckgo.com/?q=" + encodeURIComponent(raw);
  }

  try {
    const url = new URL(destination);
    window.open(url.href, "_blank", "noopener,noreferrer");
    hint.textContent = "تم طلب فتح الموقع.";
  } catch {
    hint.textContent = "العنوان غير صالح.";
  }
}

openButton.addEventListener("click", openDestination);

addressInput.addEventListener("keydown", event => {
  if (event.key === "Enter") openDestination();
});
