// Datos simulados coherentes con el caso Conecta Empleo
const jobsSegment1 = [
  {
    id: "j1",
    title: "Practicante Preprofesional de Diseño UX/UI",
    company: "Innova Perú Digital",
    modalidad: "Híbrido",
    salary: "S/ 1,300 (Subvención)",
    reqSummary: "Estudiante 7mo ciclo+ · Sin experiencia previa requerida",
    match: "Cumples 100% de requisitos indispensables",
    deadline: "Cierra en 3 días"
  },
  {
    id: "j2",
    title: "Asistente de Soporte TI Junior",
    company: "Soluciones Cloud SAC",
    modalidad: "Remoto",
    salary: "S/ 1,800",
    reqSummary: "Egresado técnico o universitario · Capacitación pagada",
    match: "Cumples 95% de requisitos indispensables",
    deadline: "Cierra en 5 días"
  },
  {
    id: "j3",
    title: "Analista de Datos Trainee",
    company: "Banca Inclusiva",
    modalidad: "Remoto",
    salary: "S/ 2,200",
    reqSummary: "Conocimientos básicos de Excel y SQL · Mentoría incluida",
    match: "Cumples 90% de requisitos indispensables",
    deadline: "Cierra mañana"
  }
];

const jobsSegment2 = [
  {
    title: "Especialista de Adopción Digital y Capacitación",
    sector: "Tecnología Educativa (EdTech)",
    translation: "Tu experiencia enseñando se traduce en diseñar rutas de aprendizaje para usuarios.",
    salary: "S/ 4,200 · Remoto"
  },
  {
    title: "Customer Success / Éxito del Cliente",
    sector: "Software como Servicio (SaaS)",
    translation: "Tu trato con clientes y resolución de problemas se aplica a acompañar empresas.",
    salary: "S/ 4,500 · Híbrido"
  }
];

const transferMap = {
  docente: {
    skills: "Comunicación clara, planificación curricular, evaluación",
    targetRoles: "Diseñador Instruccional, Facilitador Ágil, Customer Success"
  },
  ventas: {
    skills: "Negociación, empatía con el usuario, gestión de cartera",
    targetRoles: "Product Manager Junior, Account Manager Tech, UX Researcher"
  },
  admin: {
    skills: "Control de procesos, presupuestos, organización operativa",
    targetRoles: "Scrum Master Junior, Analista de Operaciones TI, PMO"
  }
};

const glossaryData = {
  Scrum: "Forma de trabajo en equipo donde los proyectos se dividen en entregas cortas de 2 semanas.",
  KPI: "Indicador clave de desempeño: métrica simple para saber si un objetivo se está cumpliendo.",
  Onboarding: "Proceso de bienvenida y acompañamiento inicial cuando ingresas a una nueva empresa.",
  CRM: "Programa donde se organiza el historial y comunicación con los clientes."
};

const compareVerdicts = {
  salario: "Recomendación IA (editable): Product Owner Senior ofrece la mayor remuneración (S/ 11,200).",
  remoto: "Recomendación IA (editable): Líder de Proyectos TI ofrece modalidad 100% remota.",
  crecimiento: "Recomendación IA (editable): Product Owner Senior incluye participación y liderazgo de equipo."
};

// Notificación visual inmediata (Prevención de envíos duplicados)
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

// Navegación entre las 3 pantallas de segmento
document.querySelectorAll(".segment-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".segment-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");

    const targetId = btn.dataset.target;
    document.querySelectorAll(".screen").forEach((sec) => sec.classList.remove("active"));
    document.getElementById(targetId).classList.add("active");
  });
});

// Controles de Accesibilidad (Diseño Inclusivo)
document.getElementById("toggle-contrast").addEventListener("click", () => {
  document.body.classList.toggle("high-contrast");
  showToast("Modo de contraste actualizado.");
});

let largeFont = false;
document.getElementById("toggle-font").addEventListener("click", () => {
  largeFont = !largeFont;
  document.documentElement.style.setProperty("--font-size-base", largeFont ? "18.5px" : "16px");
  showToast(largeFont ? "Tamaño de texto aumentado." : "Tamaño de texto estándar.");
});

// Renderizado Segmento 1
const appliedJobs = new Set();

