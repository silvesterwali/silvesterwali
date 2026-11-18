import type { ProjectShowcase } from "@/types/project";

export function useProjects() {
  const items = ref<ProjectShowcase[]>([
    {
      title: "Luxbali Travel",
      tagline: "Booking platform for a travel operator",
      problem:
        "Luxbali needed one place to present holiday packages and take reservations online instead of handling every enquiry by hand.",
      solution:
        "Built the Nuxt front end and integrated a Laravel/PostgreSQL back end for package content, bookings, and payment.",
      outcome:
        "Online booking and payment flow live at luxbali.net, replacing manual enquiry handling.",
      imageUrl: "/projects/luxbali.webp",
      imageAlt: "Luxbali Travel homepage with destination tiles for Bali and Raja Ampat",
      projectUrl: "https://luxbali.net",
      status: "Live",
      year: "2025",
      role: "Design & full-stack development",
      technologies: ["Nuxt", "Tailwind CSS", "Laravel", "PostgreSQL", "Nitro"],
      scope: ["Full-stack", "Booking flow", "Payment integration"],
    },
    {
      title: "School Management System",
      tagline: "Custom operations system for Bali Culinary Pastry School",
      problem:
        "The school needed one system to manage day-to-day operations instead of scattered tools.",
      solution:
        "Built a Nuxt admin system that consolidated day-to-day school operations into one interface for staff.",
      outcome: "Used by 30+ staff; saved 10+ admin hours per week.",
      imageUrl: "/projects/school-management-nda.svg",
      imageAlt: "Redacted preview of the Bali Culinary Pastry School management system interface",
      status: "Internal / NDA",
      year: "2021–2022",
      role: "Full-stack development (contract)",
      technologies: ["Nuxt", "Tailwind CSS", "Express", "MongoDB", "GraphQL"],
      scope: ["Admin system", "School operations", "Responsive UI"],
      note: "Screenshots and a walkthrough are available on request.",
    },
    {
      title: "Internal Operations Apps",
      tagline: "PHP tools for a cement distribution company",
      problem: "PT Saka Agung Abadi needed custom internal tools for daily operations.",
      solution:
        "Built and maintained PHP, jQuery, and Bootstrap applications on MySQL, then optimised the slowest screens for daily use.",
      outcome: "Used by 200+ staff for 2.5 years.",
      imageUrl: "/projects/saka-agung-nda.svg",
      imageAlt: "Redacted preview of PT Saka Agung Abadi internal web applications",
      status: "Internal / NDA",
      year: "2019–2022",
      role: "Web application developer (full-time)",
      technologies: ["PHP", "jQuery", "Bootstrap", "MySQL"],
      scope: ["Internal tools", "Maintenance", "Performance"],
      note: "Screenshots and a walkthrough are available on request.",
    },
    {
      title: "Baiko",
      tagline: "Online grocery storefront with a Laravel API",
      problem: "Baiko needed a storefront for repeat grocery shopping and a Laravel API behind it.",
      solution:
        "Built the storefront in Next.js with Shadcn UI and Tailwind CSS, backed by a Laravel REST API and MySQL.",
      outcome: "Live at baiko.id — 1,000+ orders per month.",
      imageUrl: "/projects/baiko.webp",
      imageAlt: "Baiko online grocery storefront with product categories and promotions",
      projectUrl: "https://baiko.id",
      status: "Live",
      role: "Full-stack development",
      technologies: [
        "Next.js",
        "React",
        "Shadcn UI",
        "Tailwind CSS",
        "Laravel",
        "MySQL",
        "REST API",
      ],
      scope: ["E-commerce", "REST API", "Full-stack"],
    },
    {
      title: "Sardine Seminyak",
      tagline: "Image-heavy restaurant site built for speed",
      problem:
        "Sardine needed an image-heavy site for menus, events, and private dining that still loaded fast on mobile.",
      solution:
        "Built a Nuxt front end with a Drizzle-backed content layer and Amazon S3 media, using responsive images throughout.",
      outcome: "Live at sardineseminyak.com — Lighthouse performance 95/100 on desktop.",
      imageUrl: "/projects/sardine-seminyak.webp",
      imageAlt: "Sardine Seminyak restaurant homepage with a booking call to action",
      projectUrl: "https://www.sardineseminyak.com",
      status: "Live",
      role: "Full-stack development",
      technologies: ["Nuxt", "Tailwind CSS", "Drizzle ORM", "Amazon S3"],
      scope: ["Frontend", "Content layer", "Performance"],
    },
    {
      title: "Sopan Sumba",
      tagline: "Low-maintenance site for a Sumba-based nonprofit",
      problem:
        "A small nonprofit needed an affordable, low-maintenance site to publish programmes and activity updates.",
      solution:
        "Built a Nuxt/Nitro site with SQLite and Drizzle ORM, deployed on a low-cost stack the team can maintain.",
      outcome:
        "Live at sopan-sumba.or.id — runs on a low-cost Nuxt/Nitro stack the team maintains without a developer.",
      imageUrl: "/projects/sopan-sumba.webp",
      imageAlt: "Sopan Sumba nonprofit homepage introducing the organisation",
      projectUrl: "https://sopan-sumba.or.id",
      status: "Live",
      role: "Full-stack development",
      technologies: ["Nuxt", "Nitro", "SQLite", "Drizzle ORM", "Tailwind CSS"],
      scope: ["Nonprofit", "Lightweight CMS", "Deployment"],
    },
  ]);

  return { items };
}
