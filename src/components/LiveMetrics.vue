<template>
  <section class="d-flex flex-column ga-4">
    <v-card rounded="xl" variant="tonal">
      <v-card-item>
        <v-card-title class="text-subtitle-1">Implied loan</v-card-title>
        <v-card-subtitle class="text-h6 font-weight-bold mt-1">
          {{ currency(impliedLoan) }}
        </v-card-subtitle>
      </v-card-item>
    </v-card>

    <v-card rounded="xl" variant="tonal">
      <v-card-item>
        <v-card-title class="text-subtitle-1">Loan to value</v-card-title>
        <v-card-subtitle class="text-h6 font-weight-bold mt-1">
          {{ percent(ltv, "ratio") }}
        </v-card-subtitle>
      </v-card-item>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import { formatCurrencyEUR, formatPercent } from "@/utils/formater";

defineProps<{
  impliedLoan: number;
  ltv: number;
}>();

const currency = formatCurrencyEUR;
const percent = formatPercent;
</script>
