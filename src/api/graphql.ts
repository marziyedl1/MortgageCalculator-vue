import { GraphQLClient } from "graphql-request"

const env = import.meta.env.VITE_GRAPHQL_ENDPOINT
export const gqlClient = new GraphQLClient(env, {
  credentials: "include",  
  headers: {
    accept: "*/*",
  },
})
