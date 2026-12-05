export const projects = [
  {
    slug: "task-management", number: "01", title: "Task Management System", category: "Full-stack SaaS", year: "2026", photo: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&fm=jpg&q=82&w=1200",
    stack: ["React", "Express", "MongoDB", "Redux", "Tailwind CSS"], accent: "lime", visual: "TASK",
    description: "A complete project-management workspace for organizing projects, tasks, priorities, users and notifications from one dashboard.",
    overview: "Built as a practical full-stack productivity system, this application brings project planning, task tracking and team-oriented workflows into a single interface. The dashboard gives users a quick view of project and task progress while dedicated screens handle everyday management work.",
    features: ["Dashboard metrics for projects and tasks", "Task creation, filtering, sorting and pagination", "Project and user assignment workflows", "Status, priority, due-date and overdue handling", "Notifications with read and read-all actions", "Authentication and role-aware administration"],
    role: "Full-stack development, UI implementation, API integration and database workflows",
    challenge: "Keeping multiple task states, filters and dashboard metrics consistent while making the interface easy to scan.",
    outcome: "A structured productivity application that demonstrates CRUD workflows, state management, REST APIs and MongoDB persistence."
  },
  {
    slug: "ecommerce", number: "02", title: "E-Commerce Web App", category: "MERN commerce", year: "2026", photo: "https://images.unsplash.com/photo-1778146476147-5f8d4bd03c79?auto=format&fit=crop&fm=jpg&q=82&w=1200",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Multer"], accent: "violet", visual: "SHOP",
    description: "A full shopping experience with authentication, products, cart and order flows, admin controls and image uploads.",
    overview: "This MERN-style commerce project covers the main journey from account creation to product discovery, cart management and order placement. It also includes an administrative side for managing products and uploaded product images.",
    features: ["Customer registration and login", "Product browsing and individual product views", "Cart and order workflow", "Admin product add, update and delete operations", "Image upload handling with Multer", "Protected API routes and role-aware access"],
    role: "Full-stack development with a focus on API design, authentication and commerce workflows",
    challenge: "Connecting frontend product state with protected backend routes while keeping customer and admin flows separate.",
    outcome: "A functional commerce foundation that demonstrates authentication, CRUD operations, file uploads, cart logic and order-related APIs."
  },
  {
    slug: "netflix-clone", number: "03", title: "Netflix-Inspired App", category: "Streaming UI", year: "2026", photo: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&fm=jpg&q=82&w=1200",
    stack: ["React", "Vite", "Node.js", "MongoDB", "CSS"], accent: "red", visual: "PLAY",
    description: "A streaming-style experience with signup/login flow, dashboard, movie details, trailers, profiles and a Netflix-inspired FAQ flow.",
    overview: "A streaming-platform concept designed around a cinematic browsing experience. The project focuses on the journey from signup to login and into a dashboard with movie discovery, profile access, details, trailers and FAQ content.",
    features: ["Signup followed by login before dashboard access", "Streaming-style dashboard and movie discovery", "Movie details and trailer section", "Profile navigation from the user avatar", "Frequently asked questions section", "Responsive cinematic interface"],
    role: "Frontend architecture, authentication flow, UI styling and feature integration",
    challenge: "Creating a familiar streaming experience while keeping navigation, authentication and profile behavior predictable.",
    outcome: "A polished streaming UI concept that demonstrates React routing, authentication flows, reusable components and responsive visual design."
  },
  {
    slug: "blog-app", number: "04", title: "Blog Application", category: "Content platform", year: "2025", photo: "https://images.unsplash.com/photo-1730130054404-c2bd8e7038c2?auto=format&fit=crop&fm=jpg&q=82&w=1200",
    stack: ["Node.js", "Express", "EJS", "MongoDB", "JWT", "Multer"], accent: "cyan", visual: "WRITE",
    description: "A content platform focused on publishing, authentication, structured backend services and a clean reading experience.",
    overview: "This blog application explores the backend side of content publishing. It uses Express and MongoDB to organize application data and authentication, while server-rendered views provide a straightforward reading and publishing workflow.",
    features: ["Blog post creation and management", "MongoDB-backed content persistence", "JWT-based cookie authentication", "Controller and service separation", "Image upload support", "Server-rendered EJS pages"],
    role: "Backend development, database modeling, authentication and server-rendered UI",
    challenge: "Structuring a content application so authentication, business logic, database access and views remain easy to maintain.",
    outcome: "A strong backend-focused project demonstrating Express architecture, MongoDB persistence, authentication and file handling."
  },
  {
    slug: "portfolio", number: "05", title: "Creative Portfolio", category: "Personal brand", year: "2026", photo: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&fm=jpg&q=82&w=1200",
    stack: ["React", "Vite", "CSS", "Animations"], accent: "amber", visual: "ME",
    description: "A multi-page developer portfolio designed to present projects, skills and personality through subtle motion and interactive storytelling.",
    overview: "This portfolio is itself a product: a multi-page React experience built to communicate technical work without looking like a generic template. The visual system uses a dark editorial palette, restrained motion and focused project case studies.",
    features: ["Multi-page navigation without full page reloads", "Animated hero and page transitions", "Responsive project grid and case-study pages", "Working contact form integration", "Reusable React components", "Dark developer-focused visual system"],
    role: "Design direction, React development, responsive styling and interaction design",
    challenge: "Balancing animation and personality with readability, performance and a professional developer portfolio feel.",
    outcome: "A reusable portfolio foundation that can continue growing as new projects and experience are added."
  },
  {
    slug: "url-shortener", number: "06", title: "URL Shortener", category: "Backend utility", year: "2025", photo: "https://images.unsplash.com/photo-1778146476147-5f8d4bd03c79?auto=format&fit=crop&fm=jpg&q=82&w=1200",
    stack: ["Node.js", "Express", "MongoDB", "REST API"], accent: "blue", visual: "LINK",
    description: "A focused utility for creating compact links while practicing REST APIs, database persistence and redirect fundamentals.",
    overview: "A compact backend project centered on a simple but useful problem: turning long URLs into shorter links that can be stored and redirected efficiently.",
    features: ["Short URL generation", "Persistent URL records", "Redirect handling", "REST-style API workflow", "MongoDB data storage", "Input and URL handling"],
    role: "Backend development and API/database implementation",
    challenge: "Designing a small API where identifiers, stored URLs and redirect behavior stay reliable and easy to understand.",
    outcome: "A focused API project that demonstrates backend fundamentals without unnecessary complexity."
  },
  {
    slug: "cloud-storage", number: "07", title: "Cloud Storage Service Platform", category: "Cloud SaaS platform", year: "2026", photo: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&fm=jpg&q=82&w=1200",
    stack: ["React", "Node.js", "Express", "Cloud Storage"], accent: "purple", visual: "CLOUD",
    description: "A cloud-based file storage platform concept for uploading, organizing, previewing and securely managing digital files through a modern dashboard.",
    overview: "A cloud-storage platform concept centered on making digital file management feel simple and organized. The product direction focuses on a dashboard where users can upload files, browse their library and manage stored content.",
    features: ["Dashboard-oriented file organization", "File upload and management workflow", "Preview-oriented user experience", "Folder and content organization concept", "Responsive SaaS interface", "Cloud-storage integration direction"],
    role: "Product concept, frontend experience and full-stack platform planning",
    challenge: "Making file-heavy workflows feel approachable while leaving room for scalable storage and access controls.",
    outcome: "A SaaS-oriented project concept demonstrating how a developer can translate a cloud-product idea into a clear user workflow."
  },
  {
    slug: "ai-phishing-detection", number: "08", title: "Web AI Phishing Detection Platform", category: "AI security platform", year: "2026", photo: "https://images.unsplash.com/photo-1730130054404-c2bd8e7038c2?auto=format&fit=crop&fm=jpg&q=82&w=1200",
    stack: ["React", "Node.js", "AI", "REST API"], accent: "orange", visual: "SHIELD",
    description: "A web security platform concept that evaluates suspicious links and messages, presents risk signals clearly and supports safer browsing decisions.",
    overview: "This project explores a user-friendly security interface where potentially suspicious URLs or messages can be evaluated and explained through understandable risk indicators rather than technical jargon alone.",
    features: ["Suspicious URL/message analysis concept", "Risk-focused result presentation", "Clear security indicators", "REST API integration direction", "Responsive security dashboard", "AI-assisted detection workflow"],
    role: "Product concept, frontend implementation and API/AI workflow design",
    challenge: "Turning a technically complex security signal into a result that a normal user can understand and act on.",
    outcome: "A security-focused web concept that combines AI-oriented thinking with practical dashboard and API design."
  },
  {
    slug: "quiz-management", number: "09", title: "Quiz Management Platform", category: "Education SaaS", year: "2026", photo: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&fm=jpg&q=82&w=1200",
    stack: ["React", "Node.js", "MongoDB", "Express"], accent: "teal", visual: "QUIZ",
    description: "A quiz administration platform for creating question banks, organizing assessments, tracking attempts and presenting clean learner results.",
    overview: "An education-oriented SaaS concept designed to support both quiz creation and learner interaction. The platform focuses on structured questions, assessment organization and useful result presentation.",
    features: ["Question-bank management", "Quiz and assessment organization", "Learner attempt tracking", "Result and score presentation", "MongoDB-backed data workflows", "Responsive administration interface"],
    role: "Full-stack product development and assessment workflow design",
    challenge: "Keeping quiz structure, attempts and results connected while presenting the information clearly to both administrators and learners.",
    outcome: "A practical education-platform concept demonstrating CRUD workflows, structured data and role-oriented product thinking."
  },
];
