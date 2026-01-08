# Vuetify (Default)

This is the official scaffolding tool for Vuetify, designed to give you a head start in building your new Vuetify application. It sets up a base template with all the necessary configurations and standard directory structure, enabling you to begin development without the hassle of setting up the project from scratch.

## ❗️ Important Links

- 📄 [Docs](https://vuetifyjs.com/)
- 🚨 [Issues](https://issues.vuetifyjs.com/)
- 🏬 [Store](https://store.vuetifyjs.com/)
- 🎮 [Playground](https://play.vuetifyjs.com/)
- 💬 [Discord](https://community.vuetifyjs.com)

## 💿 Install

| Package Manager                                                | Command        |
 [pnpm](https://pnpm.io/installation)                          | `pnpm install` |

After completing the installation, your environment is ready for Vuetify development.


## Scripts

- `pnpm dev` – run dev server
- `pnpm build` – build for production
- `pnpm preview` – preview build
- `pnpm test` – run unit tests

## Tech stack

- Vue 3 (Composition API)
- Vite
- Vitest (unit test)
- pnpm


## Project structure

```
src/
  api/
    qraphql.ts
  components/
    MortgageForm.vue
    RatesTable.vue
    LiveMetrics.vue
  composables/
    useGetRatesQuery.ts
    useMortgageCalculator.ts
  configs/
    stores.ts
    form.ts
  services/
    mortgage.service.ts
  utils/
    formater.ts
```
## Notes
    - Vuetify is used to align with the company’s existing frontend stack.
    - UI tested on Chrome (Windows) down to 400px viewport width.
    - Core logic and data handling are intentionally kept simple 
    - All mortgage-related calculations are encapsulated in a composable (`useMortgageCalculator`)
      to keep the UI layer thin and easily testable. 
    - A local proxy is used to handle CORS during development, avoiding the need to modify the system hosts file.
    -A simple architecture was chosen to match the scope of the task and keep the codebase easy to understand and maintain.
    - My idea is to keep it simple. In this case, there is no need for state management with props or composables; I think it would be overengineering.
    - More unit test for calculators and helpers, integration, and end-to-end tests could be added to fully cover user journeys.
    - Note : The optional mutation was not implemented, as it was outside the core scope of the task.



