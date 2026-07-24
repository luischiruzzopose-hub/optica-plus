const WHATSAPP_NUMBER = "59899366787";

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 35);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

menuButton.addEventListener("click", () => {
  const open = menuButton.classList.toggle("open");
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const lensData = {
  blue: {
    kicker: "Ideal para pantallas",
    title: "Filtro azul",
    description: "Ayuda a disminuir reflejos y mejora el confort visual en jornadas prolongadas frente a celulares, computadoras y tablets.",
    benefits: ["Mayor comodidad en el trabajo o estudio", "Menos reflejos molestos", "Disponible con o sin aumento"],
    label: "Blue\nFilter"
  },
  anti: {
    kicker: "Más nitidez",
    title: "Antirreflejo",
    description: "Reduce los reflejos sobre la superficie del cristal y permite una visión más limpia, especialmente de noche y frente a luces artificiales.",
    benefits: ["Mejora la transparencia del cristal", "Ideal para conducir de noche", "Facilita la limpieza y el mantenimiento"],
    label: "Anti\nGlare"
  },
  photo: {
    kicker: "Interior y exterior",
    title: "Fotocromáticos",
    description: "Se oscurecen al exponerse a la luz solar y vuelven a aclararse en interiores, combinando comodidad y protección en un solo lente.",
    benefits: ["Adaptación automática a la luz", "Protección frente a radiación UV", "Menos necesidad de cambiar de lentes"],
    label: "Photo\nChromic"
  },
  multi: {
    kicker: "Varias distancias",
    title: "Multifocales",
    description: "Integran diferentes zonas de visión para lejos, intermedia y cerca dentro del mismo cristal, sin líneas visibles.",
    benefits: ["Una solución para todo el día", "Transición suave entre distancias", "Diseños personalizados según el uso"],
    label: "Multi\nFocus"
  },
  sun: {
    kicker: "Más confort al aire libre",
    title: "Polarizados",
    description: "Disminuyen reflejos intensos provenientes de superficies como agua, pavimento o metal y mejoran el contraste en exteriores.",
    benefits: ["Mayor comodidad bajo el sol", "Menos deslumbramiento", "Excelente opción para conducir y actividades al aire libre"],
    label: "UV\nPolar"
  }
};

const lensTitle = document.getElementById("lens-title");
const lensDescription = document.getElementById("lens-description");
const lensBenefits = document.getElementById("lens-benefits");
const lensKicker = document.querySelector(".panel-kicker");
const lensVisualLabel = document.querySelector(".lens-visual span");

document.querySelectorAll(".lens-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const data = lensData[tab.dataset.tab];
    document.querySelectorAll(".lens-tab").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    lensKicker.textContent = data.kicker;
    lensTitle.textContent = data.title;
    lensDescription.textContent = data.description;
    lensBenefits.innerHTML = data.benefits.map((benefit) => `<li>${benefit}</li>`).join("");
    lensVisualLabel.innerHTML = data.label.replace("\n", "<br>");
  });
});

const photoUpload = document.getElementById("photo-upload");
const uploadedPhoto = document.getElementById("uploaded-photo");
const glasses = document.getElementById("virtual-glasses");
const placeholder = document.getElementById("stage-placeholder");
const glassesSize = document.getElementById("glasses-size");

photoUpload.addEventListener("change", (event) => {
  const [file] = event.target.files;
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    uploadedPhoto.src = reader.result;
    uploadedPhoto.style.display = "block";
    glasses.style.display = "block";
    placeholder.style.display = "none";
  };
  reader.readAsDataURL(file);
});

glassesSize.addEventListener("input", () => {
  glasses.style.width = `${glassesSize.value}%`;
});

const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
dateInput.min = localToday;

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

const bookingForm = document.getElementById("booking-form");
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const message = [
    "Hola Otica Plus, quiero solicitar una reserva.",
    "",
    `Nombre: ${data.get("name")}`,
    `Teléfono: ${data.get("phone")}`,
    `Consulta: ${data.get("service")}`,
    `Día preferido: ${data.get("date")}`,
    `Horario: ${data.get("time")}`,
    data.get("message") ? `Comentario: ${data.get("message")}` : ""
  ].filter(Boolean).join("\n");
  openWhatsApp(message);
});

const modal = document.getElementById("consult-modal");
const modalTitle = document.getElementById("modal-title");
const modalCopy = document.getElementById("modal-copy");
const catalogForm = document.getElementById("catalog-form");
let selectedCategory = "modelos de lentes";

function openModal(category) {
  selectedCategory = category;
  modalTitle.textContent = `Consultar: ${category}`;
  modalCopy.textContent = `Contanos qué necesitás sobre ${category.toLowerCase()} y te respondemos por WhatsApp.`;
  catalogForm.elements.catalogMessage.value = `Hola, quisiera recibir información sobre ${category.toLowerCase()}.`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  setTimeout(() => catalogForm.elements.catalogName.focus(), 80);
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll(".catalog-trigger").forEach((button) => {
  button.addEventListener("click", () => openModal(button.dataset.category || "modelos de lentes"));
});

document.querySelectorAll("[data-close-modal]").forEach((element) => element.addEventListener("click", closeModal));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

catalogForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(catalogForm);
  const message = [
    "Hola Otica Plus, quiero hacer una consulta.",
    `Nombre: ${data.get("catalogName")}`,
    `Interés: ${selectedCategory}`,
    `Mensaje: ${data.get("catalogMessage")}`
  ].join("\n");
  openWhatsApp(message);
  closeModal();
});

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#contacto") return;
    event.preventDefault();
    openWhatsApp("Hola Otica Plus, quiero hacer una consulta.");
  });
});

document.getElementById("current-year").textContent = new Date().getFullYear();
