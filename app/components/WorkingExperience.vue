<template>
  <UPageGrid>
    <UPageCard
      v-for="item in items"
      :key="`${item.companyName}-${item.startDate}`"
      :to="item.companyWebsite"
      rel="noopener noreferrer"
      variant="outline"
      spotlight
      spotlight-color="primary"
      target="_blank"
    >
      <template #title>
        <h3 class="text-lg font-semibold">{{ item.position }}</h3>
      </template>

      <template #header>
        <div class="flex flex-col gap-3">
          <UUser
            :src="item.companyLogoUrl"
            :name="item.companyName"
            :description="formatDateRange(item.startDate, item.endDate)"
            size="lg"
            :avatar="{
              src: item.companyLogoUrl,
              icon: 'i-lucide-image',
              alt: `${item.companyName} logo`,
            }"
          />
          <div class="flex flex-wrap items-center gap-2">
            <UBadge
              :label="item.employmentType"
              :color="employmentColor(item.employmentType)"
              variant="subtle"
              size="sm"
            />
            <span v-if="item.endDate === null" class="text-xs text-muted">Current role</span>
          </div>
        </div>
      </template>

      <template #description>
        <div class="flex flex-col gap-4">
          <ul class="space-y-2">
            <li
              v-for="achievement in item.achievements"
              :key="achievement"
              class="flex gap-2 text-sm"
            >
              <UIcon name="i-lucide-check" class="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{{ achievement }}</span>
            </li>
          </ul>

          <USeparator />

          <div>
            <div class="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">
              Tech stack
            </div>
            <div class="flex flex-wrap gap-1.5">
              <UBadge
                v-for="stack in item.stack"
                :key="stack"
                :label="stack"
                variant="outline"
                size="sm"
              />
            </div>
          </div>

          <div>
            <div class="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Scope</div>
            <div class="flex flex-wrap gap-1.5">
              <UBadge
                v-for="scope in item.scope"
                :key="scope"
                :label="scope"
                variant="soft"
                size="sm"
              />
            </div>
          </div>
        </div>
      </template>
    </UPageCard>
  </UPageGrid>
</template>

<script setup lang="ts">
import type { EmploymentType } from "@/types/working-experience";

const { items } = useWorkingExperience();

const employmentColors = {
  "Full-time": "neutral",
  Contract: "warning",
  Freelance: "primary",
  "Part-time": "info",
} as const;

function employmentColor(type: EmploymentType) {
  return employmentColors[type];
}
</script>
