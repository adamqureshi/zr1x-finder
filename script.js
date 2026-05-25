const CONTACT_EMAIL = "contact@zr1xfinder.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/adamqureshi/";

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-mail-form]").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = form.dataset.formTitle || "ZR1X lead";
    const data = new FormData(form);
    const lines = [];

    for (const [key, value] of data.entries()) {
      const cleanValue = String(value).trim();
      if (cleanValue) lines.push(`${key}: ${cleanValue}`);
    }

    const subject = encodeURIComponent(`${title} — ZR1X Finder`);
    const body = encodeURIComponent([
      "New ZR1X lead from the website.",
      "",
      ...lines,
      "",
      "Reply to this person directly and verify details before making any introduction."
    ].join("\n"));

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    const status = form.querySelector(".form-status");

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      if (status) {
        status.textContent = "Details copied. Your email app should open now. If it does not, message Adam on LinkedIn.";
      }
    } catch (error) {
      if (status) {
        status.textContent = "Your email app should open now. If it does not, message Adam on LinkedIn.";
      }
    }

    window.location.href = mailto;
  });
});

const linkedinButton = document.createElement("a");
linkedinButton.href = LINKEDIN_URL;
linkedinButton.target = "_blank";
linkedinButton.rel = "noopener";
linkedinButton.textContent = "LinkedIn fallback";
linkedinButton.className = "visually-hidden";
document.body.appendChild(linkedinButton);
