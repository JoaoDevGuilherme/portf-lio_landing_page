/* =========================
DARK MODE
========================= */

const darkButton = document.getElementById("darkMode");

darkButton.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

/* =========================
REVEAL SCROLL ANIMATION
========================= */

const reveals = document.querySelectorAll(".reveal");

function revealSections() {
  const trigger = window.innerHeight * 0.85;

  reveals.forEach(section => {
    const top = section.getBoundingClientRect().top;

    if (top < trigger) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealSections);

/* =========================
TYPING EFFECT HERO
========================= */

const typingText = "Desenvolvedor Jr | Front-End | Python";
const typingElement = document.getElementById("typing");

let index = 0;

function typing() {
  if (index < typingText.length) {
    typingElement.innerHTML += typingText.charAt(index);
    index++;
    setTimeout(typing, 60);
  }
}

typing();

/* =========================
MODAL DE PROJETOS (SEGURANÇA)
========================= */

const modal = document.getElementById("modal");
const closeModal = document.querySelector(".close");
const detailButtons = document.querySelectorAll(".btn-details");

if (modal && closeModal) {
  detailButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      modal.style.display = "flex";
    });
  });

  closeModal.onclick = function () {
    modal.style.display = "none";
  };

  window.onclick = function (event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  };
}

/* =========================
SCROLL PROGRESS BAR
========================= */

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;
  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const progress = (scrollTop / height) * 100;
  progressBar.style.width = progress + "%";
});

/* =========================
SPOTLIGHT MOUSE EFFECT
========================= */

const spotlight = document.getElementById("spotlight");

document.addEventListener("mousemove", e => {
  spotlight.style.left = e.clientX + "px";
  spotlight.style.top = e.clientY + "px";
});

/* =========================
PARTICLES BACKGROUND
========================= */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const particleCount = 80;

for (let i = 0; i < particleCount; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2 + 1,
    speedX: (Math.random() - 0.5) * 0.6,
    speedY: (Math.random() - 0.5) * 0.6
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.speedX;
    p.y += p.speedY;

    if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
    if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.fill();
  });

  requestAnimationFrame(drawParticles);
}

drawParticles();

/* =========================
RESPONSIVO CANVAS
========================= */

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

/* =========================
FORMULÁRIO DE CONTATO COM NOTIFICAÇÃO
========================= */

const form = document.getElementById("contatoForm");
const successNotification = document.getElementById("successNotification");

// Verifica se há parâmetro de sucesso na URL ao carregar a página
window.addEventListener("load", function() {
    const urlParams = new URLSearchParams(window.location.search);
    const success = urlParams.get("success");
    
    if (success === "true") {
        // Mostra notificação de sucesso
        successNotification.style.display = "flex";
        successNotification.classList.add("show");
        
        // Limpa o parâmetro da URL sem recarregar
        const newUrl = window.location.pathname;
        window.history.replaceState({}, document.title, newUrl);
        
        // Esconde a notificação após 5 segundos
        setTimeout(() => {
            successNotification.classList.remove("show");
            setTimeout(() => {
                successNotification.style.display = "none";
            }, 300);
        }, 5000);
    }
});

// Envia o formulário via AJAX
if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault(); // Impede o envio tradicional

        const formData = new FormData(form);

        // Envia via AJAX
        fetch(form.action, {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        })
        .then(response => {
            if (response.ok) {
                // Adiciona parâmetro de sucesso à URL atual
                const currentUrl = new URL(window.location.href);
                currentUrl.searchParams.set("success", "true");
                // Recarrega a página atual com o parâmetro
                window.location.href = currentUrl.toString();
            } else {
                alert("Erro ao enviar mensagem. Tente novamente.");
            }
        })
        .catch(error => {
            alert("Erro ao enviar mensagem. Tente novamente.");
            console.error("Erro:", error);
        });
    });
}