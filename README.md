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

