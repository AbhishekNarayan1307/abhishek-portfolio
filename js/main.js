// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Navbar shadow on scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
  menuToggle.classList.toggle("open", open);
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Reveal sections on scroll
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Project detail views
const projectDetails = {
  commerceiq: {
    index: "01 / 03",
    title: "CommerceIQ",
    subtitle: "Intelligent Retail Analytics Platform",
    summary: "A full-stack retail analytics workspace for KPI exploration, customer segmentation, demand forecasting, and natural-language business queries.",
    image: "assets/projects/commerceiq.png",
    imageAlt: "CommerceIQ retail intelligence dashboard with sales KPIs, revenue chart, navigation and AI assistant panel",
    imageCaption: "Command Center — KPI overview, revenue intelligence, and AI assistant entry point.",
    problem: "Retail analysis spans business KPIs, customer behavior, and demand planning. The platform brings these workflows together with a conversational interface over retail data.",
    overview: "CommerceIQ combines an interactive analytics dashboard with machine-learning workflows and a hybrid SQL + RAG business assistant.",
    features: [
      "Interactive KPI dashboard and retail analytics views.",
      "RFM feature engineering and K-Means segmentation across 4,334 customers into 4 clusters.",
      "Demand forecasting evaluated with MAE 35.90 and RMSE 120.78.",
      "Natural-language business queries through a hybrid SQL + RAG assistant using LangChain, ChromaDB, and Groq LLMs.",
      "Dockerized full-stack application connecting a React frontend with FastAPI services."
    ],
    architectureNote: "The web application connects retail analytics and ML workflows with a hybrid SQL and retrieval-based assistant.",
    architecture: [
      ["Interface", "React dashboard for KPIs, analytics, and business queries"],
      ["API layer", "FastAPI services for application and assistant requests"],
      ["Data & ML", "PostgreSQL, ChromaDB, and Scikit-learn workflows"],
      ["Assistant", "LangChain orchestration with Groq LLM responses"]
    ],
    metrics: [
      ["4,334", "customers segmented"],
      ["4", "K-Means clusters"],
      ["0.3381", "silhouette score"],
      ["35.90", "forecast MAE"],
      ["120.78", "forecast RMSE"]
    ],
    resultsNote: "Forecast metrics are reported as MAE and RMSE. Segmentation quality is reported with the silhouette score.",
    stack: [
      ["Frontend", ["React"]],
      ["Backend & language", ["Python", "FastAPI"]],
      ["Data", ["PostgreSQL", "ChromaDB"]],
      ["Machine learning", ["Scikit-learn"]],
      ["LLM & orchestration", ["LangChain", "Groq API"]],
      ["Deployment", ["Docker"]]
    ]
  },
  kaushal: {
    index: "02 / 03",
    title: "Kaushal-Konnect",
    subtitle: "Full-Stack Service Booking & Cooperative Management Platform",
    summary: "A service marketplace and cooperative platform supporting customer bookings, worker operations, cooperative management, and administration.",
    demoUrl: "https://kaushal-konnect-frontend.onrender.com",
    image: "assets/projects/kaushal-konnect.png",
    imageAlt: "Kaushal-Konnect customer dashboard showing service search, booking metrics, and available services",
    imageCaption: "Customer dashboard — service discovery, location and budget filters, and booking overview.",
    problem: "The platform supports distinct service and management workflows for customers, workers, cooperative managers, and administrators.",
    overview: "Kaushal-Konnect brings service discovery and booking together with worker management and cooperative administration through a role-aware application.",
    features: [
      "Four user roles: Customer, Worker, Cooperative Manager, and Admin.",
      "Service discovery and booking workflows for customers.",
      "Worker management and cooperative administration capabilities.",
      "REST API architecture with JWT authentication and role-based access control.",
      "PostgreSQL integration and Docker-based deployment."
    ],
    architectureNote: "A React client communicates with FastAPI REST endpoints. JWT authentication and role-based access control govern access to PostgreSQL-backed workflows.",
    architecture: [
      ["Client", "React interface with JavaScript"],
      ["REST API", "FastAPI application endpoints"],
      ["Access control", "JWT authentication and role-based permissions"],
      ["Persistence & deploy", "PostgreSQL database, packaged with Docker"]
    ],
    metrics: [
      ["4", "supported user roles"],
      ["REST", "API architecture"],
      ["JWT", "authenticated access"]
    ],
    resultsNote: "The project delivers role-specific booking, worker-management, and cooperative-administration workflows. No performance benchmark is reported.",
    stack: [
      ["Frontend", ["React", "JavaScript"]],
      ["Backend", ["FastAPI"]],
      ["Database", ["PostgreSQL"]],
      ["Authentication", ["JWT"]],
      ["Deployment", ["Docker"]]
    ]
  },
  rag: {
    index: "03 / 03",
    title: "Baseline LLM vs RAG",
    subtitle: "Evaluating retrieval-grounded answers and hallucination reduction",
    summary: "An evaluation workflow comparing baseline LLM responses with RAG-enhanced responses across retrieval settings and answer-quality dimensions.",
    image: "assets/projects/llm-vs-rag.png",
    imageAlt: "ECE evaluation comparison showing baseline LLM hallucinations and responses from three RAG configurations",
    imageCaption: "ECE evaluation snapshot — four model configurations compared on one technical query.",
    problem: "A baseline LLM can produce unsupported responses. This research project compares those answers with responses grounded in retrieved document context.",
    overview: "The pipeline ingests source documents, prepares searchable chunks, retrieves context for a query, and compares baseline and RAG responses with an evaluation framework.",
    features: [
      "Document ingestion and text chunking.",
      "Embedding generation and vector storage in ChromaDB.",
      "Semantic retrieval across different top-k configurations.",
      "Context-grounded generation with LangChain and Groq API.",
      "DeepEval-based evaluation of factual accuracy, faithfulness, and hallucination rates."
    ],
    architectureNote: "Documents are indexed for semantic retrieval; retrieved context is supplied to the RAG path, while baseline responses provide a comparison point for evaluation.",
    architecture: [
      ["Source", "Document ingestion and chunking"],
      ["Index", "Embeddings stored in ChromaDB"],
      ["Retrieve", "Semantic search with configurable top-k context"],
      ["Generate & evaluate", "Groq responses compared with DeepEval"]
    ],
    metrics: [
      ["4", "model configurations shown"],
      ["0", "chunks retrieved by baseline in shown query"],
      ["15", "chunks retrieved by Augment-Opt in shown query"]
    ],
    resultsNote: "In the screenshot example, the baseline response hallucinates architectures, while Augment-Opt returns an exact cited answer. The broader evaluation is in progress; no aggregate evaluation scores are claimed.",
    stack: [
      ["Language", ["Python"]],
      ["Orchestration", ["LangChain"]],
      ["Vector database", ["ChromaDB"]],
      ["LLM provider", ["Groq API"]],
      ["Evaluation", ["DeepEval"]]
    ]
  }
};

