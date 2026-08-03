const contactButton = document.querySelector("[data-contact]");
const contactLabel = document.querySelector("[data-contact-label]");

if (contactButton && contactLabel) {
  const defaultLabel = contactLabel.textContent;

  contactButton.addEventListener("click", () => {
    contactButton.classList.add("is-opening");
    contactLabel.textContent = "Открываю Telegram…";

    window.setTimeout(() => {
      contactButton.classList.remove("is-opening");
      contactLabel.textContent = defaultLabel;
    }, 1500);
  });
}