function renderJobsSegment1() {
  const container = document.getElementById("jobs-list-1");
  const searchVal = document.getElementById("search-seg-1").value.toLowerCase();
  const modVal = document.getElementById("filter-modalidad-1").value;

  const filtered = jobsSegment1.filter((job) => {
    const matchText = job.title.toLowerCase().includes(searchVal) || job.company.toLowerCase().includes(searchVal);
    const matchMod = modVal === "todos" || job.modalidad === modVal;
    return matchText && matchMod;
  });

  container.innerHTML = filtered
    .map((job) => {
      const isApplied = appliedJobs.has(job.id);
      return `
        <article class="job-card">
          <div class="job-card__top">
            <div>
              <h3 class="job-card__title">${job.title}</h3>
              <p class="muted-text">${job.company} · ${job.modalidad} · ${job.salary}</p>
            </div>
            <span class="deadline-tag urgent">${job.deadline}</span>
          </div>
          <p style="margin-top: 0.5rem;"><strong>Requisitos claros:</strong> ${job.reqSummary}</p>
          <div style="margin-top: 0.45rem;">
            <span class="req-match">✓ ${job.match}</span>
          </div>
          <div class="job-actions">
            <button class="btn-accent apply-btn" data-id="${job.id}" ${isApplied ? "disabled" : ""}>
              ${isApplied ? "✓ Postulación Registrada" : "Postular con mi Perfil (1 clic)"}
            </button>
            <button class="btn-outline save-btn" data-title="${job.title}" data-deadline="${job.deadline}">
              Guardar con alerta
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  // Eventos de postulación con confirmación inequívoca
  container.querySelectorAll(".apply-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const job = jobsSegment1.find((j) => j.id === id);
      appliedJobs.add(id);
      renderJobsSegment1();
      updateTracker1();
      showToast(`Confirmado: Tu postulación a "${job.title}" fue registrada con éxito.`);
    });
  });

  // Guardar oportunidad con alerta
  container.querySelectorAll(".save-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const list = document.getElementById("saved-list-1");
      const li = document.createElement("li");
      li.innerHTML = `<strong>${btn.dataset.title}</strong><span class="deadline-tag urgent">${btn.dataset.deadline}</span>`;
      list.prepend(li);
      showToast("Oportunidad guardada con recordatorio de fecha límite.");
    });
  });
}

function updateTracker1() {
  const tracker = document.getElementById("status-tracker-1");
  if (appliedJobs.size === 0) return;
  const items = Array.from(appliedJobs).map((id) => {
    const job = jobsSegment1.find((j) => j.id === id);
    return `<li><strong>${job.title}</strong><span class="status-pill status-review">Recibido · En revisión</span></li>`;
  });
  tracker.innerHTML = `<ul class="simple-list">${items.join("")}</ul>`;
}

document.getElementById("search-seg-1").addEventListener("input", renderJobsSegment1);
document.getElementById("filter-modalidad-1").addEventListener("change", renderJobsSegment1);

// Control de IA Segmento 1
document.getElementById("toggle-ai-controls-1").addEventListener("click", (e) => {
  const panel = document.getElementById("ai-controls-1");
  const expanded = !panel.classList.toggle("hidden");
  e.target.setAttribute("aria-expanded", expanded);
});

document.querySelectorAll(".ai-pref-1").forEach((cb) => {
  cb.addEventListener("change", () => {
    const active = Array.from(document.querySelectorAll(".ai-pref-1:checked")).map((c) => c.parentElement.textContent.trim());
    document.getElementById("ai-summary-1").innerHTML =
      active.length > 0
        ? `Criterios activos (${active.join(", ")}): Te sugerimos <strong>Analista UX Junior</strong> + curso gratuito de <em>Prototipado en Figma</em>.`
        : `Has desactivado los filtros automáticos. Mostrando todas las rutas disponibles sin sesgo de IA.`;
  });
});

// Segmento 2: Mapeador de Habilidades y Glosario
function updateTransferResult() {
  const role = document.getElementById("origin-role").value;
  const data = transferMap[role];
  document.getElementById("transfer-result").innerHTML = `
    <p><strong>Tus fortalezas transferibles:</strong> ${data.skills}</p>
    <p style="margin-top:0.25rem;"><strong>Roles compatibles sugeridos:</strong> ${data.targetRoles}</p>
  `;
}

document.getElementById("origin-role").addEventListener("change", updateTransferResult);

function renderJobsSegment2() {
  const container = document.getElementById("jobs-list-2");
  container.innerHTML = jobsSegment2
    .map(
      (job) => `
      <article class="job-card">
        <span class="badge badge--secondary">${job.sector}</span>
        <h3 class="job-card__title" style="margin-top:0.4rem;">${job.title}</h3>
        <p class="muted-text">${job.salary}</p>
        <p style="margin-top:0.5rem;"><strong>¿Por qué encajas?</strong> ${job.translation}</p>
        <div class="job-actions">
          <button class="btn-accent" onclick="showToast('Postulación rápida enviada usando tu perfil único sin reingresar datos.')">
            Postular con Perfil Único
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

document.querySelectorAll(".glossary-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const term = btn.dataset.term;
    document.getElementById("glossary-definition").innerHTML = `<strong>${term}:</strong> ${glossaryData[term]}`;
  });
});

// Segmento 3: Comparador IA y Control de Privacidad
function updateCompareVerdict() {
  const priority = document.getElementById("priority-select").value;
  document.getElementById("ai-compare-verdict").textContent = compareVerdicts[priority];
}

document.getElementById("priority-select").addEventListener("change", updateCompareVerdict);

document.querySelectorAll(".apply-senior-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.target.textContent = "✓ Postulación Confirmada";
    e.target.disabled = true;
    showToast(`Postulación enviada a ${btn.dataset.job} respetando tus ajustes de privacidad.`);
  });
});

["priv-cv", "priv-salary", "priv-certs"].forEach((id) => {
  document.getElementById(id).addEventListener("change", () => {
    showToast("Preferencias de privacidad actualizadas al instante.");
  });
});

// Inicialización
renderJobsSegment1();
updateTransferResult();
renderJobsSegment2();
updateCompareVerdict();
