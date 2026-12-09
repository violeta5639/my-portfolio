/**
 * Violeta Sánchez · Personal AI Engineering Portfolio JavaScript
 * Architecture:
 * 1. Bilingual Internationalization System (EN / ES with localStorage persistence)
 * 2. Neural Constellation Canvas (Interactive particle network)
 * 3. Navigation Scrollspy, Dynamic Pill Highlighter & Mobile Drawer
 * 4. Interactive AI Inference Laboratory:
 *    - Mode Tab Switching (NLP, Computer Vision, Heuristic Search)
 *    - Mode 1: NLP Intent & Sentiment Inference Simulator
 *    - Mode 2: Computer Vision Dynamic Scanner & Bounding Box Tracker
 *    - Mode 3: A* Route Search & Graph Traversal SVG Visualizer
 * 5. Technical Case Studies Filtering Matrix (AI/ML, Algorithms, Systems)
 * 6. Case Study Specification HUD Modals (Bilingual EN/ES specs)
 * 7. Live Madrid CET Timepiece & System Telemetry
 * 8. Terminal Clipboard Integration with Feedback Toast
 *
 * Strictly NO emojis anywhere in strings, logs, or UI elements.
 */

// Global State
window.currentLang = 'en';

// Comprehensive Bilingual Dictionaries
const translations = {
  en: {
    nav_about: "About",
    nav_experience: "Experience",
    nav_work: "Projects",
    nav_lab: "AI Lab",
    nav_stack: "Skills",
    nav_contact: "Contact",
    btn_copy_email: "Copy Email",
    hero_status: "Available for AI Engineering Internships &amp; Projects",
    hero_headline: 'Engineering intelligent systems,<br><span class="tech-gradient">leading teams &amp; bridging code with real-world impact.</span>',
    hero_subtext: "Hi, I'm <strong class='text-highlight'>Violeta Sánchez</strong>. I'm an <strong>Artificial Intelligence Engineering student</strong> at Rey Juan Carlos University in Madrid. I specialize in Machine Learning, Computer Vision, and NLP, backed by international leadership experience across Canada and the US.",
    hero_btn_projects: "EXPLORE CASE STUDIES &rarr;",
    hero_btn_lab: "INTERACTIVE AI LAB [RUN]",
    hero_btn_linkedin: "LINKEDIN PROFILE &nearr;",
    spec_core: "CORE: AI / ML / CV / NLP",
    spec_lang: "C1 ENGLISH CERTIFIED",
    spec_intl: "INTL OPERATIONS: CA &amp; US",
    telem_eng: "AI Engineering &middot; URJC",
    telem_cv: "Computer Vision &middot; OpenCV",
    telem_nlp: "NLP Engine &middot; TF-IDF",
    telem_lead: "International Ops &middot; Lead",
    about_sec_code: "[01 // ARCHITECTURAL PILLARS]",
    about_title: 'High-Throughput Intelligence.<br><span class="tech-gradient">Engineered for production reliability.</span>',
    module_1_title: "Computer Vision &amp; Deep Learning",
    module_1_desc: "Architecting real-time object detection pipelines, bounding box regression, and multi-scale feature tracking using OpenCV, PyTorch, and CNN topologies for live sensor feeds.",
    module_2_title: "NLP &amp; Semantic Classification",
    module_2_desc: "Constructing intent classification heads, N-gram TF-IDF vector embeddings, tokenization pipelines, and low-latency microservices with calibrated confidence scoring.",
    module_3_title: "Heuristic Search &amp; Spatial Math",
    module_3_desc: "Implementing A*, IDA*, and graph optimization with strict memory limits in C++ and Python. Three-year foundation in game physics, state machines, and spatial mathematics.",
    lab_sec_code: "[02 // LIVE INFERENCE BENCHMARK]",
    lab_title: 'Interactive AI Inference Lab<br><span class="tech-gradient">Real-time client-side algorithmic simulator.</span>',
    lab_tab_nlp: "01 // NLP INTENT INFERENCE",
    lab_tab_cv: "02 // VISION TRACKER",
    lab_tab_heuristic: "03 // A* SEARCH BENCHMARK",
    lab_nlp_label: "INPUT QUERY (TYPE SENTENCE OR SELECT PRESET):",
    lab_preset_lbl: "TEST PRESETS:",
    lab_preset_1: "Incident alert in Toronto camp",
    lab_preset_2: "Optimize A* graph search in C++",
    lab_preset_3: "Excursion logistics in Vancouver",
    lab_btn_nlp: "RUN INFERENCE &rarr;",
    lab_stat_intent: "DETECTED INTENT",
    lab_stat_conf: "MODEL CONFIDENCE",
    lab_stat_latency: "INFERENCE TIME",
    lab_stat_sub_lat: "LOCAL INFERENCE",
    lab_cv_btn: "TRIGGER RE-SCAN",
    lab_cv_targets: "TARGETS DETECTED",
    lab_cv_backbone: "BACKBONE",
    lab_cv_loss: "IOU LOSS",
    lab_cv_resolution: "RESOLUTION",
    lab_heuristic_btn: "EXECUTE A* GRAPH SEARCH &rarr;",
    lab_heuristic_cost: "PATH COST",
    lab_heuristic_nodes: "EXPANDED NODES",
    lab_heuristic_time: "BENCHMARK DURATION",
    lab_heuristic_algo: "ALGORITHM",
    exp_sec_code: "[03 // FIELD LEADERSHIP &amp; LOGISTICS]",
    exp_title: 'Mission-Critical Operations<br><span class="tech-gradient">Three years of international leadership &amp; STEM education.</span>',
    exp_track_a: "TRACK A: INTERNATIONAL CAMP OPERATIONS // TAMWOOD (NORTH AMERICA)",
    exp_track_b: "TRACK B: STEM INSTRUCTION &amp; ATHLETIC COACHING // MADRID",
    exp_role_lead: "Lead Camp Coordinator &amp; Head Counselor",
    exp_toronto_desc: "Directed day-to-day operations for hundreds of international youth across Toronto, Mississauga, and Ontario. Managed crisis escalations, airport logistics, staff coordination, and cross-cultural welfare protocols.",
    exp_role_asst: "Assistant Camp Coordinator",
    exp_vancouver_desc: "Led daily activity scheduling, counselor supervision, medical emergency protocols, and large-scale excursions across Greater Vancouver and Whistler with zero critical incidents.",
    exp_ny_desc: "Supervised high-tempo Manhattan and Brooklyn field excursions, managed student transport logistics, and coordinated international group safety in high-density urban environments.",
    exp_role_stem: "Robotics &amp; Technology Instructor",
    exp_stem_desc: "Designed and delivered STEM curricula for youth aged 6-16, teaching algorithmic thinking, introductory Python, visual programming, and robotics prototyping.",
    exp_role_skate: "Figure Skating Coach &amp; Choreographer",
    exp_skate_desc: "Trained competitive and recreational figure skaters in kinematic balance, spatial discipline, and athletic performance at the Madrid Ice Skating Federation.",
    proj_sec_code: "[04 // PRODUCTION SYSTEMS &amp; RESEARCH]",
    proj_title: 'Engineered Case Studies<br><span class="tech-gradient">Algorithms, neural pipelines, and scalable architectures.</span>',
    filter_all: "ALL SYSTEMS",
    filter_ai: "AI &amp; MACHINE LEARNING",
    filter_algo: "ALGORITHMS &amp; HEURISTICS",
    filter_sys: "SYSTEMS &amp; LOGISTICS",
    proj_1_title: "Real-Time Object Detection &amp; Feature Tracking",
    proj_1_desc: "Custom visual recognition pipeline processing live camera streams with bounded Kalman tracking, multi-scale feature pyramids, and 35+ FPS throughput on resource-constrained hardware.",
    proj_2_title: "Semantic Sentiment &amp; Intent Classification Engine",
    proj_2_desc: "Containerized NLP microservice classifying multi-class feedback and operational support queues with NLTK tokenization, TF-IDF vectorization, and sub-20ms inference latency.",
    proj_3_title: "Algorithmic Graph Traversal &amp; Heuristic Benchmark Engine",
    proj_3_desc: "Comparative optimization testbed benchmarking A*, IDA*, and Branch &amp; Bound across non-uniform grid topologies, cutting state-space node expansions by over 60%.",
    proj_4_title: "High-Throughput MQTT Sensor Ingestion &amp; SQL Pipeline",
    proj_4_desc: "Distributed messaging pipeline ingesting high-frequency telemetry over MQTT, buffering streams in multi-threaded daemons, and persisting normalized metrics into relational schemas.",
    proj_5_title: "Interactive Game Mechanics &amp; Physics Engine Prototype",
    proj_5_desc: "Engineered real-time physics engine featuring Separating Axis Theorem (SAT) collision queries, kinematic impulse solvers, and state machines built from first principles in C++.",
    proj_6_title: "Tamwood Operational Resource &amp; Logistics Infrastructure",
    proj_6_desc: "Consolidated operational models in Power BI and automated Excel workbooks managing participant flights, medical notices, and excursion capacity across Toronto, Vancouver, and NYC.",
    btn_spec: "SPECIFICATION &rarr;",
    skills_sec_code: "[05 // TECHNICAL CAPABILITIES &amp; TOOLING]",
    skills_title: "Skills &amp; Technology Matrix",
    skills_sub: "Core stack applied across engineering projects.",
    skills_cat_1: "Artificial Intelligence",
    skills_cat_2: "Algorithms &amp; Optimization",
    skills_cat_3: "Programming Languages",
    skills_cat_4: "Frameworks &amp; DevOps",
    edu_sec_code: "[06 // ACADEMIC RECORD &amp; CERTIFICATIONS]",
    edu_title: "Education &amp; Credentials",
    edu_sub: "Formal degrees, certifications, and specialized programs.",
    edu_badge_1: "2023 &mdash; 2027 // CURRENT",
    edu_title_1: "BSc in Artificial Intelligence Engineering",
    edu_campus_1: "Rey Juan Carlos University (URJC) &middot; Madrid, Spain",
    edu_body_1: "Official university engineering degree focusing on Machine Learning, Deep Neural Networks, Computer Vision, Natural Language Processing, Autonomous Systems, Linear Algebra, Probability, and Algorithmic Complexity.",
    edu_badge_2: "2018 &mdash; 2021 // 3-YEAR PROGRAM",
    edu_title_2: "Game Development &amp; Design Program",
    edu_campus_2: "Arcan Studios &middot; Madrid, Spain",
    edu_body_2: "Three years of intensive technical training covering game mechanics, 2D/3D mathematics, asset pipelines, C++ programming, real-time spatial calculations, and state machines.",
    edu_badge_3: "OFFICIAL CERTIFICATION",
    edu_title_3: "Bilingual English &amp; Spanish Fluency",
    edu_campus_3: "Official C1 English Certification &middot; Native Spanish",
    edu_body_3: "Full professional working proficiency proven across three years of operational camp leadership in Canada and the United States, as well as high-level STEM teaching in Madrid.",
    contact_sec_code: "[07 // INITIATE TRANSMISSION]",
    contact_title: "Let's build something remarkable.",
    contact_sub: "Available for AI Engineering internships, projects &amp; conversations.",
    contact_intro: "// Direct communication lines open. Click to copy email or connect via professional platforms:",
    contact_copy_action: "COPY [CLIPBOARD] &rarr;",
    contact_connect_action: "CONNECT &nearr;",
    contact_dial_action: "DIAL &nearr;",
    contact_return_top: "RETURN_TO_TOP",
    modal_close_btn: "[ESC / CLOSE]",
    footer_rights: "All rights reserved.",
    footer_tagline: "Designed &amp; engineered with precision.",
    footer_top: "Back to top &uarr;"
  },
  es: {
    nav_about: "Sobre mí",
    nav_experience: "Experiencia",
    nav_work: "Proyectos",
    nav_lab: "Laboratorio",
    nav_stack: "Habilidades",
    nav_contact: "Contacto",
    btn_copy_email: "Copiar Email",
    hero_status: "Disponible para prácticas y proyectos de Ingeniería de IA",
    hero_headline: 'Desarrollando sistemas inteligentes,<br><span class="tech-gradient">liderando equipos y uniendo código con impacto real.</span>',
    hero_subtext: "Hola, soy <strong class='text-highlight'>Violeta Sánchez</strong>. Soy estudiante de <strong>Ingeniería de Inteligencia Artificial</strong> en la Universidad Rey Juan Carlos en Madrid. Me especializo en Machine Learning, Visión por Computador y PLN, respaldada por experiencia de liderazgo internacional en Canadá y Estados Unidos.",
    hero_btn_projects: "VER CASOS DE ESTUDIO &rarr;",
    hero_btn_lab: "LABORATORIO INTERACTIVO [RUN]",
    hero_btn_linkedin: "PERFIL EN LINKEDIN &nearr;",
    spec_core: "CORE: IA / ML / CV / PLN",
    spec_lang: "INGLÉS C1 CERTIFICADO",
    spec_intl: "OPERACIONES INTL: CA Y EE.UU.",
    telem_eng: "Ingeniería de IA &middot; URJC",
    telem_cv: "Visión por Computador &middot; OpenCV",
    telem_nlp: "Motor de PLN &middot; TF-IDF",
    telem_lead: "Operaciones Internacionales &middot; Lead",
    about_sec_code: "[01 // PILARES ARQUITECTÓNICOS]",
    about_title: 'Inteligencia de Alto Rendimiento.<br><span class="tech-gradient">Diseñada para fiabilidad en producción.</span>',
    module_1_title: "Visión por Computador y Deep Learning",
    module_1_desc: "Diseño de pipelines de detección de objetos en tiempo real, regresión de cuadros delimitadores y seguimiento multiescala con OpenCV, PyTorch y topologías CNN para flujos de vídeo en directo.",
    module_2_title: "PLN y Clasificación Semántica",
    module_2_desc: "Construcción de módulos clasificadores de intención, incrustaciones vectoriales TF-IDF de N-gramas, procesamiento de tokens y microservicios de baja latencia con calibración de confianza.",
    module_3_title: "Búsqueda Heurística y Matemática Espacial",
    module_3_desc: "Implementación de A*, IDA* y optimización de grafos bajo estrictos límites de memoria en C++ y Python. Base de 3 años en físicas de videojuegos, máquinas de estado y álgebra vectorial.",
    lab_sec_code: "[02 // BENCHMARK DE INFERENCIA EN VIVO]",
    lab_title: 'Laboratorio Interactivo de IA<br><span class="tech-gradient">Simulador algorítmico en tiempo real en el cliente.</span>',
    lab_tab_nlp: "01 // INFERENCIA DE INTENCIÓN PLN",
    lab_tab_cv: "02 // RASTREADOR DE VISIÓN",
    lab_tab_heuristic: "03 // BENCHMARK BÚSQUEDA A*",
    lab_nlp_label: "CONSULTA DE ENTRADA (ESCRIBE UNA FRASE O ELIGE UN PREAJUSTE):",
    lab_preset_lbl: "PREAJUSTES DE PRUEBA:",
    lab_preset_1: "Alerta de incidencia en campamento Toronto",
    lab_preset_2: "Optimizar búsqueda en grafos A* en C++",
    lab_preset_3: "Logística de excursión en Vancouver",
    lab_btn_nlp: "EJECUTAR INFERENCIA &rarr;",
    lab_stat_intent: "INTENCIÓN DETECTADA",
    lab_stat_conf: "CONFIANZA DEL MODELO",
    lab_stat_latency: "TIEMPO DE INFERENCIA",
    lab_stat_sub_lat: "INFERENCIA LOCAL",
    lab_cv_btn: "REINICIAR ESCANEO",
    lab_cv_targets: "OBJETIVOS DETECTADOS",
    lab_cv_backbone: "ARQUITECTURA BASE",
    lab_cv_loss: "PÉRDIDA IOU",
    lab_cv_resolution: "RESOLUCIÓN",
    lab_heuristic_btn: "EJECUTAR BÚSQUEDA A* &rarr;",
    lab_heuristic_cost: "COSTE DE RUTA",
    lab_heuristic_nodes: "NODOS EXPANDIDOS",
    lab_heuristic_time: "DURACIÓN BENCHMARK",
    lab_heuristic_algo: "ALGORITMO",
    exp_sec_code: "[03 // LIDERAZGO DE CAMPO Y LOGÍSTICA]",
    exp_title: 'Operaciones de Misión Crítica<br><span class="tech-gradient">Tres años de liderazgo internacional y educación STEM.</span>',
    exp_track_a: "VÍA A: OPERACIONES INTERNACIONALES DE CAMPAMENTO // TAMWOOD (NORTEAMÉRICA)",
    exp_track_b: "VÍA B: INSTRUCCIÓN STEM Y ENTRENAMIENTO DEPORTIVO // MADRID",
    exp_role_lead: "Coordinadora Principal de Campamento &amp; Head Counselor",
    exp_toronto_desc: "Dirección de operaciones diarias para cientos de jóvenes internacionales en Toronto, Mississauga y Ontario. Gestión de incidentes críticos, logística de vuelos, coordinación de personal y protocolos de bienestar.",
    exp_role_asst: "Coordinadora Asistente de Campamento",
    exp_vancouver_desc: "Programación operativa diaria, supervisión de monitores, protocolos de emergencias médicas y excursiones de gran escala en Vancouver y Whistler sin incidentes críticos.",
    exp_ny_desc: "Supervisión de excursiones de alto ritmo en Manhattan y Brooklyn, logística de transporte y seguridad grupal internacional en entornos urbanos de alta densidad.",
    exp_role_stem: "Instructora de Robótica y Tecnología",
    exp_stem_desc: "Diseño e impartición de itinerarios formativos STEM para jóvenes de 6 a 16 años, enseñando pensamiento algorítmico, iniciación a Python, programación visual y robótica.",
    exp_role_skate: "Entrenadora de Patinaje Artístico y Coreógrafa",
    exp_skate_desc: "Preparación de patinadores en competición y formación recreativa enfocada en biomecánica, disciplina espacial y técnica atlética en la Federación Madrileña.",
    proj_sec_code: "[04 // SISTEMAS EN PRODUCCIÓN E INVESTIGACIÓN]",
    proj_title: 'Casos de Estudio de Ingeniería<br><span class="tech-gradient">Algoritmos, arquitecturas neuronales y sistemas escalables.</span>',
    filter_all: "TODOS LOS SISTEMAS",
    filter_ai: "IA Y MACHINE LEARNING",
    filter_algo: "ALGORITMOS Y HEURÍSTICA",
    filter_sys: "SISTEMAS Y LOGÍSTICA",
    proj_1_title: "Detección de Objetos en Tiempo Real y Rastreo de Features",
    proj_1_desc: "Pipeline de reconocimiento visual sobre flujos de cámara con filtros de Kalman acotados, pirámides multiescala y tasa sostenida de 35+ FPS en hardware limitado.",
    proj_2_title: "Motor de Clasificación Semántica de Intenciones y Sentimiento",
    proj_2_desc: "Microservicio de PLN en contenedor para clasificar soporte y feedback multiclase con tokenización NLTK, vectorización TF-IDF y latencia inferior a 20 ms.",
    proj_3_title: "Motor Algorítmico de Grafos y Benchmark Heurístico",
    proj_3_desc: "Banco de pruebas comparativo de A*, IDA* y Branch &amp; Bound sobre cuadrículas complejas, reduciendo la expansión de nodos del espacio de estados en más del 60%.",
    proj_4_title: "Pipeline de Ingesta de Sensores MQTT y Persistencia SQL",
    proj_4_desc: "Pipeline de mensajería distribuida para telemetría de alta frecuencia vía MQTT, con demonios multihilo de almacenamiento intermedio y esquemas relacionales normalizados.",
    proj_5_title: "Prototipo de Motor de Físicas y Cinemática en Tiempo Real",
    proj_5_desc: "Motor físico en tiempo real con detección de colisiones mediante Teorema del Eje Separador (SAT), resolución cinemática de impulsos y máquinas de estado en C++ desde primeros principios.",
    proj_6_title: "Infraestructura Logística y Gestión Operativa Tamwood",
    proj_6_desc: "Modelos analíticos en Power BI y libros de cálculo automatizados para la gestión de vuelos, partes médicos y aforo de excursiones en Toronto, Vancouver y Nueva York.",
    btn_spec: "ESPECIFICACIÓN &rarr;",
    skills_sec_code: "[05 // CAPACIDADES TÉCNICAS Y HERRAMIENTAS]",
    skills_title: "Matriz de Habilidades y Tecnologías",
    skills_sub: "Stack principal aplicado en proyectos de ingeniería.",
    skills_cat_1: "Inteligencia Artificial",
    skills_cat_2: "Algoritmos y Optimización",
    skills_cat_3: "Lenguajes de Programación",
    skills_cat_4: "Frameworks y DevOps",
    edu_sec_code: "[06 // HISTORIAL ACADÉMICO Y CERTIFICACIONES]",
    edu_title: "Educación y Credenciales",
    edu_sub: "Grados oficiales, certificaciones y formación especializada.",
    edu_badge_1: "2023 &mdash; 2027 // EN CURSO",
    edu_title_1: "Grado en Ingeniería de Inteligencia Artificial",
    edu_campus_1: "Universidad Rey Juan Carlos (URJC) &middot; Madrid, España",
    edu_body_1: "Grado oficial de ingeniería enfocado en Aprendizaje Automático, Redes Neuronales Profundas, Visión por Computador, Procesamiento del Lenguaje Natural, Sistemas Autónomos, Álgebra Lineal, Probabilidad y Complejidad Algorítmica.",
    edu_badge_2: "2018 &mdash; 2021 // PROGRAMA DE 3 AÑOS",
    edu_title_2: "Programa de Desarrollo y Diseño de Videojuegos",
    edu_campus_2: "Arcan Studios &middot; Madrid, España",
    edu_body_2: "Tres años de formación técnica intensiva en mecánicas de juego, matemáticas 2D/3D, pipelines de assets, programación en C++, cálculo espacial en tiempo real y máquinas de estado.",
    edu_badge_3: "CERTIFICACIÓN OFICIAL",
    edu_title_3: "Fluidez Bilingüe Inglés y Español",
    edu_campus_3: "Certificación Oficial C1 en Inglés &middot; Español Nativo",
    edu_body_3: "Competencia profesional completa demostrada a lo largo de tres años de liderazgo operativo en campamentos de Canadá y Estados Unidos, así como docencia STEM avanzada en Madrid.",
    contact_sec_code: "[07 // INICIAR TRANSMISIÓN]",
    contact_title: "Construyamos algo extraordinario.",
    contact_sub: "Disponible para prácticas de Ingeniería de IA, proyectos y colaboraciones.",
    contact_intro: "// Líneas de comunicación directa abiertas. Haz clic para copiar email o conectar por plataformas profesionales:",
    contact_copy_action: "COPIAR [PORTAPAPELES] &rarr;",
    contact_connect_action: "CONECTAR &nearr;",
    contact_dial_action: "LLAMAR &nearr;",
    contact_return_top: "VOLVER_ARRIBA",
    modal_close_btn: "[ESC / CERRAR]",
    footer_rights: "Todos los derechos reservados.",
    footer_tagline: "Diseñado y desarrollado con precisión.",
    footer_top: "Volver arriba &uarr;"
  }
};

