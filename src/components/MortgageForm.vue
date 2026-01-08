<template>
  <v-form class="w-100" v-model="formValid">
    <v-card class="pa-6 d-flex flex-column" rounded="xl" variant="tonal">
      <v-card-title class="text-h6 pb-2">Input</v-card-title>
      <v-card-subtitle class="text-medium-emphasis mb-2"
        >All values are in EUR. Rates are fetched from the API.</v-card-subtitle
      >
      <v-card-text class="flex-column d-flex flex-lg-row ga-4">
        <v-number-input
          :label="`Property price (€) between ${LIMITS.propertyPrice.min} and ${LIMITS.propertyPrice.max}`"
          v-model="model.propertyPrice"
          variant="solo"
          :step="1000"
          :min="LIMITS.propertyPrice.min"
          :max="LIMITS.propertyPrice.max"
          :rules="[
            rules.required,
            rules.positive,
            between(LIMITS.propertyPrice.min, LIMITS.propertyPrice.max),
          ]"
        />

        <v-number-input
         :label="`Total savings (€) ${LIMITS.loanAmount.min} and ${LIMITS.loanAmount.max}`"
          v-model="model.loanAmount"
          variant="solo"
          :step="1000"
          :min="LIMITS.loanAmount.min"
          :max="LIMITS.loanAmount.max"
          :rules="[
            rules.required,
            rules.positive,
            between(LIMITS.loanAmount.min, LIMITS.loanAmount.max),
          ]"
        />
      </v-card-text>

      <v-card-text class="flex-column d-flex flex-lg-row ga-4">
        <v-number-input
          class="w-lg-50"
          label="Repayment Rate (%)"
          v-model="model.repaymentRate"
          variant="solo"
          :min="LIMITS.repayment.min"
          :max="LIMITS.repayment.max"
          :step="0.1"
          :precision="2"
          :rules="[
            rules.required,
            between(LIMITS.repayment.min, LIMITS.repayment.max),
          ]"
        />

        <v-switch
          class="w-lg-50"
          label="Real estate Commission"
          v-model="model.hasBroker"
          color="primary"
        ></v-switch>
      </v-card-text>

      <v-btn
        color="primary"
        class="align-self-end"
        size="large"
        :loading="loading"
        :disabled="!formValid"
        @click="submit"
      >
        Calculate
      </v-btn>
    </v-card>
  </v-form>
</template>

<script setup lang="ts">
import { LIMITS } from "@/configs";
import type { MortgageFormState } from "@/types";
import { ref } from "vue";

const props = defineProps<{
  loading?: boolean;
}>();

const model = defineModel<MortgageFormState>({ required: true });

const emit = defineEmits<{
  (e: "submit", value: MortgageFormState): void;
}>();

const formValid = ref(false);

const rules = {
  required: (v: any) => !!v || "Required",
  positive: (v: number) => v > 0 || "Must be greater than 0",
};

const between = (min: number, max: number) => (v: number | null) =>
  (v !== null && v >= min && v <= max) ||
  `Must be between ${min.toLocaleString()} and ${max.toLocaleString()}`;

const submit = () => {
  // My idea is to keep it simple add min max for inputs so user can only add the range value
  // and keep button de/active here
  if (!formValid.value) return;
  emit("submit", { ...model.value });
};
</script>
