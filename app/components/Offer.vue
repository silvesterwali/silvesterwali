<template>
  <UPageGrid>
    <UPageCard
      v-for="item in items"
      :key="item.title"
      :icon="item.icon"
      spotlight
      spotlight-color="primary"
    >
      <template #title>
        <h3 class="text-lg font-semibold">{{ item.title }}</h3>
      </template>

      <template #description>
        <p>{{ item.description }}</p>
        <div class="mt-4 flex gap-2 rounded-lg bg-elevated/50 p-3">
          <UIcon name="i-lucide-target" class="mt-0.5 size-4 shrink-0 text-primary" />
          <p class="text-sm">
            <span class="font-semibold text-highlighted">Outcome:</span>
            {{ item.outcome }}
          </p>
        </div>
      </template>
    </UPageCard>
  </UPageGrid>
</template>

<script setup lang="ts">
const { items } = useOffers();
</script>
