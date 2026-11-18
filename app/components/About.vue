<template>
  <div id="about" class="scroll-mt-24">
    <UPageSection
      title="About me"
      :description="bio"
      :links="links"
      :ui="{ description: 'mx-auto max-w-3xl text-center text-base text-muted leading-relaxed' }"
    >
      <template #body>
        <dl class="grid gap-4 sm:grid-cols-3">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="rounded-xl border border-default bg-elevated/40 p-5"
          >
            <dt class="sr-only">{{ stat.label }}</dt>
            <dd>
              <span class="block text-3xl font-bold text-highlighted">{{ stat.value }}</span>
              <span class="mt-1 block text-sm text-muted">{{ stat.label }}</span>
            </dd>
          </div>
        </dl>
      </template>
    </UPageSection>

    <div class="mt-8">
      <h3 class="sr-only">Core skills and tools</h3>
      <UMarquee
        pause-on-hover
        :overlay="false"
        :ui="{ root: '[--gap:--spacing(4)]', content: 'w-auto py-1' }"
      >
        <UPageCard
          v-for="skill in skills"
          :key="skill"
          spotlight
          spotlight-color="primary"
          :title="skill"
        />
      </UMarquee>
    </div>
  </div>
</template>

<script setup lang="ts">
const { bio } = useAbout();
const { linkedin, github, email } = useContact();
const { skills } = useSkills();

const stats = [
  { value: "7+", label: "years shipping production software" },
  { value: "3", label: "industries: hospitality, education, retail" },
  { value: "2", label: "core stacks: TypeScript & PHP" },
];

const links = computed(() => [
  {
    label: "Email me",
    to: `mailto:${email.value}?subject=${encodeURIComponent("Full-stack role — let's talk")}`,
    icon: "i-lucide-mail",
    color: "primary" as const,
  },
  {
    label: "LinkedIn",
    to: linkedin.value,
    icon: "i-simple-icons-linkedin",
    variant: "outline" as const,
    target: "_blank",
    rel: "noopener noreferrer",
  },
  {
    label: "GitHub",
    to: github.value,
    icon: "i-simple-icons-github",
    variant: "outline" as const,
    target: "_blank",
    rel: "noopener noreferrer",
  },
  {
    label: "Résumé",
    to: "/print-resume",
    icon: "i-lucide-file-text",
    variant: "ghost" as const,
  },
]);
</script>
