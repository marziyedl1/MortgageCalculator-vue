import { ref, type Reactive, type Ref } from "vue";
import type { MortgageFormState, NormalizedRate } from "../types";
import { fetchRatesTable, normalizeRatesTable } from "@/services/mortgage.service";
import { fixationYears } from "@/configs";

export function useGetRatesQuery(
  form: Reactive<MortgageFormState>,
  impliedLoan: Ref<number>,
) {
  let abortController: AbortController | null = null;

  const results = ref<NormalizedRate[]>([]);
  const isLoading = ref(false);
  const apiError = ref<string | null>(null);


  async function onSubmit() {
    if (abortController) abortController.abort();
    abortController = new AbortController();

    isLoading.value = true;
    apiError.value = null;

    try {
      const res = await fetchRatesTable({
        propertyPrice: form.propertyPrice,
        repayment: form.repaymentRate!,
        loanAmount: impliedLoan.value, 
        yearsFixed: [...fixationYears],
        signal: abortController.signal,
      });

      results.value = normalizeRatesTable(res);
    } catch (e: any) {
      apiError.value = e?.message ?? "Request failed.";
      results.value = [];
    } finally {
      isLoading.value = false;
    }
  }

  return {
    form,
    results,
    isLoading,
    apiError,
    onSubmit,
  };
}
