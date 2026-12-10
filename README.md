# Cypress
## Запуск тестів

Застосунок закритий basic auth. Скопіюйте `cypress.env.example.json` у `cypress.env.json`
(файл у `.gitignore`) та вкажіть логін і пароль:

```bash
cp cypress.env.example.json cypress.env.json
npm run cy:open   # UI режим
npm run cy:run    # headless
```
