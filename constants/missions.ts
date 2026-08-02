export const missions = [
    {
        id: 1,
        code: "MISSION-001",
        title: "HOOT",
        status: "COMPLETED",
        classification: "Education SaaS",
        threatLevel: "★★★★★",

        objective:
            "Built a scalable AI-powered Learning Management System that automates personalized learning experiences.",

        duration: "2026",

        technologies: [
            "Next.js",
            "Tailwind CSS",
            "TypeScript",
            "Clerk",
            "Gemini AI",
            "Inngest",
            "Serverless",
        ],

        missionLog: [
            "Built a scalable SaaS platform using Next.js, Tailwind and Clerk for secure onboarding supporting 500+ users.",
            "Automated AI-generated notes and quizzes using Gemini AI and Inngest, processing 1000+ summaries.",
            "Architected a real-time progress tracking and scoring engine that improved learner retention by 35%.",
            "Deployed using serverless workflows achieving 99.9% uptime with fast page loads.",
        ],

        github: "https://github.com/Sriji07/Hoot-AI-LMS-Platform-",
        live: "https://hoot-ai-lms-platform.vercel.app/",

        image: "/images/projects/hoot.png",
    },

    {
        id: 2,
        code: "MISSION-002",
        title: "SyncrFit",
        status: "COMPLETED",
        classification: "HealthTech",
        threatLevel: "★★★★★",

        objective:
            "Developed a voice-enabled AI fitness platform that generates personalized workout plans in real time.",

        duration: "2026",

        technologies: [
            "Next.js",
            "Convex",
            "Vapi",
            "Gemini AI",
            "Tailwind CSS",
            "TypeScript",
        ],

        missionLog: [
            "Developed a full-stack voice-enabled fitness platform using Next.js, Convex and Vapi.",
            "Generated intelligent personalized workout routines for 1000+ users using Gemini AI across 15+ health variables.",
            "Built a modular program manager and workout session tracker reducing user churn by 30%.",
            "Designed scalable backend architecture for reliable real-time interactions.",
        ],

        github: "https://github.com/Sriji07/SyncrFit",
        live: "https://syncr-fit.vercel.app/",

        image: "/images/projects/syncrfit.png",
    },
];