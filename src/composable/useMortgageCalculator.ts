import { computed, reactive } from "vue";
import type { MortgageFormState, } from "../types";
import { brokerTax, cityTax } from "@/configs";


export function useMortgageCalculator() {
    const form = reactive<MortgageFormState>({
        hasBroker: true,
        propertyPrice: 0,
        loanAmount: 0,
        repaymentRate: 0,
    });

    const propertyPrice = computed(() => form.propertyPrice ?? 0);
    const totalSavings = computed(() => form.loanAmount ?? 0);
    const notaryCosts = computed(() => 2144 + 0.013 * (propertyPrice.value - 100000));
    const brokerCosts = computed(() => (form.hasBroker ? brokerTax * propertyPrice.value : 0));
    const stampDutyCosts = computed(() => cityTax * propertyPrice.value);
    const totalCost = computed(() => notaryCosts.value + brokerCosts.value + stampDutyCosts.value);
    const impliedLoan = computed(() => propertyPrice.value > 0 ? totalCost.value - totalSavings.value + propertyPrice.value : 0);
    const ltv = computed(() => (propertyPrice.value > 0 ? impliedLoan.value / propertyPrice.value : 0));

    return {
        impliedLoan,
        ltv,
         form
    };
}
