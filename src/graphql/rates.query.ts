import { gql } from "graphql-request";

export const RATES_QUERY = gql`
  query Rates(
  $property_price: Float!
  $repayment: Float!
  $loan_amount: Float!
  $years_fixed: [Int!]!
) {
  root {
    rates_table(
      property_price: $property_price
      repayment: $repayment
      loan_amount: $loan_amount
      years_fixed: $years_fixed
    )
  }
}
`