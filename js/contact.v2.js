(() => {
  "use strict";

  const form = document.getElementById("support-form");
  if (!form) return;

  const fields = [...form.querySelectorAll("input, textarea")];
  const status = document.getElementById("support-status");
  const submit = form.querySelector('button[type="submit"]');
  const endpoint = form.getAttribute("action") || "";
  const canSend = /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(endpoint);
  const checkedFields = new Set();

  if (canSend) {
    document.getElementById("support-heading").textContent = "Send a support request";
    document.getElementById("support-intro").textContent =
      "Your contact details and question are sent to Bench Notes through Formspree. Use sample details for a class demo.";
    submit.textContent = "Send message";
  }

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

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const invalid = fields.filter((field) => !checkField(field));
    if (invalid.length) {
      status.textContent = "Check the highlighted fields before downloading.";
      invalid[0].focus();
      return;
    }

    if (canSend) {
      const data = new FormData(form);
      for (const field of fields) data.set(field.name, field.value.trim());
      submit.disabled = true;
      status.textContent = "Sending your message…";
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
          signal: AbortSignal.timeout(15000)
        });
        if (!response.ok) throw new Error("Submission rejected");
        for (const field of fields) {
          if (field.value.trim() === data.get(field.name)) field.value = "";
          field.removeAttribute("aria-invalid");
        }
        checkedFields.clear();
        status.textContent = "Your message was sent.";
      } catch {
        status.textContent = "We couldn’t confirm delivery. Your message is still here so you can try again.";
      } finally {
        submit.disabled = false;
      }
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
  submit.disabled = false;
})();
