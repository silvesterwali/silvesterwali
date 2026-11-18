<script setup lang="ts">
const { email, phone, linkedin, github } = useContact();
const { items: services } = useOffers();

const siteUrl = "https://silvesterwali.my.id";
const title = "Full-Stack Developer — TypeScript & PHP";
const description =
  "Full-stack developer with 7+ years building production apps in TypeScript (Nuxt, Vue, React/Next.js) and PHP/Laravel. Open to remote, hybrid, or relocation.";
const keywords =
  "Silvester Wali, full-stack developer, frontend developer, backend developer Laravel, Nuxt developer, Vue developer, React developer, Next.js, PHP, Laravel, TypeScript, PostgreSQL, MySQL, MongoDB, remote developer, worldwide";

const emailLink = computed(
  () => `mailto:${email.value}?subject=${encodeURIComponent("Full-stack role — let's talk")}`,
);

const navItems = [
  { label: "About", to: "#about" },
  { label: "Projects", to: "#projects" },
  { label: "Experience", to: "#experience" },
  { label: "Services", to: "#services" },
  { label: "Contact", to: "#contact" },
];

useHead({
  meta: [
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { name: "author", content: "Silvester Wali" },
    { name: "theme-color", content: "#0f172a" },
    { name: "keywords", content: keywords },
  ],
  link: [
    { rel: "icon", href: "/favicon.ico", sizes: "any" },
    { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
    { rel: "manifest", href: "/site.webmanifest" },
    {
      rel: "preload",
      as: "image",
      href: "/hero/silvester-wali-800.webp",
      imagesrcset:
        "/hero/silvester-wali-600.webp 600w, /hero/silvester-wali-800.webp 800w, /hero/silvester-wali.webp 1200w",
      imagesizes: "(max-width: 1024px) 90vw, 480px",
      fetchpriority: "high",
    },
  ],
  htmlAttrs: {
    lang: "en",
  },
});

useSeoMeta({
  title,
  description,
  author: "Silvester Wali",
  ogType: "website",
  ogSiteName: "Silvester Wali",
  ogTitle: "Silvester Wali — Full-Stack Developer",
  ogDescription: description,
  ogLocale: "en_US",
  ogImage: `${siteUrl}/og/og-image.jpg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: "Silvester Wali — full-stack developer",
  twitterTitle: "Silvester Wali — Full-Stack Developer",
  twitterDescription: description,
  twitterImage: `${siteUrl}/og/og-image.jpg`,
  twitterImageAlt: "Silvester Wali — full-stack developer",
  twitterCard: "summary_large_image",
  twitterSite: "@silvesterwali",
  twitterCreator: "@silvesterwali",
  robots: "index, follow, max-image-preview:large",
});

definePerson({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Silvester Wali",
  jobTitle: "Full-Stack Developer",
  url: siteUrl,
  image: `${siteUrl}/hero/silvester-wali.webp`,
  description:
    "Full-stack developer with 7+ years building production web applications in TypeScript and PHP for hospitality, education, and retail clients. Open to remote, hybrid, or relocation.",
  email: email.value,
  telephone: phone.value,
  address: {
    "@type": "PostalAddress",
    addressCountry: "ID",
  },
  worksFor: {
    "@type": "Organization",
    name: "K-Club Group",
    url: "https://kclubgroup.com",
  },
  knowsAbout: [
    "JavaScript",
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
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "REST API",
    "GraphQL",
    "Tailwind CSS",
    "Docker",
    "Amazon S3",
    "Amazon CloudFront",
    "Nginx",
    "Linux",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web Development Services",
    itemListElement: services.value.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
  },
  sameAs: [linkedin.value, github.value],
});

const currentYear = computed(() => new Date().getFullYear());
</script>

<template>
  <UApp>
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>

    <UHeader class="print:hidden">
      <template #left>
        <NuxtLink
          to="/"
          aria-label="Silvester Wali — home"
          class="flex items-center gap-3 text-black dark:text-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 150 36"
            class="h-10"
          >
            <path
              d="m18.1 22.3c1.9-0.6 3.8-1.1 4.3-1.1 0.6 0 0.8 1.1 0.3 1.3-0.6 0.2-1.9 0.4-3.8 0.9 0.2 0.5 0.3 1 0.3 1.3-0.1 5.1-6.5 9.5-12.3 10.8-3.2 0.6-5.5 0-5.3-2.9 0.2-2.5 5.5-6 14.1-9.3h-0.1c0.8-0.3 0.5-0.5 0.4-0.7-1.6-2.7-10-4-10.2-9.4-0.1-4.1 7.6-10.2 13.4-10.7 1.5-0.1 2.7 0.1 3.3 0.6 4 2.5-0.4 8.7-3 10.4-1.3 0.8-2.6 0-2-1.5 0.7-1.6 5.2-4.5 4.8-6.5-0.1-0.5-0.7-1-1.7-0.9-3.7 0.6-13.5 5.8-13.4 9.9 0.2 3.3 8 4.7 10.6 7.3l0.3 0.3v0.2zm-2.1 2.2c-3.6 1.1-13.6 5.5-13.1 8.2 0.9 1.6 5.6 0 8.1-1.3 2.7-1.6 5.4-4.1 5.1-6.9h-0.1z"
            />
            <path
              d="m25.1 20.7c-1.1 2.2-3.1 5.7-2.6 6.2 1.1 1.3 5.5-3.3 6.1-4.1 0.7-0.7 1.4 0 1.1 0.8-1.1 2.2-4.9 5.7-7.1 5.3-2.7-0.5-2.2-3.5 0-8.5 1-2.5 3.5-1.7 2.3 0.3h0.2zm-0.6-4.2c0-1 1-2.7 2.2-2.7 0.7 0 1.3 0.5 1.3 1.5 0 0.9-1 2.3-1.9 2.5-0.9 0-1.6-0.5-1.6-1.3z"
            />
            <path
              d="m30.7 22.7c-0.6 1.2-1.3 4.6 0 4.6 2.4 0 4.8-3.4 6.5-5 0.7-0.4 1 0.6 0.4 1.3-1.6 1.6-4.1 5.4-7.2 5.3-4.4 0-2.3-8.2 1.1-15.2 1.2-2.6 3.7-6.8 5.6-8.4 2.3-1.7 3.5-0.3 3.2 2.2-1.1 4.4-4.8 10.3-9.6 15.2zm1-4c2.9-3.6 6.3-9.3 6.7-12.1-1-0.2-5.2 7.3-6.7 12.1z"
            />
            <path
              d="m38.5 26.3c1.2-0.8 3-2.7 5.4-6.8 0.8-1.3 1.3-2 2.2-2 0.4 0.1 0.8 0.5 0.6 1.1-0.7 2-6.2 9.5-8.3 10.1-1.9 0.5-2.4-2-1.8-5.7 0.3-1.4 0.5-1.6 0.3-2.9-0.2-1 1-2.6 2.2-1.4 1.1 1.1 0 2-0.2 4.5-0.4 1.7-0.4 3.1-0.4 3.1z"
            />
            <path
              d="m46.9 25.3c-0.5 2.2 1.5 2.4 4.2 1 2.1-1.2 4-3.3 4.8-4.5 0.6-0.8 1.2 0.5 0.7 1.4-1 2-4.5 5.4-8.2 6-4.9 0.6-5.4-4.3-1.9-8.1 4.2-4.6 8.2-3.9 6.8-0.6-0.8 1.8-3.2 3.9-6.4 4.8zm0.7-1.7c1.8-0.7 3.1-1.9 3.8-3 0.7-1.2-1.3-1.4-3.5 2.8l-0.3 0.2z"
            />
            <path
              d="m56.4 22.1c-0.8-3 3.3-5.1 4.3-4.8 0.7 0.2 1 1.1 0.3 1.4-1.4 0.7-2.8 1.3-2.4 2.4l1 1.7c0.3 0.6 0.5 1.1 0.6 1.3l3.3-1.6c0.9-0.4 1.5 0.2 1 0.7l-4.2 2.3c-0.6 4.5-4.6 6.8-7.3 6.2-1-0.2-2.6-1.7 0.9-4.5l3.5-2.4c-0.2-0.7-0.7-1.2-1-1.9v-0.8zm1.1 4.2c-1.6 0.8-3.9 3.1-3.3 3.5 0.5 0.2 3-1.4 3.4-3.4l-0.1-0.1z"
            />
            <path
              d="m66.1 15.5-2.1 0.4c-1.3 0-0.9-2.4 1.2-2.3h1.9c1.8-3.6 3.3-7 4.6-6.9 0.9-0.1 1.7 0.9 1 1.8-1.1 1.7-2.2 3.5-2.7 5l4.1-0.3c1.4 0 1.5 1.4 0 1.6-1.7 0.1-3.6 0.5-5.1 0.6-1.5 2.8-5.1 12.3-5 14.5 0 0.7 0.2 1.5 1.2 1.7 0.5 0.5-1.2 1.3-2.5 0.3-1.1-0.8-1.2-2.7-0.6-5 1.1-4.2 3.8-10 4-11.4z"
            />
            <path
              d="m69.7 25.3c-0.5 2.2 1.5 2 4 0.7 1.9-1.1 3.4-3 4.4-4.4 0.6-0.6 1.3 0.5 0.6 1.8-1.2 2-4.1 5.3-8.1 5.5-4 0-4.1-4.3-1.1-7.9 4.1-4.9 7.9-4 6.4-0.6-0.9 1.9-3 4-6.2 4.8v0.1zm0.8-1.9c1.7-0.5 2.9-1.8 3.5-2.7 0.6-1.2-1.4-1.3-3.4 2.7h-0.1z"
            />
            <path
              d="m78.9 22.7c-2.2-1.5-0.5-5.1 1.2-6.1 1-0.6 2.3 0 1 2.5l-0.7 1.3c1.2-0.6 2.7 0 2.2 1.5-1 1.7-3 4.7-2 5 1.5 0.2 4.5-1.5 6.3-4.6 0.6-0.7 0.8 0 0.5 0.9-1 2.7-4.5 5.7-6.9 5.6-2.9 0-2.8-2.7-1-6.1h-0.8 0.2z"
            />
            <path
              d="m96.9 29.7c0.5 0 2.7-2.8 3.7-4.4 3.4-5.6 8-12.7 10-15.4 0.8-1.3 1.8-1.2 1.9 0.7-0.1 1.6-3.4 10.7-3.6 15.7 0 4.6 1.2 4.5 1.6 4.1 4.1-2.8 10.1-15.8 11.5-26 0.2-2 0.1-3.3-0.4-3.7 0.1-0.7 1.9-1.1 2.3 1.2 0.6 3.5-3.3 25-10.8 29.8-3.1 1.9-6.1 0.2-6.1-5-0.1-2.8 1.4-8.8 1.6-11-2.2 2.7-7.6 13.7-11 15.8-4 2.5-5.1-1.8-2.1-10.6 1.4-4.3 4.6-11.2 6.9-14.8 1.1-1.7 3.1-1.4 2.3 0.5-1.3 3.4-7.8 18.8-7.8 21.6v1.5z"
            />
            <path
              d="m126.4 24.6c-1.7 2-3.8 4-5 4-3.3 0-3-5.4 1.6-9 1.9-1.4 3.6-1.7 5.6-0.6 0.9-1 2.5 0 1.9 1.1-1.4 2.9-2.9 6.8-1.4 6.3 1.6-0.5 3.3-2.5 5-4.7 0.5-0.3 0.9 0.6 0.5 1.5-1 1.7-4 4.9-5.9 5-1.3 0.2-2.6-0.9-2.5-3.6h0.2zm1.6-4.5c-2.8-1.1-6.1 4.3-6.3 6.3 0.4 1.7 4.8-4.7 6.3-6.3z"
            />
            <path
              d="m136.1 22.7c-0.6 1.2-1 4.4 0.3 4.3 1.7-0.1 3.5-2.1 5.5-4.9 0.6-0.7 1.2 0.2 1 1.1-1.3 2.4-3.5 5.7-6.4 5.6-3.4 0-3.4-5.9-1-12.4 1.2-3.3 4.4-9.7 6.6-11.4 2-1.4 3.1 0 2.6 2.5-1 4.6-5.1 11-8.6 15.2zm1.4-4.2c2.4-3 5.4-8.4 5.6-11.6-1.1 0.5-4.2 6.6-5.6 11.6z"
            />
            <path
              d="m144.6 20.4c-1 2.5-3 6.2-2.1 6.6 2.1 0.3 4.2-3.1 5.5-4.7 0.6-0.7 1.4 0.2 0.7 1.8-0.8 1.8-4.1 4.9-6.1 5-3.1 0.4-3.1-4.2-0.1-9.4 0.9-1.7 2.6-0.7 2.1 0.7zm-0.1-4.3c-0.1-0.8 0.6-2.5 1.6-2.5 0.8 0 1.3 0.8 1.3 1.3 0 1.2-1.3 2.5-1.8 2.5s-1.1-0.9-1.1-1.3z"
            />
          </svg>
        </NuxtLink>
      </template>

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Primary">
        <UButton
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :label="item.label"
          variant="ghost"
          color="neutral"
          size="sm"
        />
      </nav>

      <template #right>
        <div class="flex items-center gap-1">
          <UButton
            :to="emailLink"
            label="Hire me"
            icon="i-lucide-mail"
            size="sm"
            color="primary"
            class="hidden sm:inline-flex"
          />

          <UButton
            :to="linkedin"
            icon="i-simple-icons-linkedin"
            variant="ghost"
            color="neutral"
            size="sm"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Silvester Wali's LinkedIn profile (opens in a new tab)"
            class="hidden md:inline-flex"
          />

          <UButton
            :to="github"
            icon="i-simple-icons-github"
            variant="ghost"
            color="neutral"
            size="sm"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Silvester Wali's GitHub profile (opens in a new tab)"
            class="hidden md:inline-flex"
          />

          <UButton
            to="/print-resume"
            icon="i-lucide-file-text"
            variant="ghost"
            color="neutral"
            size="sm"
            aria-label="Open résumé"
            class="hidden md:inline-flex"
          />

          <UColorModeButton />
        </div>
      </template>

      <template #body>
        <nav class="flex flex-col gap-1" aria-label="Mobile">
          <UButton
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            :label="item.label"
            variant="ghost"
            color="neutral"
            size="lg"
            block
            class="justify-start"
          />
          <UButton
            :to="emailLink"
            label="Hire me"
            icon="i-lucide-mail"
            color="primary"
            size="lg"
            block
            class="mt-2"
          />
        </nav>
      </template>
    </UHeader>

    <UMain id="main">
      <NuxtPage />
    </UMain>

    <UFooter class="print:hidden">
      <template #left>
        <div>
          <p class="text-sm text-muted">
            © {{ currentYear }} Silvester Wali · Full-stack developer · Remote / relocation
          </p>
          <p class="mt-1 inline-flex items-center gap-2 text-xs text-muted">
            <span class="size-1.5 rounded-full bg-green-500" aria-hidden="true" />
            Available for full-time &amp; contract roles
          </p>
        </div>
      </template>

      <template #right>
        <div class="flex flex-wrap items-center gap-2">
          <UButton :to="emailLink" label="Hire me" icon="i-lucide-mail" size="sm" color="primary" />
          <UButton
            :to="linkedin"
            target="_blank"
            rel="noopener noreferrer"
            icon="i-simple-icons-linkedin"
            aria-label="Open Silvester Wali's LinkedIn profile (opens in a new tab)"
            color="neutral"
            variant="ghost"
            size="sm"
          />
          <UButton
            :to="github"
            target="_blank"
            rel="noopener noreferrer"
            icon="i-simple-icons-github"
            aria-label="Open Silvester Wali's GitHub profile (opens in a new tab)"
            color="neutral"
            variant="ghost"
            size="sm"
          />
          <UButton
            to="/print-resume"
            icon="i-lucide-file-text"
            aria-label="Open résumé"
            color="neutral"
            variant="ghost"
            size="sm"
          />
        </div>
      </template>
    </UFooter>
  </UApp>
</template>
