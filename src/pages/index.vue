<template>
  <v-container class="py-8">
    <v-row justify="center" class="mb-6">
      <v-col cols="12" class="text-center">
        <h1 class="text-h4 font-weight-bold text-indigo-lighten-1">
          Mortgage Calculator
        </h1>
        <div class="text-medium-emphasis mt-2">
          Enter a few details to see implied loan, LTV, and available rates.
        </div>
      </v-col>
    </v-row>

    <v-row justify="center" align="stretch" class="ga-6">
      <v-col cols="12" lg="5">
        <MortgageForm v-model="form" />
      </v-col>

      <v-col cols="12" lg="3">
        <LiveMetrics :implied-loan="impliedLoan" :ltv="ltv" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts" setup>
import LiveMetrics from "@/components/LiveMetrics.vue";
import MortgageForm from "@/components/MortgageForm.vue";
import { useMortgageCalculator } from "@/composable";

const { impliedLoan, ltv, form } = useMortgageCalculator();
</script>
<!-- My idea is to keep it simple. In this case, there is no need for state management with props or composables; I think it would be overengineering. -->
