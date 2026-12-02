export const profile = {
  name: "Carlos Pérez Cantalapiedra",
  location: "Sevilla, España",
  email: "carlosperezcantalapiedra23@gmail.com",
  linkedin: "https://www.linkedin.com/in/carlospereez0",
  github: "https://github.com/carperca23",
  headline: "Ingeniero Informático — Ciberseguridad, IA y sistemas embebidos",
  summary:
    "Ingeniero Informático por la Universidad de Sevilla, actualmente cursando el Máster en Lógica, Computación e Inteligencia Artificial. Enfocado en ciberseguridad, agentes de IA y sistemas embebidos, con paso por competición de vehículos autónomos y entornos corporativos de banca.",
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B2" },
    { name: "Francés", level: "B1" },
  ],
} as const;

export const education = [
  {
    institution: "Universidad de Sevilla",
    degree: "Grado en Ingeniería Informática — Tecnologías Informáticas",
    period: "sept. 2022 – jun. 2026",
    detail: "Finalizado.",
  },
  {
    institution: "Universidad de Sevilla",
    degree: "Máster en Lógica, Computación e Inteligencia Artificial",
    period: "En curso",
    detail: "Cursando actualmente.",
  },
  {
    institution: "Campus 42",
    degree: "La Piscine",
    period: "Superada",
    detail:
      "Programa intensivo de admisión: aprendizaje autónomo por proyectos y dominio de C bajo presión, sin profesores ni material de estudio.",
  },
] as const;

export const certifications = [
  "dbt Fundamentals",
  "Gradio Agents & MCP Hackathon 2025",
  "IBM Z Xplore — Concepts",
  "DELF B1 (Francés)",
] as const;

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  startDate: string;
  endDate: string | null;
  summary: string;
  bullets: string[];
  tags: string[];
  link?: { href: string; label: string };
};

