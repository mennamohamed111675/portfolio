const projects = [
  {
    id: 1,
    title: "Smart School",
    year: "2026",
    role: "Full-Stack",
    description:
      "Graduation project. An AI school platform with role dashboards, face-recognition attendance, online exams, and live reports. Graded A at Helwan University.",
    highlights: [
      "Admin, teacher, student & parent dashboards",
      "Face-recognition attendance",
      "AI chatbot and live analytics",
    ],
    tech: ["React", "Django", "FastAPI"],
    github: "https://github.com/mennamohamed111675/smart-school-frontend",
    live: "https://smart-school-frontend-wine.vercel.app",
    demo: [
      { role: "Admin", username: "admin", email: "admin@school.com", password: "admin123" },
      { role: "Teacher", username: "teacher1", email: "teacher1@school.com", password: "teacher123" },
      { role: "Student", username: "student1", email: "student1@school.com", password: "student123" },
      { role: "Parent", username: "parent1", email: "parent1@school.com", password: "parent123" },
    ],
    theme: "school",
    featured: false,
  },
  {
    id: 2,
    title: "Tilal Almustaqbal",
    year: "2026",
    role: "Full-Stack · Client",
    description:
      "A full client build for a Dubai real-estate agency. Services, reviews, a dark and light theme, and a live inquiry flow. In production.",
    highlights: [
      "End-to-end build — front and back",
      "Dark and light theme",
      "Shipped live for the client",
    ],
    tech: ["Next.js", "React", "Tailwind"],
    github: "#",
    live: "https://tilalalmustaqbal.com/en",
    theme: "telal",
    featured: true,
  },
  {
    id: 3,
    title: "FreshCart",
    year: "2026",
    role: "Front-End",
    description:
      "A React store on a real e-commerce API. Search and filters, accounts, cart, wishlist, and checkout.",
    highlights: [
      "Search, category, brand & price filters",
      "Cart, wishlist & checkout",
      "Token auth + protected routes",
    ],
    tech: ["React", "Vite", "REST API"],
    github: "https://github.com/mennamohamed111675/ecommerce-project",
    live: "https://ecommerce-project-ten-teal.vercel.app/",
    theme: "shop",
    featured: false,
  },
  {
    id: 4,
    title: "Cairo Bags",
    year: "2026",
    role: "Front-End · Client",
    description:
      "A client storefront for a bag house. Responsive shopping screens in React, ready for a backend.",
    highlights: [
      "Responsive, interactive shopping UI",
      "Reusable components and clean structure",
      "Frontend ready for backend integration",
    ],
    tech: ["React", "JavaScript", "Tailwind"],
    github: "#",
    live: "https://cairo-bags.vercel.app/",
    theme: "bags",
    featured: false,
  },
];

export default projects;
