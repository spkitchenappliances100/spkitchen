// SP KITCHEN contact configuration
// WhatsApp number is configured for India: 91 + 8343831516
const WHATSAPP_NUMBER = "918343831516";
document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

document.querySelectorAll("[data-interest]").forEach(link => link.addEventListener("click", () => {
  document.querySelector('select[name="interest"]').value = link.dataset.interest;
}));

document.getElementById("enquiry").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    "Hello SP KITCHEN, I have an enquiry.",
    "Name: " + form.get("name"),
    "Phone: " + form.get("phone"),
    "Requirement: " + form.get("interest"),
    "Message: " + (form.get("message") || "Please contact me."),
    "Service location: Bardhaman, West Bengal"
  ].join("\n");
  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener");
});
