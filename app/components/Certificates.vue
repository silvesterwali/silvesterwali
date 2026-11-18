<template>
  <UPageGrid>
    <UPageCard
      v-for="item in items"
      :key="item.title"
      :to="item.certificateUrl"
      rel="noopener noreferrer"
      variant="outline"
      spotlight
      spotlight-color="primary"
      target="_blank"
    >
      <template #title>
        <h3 class="text-lg font-semibold">{{ item.title }}</h3>
      </template>

      <template #description>
        <div class="flex flex-col gap-4">
          <img
            :src="item.imageUrl"
            :srcset="
              item.imageUrl
                ? `${item.imageUrl.replace('.webp', '-600.webp')} 600w, ${item.imageUrl} 1000w`
                : undefined
            "
            sizes="(max-width: 768px) 100vw, 50vw"
            :alt="`${item.title} certificate issued by ${item.issuer}`"
            width="1000"
            height="663"
            loading="lazy"
            decoding="async"
            class="h-48 w-full rounded object-cover"
          />

          <USeparator />
          <p class="text-sm text-muted">
            Issued by {{ item.issuer }} on {{ formatMonthYear(item.issueDate) }}
          </p>
        </div>
      </template>
    </UPageCard>
  </UPageGrid>
</template>

<script setup lang="ts">
const { items } = useCertificates();
</script>
