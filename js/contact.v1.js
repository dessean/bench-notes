(() => {
  "use strict";

  const form = document.getElementById("support-form");
  if (!form) return;

  const fields = [...form.querySelectorAll("input, textarea")];
  const status = document.getElementById("support-status");
  const checkedFields = new Set();

  function issue(field) {
    const value = field.value.trim();
    switch (field.id) {
      case "support-name":
        return /\p{L}/u.test(value) ? "" : "Enter a name with at least one letter.";
      case "support-email":
        return value && !field.validity.typeMismatch ? "" : "Enter an email address such as name@example.com.";
      case "support-address":
        return value.length >= 4 && /[\p{L}\p{N}]/u.test(value) ? "" : "Enter a street or postal address of at least four characters.";
      case "support-phone": {
        const digitCount = value.replace(/\D/g, "").length;
        const valid = /^\+?[\d\s().-]+$/.test(value) && digitCount >= 7 && digitCount <= 15;
        return valid ? "" : "Use 7 to 15 digits. You can include a country code, spaces, parentheses or dashes.";
      }
      case "support-question":
        return value.length >= 10 ? "" : "Describe the problem in at least 10 characters.";
      default:
        return "";
    }
  }

  function checkField(field) {
    const message = issue(field);
    const hint = document.getElementById(field.id + "-error");
    hint.textContent = message;
    hint.hidden = !message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
    checkedFields.add(field);
    return !message;
  }

  for (const field of fields) {
    field.addEventListener("blur", () => {
      if (field.value || checkedFields.has(field)) checkField(field);
    });
    field.addEventListener("input", () => {
      status.textContent = "";
      if (checkedFields.has(field)) checkField(field);
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !checkField(field));
    if (invalid.length) {
      status.textContent = "Check the highlighted fields before downloading.";
      invalid[0].focus();
      return;
    }

    const [name, email, address, phone, question] = fields.map((field) => field.value.trim());
    const lines = ["Windows PC support request", "", "Name: " + name, "Email: " + email,
      "Address: " + address, "Phone: " + phone, "", "Problem and steps tried", question];
    const file = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "pc-support-request.txt";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    status.textContent = "Your support file is ready. Look for pc-support-request.txt in your browser’s downloads.";
  });

  form.noValidate = true;
  form.querySelector('button[type="submit"]').disabled = false;
})();
