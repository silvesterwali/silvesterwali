<template>
  <div id="top" itemscope itemtype="https://schema.org/Person">
    <UPageHero
      :headline="subtitle"
      :links="links"
      orientation="horizontal"
      :ui="{
        title: 'text-3xl sm:text-4xl lg:text-5xl',
        description: 'max-w-2xl',
        links: 'flex-wrap',
      }"
    >
      <template #title>
        <span itemprop="name">{{ title }}</span>
      </template>

      <template #description>
        <p class="text-base text-muted sm:text-lg">
          {{ description }}
        </p>

        <div class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <UBadge
            color="success"
            variant="subtle"
            icon="i-lucide-circle-check"
            :label="availability"
          />
          <span class="text-muted">7+ years shipping production software</span>
          <span class="hidden text-muted sm:inline" aria-hidden="true">·</span>
          <span class="text-muted">TypeScript &amp; PHP</span>
        </div>
      </template>

      <img
        src="/hero/silvester-wali.webp"
        srcset="
          /hero/silvester-wali-600.webp  600w,
          /hero/silvester-wali-800.webp  800w,
          /hero/silvester-wali.webp     1200w
        "
        sizes="(max-width: 1024px) 90vw, 480px"
        alt="Portrait of Silvester Wali, full-stack developer"
        width="1200"
        height="1063"
        class="w-full rounded-lg shadow-2xl ring ring-default"
        fetchpriority="high"
        loading="eager"
        decoding="async"
        itemprop="image"
      />
    </UPageHero>
  </div>
</template>

<script setup lang="ts">
const { title, subtitle, description, availability } = useHero();
const { email } = useContact();

const links = computed(() => [
  {
    label: "Hire me",
    to: `mailto:${email.value}?subject=${encodeURIComponent("Full-stack role — let's talk")}`,
    icon: "i-lucide-mail",
    color: "primary" as const,
    size: "lg" as const,
  },
  {
    label: "View projects",
    to: "#projects",
    color: "neutral" as const,
    variant: "outline" as const,
    trailingIcon: "i-lucide-arrow-down",
    size: "lg" as const,
  },
  {
    label: "Résumé",
    to: "/print-resume",
    color: "neutral" as const,
    variant: "ghost" as const,
    icon: "i-lucide-file-text",
    size: "lg" as const,
  },
]);
</script>
