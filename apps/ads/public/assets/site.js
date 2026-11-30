const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
      menuButton.focus();
    }
  });
}

const query = new URLSearchParams(window.location.search);
const serviceSelect = document.querySelector('select[name="service"]');
if (serviceSelect && query.has("service")) {
  const requested = query.get("service");
  if ([...serviceSelect.options].some((option) => option.value === requested)) {
    serviceSelect.value = requested;
  }
}

const quoteForm = document.querySelector("#quote-form");
const feedback = document.querySelector("#form-feedback");
if (quoteForm?.hasAttribute("data-static-quote-form") && feedback) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!quoteForm.reportValidity()) return;

    const values = new FormData(quoteForm);
    const serviceLabel = serviceSelect?.selectedOptions[0]?.textContent || "Compliance enquiry";
    const lines = [
      `Name: ${values.get("name")}`,
      `Company: ${values.get("company")}`,
      `Email: ${values.get("email")}`,
      `Phone: ${values.get("phone") || "Not provided"}`,
      `Country: ${values.get("country") || "Not provided"}`,
      `Service: ${serviceLabel}`,
      `Product or activity: ${values.get("product") || "Not provided"}`,
      `Test reports: ${values.get("reports") || "Not provided"}`,
      `Target launch date: ${values.get("launch") || "Not provided"}`,
      "",
      "Enquiry details:",
      String(values.get("message") || "").trim(),
    ];
    const subject = encodeURIComponent(`BILACERT quotation request — ${serviceLabel}`);
    const body = encodeURIComponent(lines.join("\n"));
    feedback.textContent = "Your email app will open with a draft. Review the details and send it from your email account.";
    window.location.href = `mailto:info@bilacert.co.za?subject=${subject}&body=${body}`;
  });
}
