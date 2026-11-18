<template>
  <article
    class="group flex flex-col overflow-hidden rounded-xl border border-default bg-default transition duration-200 hover:border-primary/40 hover:shadow-lg"
  >
    <div class="relative aspect-video overflow-hidden bg-elevated">
      <a
        v-if="item.projectUrl"
        :href="item.projectUrl"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`Visit ${item.title} website (opens in a new tab)`"
        class="block h-full w-full"
      >
        <img
          :src="item.imageUrl"
          :srcset="srcSet"
          :alt="item.imageAlt"
          width="1200"
          height="675"
          sizes="(max-width: 768px) 100vw, 50vw"
          loading="lazy"
          decoding="async"
          class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
      </a>
      <img
        v-else
        :src="item.imageUrl"
        :srcset="srcSet"
        :alt="item.imageAlt"
        width="1200"
        height="675"
        sizes="(max-width: 768px) 100vw, 50vw"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover"
      />

      <div class="absolute left-3 top-3">
        <UBadge
          :label="item.status"
          :color="statusMeta.color"
          :icon="statusMeta.icon"
          variant="subtle"
          size="sm"
          class="bg-default/90 backdrop-blur"
        />
      </div>
    </div>

    <div class="flex flex-1 flex-col gap-3 p-5">
      <div>
        <h3 class="text-lg font-semibold text-highlighted">{{ item.title }}</h3>
        <p class="mt-1 text-sm text-muted">{{ item.tagline }}</p>
        <p class="mt-1 text-xs text-muted">
          {{ item.role }}
          <template v-if="item.year"> · {{ item.year }}</template>
        </p>
      </div>

      <div class="space-y-2 text-sm">
        <p>
          <span class="font-semibold text-highlighted">Problem.</span>
          <span class="ml-1 text-muted">{{ item.problem }}</span>
        </p>
        <p>
          <span class="font-semibold text-highlighted">Solution.</span>
          <span class="ml-1 text-muted">{{ item.solution }}</span>
        </p>
      </div>

      <div class="rounded-lg border border-default bg-elevated/40 p-3 text-sm">
        <span class="font-semibold text-highlighted">Outcome.</span>
        <span class="ml-1 text-muted">{{ item.outcome }}</span>
      </div>

      <div class="flex flex-wrap gap-1.5 pt-1">
        <UBadge
          v-for="technology in item.technologies"
          :key="technology"
          :label="technology"
          variant="outline"
          size="sm"
        />
      </div>

      <div class="mt-auto flex flex-wrap items-center gap-2 pt-3">
        <UButton
          v-if="item.projectUrl"
          :to="item.projectUrl"
          target="_blank"
          rel="noopener noreferrer"
          icon="i-lucide-external-link"
          label="Live site"
          size="sm"
          variant="soft"
          :aria-label="`Open ${item.title} live site (opens in a new tab)`"
        />
        <UButton
          v-if="item.codeUrl"
          :to="item.codeUrl"
          target="_blank"
          rel="noopener noreferrer"
          icon="i-simple-icons-github"
          label="GitHub"
          size="sm"
          variant="soft"
          :aria-label="`Open ${item.title} source code on GitHub (opens in a new tab)`"
        />
        <UButton
          v-if="!item.projectUrl"
          :to="walkthroughLink"
          icon="i-lucide-lock"
          label="Request walkthrough"
          size="sm"
          variant="soft"
          :aria-label="`Request a walkthrough of ${item.title} by email`"
        />
      </div>

      <p v-if="item.note" class="text-xs text-muted">{{ item.note }}</p>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { ProjectShowcase } from "@/types/project";

const props = defineProps<{
  item: ProjectShowcase;
}>();

const { email } = useContact();

const statusMeta = computed(() => {
  switch (props.item.status) {
    case "Live":
      return { color: "success" as const, icon: "i-lucide-globe" };
    case "Internal / NDA":
      return { color: "warning" as const, icon: "i-lucide-lock" };
    default:
      return { color: "info" as const, icon: "i-simple-icons-github" };
  }
});

const srcSet = computed(() =>
  props.item.imageUrl.endsWith(".webp")
    ? `${props.item.imageUrl.replace(".webp", "-600.webp")} 600w, ${props.item.imageUrl.replace(".webp", "-800.webp")} 800w, ${props.item.imageUrl} 1200w`
    : undefined,
);

const walkthroughLink = computed(
  () =>
    `mailto:${email.value}?subject=${encodeURIComponent(`Walkthrough request: ${props.item.title}`)}`,
);
</script>