// Global Modal Handlers (Invoked via onclick in index.html)
window.projectDetails = {
  en: {
    cv: {
      tag: "CASE 01 // COMPUTER VISION",
      title: "Real-Time Object Detection & Feature Tracking Pipeline",
      body: `
        <p class="modal-lead">An end-to-end computer vision architecture engineered for high-throughput visual recognition, bounding regression, and temporal feature tracking in real-world streaming environments.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">BACKBONE ARCHITECTURE</span>
            <p>Custom convolutional neural network paired with OpenCV frame ingestion buffers. Employs multi-scale feature pyramids for multi-object resolution.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">TRACKING & REGRESSION</span>
            <p>Kalman state filters coupled with Intersection-over-Union (IoU) matching matrices, mitigating occlusion loss and identity jitter.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">BENCHMARK PERFORMANCE</span>
            <p>Sustains <strong>35+ FPS</strong> at 1080p stream resolution with <strong>94.2% top-1 accuracy</strong> on validation testbeds.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">RUNTIME STACK</span>
            <p>Python 3.11, OpenCV 4.x, NumPy, Scikit-learn, CNN, Matplotlib.</p>
          </div>
        </div>
      `
    },
    nlp: {
      tag: "CASE 02 // NATURAL LANGUAGE PROCESSING",
      title: "Semantic Sentiment & Intent Classification Engine",
      body: `
        <p class="modal-lead">A low-latency production NLP service engineered to parse unstructured human text, extract operational feedback, and classify multi-class intent vectors with sub-25ms latency.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">PIPELINE & TOKENIZATION</span>
            <p>RegEx lexical normalization, stop-word elimination, Part-Of-Speech (POS) tagging, and WordNet lemmatization via NLTK.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">VECTOR SPACE EMBEDDING</span>
            <p>N-gram TF-IDF matrices (sublinear term frequency scaling) coupled with dense linear classification heads.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">API MICROSERVICE</span>
            <p>Containerized Flask REST microservice accepting JSON payloads and returning classification distributions with calibrated confidence metrics.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">RUNTIME STACK</span>
            <p>Python, NLTK, Scikit-learn, Flask, REST API, Docker.</p>
          </div>
        </div>
      `
    },
    search: {
      tag: "CASE 03 // HEURISTIC SEARCH & OPTIMIZATION",
      title: "Algorithmic Graph Traversal & Heuristic Benchmark Engine",
      body: `
        <p class="modal-lead">High-performance C++ and Python search engine benchmarking informed search algorithms against complex state graphs and navigation grids.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">ALGORITHMIC SUITE</span>
            <p>Engineered A*, Iterative Deepening A* (IDA*), Branch & Bound, and Genetic Algorithms for combinatorial routing problems.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">HEURISTIC PROOFS</span>
            <p>Mathematical proof of admissibility and consistency guarantees zero suboptimal paths while cutting state-space expansion by 60%+.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">MEMORY CONSTRAINTS</span>
            <p>C++ bitset state representations, custom min-heap priority queues, and zero-allocation node recycling.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">RUNTIME STACK</span>
            <p>C++17, Python, STL Containers, Graph Theory, Combinatorial Optimization.</p>
          </div>
        </div>
      `
    },
    iot: {
      tag: "CASE 04 // DISTRIBUTED TELEMETRY & IOT",
      title: "High-Throughput MQTT Sensor Ingestion Pipeline",
      body: `
        <p class="modal-lead">Resilient distributed messaging architecture constructed to capture, buffer, and persist high-frequency telemetry metrics from remote edge nodes.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">MESSAGING BROKER</span>
            <p>MQTT protocol integration ensuring deterministic delivery and low packet overhead under constrained wireless bandwidth.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">PERSISTENCE LAYER</span>
            <p>Asynchronous multi-threaded ingestion daemon batching telemetry into normalized relational SQL tables with real-time indexing.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">CONTAINER ARCHITECTURE</span>
            <p>Multi-stage Docker containerization ready for cloud deployment and horizontal scaling across microservices.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">RUNTIME STACK</span>
            <p>MQTT, Python, SQL, Docker, Linux, Bash.</p>
          </div>
        </div>
      `
    },
    game: {
      tag: "CASE 05 // REAL-TIME MECHANICS & SPATIAL MATH",
      title: "Interactive Mechanics & Physics Engine Prototype",
      body: `
        <p class="modal-lead">Built during a 3-year curriculum at Arcan Studios, this prototype implements real-time collision detection, impulse response mechanics, and state machines from mathematical first principles.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">PHYSICS CALCULATIONS</span>
            <p>Separating Axis Theorem (SAT) collision queries, kinematic integration, and elastic restitution without black-box engines.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">STATE ORCHESTRATION</span>
            <p>Hierarchical Finite State Machines (HFSM) managing entity interactions, animation blending, and frame interpolation.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">FRAME STABILITY</span>
            <p>Fixed 60 FPS tick loop with delta-time accumulator, decoupling physical simulation from visual frame presentation.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">RUNTIME STACK</span>
            <p>C++, Arcan Studios Curriculum, Spatial Mathematics, Vector Calculus.</p>
          </div>
        </div>
      `
    },
    logistics: {
      tag: "CASE 06 // OPERATIONS ANALYTICS & LOGISTICS",
      title: "Tamwood Operational Resource & Logistics Infrastructure",
      body: `
        <p class="modal-lead">Data modeling and analytical operations system orchestrating international youth camp logistics, excursions, and crisis triage across Toronto, Vancouver, and New York.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">DATA AGGREGATION</span>
            <p>Unified data streams consolidating multi-airport arrivals, dietary restrictions, accommodation capacity, and inter-city transit.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">BUSINESS INTELLIGENCE</span>
            <p>Custom Microsoft Power BI executive dashboards providing camp directors with real-time incident tracking and capacity forecasting.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">OPERATIONAL IMPACT</span>
            <p>Zero critical logistical lapses across 3 international summer campaigns hosting hundreds of international students.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">RUNTIME STACK</span>
            <p>Microsoft Power BI, Advanced Excel Analytics, Operations Management, International Crisis Protocol.</p>
          </div>
        </div>
      `
    }
  },
  es: {
    cv: {
      tag: "CASO 01 // VISIÓN POR COMPUTADOR",
      title: "Pipeline de Detección de Objetos y Seguimiento en Tiempo Real",
      body: `
        <p class="modal-lead">Arquitectura integral de visión por computador diseñada para reconocimiento visual de alto rendimiento, regresión de cuadros delimitadores y seguimiento temporal en tiempo real sobre flujos de vídeo.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">ARQUITECTURA BASE</span>
            <p>Red neuronal convolucional personalizada acoplada a buffers de ingesta de frames de OpenCV. Emplea pirámides de características multiescala para detección simultánea.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">SEGUIMIENTO Y REGRESIÓN</span>
            <p>Filtros de estado de Kalman combinados con matrices de emparejamiento IoU, mitigando la pérdida por oclusión y el parpadeo de identidad.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">RENDIMIENTO BENCHMARK</span>
            <p>Mantiene más de <strong>35 FPS</strong> a resolución de 1080p con <strong>94.2% de precisión top-1</strong> en bancos de pruebas de validación.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">STACK EN EJECUCIÓN</span>
            <p>Python 3.11, OpenCV 4.x, NumPy, Scikit-learn, CNN, Matplotlib.</p>
          </div>
        </div>
      `
    },
    nlp: {
      tag: "CASO 02 // PROCESAMIENTO DEL LENGUAJE NATURAL",
      title: "Motor de Análisis Semántico y Clasificación de Intenciones",
      body: `
        <p class="modal-lead">Microservicio de PLN en producción de muy baja latencia, concebido para analizar texto no estructurado, clasificar soporte operativo y predecir vectores de intención en menos de 25 ms.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">PIPELINE Y TOKENIZACIÓN</span>
            <p>Normalización léxica por expresiones regulares, eliminación de stop-words, etiquetado gramatical (POS) y lematización WordNet con NLTK.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">INCRUSTACIÓN VECTORIAL</span>
            <p>Matrices TF-IDF de N-gramas con escalado sublineal combinadas con cabezales clasificadores lineales densos.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">MICROSERVICIO REST</span>
            <p>Microservicio Flask en contenedor Docker que recibe cargas JSON y devuelve distribuciones de clasificación con métricas de confianza calibradas.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">STACK EN EJECUCIÓN</span>
            <p>Python, NLTK, Scikit-learn, Flask, API REST, Docker.</p>
          </div>
        </div>
      `
    },
    search: {
      tag: "CASO 03 // BÚSQUEDA HEURÍSTICA Y OPTIMIZACIÓN",
      title: "Motor Algorítmico de Grafos y Benchmark Heurístico",
      body: `
        <p class="modal-lead">Banco de pruebas de alto rendimiento en C++ y Python que evalúa algoritmos de búsqueda informada frente a grafos de estado y mallas de navegación complejas.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">BATERÍA ALGORÍTMICA</span>
            <p>Implementación de A*, Búsqueda A* con Profundización Iterativa (IDA*), Branch &amp; Bound y Algoritmos Genéticos para problemas combinatorios de rutas.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">DEMOSTRACIONES HEURÍSTICAS</span>
            <p>Demostración matemática de admisibilidad y consistencia garantizando caminos óptimos y reduciendo la expansión del espacio de estados en más del 60%.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">GESTIÓN DE MEMORIA</span>
            <p>Representación de estados con bitsets en C++, colas de prioridad min-heap optimizadas y reciclaje de memoria sin asignaciones en bucle caliente.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">STACK EN EJECUCIÓN</span>
            <p>C++17, Python, Contenedores STL, Teoría de Grafos, Optimización Combinatoria.</p>
          </div>
        </div>
      `
    },
    iot: {
      tag: "CASO 04 // TELEMETRÍA DISTRIBUIDA E IOT",
      title: "Pipeline MQTT de Ingesta de Sensores de Alto Rendimiento",
      body: `
        <p class="modal-lead">Arquitectura de mensajería distribuida resistente desarrollada para capturar, almacenar en búfer y persistir métricas telemétricas de alta frecuencia desde nodos periféricos.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">BRÓKER DE MENSAJERÍA</span>
            <p>Integración de protocolo MQTT con entrega determinista y mínimo consumo de ancho de banda en conexiones móviles o restringidas.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">CAPA DE PERSISTENCIA</span>
            <p>Demonio asíncrono multihilo que vuelca la telemetría en tablas relacionales SQL normalizadas con indexación en tiempo real.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">CONTENEDORIZACIÓN</span>
            <p>Contenedorización Docker multietapa lista para despliegue en Google Cloud Run y escalado horizontal entre microservicios.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">STACK EN EJECUCIÓN</span>
            <p>MQTT, Python, SQL, Docker, Linux, Bash.</p>
          </div>
        </div>
      `
    },
    game: {
      tag: "CASO 05 // MECÁNICAS EN TIEMPO REAL Y MATEMÁTICA ESPACIAL",
      title: "Prototipo de Motor de Físicas y Cinemática en Tiempo Real",
      body: `
        <p class="modal-lead">Desarrollado durante el programa de 3 años en Arcan Studios, este prototipo implementa detección de colisiones en tiempo real, cinemática de impulsos y máquinas de estado desde primeros principios matemáticos.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">CÁLCULOS FÍSICOS</span>
            <p>Consultas de colisión por Teorema del Eje Separador (SAT), integración cinemática y restitución elástica sin recurrir a motores externos.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">ORQUESTACIÓN DE ESTADOS</span>
            <p>Máquinas de Estados Finitos Jerárquicas (HFSM) controlando interacción de entidades, transiciones de animación e interpolación de frames.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">ESTABILIDAD DE TICK</span>
            <p>Bucle a 60 FPS fijos con acumulador delta-time, desacoplando con precisión la simulación física de la tasa de refresco gráfica.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">STACK EN EJECUCIÓN</span>
            <p>C++, Currículo Arcan Studios, Matemáticas Espaciales, Cálculo Vectorial.</p>
          </div>
        </div>
      `
    },
    logistics: {
      tag: "CASO 06 // ANALÍTICA DE OPERACIONES Y LOGÍSTICA",
      title: "Infraestructura Logística y Gestión Operativa Tamwood",
      body: `
        <p class="modal-lead">Sistema analítico y de modelado de datos que orquesta la logística de campamentos juveniles internacionales, transporte de excursiones y triaje de crisis en Toronto, Vancouver y Nueva York.</p>
        
        <div class="modal-tech-grid">
          <div class="modal-block">
            <span class="modal-block-lbl">AGREGACIÓN DE DATOS</span>
            <p>Canales unificados que sincronizan llegadas aéreas múltiples, requerimientos médicos, aforos de alojamiento y transportes urbanos.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">BUSINESS INTELLIGENCE</span>
            <p>Cuadros de mando ejecutivos en Microsoft Power BI que permitieron a la dirección monitorizar incidencias y prever capacidad al instante.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">IMPACTO EN CAMPO</span>
            <p>Cero contingencias críticas en 3 campañas internacionales sucesivas al frente de cientos de participantes extranjeros.</p>
          </div>
          <div class="modal-block">
            <span class="modal-block-lbl">STACK EN EJECUCIÓN</span>
            <p>Microsoft Power BI, Analítica Avanzada en Excel, Gestión de Operaciones, Protocolo Internacional de Crisis.</p>
          </div>
        </div>
      `
    }
  }
};

