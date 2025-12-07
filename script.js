/* ============================================
   ELEMENTOS DO DOM
   ============================================ */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");
const body = document.documentElement || document.body;
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const modalClose = document.querySelector(".modal-close");
const registrationForm = document.getElementById("registration-form");
const formSuccess = document.getElementById("form-success");

/* ============================================
   TEMA CLARO/ESCURO
   ============================================ */

function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  body.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
  console.log("Tema inicializado:", savedTheme);
}

function updateThemeIcon(theme) {
  themeToggle.querySelector(".theme-icon").textContent =
    theme === "dark" ? "☀️" : "🌙";
}

function toggleTheme() {
  const currentTheme = body.getAttribute("data-theme") || "light";
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  body.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeIcon(newTheme);
  console.log("Tema alterado para:", newTheme);
}

themeToggle.addEventListener("click", toggleTheme);

/* ============================================
   MENU MOBILE
   ============================================ */

function toggleMobileMenu() {
  menuToggle.classList.toggle("active");
  navLinks.style.display = menuToggle.classList.contains("active")
    ? "flex"
    : "";
}

function closeMobileMenu() {
  menuToggle.classList.remove("active");
  navLinks.style.display = "";
}

menuToggle.addEventListener("click", toggleMobileMenu);

// Fechar menu ao clicar em um link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Fechar menu ao clicar fora
document.addEventListener("click", (e) => {
  if (!e.target.closest(".navbar") && !e.target.closest(".menu-toggle")) {
    closeMobileMenu();
  }
});

/* ============================================
   RESPONSIVIDADE DO MENU
   ============================================ */

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    closeMobileMenu();
  }
});

/* ============================================
   CARREGAR DADOS JSON
   ============================================ */

async function loadData() {
  try {
    const response = await fetch("data.json");
    const data = await response.json();
    populateAgenda(data.agenda);
    populateSpeakers(data.speakers);
  } catch (error) {
    console.error("Erro ao carregar dados:", error);
    // Dados de fallback em caso de erro
    populateAgendaFallback();
    populateSpeakersFallback();
  }
}

/* ============================================
   POPULAR AGENDA
   ============================================ */

function populateAgenda(agendaData) {
  const agendaGrid = document.getElementById("agenda-grid");
  agendaGrid.innerHTML = "";

  agendaData.forEach((item, index) => {
    const card = createCard(
      item.title,
      `${new Date(item.date).toLocaleDateString("pt-BR")} às ${item.time}`,
      item.description,
      item,
      index,
      false
    );
    agendaGrid.appendChild(card);
  });
}

function populateAgendaFallback() {
  const agendaGrid = document.getElementById("agenda-grid");
  agendaGrid.innerHTML =
    '<p style="grid-column: 1/-1; text-align: center;">Agenda em construção</p>';
}

/* ============================================
   POPULAR PALESTRANTES
   ============================================ */

function populateSpeakers(speakersData) {
  const speakersGrid = document.getElementById("speakers-grid");
  speakersGrid.innerHTML = "";

  speakersData.forEach((speaker, index) => {
    const card = createCard(
      speaker.name,
      speaker.title,
      speaker.topic,
      speaker,
      index,
      true
    );
    speakersGrid.appendChild(card);
  });
}

function populateSpeakersFallback() {
  const speakersGrid = document.getElementById("speakers-grid");
  speakersGrid.innerHTML =
    '<p style="grid-column: 1/-1; text-align: center;">Palestrantes em breve</p>';
}

/* ============================================
   CRIAR CARTÃO
   ============================================ */

function createCard(title, subtitle, description, data, index, isSpeaker) {
  const card = document.createElement("article");
  card.className = "card";

  // Mapear imagens de palestrantes
  let imageUrl = "";
  if (isSpeaker) {
    const speakerImages = {
      0: "img/palestrente1.jpg",
      1: "img/palestrente2.jpg",
      2: "img/images (1).jpg",
      3: "img/images (2).jpg",
      4: "img/images (3).jpg",
    };
    imageUrl = speakerImages[index] || "img/images.jpg";
  } else {
    // Para agenda, usar apenas as imagens que não foram usadas em palestrantes
    const agendaImages = [
      "img/images.jpg",
      "img/protesto.webp",
      "img/participantes.jpeg",
      "img/cop30.jpeg",
      "img/OIP.webp",
      "img/image-2667-f8dcfd463919ed407a3b323f8093a610.png",
    ];
    imageUrl = agendaImages[index % agendaImages.length];
  }

  card.innerHTML = `
        <img src="${imageUrl}" 
             alt="Imagem de ${title}" class="card-image">
        <div class="card-content">
            <h3>${title}</h3>
            <p class="card-meta">${subtitle}</p>
            <p>${description.substring(0, 100)}...</p>
        </div>
    `;

  card.addEventListener("click", () => openModal(data));
  return card;
}