export const experience: Experience[] = [
  {
    company: "Caja Rural del Sur",
    role: "ETT — Departamento de Sistemas",
    location: "Sevilla",
    period: "sept. 2026 – actualidad",
    startDate: "2026-09-01",
    endDate: null,
    summary:
      "Foco principal en ciberseguridad aplicada en entornos corporativos, en paralelo con ingeniería de datos y BI.",
    bullets: [
      "Ciberseguridad aplicada en entornos corporativos de banca: análisis y refuerzo de la superficie de exposición interna.",
      "Desarrollo de procesos ETL en Python para consolidar e integrar datos entre sistemas.",
      "Modelado de datos en Oracle SQL y Microsoft Fabric.",
      "Construcción de dashboards de Business Intelligence con Power BI y Qlik.",
      "Colaboración en aplicaciones web internas con React y Next.js.",
    ],
    tags: [
      "Ciberseguridad",
      "Python",
      "ETL",
      "Oracle SQL",
      "Microsoft Fabric",
      "Power BI",
      "Qlik",
      "React",
      "Next.js",
    ],
  },
  {
    company: "Caja Rural del Sur",
    role: "Becario — Departamento de Sistemas",
    location: "Sevilla",
    period: "enero 2026 – agosto 2026",
    startDate: "2026-01-01",
    endDate: "2026-08-01",
    summary:
      "Incorporación al Departamento de Sistemas como becario, trabajando en ciberseguridad, ingeniería de datos y BI.",
    bullets: [],
    tags: ["Ciberseguridad", "Python", "ETL", "Power BI"],
  },
  {
    company: "ARUS Andalucía Racing Team",
    role: "Ingeniero de Percepción y Control",
    location: "Sevilla",
    period: "sept. 2023 – feb. 2025",
    startDate: "2023-09-01",
    endDate: "2025-02-01",
    summary:
      "Percepción y control para el vehículo autónomo del equipo de Formula Student de la Universidad de Sevilla.",
    bullets: [
      "SLAM para localización y mapeo del vehículo en tiempo real.",
      "Procesado de sensores LiDAR y visión por computador con OpenCV.",
      "Integración de protocolos de comunicación CAN-BUS entre percepción, control y el resto de subsistemas del coche.",
    ],
    tags: ["SLAM", "LiDAR", "OpenCV", "CAN-BUS", "C++", "Sistemas embebidos"],
    link: { href: "https://www.arusteam.com/", label: "arusteam.com" },
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  href: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "missile-guidance-pn",
    title: "Simulador de Guiado de Misiles (APN + EKF)",
    category: "Simulación · Sistemas de control",
    description:
      "Simulación interactiva en tiempo real de interceptación misil–objetivo. Implementa Navegación Proporcional Aumentada (APN) como ley de guiado — a_n = N·V_c·λ̇ + (N/2)·a_t⊥ — y un Filtro de Kalman Extendido (EKF) que estima posición, velocidad y aceleración del objetivo a partir de un radar simulado a 20 Hz con ruido realista. El objetivo se controla por teclado en tiempo real, con límites de maniobra en G y métricas de distancia mínima de aproximación.",
    tags: ["Python", "NumPy", "Matplotlib", "EKF", "Control"],
    href: "https://github.com/carperca23/missile-guidance-pn",
    featured: true,
  },
  {
    slug: "chaosprng",
    title: "ChaosPRNG — generador criptográfico basado en caos",
    category: "Ciberseguridad · Criptografía",
    description:
      "Generador de números pseudoaleatorios en C que combina un LFSR de 16 etapas con dos mapas caóticos no lineales, siguiendo el paper de Xu, Tong y Meng (Optik, 2016) sobre cifrado de vídeo. Espacio de clave de 2^626 bits, descarte de los primeros 100 valores generados y salida en texto o binario. Incluye scripts en Python para analizar la sensibilidad caótica y las propiedades estadísticas del generador.",
    tags: ["C", "LFSR", "Mapas caóticos", "Criptografía", "Python"],
    href: "https://github.com/carperca23/ChaosPRNG",
    featured: true,
  },
  {
    slug: "topt",
    title: "TOTP — 2FA para entornos hospitalarios",
    category: "Ciberseguridad",
    description:
      "Sistema de autenticación de dos factores basado en TOTP (RFC 6238), compatible con aplicaciones estándar (Google/Microsoft Authenticator, Authy, 1Password). El secreto se cifra con AES-GCM y una clave derivada mediante PBKDF2 (200.000 iteraciones), con salt y nonce únicos por cifrado, y se distribuye mediante código QR en formato otpauth://.",
    tags: ["Python", "TOTP", "AES-GCM", "PBKDF2", "Ciberseguridad"],
    href: "https://github.com/carperca23/TOPT",
    featured: true,
  },
  {
    slug: "time-series-analysis",
    title: "Analizador de series temporales — agente MCP",
    category: "IA · Datos — Gradio Agents & MCP Hackathon 2025",
    description:
      "Aplicación construida con Gradio 5 y el Model Context Protocol (MCP) que expone el análisis de series temporales como herramientas invocables por agentes de IA. Detecta tendencias, anomalías (Z-score, IQR, DBSCAN) y estacionalidad, y genera pronósticos por regresión lineal con intervalos de confianza del 95%, todo en visualizaciones interactivas con Plotly. Presentado al Gradio Agents & MCP Hackathon 2025.",
    tags: ["Python", "Gradio", "MCP", "Plotly", "scikit-learn"],
    href: "https://github.com/carperca23/time_series_analysis",
    featured: true,
  },
  {
    slug: "integridos",
    title: "Integridos — comunicación cliente-servidor íntegra",
    category: "Ciberseguridad · Sistemas",
    description:
      "Aplicación cliente-servidor para la asignatura de Seguridad en Sistemas de Información (PAI1-SSII): dos módulos independientes que verifican la integridad de sus mensajes mediante HMAC con clave compartida y PEPPER, sobre una base de datos MariaDB.",
    tags: ["Python", "MariaDB", "HMAC", "Seguridad", "Make"],
    href: "https://github.com/carperca23/integridos",
  },
  {
    slug: "julia-mandelbrot-explorer",
    title: "Julia & Mandelbrot Explorer",
    category: "Simulación · Visualización",
    description:
      "Explorador de fractales (Mandelbrot y Julia) con aceleración GPU opcional vía CuPy (CUDA 11/12) y fallback automático a NumPy en CPU. Incluye modo de renderizado solo-imagen, varios esquemas de color y coordenadas predefinidas de regiones célebres como «Elephant Bay» y «Seahorse Valley» para exploraciones de zoom profundo.",
    tags: ["Python", "NumPy", "CuPy", "GPU", "Matplotlib"],
    href: "https://github.com/carperca23/julia-mandelbrot-explorer",
  },
  {
    slug: "minimax-tictactoe",
    title: "MiniMax Tic-Tac-Toe",
    category: "IA · Algoritmos",
    description:
      "IA imbatible para Tic-Tac-Toe implementada en Haskell puro con el algoritmo Minimax, modelando el estado del juego como tipo abstracto de dato y explorando el árbol de jugadas para garantizar en cada turno la jugada óptima.",
    tags: ["Haskell", "Minimax", "Programación funcional"],
    href: "https://github.com/carperca23/miniMaxTicTacToe",
  },
];

export const stack: { category: string; items: string[] }[] = [
  { category: "Lenguajes", items: ["Python", "C++", "Java", "Go", "Haskell", "C"] },
  {
    category: "Ciberseguridad",
    items: ["Nmap", "Wireshark", "OWASP ZAP", "Hashcat", "Postman", "Linux"],
  },
  {
    category: "IA · Robótica",
    items: ["ROS", "OpenCV", "TensorFlow", "LangChain", "MCP"],
  },
  {
    category: "Datos · Cloud",
    items: ["Power BI", "Oracle SQL", "dbt", "Microsoft Fabric"],
  },
  { category: "Web", items: ["React", "Next.js"] },
];
