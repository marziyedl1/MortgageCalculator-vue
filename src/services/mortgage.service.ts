import { gqlClient } from "@/api/graphql"
import { fixationYears } from "@/configs"
import { RATES_QUERY } from "@/graphql/rates.query"
import type { FetchRatesTableParams, NormalizedRate, RatesTable, RatesTableResponse, } from "@/types"
import { GraphQLClient } from "graphql-request"


export async function fetchRatesTable({
  propertyPrice,
  repayment,
  loanAmount,
  yearsFixed = [...fixationYears],
  signal,
}: FetchRatesTableParams): Promise<RatesTable> {

  const client = signal
    ? new GraphQLClient(import.meta.env.VITE_GRAPHQL_ENDPOINT, {
        credentials: "include",
        signal,
      })
    : gqlClient

  const data = await client.request<RatesTableResponse>(
    RATES_QUERY,
    {
      property_price: Number(propertyPrice),
      repayment: Number(repayment),
      loan_amount: Number(loanAmount),
      years_fixed: yearsFixed,
    },
  )

  const ratesTable =
    data?.root?.rates_table ?? data?.root?.ratesTable

  if (!ratesTable || typeof ratesTable !== "object") {
    throw new Error("Unexpected GraphQL response shape")
  }

  return ratesTable
}

export function normalizeRatesTable(
  ratesTable: RatesTable,
): NormalizedRate[] {
  return Object.entries(ratesTable)
    .map(([years, value]) => ({
      years: Number(years),
      borrowingRate: Number(value.borrowingRate),
      monthlyRate: Number(value.monthlyRate),
    }))
    .sort((a, b) => a.years - b.years)
}