/* ============================================
   MODAL
   ============================================ */

function openModal(data) {
  let content = "";

  if (data.date) {
    // É um item de agenda
    content = `
            <h2>${data.title}</h2>
            <p><strong>Data e Hora:</strong> ${new Date(
              data.date
            ).toLocaleDateString("pt-BR")} às ${data.time}</p>
            <p><strong>Local:</strong> ${data.location}</p>
            <h3>Descrição</h3>
            <p>${data.description}</p>
        `;
  } else if (data.name) {
    // É um palestrante
    content = `
            <h2>${data.name}</h2>
            <p><strong>Título:</strong> ${data.title}</p>
            <p><strong>Instituição:</strong> ${data.affiliation}</p>
            <p><strong>Tópico:</strong> ${data.topic}</p>
            <h3>Biografia</h3>
            <p>${data.bio}</p>
        `;
  }

  modalBody.innerHTML = content;
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);

// Fechar modal ao clicar fora do conteúdo
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// Fechar modal com tecla ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});

/* ============================================
   VALIDAÇÃO DO FORMULÁRIO
   ============================================ */

const formValidation = {
  name: (value) => value.trim().length >= 3,
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
  state: (value) => value !== "",
  interests: () => {
    const checkboxes = document.querySelectorAll(
      'input[name="interests"]:checked'
    );
    return checkboxes.length > 0;
  },
  lgpd: () => document.getElementById("lgpd").checked,
};

const errorMessages = {
  name: "Nome deve ter pelo menos 3 caracteres",
  email: "Email inválido",
  state: "Selecione um estado",
  interests: "Selecione pelo menos uma área de interesse",
  lgpd: "Você deve aceitar a LGPD",
};

function validateField(fieldName) {
  const field = document.getElementById(fieldName);
  const errorElement = document.getElementById(`${fieldName}-error`);
  let isValid = false;

  if (fieldName === "interests") {
    isValid = formValidation.interests();
  } else if (fieldName === "lgpd") {
    isValid = formValidation.lgpd();
  } else {
    isValid = formValidation[fieldName](field.value);
  }

  if (!isValid) {
    field?.classList.add("error");
    errorElement.textContent = errorMessages[fieldName];
    errorElement.classList.add("show");
  } else {
    field?.classList.remove("error");
    errorElement.textContent = "";
    errorElement.classList.remove("show");
  }

  return isValid;
}

function validateForm() {
  const fields = ["name", "email", "state", "interests", "lgpd"];
  let allValid = true;

  fields.forEach((field) => {
    if (!validateField(field)) {
      allValid = false;
    }
  });

  return allValid;
}

// Validação em tempo real
registrationForm.addEventListener("input", (e) => {
  const fieldName = e.target.name;
  if (fieldName === "name" || fieldName === "email" || fieldName === "state") {
    validateField(fieldName);
  }
});

registrationForm.addEventListener("change", (e) => {
  if (e.target.name === "interests" || e.target.name === "lgpd") {
    validateField(e.target.name);
  }
});

/* ============================================
   ENVIO DO FORMULÁRIO
   ============================================ */

registrationForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (validateForm()) {
    // Coletar dados do formulário
    const formData = new FormData(registrationForm);
    const interests = document.querySelectorAll(
      'input[name="interests"]:checked'
    );
    const interestsArray = Array.from(interests).map((cb) => cb.value);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      state: formData.get("state"),
      interests: interestsArray,
      timestamp: new Date().toISOString(),
    };

    // Salvar no localStorage
    const registrations = JSON.parse(
      localStorage.getItem("cop30-registrations") || "[]"
    );
    registrations.push(data);
    localStorage.setItem("cop30-registrations", JSON.stringify(registrations));

    // Mostrar mensagem de sucesso
    formSuccess.style.display = "block";
    registrationForm.reset();

    // Ocultar mensagem após 5 segundos
    setTimeout(() => {
      formSuccess.style.display = "none";
    }, 5000);

    // Log dos dados (em produção, enviar para servidor)
    console.log("Cadastro realizado:", data);
  }
});

/* ============================================
   SUAVIZAÇÃO DE SCROLL E ANIMAÇÕES
   ============================================ */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#") {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  });
});

/* ============================================
   ANIMAÇÕES AO ROLAR A PÁGINA (INTERSECTION OBSERVER)
   ============================================ */

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Aplicar observador aos elementos
document
  .querySelectorAll(".card, .about-card, .resource-card")
  .forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(element);
  });

/* ============================================
   INICIALIZAÇÃO
   ============================================ */

function init() {
  initTheme();
  loadData();
}

// Inicializar quando o DOM estiver pronto
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
