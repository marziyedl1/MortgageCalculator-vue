export interface MortgageFormState {
  hasBroker?: boolean;
  propertyPrice: number;
  loanAmount: number;
  repaymentRate: number;
}


interface RatesTableItem {
  borrowingRate: number | string
  monthlyRate: number | string
}

export type RatesTable = Record<number | string, RatesTableItem>

export interface NormalizedRate {
  years: number
  borrowingRate: number
  monthlyRate: number
}
export type YearsFixed = readonly number[]

export interface FetchRatesTableParams {
  propertyPrice: number
  repayment: number
  loanAmount: number
  yearsFixed?: YearsFixed
  signal?: AbortSignal
}

export interface GraphQLError {
  message: string
}

export interface RatesTableResponse {
  root?: {
    rates_table?: RatesTable
    ratesTable?: RatesTable
  }

  errors?: GraphQLError[]
}
