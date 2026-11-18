<script setup lang="ts">
const title = "Full-Stack Developer — TypeScript & PHP";
const description =
  "Full-stack developer with 7+ years building production apps in TypeScript (Nuxt, Vue, React/Next.js) and PHP/Laravel. Open to remote, hybrid, or relocation.";

useSeoMeta({
  title,
  description,
  ogTitle: "Silvester Wali — Full-Stack Developer",
  ogDescription: description,
  ogImage: "https://silvesterwali.my.id/og/og-image.jpg",
  ogImageAlt: "Silvester Wali — full-stack developer",
  twitterTitle: "Silvester Wali — Full-Stack Developer",
  twitterDescription: description,
  twitterImage: "https://silvesterwali.my.id/og/og-image.jpg",
  robots: "index, follow, max-image-preview:large",
});
</script>

<template>
  <UContainer>
    <article class="space-y-12" itemscope itemtype="https://schema.org/WebPage">
      <Hero />

      <About />

      <SectionTitle
        id="projects"
        eyebrow="Selected work"
        title="Projects"
        sub-title="Six production systems across hospitality, education, retail, and nonprofits — with the problem, the build, and the outcome."
      >
        <Projects />
      </SectionTitle>

      <SectionTitle
        id="experience"
        eyebrow="Track record"
        title="Experience"
        sub-title="Full-time, contract, and freelance roles. Employment labels make the overlaps explicit."
      >
        <WorkingExperience />
      </SectionTitle>

      <SectionTitle
        id="services"
        eyebrow="How I can help"
        title="Services"
        sub-title="Four ways I work with teams and clients, and what each engagement should leave you with."
      >
        <Offer />
      </SectionTitle>

      <SectionTitle
        id="ventures"
        eyebrow="Beyond client work"
        title="Ventures & community"
        sub-title="Products and teams I build with."
      >
        <Team />
      </SectionTitle>

      <SectionTitle
        id="certificates"
        eyebrow="Verified learning"
        title="Certificates"
        sub-title="Selected certifications and training."
      >
        <Certificates />
      </SectionTitle>

      <ContactCTA />
    </article>
  </UContainer>
</template>
