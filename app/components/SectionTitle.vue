<template>
  <section :id="id" class="flex scroll-mt-24 flex-col gap-8">
    <div class="max-w-2xl">
      <p v-if="eyebrow" class="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        {{ eyebrow }}
      </p>
      <h2 class="mt-1 text-xl font-semibold text-highlighted lg:text-2xl">
        {{ title }}
      </h2>
      <p v-if="subTitle" class="mt-1 text-sm text-muted">
        {{ subTitle }}
      </p>
    </div>
    <slot />
  </section>
</template>

<script setup lang="ts">
defineProps<{
  id?: string;
  title: string;
  subTitle?: string;
  eyebrow?: string;
}>();
</script>