window.showProjectModal = function(id) {
  const modal = document.getElementById('project-modal');
  const modalTag = document.getElementById('modal-tag');
  const modalContent = document.getElementById('modal-content');
  const lang = window.currentLang || 'en';
  const data = (window.projectDetails[lang] && window.projectDetails[lang][id]) || (window.projectDetails.en && window.projectDetails.en[id]);

  if (!modal || !modalContent || !data) return;

  if (modalTag) modalTag.textContent = data.tag;
  modalContent.innerHTML = `
    <h3 class="modal-title">${data.title}</h3>
    ${data.body}
  `;

  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

// Language Switcher Controller
function setLanguage(lang) {
  if (!translations[lang]) return;
  window.currentLang = lang;
  try {
    localStorage.setItem('portfolio_lang', lang);
  } catch (err) {}

  document.documentElement.lang = lang;

  // Toggle switcher button states
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  // Update text nodes
  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Update dynamic input and presets in NLP Lab
  const nlpInput = document.getElementById('nlp-input');
  if (nlpInput) {
    if (lang === 'es') {
      nlpInput.placeholder = "Escribe una consulta de prueba (ej. Optimizar ruta en C++ o Alerta logística)...";
      if (!nlpInput.value || nlpInput.value === "Incident alert in Toronto camp" || nlpInput.value === "Alerta de incidencia en campamento Toronto") {
        nlpInput.value = "Alerta de incidencia en campamento Toronto";
      }
    } else {
      nlpInput.placeholder = "Type an evaluation query (e.g., Optimize A* route or Camp emergency)...";
      if (!nlpInput.value || nlpInput.value === "Incident alert in Toronto camp" || nlpInput.value === "Alerta de incidencia en campamento Toronto") {
        nlpInput.value = "Incident alert in Toronto camp";
      }
    }
  }

  // Update preset button data-text values
  const preset1 = document.querySelector('.preset-btn[data-i18n="lab_preset_1"]');
  const preset2 = document.querySelector('.preset-btn[data-i18n="lab_preset_2"]');
  const preset3 = document.querySelector('.preset-btn[data-i18n="lab_preset_3"]');
  if (preset1) preset1.setAttribute('data-text', lang === 'es' ? 'Alerta de incidencia en campamento Toronto' : 'Incident alert in Toronto camp');
  if (preset2) preset2.setAttribute('data-text', lang === 'es' ? 'Optimizar búsqueda en grafos A* en C++' : 'Optimize A* graph search in C++');
  if (preset3) preset3.setAttribute('data-text', lang === 'es' ? 'Logística de excursión en Vancouver' : 'Excursion logistics in Vancouver');
}

// Main DOM Initializer
document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     0. Language Switcher Initialization
     ========================================================================== */
  let savedLang = 'en';
  try {
    savedLang = localStorage.getItem('portfolio_lang') || 'en';
  } catch (e) {}

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== window.currentLang) {
        setLanguage(targetLang);
        showToast(targetLang === 'es' ? "IDIOMA: Español [ES]" : "LANGUAGE: English [EN]");
      }
    });
  });

  setLanguage(savedLang);

  /* ==========================================================================
     1. Neural Constellation Canvas (Interactive particle network)
     ========================================================================== */
  const canvas = document.getElementById('neural-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouse = { x: -1000, y: -1000 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = -1000;
      mouse.y = -1000;
    });

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    });

    const particleCount = window.innerWidth < 768 ? 28 : 55;
    let particles = [];

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.radius = Math.random() * 1.8 + 1;
        this.isCyan = Math.random() > 0.4;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Subtle mouse repulsion / interaction
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0) {
          const force = (120 - dist) / 120;
          this.x -= (dx / dist) * force * 1.2;
          this.y -= (dy / dist) * force * 1.2;
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.isCyan ? 'rgba(6, 182, 212, 0.7)' : 'rgba(139, 92, 246, 0.7)';
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }

    initParticles();

    function renderCanvas() {
      ctx.clearRect(0, 0, width, height);

      // Connect particles
      const maxDist = 130;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = particles[i].isCyan
              ? `rgba(6, 182, 212, ${alpha})`
              : `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Connect to mouse pointer
      if (mouse.x > 0 && mouse.y > 0) {
        for (let i = 0; i < particles.length; i++) {
          const dx = mouse.x - particles[i].x;
          const dy = mouse.y - particles[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.35;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(renderCanvas);
    }

    requestAnimationFrame(renderCanvas);
  }

  /* ==========================================================================
     2. Navigation Scrollspy, Pill Tracker & Mobile Menu
     ========================================================================== */
  const nav = document.getElementById('nav-menu');
  const navIndicator = document.getElementById('nav-slider');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], main[id]');

  function updateNavIndicator(targetLink) {
    if (!targetLink || !navIndicator || window.innerWidth <= 840) {
      if (navIndicator) navIndicator.style.opacity = '0';
      return;
    }
    const linkRect = targetLink.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();

    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.left = `${linkRect.left - navRect.left}px`;
    navIndicator.style.opacity = '1';
  }

  function handleScrollSpy() {
    const scrollY = window.pageYOffset;
    let currentSectionId = '';

    sections.forEach(section => {
      const top = section.offsetTop - 150;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
        updateNavIndicator(link);
      }
    });

    if (!currentSectionId && navIndicator) {
      navIndicator.style.opacity = '0';
    }
  }

  window.addEventListener('scroll', handleScrollSpy, { passive: true });
  window.addEventListener('resize', handleScrollSpy);
  handleScrollSpy();

  // Mobile menu button
  const mobileToggle = document.getElementById('mobile-toggle');
  if (mobileToggle && nav) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      nav.classList.toggle('show');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('show');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ==========================================================================
     3. Toast Notifications & Clipboard Handling
     ========================================================================== */
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  function setupCopyButton(btnId) {
    const btn = document.getElementById(btnId);
    if (!btn) return;

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-email') || 'violetaolivencia@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email)
          .then(() => {
            btn.classList.add('copied');
            setTimeout(() => btn.classList.remove('copied'), 2000);
            const isEs = window.currentLang === 'es';
            showToast(isEs ? `PORTAPAPELES: Copiado ${email}` : `CLIPBOARD: Copied ${email}`);
          })
          .catch(() => {
            window.location.href = `mailto:${email}`;
          });
      } else {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  setupCopyButton('quick-copy-email');
  setupCopyButton('contact-copy-btn');

  /* ==========================================================================
     4. Interactive AI Inference Laboratory / Playground
     ========================================================================== */

  // Tab switching (NLP, Computer Vision, Heuristic Search)
  const labTabs = document.querySelectorAll('.lab-tab');
  const labViews = {
    nlp: document.getElementById('view-nlp'),
    cv: document.getElementById('view-cv'),
    heuristic: document.getElementById('view-heuristic')
  };

  labTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      labTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const mode = tab.getAttribute('data-mode');
      Object.keys(labViews).forEach(key => {
        if (labViews[key]) {
          labViews[key].classList.toggle('active', key === mode);
        }
      });

      // If heuristic mode opened, trigger initial graph render
      if (mode === 'heuristic') {
        renderGraphDisplay();
      }
    });
  });

  // Mode 1: NLP Simulator
  const nlpInput = document.getElementById('nlp-input');
  const btnRunNlp = document.getElementById('btn-run-nlp');
  const nlpIntent = document.getElementById('nlp-intent');
  const nlpTokens = document.getElementById('nlp-tokens');
  const nlpConfidence = document.getElementById('nlp-confidence');
  const nlpBar = document.getElementById('nlp-bar');
  const nlpLatency = document.getElementById('nlp-latency');
  const presetBtns = document.querySelectorAll('.preset-btn');

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-text');
      if (nlpInput && text) {
        nlpInput.value = text;
        runNlpInference();
      }
    });
  });

  if (btnRunNlp && nlpInput) {
    btnRunNlp.addEventListener('click', runNlpInference);
    nlpInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runNlpInference();
    });
  }

  function runNlpInference() {
    if (!nlpInput) return;
    const rawText = nlpInput.value.trim();
    if (!rawText) return;

    const isEs = window.currentLang === 'es';
    if (btnRunNlp) {
      btnRunNlp.disabled = true;
      btnRunNlp.textContent = isEs ? "Procesando..." : "Inferring...";
    }

    const lower = rawText.toLowerCase();
    const words = rawText.split(/\s+/).filter(Boolean);
    const tokenCount = words.length;

    // Simulated Model Output based on semantics
    let intent = "OPERATIONAL_EXCELLENCE";
    let conf = 98.4;
    let latency = (12.4 + Math.random() * 4.5).toFixed(1);

    if (lower.includes('delay') || lower.includes('crisis') || lower.includes('incident') || lower.includes('incidencia') || lower.includes('alert') || lower.includes('alerta') || lower.includes('emergency')) {
      intent = "INCIDENT_ALERT_TRIAGE";
      conf = 97.6 + (Math.random() * 2 - 1) * 0.8;
      latency = (16.8 + Math.random() * 3).toFixed(1);
    } else if (lower.includes('algorithm') || lower.includes('algoritmo') || lower.includes('search') || lower.includes('búsqueda') || lower.includes('busqueda') || lower.includes('heuristic') || lower.includes('heuríst') || lower.includes('c++') || lower.includes('graph') || lower.includes('grafo')) {
      intent = "ALGORITHM_OPTIMIZATION";
      conf = 99.2 + (Math.random() * 0.6 - 0.3);
      latency = (10.9 + Math.random() * 2).toFixed(1);
    } else if (lower.includes('toronto') || lower.includes('vancouver') || lower.includes('logistics') || lower.includes('logística') || lower.includes('camp') || lower.includes('campamento') || lower.includes('power bi')) {
      intent = "OPERATIONAL_EXCELLENCE";
      conf = 98.6 + (Math.random() * 0.8 - 0.4);
      latency = (13.5 + Math.random() * 2.2).toFixed(1);
    } else {
      intent = "SYNTAX_CLASSIFICATION_OK";
      conf = 93.8 + (Math.random() * 3);
      latency = (15.1 + Math.random() * 2.5).toFixed(1);
    }

    conf = Math.min(99.9, Math.max(88.0, conf)).toFixed(1);

    setTimeout(() => {
      if (nlpIntent) nlpIntent.textContent = intent;
      if (nlpTokens) nlpTokens.textContent = isEs
        ? `${tokenCount} tokens · Vector TF-IDF [1x512]`
        : `${tokenCount} tokens · TF-IDF vector [1x512]`;
      if (nlpConfidence) nlpConfidence.textContent = `${conf}%`;
      if (nlpBar) nlpBar.style.width = `${conf}%`;
      if (nlpLatency) nlpLatency.textContent = `${latency} ms`;

      if (btnRunNlp) {
        btnRunNlp.disabled = false;
        btnRunNlp.innerHTML = isEs ? "EJECUTAR INFERENCIA &rarr;" : "RUN INFERENCE &rarr;";
      }
    }, 220);
  }

  // Mode 2: Computer Vision Frame Rescan Simulator
  const btnTriggerCv = document.getElementById('cv-trigger-scan');
  const cvFrame = document.getElementById('cv-frame');

  if (btnTriggerCv && cvFrame) {
    btnTriggerCv.addEventListener('click', () => {
      const isEs = window.currentLang === 'es';
      btnTriggerCv.disabled = true;
      btnTriggerCv.textContent = isEs ? "Escaneando frame..." : "Scanning frame...";

      // Inject Laser Scanline
      let scanline = cvFrame.querySelector('.cv-scanline');
      if (!scanline) {
        scanline = document.createElement('div');
        scanline.className = 'cv-scanline';
        scanline.style.cssText = `
          position: absolute;
          top: 0; left: 0; right: 0; height: 3px;
          background: #06b6d4;
          box-shadow: 0 0 15px #06b6d4, 0 0 30px #06b6d4;
          z-index: 10;
          pointer-events: none;
          animation: cvScanMove 0.85s cubic-bezier(0.4, 0, 0.2, 1);
        `;
        cvFrame.appendChild(scanline);
      }

      // Add dynamic scan style if not yet injected
      if (!document.getElementById('cv-scan-keyframes')) {
        const style = document.createElement('style');
        style.id = 'cv-scan-keyframes';
        style.textContent = `
          @keyframes cvScanMove {
            0% { top: 0%; opacity: 0; }
            20% { opacity: 1; }
            80% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
          }
        `;
        document.head.appendChild(style);
      }

      // Re-trigger animation
      scanline.style.animation = 'none';
      void scanline.offsetWidth;
      scanline.style.animation = 'cvScanMove 0.85s cubic-bezier(0.4, 0, 0.2, 1)';

      // Temporarily pulse boxes
      const boxes = cvFrame.querySelectorAll('.cv-box');
      boxes.forEach(b => (b.style.opacity = '0.3'));

      setTimeout(() => {
        boxes.forEach(b => (b.style.opacity = '1'));
        btnTriggerCv.disabled = false;
        btnTriggerCv.textContent = isEs ? "Objetivos fijados [3 Detectados]" : "Frame Locked [3 Targets]";
        showToast(isEs
          ? "VISIÓN POR COMPUTADOR: Frame 1920x1080 fijado (IoU = 0.96)"
          : "COMPUTER VISION: Frame 1920x1080 locked (IoU = 0.96)");
      }, 900);
    });
  }

  // Mode 3: A* Search Route Traversal Simulator
  const graphDisplay = document.getElementById('graph-display');
  const btnRunHeuristic = document.getElementById('btn-run-heuristic');
  const nodesExpandedEl = document.getElementById('nodes-expanded');
  const pathCostEl = document.getElementById('path-cost');

  function renderGraphDisplay() {
    if (!graphDisplay) return;

    graphDisplay.innerHTML = `
      <svg viewBox="0 0 540 240" class="graph-svg" style="width: 100%; height: 100%; display: block;" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="glow-violet" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <!-- Edges (Inactive) -->
        <g id="graph-edges" stroke="rgba(255, 255, 255, 0.12)" stroke-width="1.5" stroke-dasharray="3,3">
          <!-- Madrid to Toronto/Vancouver -->
          <line id="edge-0-1" x1="60" y1="120" x2="160" y2="60" />
          <line id="edge-0-2" x1="60" y1="120" x2="160" y2="180" />
          <!-- Layer 1 to Layer 2 -->
          <line id="edge-1-3" x1="160" y1="60" x2="280" y2="50" />
          <line id="edge-1-4" x1="160" y1="60" x2="280" y2="130" />
          <line id="edge-2-4" x1="160" y1="180" x2="280" y2="130" />
          <line id="edge-2-5" x1="160" y1="180" x2="280" y2="200" />
          <!-- Layer 2 to Hub / Goal -->
          <line id="edge-3-6" x1="280" y1="50" x2="400" y2="90" />
          <line id="edge-4-6" x1="280" y1="130" x2="400" y2="90" />
          <line id="edge-4-7" x1="280" y1="130" x2="400" y2="170" />
          <line id="edge-5-7" x1="280" y1="200" x2="400" y2="170" />
          <line id="edge-6-8" x1="400" y1="90" x2="490" y2="120" />
          <line id="edge-7-8" x1="400" y1="170" x2="490" y2="120" />
        </g>

        <!-- Optimal Path Overlay -->
        <g id="optimal-path" stroke="#10b981" stroke-width="2.5" fill="none" opacity="0.95">
          <polyline id="opt-polyline" points="60,120 160,60 280,50 400,90 490,120" stroke-dasharray="6,3" />
        </g>

        <!-- Nodes -->
        <g id="graph-nodes">
          <!-- Start: Madrid -->
          <g id="node-0" transform="translate(60, 120)">
            <circle r="14" fill="#0f172a" stroke="#06b6d4" stroke-width="2" filter="url(#glow-cyan)" />
            <circle r="4" fill="#06b6d4" />
            <text y="-20" text-anchor="middle" fill="#06b6d4" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700">START: MAD</text>
          </g>

          <!-- Toronto YYZ -->
          <g id="node-1" transform="translate(160, 60)">
            <circle r="11" fill="#0f172a" stroke="#8b5cf6" stroke-width="1.5" />
            <circle r="3" fill="#8b5cf6" />
            <text y="-16" text-anchor="middle" fill="#94a3b8" font-family="'JetBrains Mono', monospace" font-size="8">YYZ [TOR]</text>
          </g>

          <!-- Vancouver YVR -->
          <g id="node-2" transform="translate(160, 180)">
            <circle r="11" fill="#0f172a" stroke="#8b5cf6" stroke-width="1.5" />
            <circle r="3" fill="#8b5cf6" />
            <text y="24" text-anchor="middle" fill="#94a3b8" font-family="'JetBrains Mono', monospace" font-size="8">YVR [VAN]</text>
          </g>

          <!-- Node 3 -->
          <g id="node-3" transform="translate(280, 50)">
            <circle r="11" fill="#0f172a" stroke="#8b5cf6" stroke-width="1.5" />
            <circle r="3" fill="#8b5cf6" />
            <text y="-16" text-anchor="middle" fill="#94a3b8" font-family="'JetBrains Mono', monospace" font-size="8">CNN_FEAT</text>
          </g>

          <!-- Node 4 -->
          <g id="node-4" transform="translate(280, 130)">
            <circle r="11" fill="#0f172a" stroke="#475569" stroke-width="1.5" />
            <circle r="3" fill="#475569" />
            <text y="-16" text-anchor="middle" fill="#94a3b8" font-family="'JetBrains Mono', monospace" font-size="8">ROUTING</text>
          </g>

          <!-- Node 5 -->
          <g id="node-5" transform="translate(280, 200)">
            <circle r="11" fill="#0f172a" stroke="#475569" stroke-width="1.5" />
            <circle r="3" fill="#475569" />
            <text y="24" text-anchor="middle" fill="#94a3b8" font-family="'JetBrains Mono', monospace" font-size="8">LOG_CACHE</text>
          </g>

          <!-- Node 6 -->
          <g id="node-6" transform="translate(400, 90)">
            <circle r="11" fill="#0f172a" stroke="#8b5cf6" stroke-width="1.5" />
            <circle r="3" fill="#8b5cf6" />
            <text y="-16" text-anchor="middle" fill="#94a3b8" font-family="'JetBrains Mono', monospace" font-size="8">JFK [NYC]</text>
          </g>

          <!-- Node 7 -->
          <g id="node-7" transform="translate(400, 170)">
            <circle r="11" fill="#0f172a" stroke="#475569" stroke-width="1.5" />
            <circle r="3" fill="#475569" />
            <text y="24" text-anchor="middle" fill="#94a3b8" font-family="'JetBrains Mono', monospace" font-size="8">EDGE_SYNC</text>
          </g>

          <!-- Goal -->
          <g id="node-8" transform="translate(490, 120)">
            <circle r="14" fill="#0f172a" stroke="#10b981" stroke-width="2" filter="url(#glow-cyan)" />
            <circle r="5" fill="#10b981" />
            <text y="-20" text-anchor="middle" fill="#10b981" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700">GOAL: DEPLOY</text>
          </g>
        </g>
      </svg>
    `;
  }

  renderGraphDisplay();

  if (btnRunHeuristic) {
    btnRunHeuristic.addEventListener('click', () => {
      const isEs = window.currentLang === 'es';
      btnRunHeuristic.disabled = true;
      btnRunHeuristic.textContent = isEs ? "Explorando Grafo (A*)..." : "Traversing Graph (A*)...";

      const polyline = document.getElementById('opt-polyline');
      if (polyline) polyline.style.opacity = '0.2';

      let count = 0;
      const interval = setInterval(() => {
        count++;
        if (nodesExpandedEl) {
          nodesExpandedEl.textContent = isEs
            ? `${count} / 24 nodos totales`
            : `${count} / 24 total nodes`;
        }
        if (count >= 8) {
          clearInterval(interval);
          if (polyline) polyline.style.opacity = '1';
          if (pathCostEl) {
            pathCostEl.textContent = isEs ? "Óptimo (g(n) = 14.8)" : "Optimal (g(n) = 14.8)";
          }
          btnRunHeuristic.disabled = false;
          btnRunHeuristic.textContent = isEs ? "Recalcular Ruta Óptima" : "Recompute Optimal Route";
          showToast(isEs
            ? "BÚSQUEDA A*: Ruta óptima admisible verificada (0.42 ms)"
            : "A* SEARCH: Optimal admissible path verified (0.42 ms)");
        }
      }, 55);
    });
  }

  /* ==========================================================================
     5. Projects Category Filtering (AI/ML, Algorithms, Systems)
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.proj-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ==========================================================================
     6. Live Madrid CET Clock & Telemetry
     ========================================================================== */
  function updateMadridTime() {
    const clockEl = document.getElementById('live-clock');
    if (!clockEl) return;
    try {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Madrid',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      clockEl.textContent = `${formatter.format(now)} CET`;
    } catch (err) {
      clockEl.textContent = new Date().toLocaleTimeString();
    }
  }

  setInterval(updateMadridTime, 1000);
  updateMadridTime();

  // Dynamic Current Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ==========================================================================
     7. Modal Close Triggers (ESC key and Outside Click)
     ========================================================================== */
  const modal = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  if (modalCloseBtn && modal) {
    modalCloseBtn.addEventListener('click', window.closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) window.closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('show')) {
        window.closeModal();
      }
    });
  }

});
