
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
      hint.textContent = "عنوان الموقع غير صحيح.";
      return;
    }
  } else if (/^[\w-]+(\.[\w-]+)+(:\d+)?(\/.*)?$/i.test(raw)) {
    destination = new URL("https://" + raw);
  } else {
    destination = new URL("https://duckduckgo.com/");
    destination.searchParams.set("q", raw);
  }

  window.location.href = destination.href;
}

openButton.addEventListener("click", openAddress);

addressInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") openAddress();
});

