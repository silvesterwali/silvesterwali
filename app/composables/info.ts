export function useHero() {
  const title = ref("Silvester Wali");
  const subtitle = ref("Full-Stack Developer · Available worldwide");
  const description = ref(
    "Full-stack developer with 7+ years building production web apps in TypeScript and PHP. I work in Nuxt, Vue, and React/Next.js on the front end, and Laravel, Node.js, PostgreSQL, MySQL, and MongoDB on the back end.",
  );
  const availability = ref("Open to full-time and contract roles");
  return { title, subtitle, description, availability };
}

export function useAbout() {
  const bio = ref(
    "I'm a full-stack developer with 7+ years of experience building production web applications for hospitality, education, and retail clients, working remotely with teams anywhere. I work mainly in TypeScript (Nuxt, Vue, React/Next.js) and PHP/Laravel, with PostgreSQL, MySQL, and MongoDB on the data side. Selected work includes a Laravel/PostgreSQL booking platform for Luxbali Travel and a Nuxt-based school management system used by 30+ staff — projects where the brief was less about a website and more about replacing manual, error-prone workflows. I'm the developer teams call when they need one person to own a feature from schema to deployment, and to flag a bad idea before it becomes rework.",
  );
  return { bio };
}

export function useContact() {
  const email = ref("silvesterlhwali123@gmail.com");
  const phone = ref("+6281236698015");
  const linkedin = ref("https://www.linkedin.com/in/silvester-wali-a54414177");
  const github = ref("https://github.com/silvesterwali");

  return { email, phone, linkedin, github };
}

interface SkillGroup {
  label: string;
  items: string[];
}

export function useSkillGroups() {
  const groups = ref<SkillGroup[]>([
    {
      label: "Languages & Frameworks",
      items: [
        "JavaScript (ES2020+)",
        "TypeScript",
        "Vue",
        "Nuxt",
        "React",
        "Next.js",
        "Node.js",
        "Express",
        "PHP",
        "Laravel",
        "Go",
      ],
    },
    {
      label: "Frontend",
      items: [
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
        "Nuxt UI",
        "Responsive Design",
        "Core Web Vitals",
      ],
    },
    {
      label: "Backend & Data",
      items: ["REST API", "GraphQL", "PostgreSQL", "MySQL", "MongoDB", "Drizzle ORM"],
    },
    {
      label: "Tools & DevOps",
      items: [
        "Git",
        "Docker",
        "Linux",
        "Nginx",
        "Amazon S3",
        "Amazon CloudFront",
        "Cloudflare",
        "Agile/Scrum",
      ],
    },
  ]);
  return { groups };
}

export function useSkills() {
  const { groups } = useSkillGroups();
  const skills = computed(() => groups.value.flatMap((group) => group.items));
  return { skills };
}

interface ServiceOffer {
  title: string;
  description: string;
  outcome: string;
  icon: string;
}

export function useOffers() {
  const items = ref<ServiceOffer[]>([
    {
      title: "Frontend Development",
      icon: "i-lucide-layout-template",
      description:
        "Accessible, fast interfaces in Nuxt, Vue, and React/Next.js, built on a reusable component system instead of one-off pages.",
      outcome:
        "You get Core Web Vitals in the green and a UI your team can extend without a rewrite.",
    },
    {
      title: "Backend Development",
      icon: "i-lucide-server",
      description:
        "APIs, data models, and admin tools in Laravel or Node.js, backed by PostgreSQL, MySQL, or MongoDB.",
      outcome:
        "You get documented endpoints, migrations, and a codebase another developer can pick up.",
    },
    {
      title: "Full-Stack Development",
      icon: "i-lucide-layers",
      description:
        "One developer from database schema to deployed UI, so front end and back end ship on the same schedule.",
      outcome:
        "You get fewer handoff gaps, one point of accountability, and a single deploy pipeline.",
    },
    {
      title: "Freelance Web Development",
      icon: "i-lucide-rocket",
      description:
        "Fixed-scope projects for small teams and agencies: scoping, build, launch, and a handover you can actually use.",
      outcome: "You get a clear scope, weekly demos, and a launch date you can plan around.",
    },
  ]);
  return { items };
}

export function useCompany() {
  const items = [
    {
      title: "Ndongu",
      role: "Co-founder",
      description: "Literacy social network and digital publishing platform.",
      url: "https://ndongu.com",
    },
    {
      title: "Bit & Stack",
      role: "Core team · Web developer",
      description: "Freelance web development team building client sites and internal tools.",
      url: "https://bitandstack.my.id",
    },
  ];
  return {
    items,
  };
}
