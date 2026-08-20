// Data-driven content sourced from Hardik Gupta's resume (HARDIK_GUPTA_RESUME_ANDROID.pdf)
// and cross-checked against his public GitHub and LeetCode profiles.
// Do not invent facts here — every field should be traceable to one of those sources.

export const profile = {
  name: "Hardik Gupta",
  role: "Associate Software Engineer",
  tagline: "Android Engineer building fast, modern, well-architected apps",
  location: "Bengaluru, India",
  email: "hardikgupta5172@gmail.com",
  phone: "+91 7067700343",
  links: {
    github: "https://github.com/hardikgupta2003",
    linkedin: "https://linkedin.com/in/hardikgupta2003",
    leetcode: "https://leetcode.com/u/hardikgupta2003/",
  },
  resumeFile: "/Hardik_Gupta_Resume.pdf",
  about: [
    "I'm an Android engineer at Cricbuzz (Times Internet), where I work on the Android app millions of cricket fans use every day — from redesigning video playback internals to building the debug tooling that keeps the team shipping fast.",
    "My focus is modern Android: Jetpack Compose, Kotlin Coroutines/Flow, clean architecture, and Kotlin Multiplatform for sharing logic across Android and iOS. I like tools and infrastructure work as much as user-facing features — the Debug Suite and Settings Override System I built are proof of that.",
  ],
} as const;

export const skills = [
  {
    category: "Languages",
    items: ["Kotlin", "Java", "C++", "Python"],
  },
  {
    category: "Android & UI",
    items: [
      "Jetpack Compose",
      "Android SDK",
      "XML Views",
      "MVVM",
      "MVI",
      "Material 3",
      "Media3",
      "Work Manager",
    ],
  },
  {
    category: "Multiplatform & Networking",
    items: [
      "Kotlin Multiplatform (KMP/CMP)",
      "GraphQL",
      "REST APIs",
      "Retrofit",
      "Ktor",
      "Socket / WebSockets",
      "Dagger / Hilt",
    ],
  },
  {
    category: "On-Device AI",
    items: ["TensorFlow Lite (TFLite)", "Google ML Kit", "Google AI Edge SDK"],
  },
  {
    category: "Tools & Practices",
    items: [
      "Android Studio",
      "Git",
      "Gradle",
      "CircleCI",
      "Firebase",
      "Room",
      "System Design",
      "Data Structures & Algorithms",
    ],
  },
] as const;

export const experience = [
  {
    id: "cricbuzz",
    role: "Associate Software Engineer",
    company: "Cricbuzz Platforms Limited (Times Internet)",
    location: "Bengaluru",
    period: "05/2026 – Present",
    current: true,
    highlights: [
      "Redesigned Cricbuzz's Buzz Shorts video playback architecture from a 3-player ExoPlayer pool to AndroidX Media3 PreloadManager — 4-item intelligent preloading, MediaSource reuse, disk caching, and memory optimization for smoother short-form video.",
      "Architected a comprehensive Debug Suite using Jetpack Compose and Material 3 — On-Device Network Inspector, Ad Network Logger, Analytics Monitor (Firebase & CleverTap), and API Docs Viewer — cutting the QA feedback loop by 40%.",
      "Enhanced high-frequency feed APIs using Retrofit and Square Wire Protobuf with runtime JSON/Protobuf content negotiation, reducing network payload size by ~50%.",
      "Engineered a Settings Override System for 50+ remote configurations, a Database Inspector (RoomDB & SQLite), and a Session Timeline Tool to export session payloads as JSON for faster debugging and issue reproduction.",
      "Modernized the legacy Android codebase around Clean Architecture — clearer separation of concerns, reusable domain components, and dependency injection.",
    ],
    tags: ["Jetpack Compose", "Media3", "Retrofit", "Protobuf", "Room", "Material 3"],
  },
  {
    id: "digivalet",
    role: "Software Engineer",
    company: "DIGIVALET",
    location: "Indore",
    period: "01/2025 – 04/2026",
    current: false,
    highlights: [
      "Designed and implemented an automated Themes SDK using Kotlin Symbol Processing (KSP) that converts Figma JSON into Jetpack Compose UI code, cutting manual UI dev effort by ~40%.",
      "Built scalable Android features with Jetpack Compose, Coroutines, and StateFlow for responsive, predictable state-driven UIs.",
      "Developed a Kotlin Multiplatform (KMP) Meeting Room Booking app, sharing business logic across Android and iOS.",
      "Implemented an MQTT client in KMP for encrypted real-time IoT occupancy data across 50+ deployed iPads.",
      "Integrated the Salto Smart Door Lock SDK for secure lock/unlock and IoT connectivity at luxury residential deployments in Dubai and the USA.",
      "Migrated authentication from MSAL to AWS Cognito, cutting login failures by ~25%, and integrated Firebase Crashlytics for centralized crash reporting.",
      "Implemented real-time notifications with FCM and WebSockets, integrating Apollo GraphQL, Ktor Client, and KotlinX Serialization.",
    ],
    tags: ["KMP", "KSP", "MQTT", "GraphQL", "Ktor", "AWS Cognito"],
  },
] as const;

interface ProjectLinks {
  github?: string;
}

interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: ProjectLinks;
}

export const projects: Project[] = [
  {
    id: "goatbook",
    name: "GoatBook App",
    tagline: "Cross-platform livestock management, built with Compose Multiplatform",
    description:
      "A cross-platform livestock management application sharing a single codebase across Android and iOS — livestock tracking, vaccination workflows, breeding management, employee operations, and analytics dashboards.",
    highlights: [
      "Firebase Authentication, Ktor Client, and a shared networking layer for secure auth and scalable farm data sync.",
      "Barcode-based animal identification for instant retrieval of tagged livestock records.",
    ],
    stack: ["Compose Multiplatform", "Kotlin", "Ktor", "Firebase Auth"],
    links: {},
  },
  {
    id: "guardian-ai",
    name: "Guardian AI",
    tagline: "Real-time safety app with SOS alerts and on-device scam-call detection",
    description:
      "An Android safety application providing real-time protection through SOS alerts, smart tracking, and proactive threat detection.",
    highlights: [
      "A live caretaker dashboard with real-time location tracking and Firebase-backed alert pipelines, delivering emergency alerts in under 2 seconds via Google Maps Location.",
      "On-device scam-call detection using Speech-to-Text (Vosk) and background services with real-time keyword analysis.",
    ],
    stack: ["Kotlin", "Firebase", "Google Maps", "Vosk (on-device STT)"],
    links: {},
  },
];

export const achievements = [
  {
    title: "Winner — Kriyeta 5.0 Hackathon",
    description:
      "Won among 250+ participants, building an Android application under time constraints — rapid prototyping and team collaboration under pressure.",
  },
  {
    title: "Top 10 — ParulHacks by Parul University",
    description: "Secured a top-10 position among 200 teams at Parul University's hackathon.",
  },
  {
    title: "450+ DSA problems solved",
    description:
      "Solved 450+ problems across LeetCode and GeeksforGeeks, with a LeetCode contest rating of 1500+.",
  },
] as const;

export const education = {
  degree: "B.Tech, Computer Science — Artificial Intelligence",
  school: "Medi-Caps University, Indore, India",
  period: "2021 – 2025",
  cgpa: "8.26",
} as const;
