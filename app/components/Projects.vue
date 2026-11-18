<template>
  <div class="grid gap-6 md:grid-cols-2">
    <ProjectCard v-for="item in items" :key="item.title" :item="item" />
  </div>

  <p class="mt-6 text-sm text-muted">
    Some client systems are under NDA. The cards marked
    <span class="font-medium text-highlighted">Internal / NDA</span> include redacted previews — ask
    for a walkthrough and I will share the parts I am allowed to show.
  </p>
</template>

<script setup lang="ts">
const { items } = useProjects();
</script>
