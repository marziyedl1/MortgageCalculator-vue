
<template>
  <v-card class="pa-2" rounded="xl" variant="tonal">
    <v-card-title class="d-flex align-center justify-space-between">
      <span>Results</span>
      <v-chip v-if="rows.length" size="small" variant="outlined">
        {{ rows.length }} options
      </v-chip>
    </v-card-title>

    <v-card-text>
      <v-data-table
        :headers="headers"
        :items="rows"
        :loading="loading"
        density="comfortable"
        hover
        class="elevation-0"
      >
        <template #item.borrowingRate="{ value }">
          {{ formatPercent(value) }}
        </template>

        <template #item.monthlyRate="{ value }">
          {{ formatCurrencyEUR(value) }}
        </template>

        <template #no-data>
          <v-alert type="info" variant="tonal" border="start">
            No results yet. Fill the form and click “Calculate”.
          </v-alert>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { formatCurrencyEUR, formatPercent } from "@/utils/formater";
import type { NormalizedRate } from "@/types";

type Row = NormalizedRate;

const props = defineProps<{
  rows: NormalizedRate[];
  loading?: boolean;
}>();



const headers =  [
  { title: "years", key: "years" },
  { title: "Interest rate", key: "borrowingRate" },
  { title: "Monthly payment", key: "monthlyRate" },
];
</script>

