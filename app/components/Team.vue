<template>
  <UPageGrid>
    <UPageCard
      v-for="item in items"
      :key="item.title"
      :to="item.url"
      rel="noopener noreferrer"
      spotlight
      spotlight-color="primary"
      target="_blank"
    >
      <template #title>
        <h3 class="text-lg font-semibold">{{ item.title }}</h3>
      </template>

      <template #description>
        <p class="text-sm font-medium text-primary">{{ item.role }}</p>
        <p class="mt-2 text-sm text-muted">{{ item.description }}</p>
        <p class="mt-4 inline-flex items-center gap-1 text-xs font-medium text-muted">
          Visit site
          <UIcon name="i-lucide-external-link" class="size-3.5" />
        </p>
      </template>
    </UPageCard>
  </UPageGrid>
</template>

<script setup lang="ts">
const { items } = useCompany();
</script>
