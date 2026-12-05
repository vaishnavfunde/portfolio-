export const PROJECTS = [
  {
    id: 1,
    title: "RankSetu",
    category: "AI-Powered Competitive Exam Platform",
    description: "An intelligent competitive exam preparation platform designed to replace traditional learning methods with adaptive, AI-driven experiences. It combines mock tests, OCR-based question scanning, and real-time analytics into a single ecosystem.",
    tech: ["Flutter", "Firebase", "Cloud Firestore", "Firebase Auth", "Firebase Storage", "FCM", "OCR", "REST APIs", "AI Integration"],
    link: "/project/1",
    color: "from-primary/20 to-primary/5",
    accent: "text-primary",
    image: "/projects/ranksetu.png",
    problemStatement: "Traditional exam preparation methods lack personalization and efficient progress tracking. Students often struggle to identify their weak areas and waste time manually organizing study materials. There is a need for an intelligent platform that adapts to the learner's pace and provides actionable insights.",
    workingProcess: "1. User Onboarding: Students create profiles and select their target exams.\n2. Diagnostic Test: An initial AI-driven mock test evaluates the baseline performance.\n3. Adaptive Learning: The system generates a personalized study path based on strengths and weaknesses.\n4. OCR Integration: Users can scan physical question papers to digitize and solve them instantly.\n5. Real-time Analytics: A comprehensive dashboard displays progress, accuracy rates, and peer comparisons.",
    features: [
      "AI-driven adaptive mock tests",
      "OCR-based physical question scanning",
      "Real-time performance analytics dashboard",
      "Peer ranking and gamified learning",
      "Seamless Firebase data synchronization"
    ]
  },
  {
    id: 2,
    title: "Krushishivar",
    category: "Marathi E-Paper Web Platform",
    description: "A modern Marathi digital e-paper web platform built for fast, accessible news reading. Engineered with Next.js, Firebase, REST APIs, and secure authentication to deliver daily editions, structured categories, and a seamless reader experience.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "Cloud Firestore", "Firebase Auth", "REST APIs"],
    link: "/project/2",
    liveUrl: "https://krushishivar-1112.web.app/",
    liveLabel: "www.krushishivar.com",
    color: "from-secondary/20 to-secondary/5",
    accent: "text-secondary",
    image: "/projects/krushishivar.png",
    problemStatement: "Regional Marathi newspapers often lack a fast, mobile-friendly digital reading experience. Readers struggle with cluttered PDFs, slow page loads, and poor navigation across daily editions and categories.",
    workingProcess: "1. Edition Publishing: Admins authenticate securely via Firebase Auth and upload daily Marathi e-paper editions.\n2. Cloud Storage & Firestore: Editions, metadata, and category indexes are stored in Firebase for instant retrieval.\n3. API Integration: Next.js API routes and REST APIs serve structured news data and edition pages efficiently.\n4. Responsive Reader: Readers browse daily issues seamlessly across mobile and desktop devices.\n5. Real-time Updates: New editions and breaking updates sync immediately without manual refreshes.",
    features: [
      "Daily Marathi e-paper edition viewer",
      "Firebase Authentication & role-based admin access",
      "Cloud Firestore & REST API data integration",
      "Fast Next.js rendering & responsive mobile layout",
      "Category-wise news & archive navigation"
    ]
  },
  {
    id: 3,
    title: "AI Dost",
    category: "Offline AI Chat Assistant",
    description: "An offline-first intelligent chatbot that delivers AI-powered assistance without relying on continuous internet connectivity. It focuses on fast local responses, privacy, and efficient knowledge retrieval.",
    tech: ["Flutter", "SQLite", "NLP", "Offline AI Frameworks"],
    link: "/project/3",
    color: "from-accent/20 to-accent/5",
    accent: "text-accent",
    image: "/projects/aidost.png",
    problemStatement: "Most AI assistants require a constant internet connection, which compromises privacy and limits usability in low-connectivity areas. Users need a reliable, private, and fast AI companion that functions entirely offline.",
    workingProcess: "1. Local Initialization: The app loads compressed offline NLP models on startup.\n2. Query Processing: User inputs are parsed and processed locally on the device.\n3. Knowledge Retrieval: The SQLite database is queried for context and factual data.\n4. Response Generation: The local model generates human-like responses instantly.\n5. Synchronization: When online, the knowledge base silently syncs and updates in the background.",
    features: [
      "100% Offline AI response generation",
      "Zero data collection for maximum privacy",
      "Lightning-fast local query processing",
      "Robust SQLite knowledge base",
      "Background sync for knowledge updates"
    ]
  }
];