const projectDialog = document.getElementById("projectDialog");
const projectDialogClose = projectDialog.querySelector(".project-dialog-close");
const projectDialogBack = document.getElementById("projectDialogBack");

function renderProjectList(container, items) {
  container.replaceChildren(...items.map((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  }));
}

function renderProjectDetails(project) {
  document.getElementById("projectDialogIndex").textContent = project.index;
  document.getElementById("projectDialogTitle").textContent = project.title;
  document.getElementById("projectDialogSubtitle").textContent = project.subtitle;
  document.getElementById("projectDialogSummary").textContent = project.summary;
  const demo = document.getElementById("projectDialogDemo");
  demo.hidden = !project.demoUrl;
  if (project.demoUrl) demo.querySelector("a").href = project.demoUrl;
  document.getElementById("projectProblem").textContent = project.problem;
  document.getElementById("projectOverview").textContent = project.overview;
  document.getElementById("projectArchitectureNote").textContent = project.architectureNote;
  document.getElementById("projectResultsNote").textContent = project.resultsNote;
  document.getElementById("projectGalleryCaption").textContent = project.imageCaption;

  const image = document.getElementById("projectDialogImage");
  image.src = project.image;
  image.alt = project.imageAlt;
  document.getElementById("projectGalleryCounter").textContent = "01 / 01";
  renderProjectList(document.getElementById("projectFeatures"), project.features);

  const architecture = document.getElementById("projectArchitecture");
  architecture.replaceChildren(...project.architecture.map(([label, description], index) => {
    const step = document.createElement("article");
    step.className = "project-architecture-step";
    const number = document.createElement("span");
    number.className = "project-architecture-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("h4");
    title.textContent = label;
    const detail = document.createElement("p");
    detail.textContent = description;
    step.append(number, title, detail);
    return step;
  }));

  const metrics = document.getElementById("projectMetrics");
  metrics.replaceChildren(...project.metrics.map(([value, label]) => {
    const card = document.createElement("article");
    card.className = "project-metric";
    const strong = document.createElement("strong");
    strong.textContent = value;
    const caption = document.createElement("span");
    caption.textContent = label;
    card.append(strong, caption);
    return card;
  }));

  const stack = document.getElementById("projectStackGrid");
  stack.replaceChildren(...project.stack.map(([category, technologies]) => {
    const group = document.createElement("div");
    group.className = "project-stack-group";
    const heading = document.createElement("h4");
    heading.textContent = category;
    const chips = document.createElement("div");
    chips.className = "project-stack-chips";
    technologies.forEach((technology) => {
      const chip = document.createElement("span");
      chip.textContent = technology;
      chips.append(chip);
    });
    group.append(heading, chips);
    return group;
  }));
}

function openProjectDialog(projectKey) {
  const project = projectDetails[projectKey];
  if (!project) return;
  renderProjectDetails(project);
  projectDialog.scrollTop = 0;
  projectDialog.showModal();
}

document.querySelectorAll(".project").forEach((card) => {
  const trigger = card.querySelector(".project-details-trigger");
  trigger.addEventListener("click", () => openProjectDialog(trigger.dataset.project));
  card.addEventListener("click", (event) => {
    if (!event.target.closest(".project-details-trigger, .project-demo")) openProjectDialog(trigger.dataset.project);
  });
  card.addEventListener("keydown", (event) => {
    if (event.target === card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openProjectDialog(trigger.dataset.project);
    }
  });
});

projectDialogClose.addEventListener("click", () => projectDialog.close());
projectDialogBack.addEventListener("click", () => {
  projectDialog.close();
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
});
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
