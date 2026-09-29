<script setup lang="ts">
const { items } = useSponsors();

const rel = (dofollow?: boolean) =>
  dofollow ? "sponsored dofollow" : "noopener noreferrer nofollow";
</script>

<template>
  <UFooterColumns>
    <template #right>
      <span class="text-sm text-muted">Sponsors</span>
      <nav aria-label="Sponsors" class="flex flex-wrap gap-x-4 gap-y-1">
        <a
          v-for="s in items"
          :key="s.name"
          :href="s.url"
          target="_blank"
          :rel="rel(s.dofollow)"
          class="text-sm text-muted hover:text-primary transition"
        >
          {{ s.name }}
        </a>
      </nav>
    </template>
  </UFooterColumns>
</template>
