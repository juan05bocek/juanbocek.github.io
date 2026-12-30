const CONTACT_EMAIL = "bocekjuan@gmail.com";

const nav = document.getElementById("mainNav");
const year = document.getElementById("year");
const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");
const submitBtn = document.getElementById("submitBtn");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

window.addEventListener("scroll", () => {
  if (!nav) return;
  nav.classList.toggle("shadow", window.scrollY > 12);
});

document.querySelectorAll("#navMenu .nav-link, #navMenu .btn").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("navMenu");
    if (!menu || !menu.classList.contains("show")) return;
    const collapse = bootstrap.Collapse.getInstance(menu) || new bootstrap.Collapse(menu, { toggle: false });
    collapse.hide();
  });
});

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    feedback.className = "form-feedback";
    feedback.textContent = "";

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      feedback.classList.add("err");
      feedback.textContent = "Completá los campos obligatorios para enviar la consulta.";
      return;
    }

    const payload = {
      nombre: form.nombre.value.trim(),
      email: form.email.value.trim(),
      telefono: form.telefono.value.trim() || "No indicado",
      servicio: form.servicio.value,
      mensaje: form.mensaje.value.trim(),
      _subject: "Nueva consulta desde el portfolio de Juan Bocek",
      _template: "table",
      _captcha: "false",
      _replyto: form.email.value.trim(),
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando...";

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "No se pudo enviar el mensaje.");
      }

      form.reset();
      form.classList.remove("was-validated");
      feedback.classList.add("ok");
      feedback.textContent = "Consulta enviada. Te voy a responder a la brevedad.";
    } catch (error) {
      feedback.classList.add("err");
      feedback.textContent = "No se pudo enviar el mensaje. Probá de nuevo en unos minutos.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Enviar consulta";
    }
  });
}
