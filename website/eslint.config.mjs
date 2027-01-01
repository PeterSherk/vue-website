import js from '@eslint/js'
import prettier from '@vue/eslint-config-prettier/skip-formatting'
import { withVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import cypress from 'eslint-plugin-cypress'
import vue from 'eslint-plugin-vue'

export default withVueTs(
  {
    ignores: [
      '**/.DS_Store',
      '**/node_modules/**',
      '**/dist/**',
      '**/.env.local',
      '**/.env.*.local',
      '**/npm-debug.log*',
      '**/yarn-debug.log*',
      '**/yarn-error.log*',
      '**/.idea/**',
      '**/.vscode/**',
      '**/*.suo',
      '**/*.ntvs*',
      '**/*.njsproj',
      '**/*.sln',
      '**/*.sw?',
      '**/cypress/videos/**',
      '**/cypress/screenshots/**',
      '**/coverage/**',
    ],
  },
  js.configs.recommended,
  vue.configs['flat/essential'],
  vueTsConfigs.recommended,
  prettier,
  {
    ...cypress.configs.recommended,
    files: [
      'cypress/e2e/**/*.{cy,spec}.{js,ts,jsx,tsx}',
      'cypress/support/**/*.{js,ts,jsx,tsx}',
    ],
    languageOptions: {
      ...cypress.configs.recommended.languageOptions,
      ecmaVersion: 'latest',
    },
  },
)
