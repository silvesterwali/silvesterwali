<template>
  <section id="contact" class="scroll-mt-24">
    <div
      class="relative overflow-hidden rounded-2xl border border-default bg-elevated/50 p-6 sm:p-10"
    >
      <div
        class="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />

      <div class="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-2xl">
          <p class="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            <span class="size-2 rounded-full bg-primary" aria-hidden="true" />
            Available for full-time and contract roles
          </p>
          <h2 class="mt-3 text-2xl font-bold text-highlighted sm:text-3xl">
            Let's talk about the role you're hiring for
          </h2>
          <p class="mt-3 text-muted">
            Send the role, the stack, and the timeline. I'll reply with next steps and, if it's a
            fit, a short plan for the first 30 days. Remote, hybrid, or relocation — anywhere.
          </p>
          <p class="mt-4 text-sm">
            <a
              :href="emailLink"
              class="font-medium text-highlighted underline decoration-primary/50 underline-offset-4 hover:decoration-primary"
            >
              {{ email }}
            </a>
          </p>
        </div>

        <div class="flex flex-wrap gap-3">
          <UButton
            :to="emailLink"
            icon="i-lucide-mail"
            label="Email me"
            color="primary"
            size="lg"
          />
          <UButton
            :to="linkedin"
            target="_blank"
            rel="noopener noreferrer"
            icon="i-simple-icons-linkedin"
            label="LinkedIn"
            variant="outline"
            color="neutral"
            size="lg"
            aria-label="Open Silvester Wali's LinkedIn profile (opens in a new tab)"
          />
          <UButton
            :to="github"
            target="_blank"
            rel="noopener noreferrer"
            icon="i-simple-icons-github"
            label="GitHub"
            variant="outline"
            color="neutral"
            size="lg"
            aria-label="Open Silvester Wali's GitHub profile (opens in a new tab)"
          />
          <UButton
            to="/print-resume"
            icon="i-lucide-file-text"
            label="Résumé"
            variant="ghost"
            color="neutral"
            size="lg"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { email, linkedin, github } = useContact();

const emailLink = computed(
  () => `mailto:${email.value}?subject=${encodeURIComponent("Full-stack role — let's talk")}`,
);
</script>
