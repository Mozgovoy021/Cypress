# Cypress
## Запуск тестів

Обидва застосунки закриті basic auth, а тести garage/expenses потребують зареєстрованого юзера.
Секрети лежать у локальних файлах, які є в `.gitignore`:

| Файл | Що містить | Шаблон |
|---|---|---|
| `cypress.env.json` | basic auth (спільний для обох застосунків) | `cypress.env.example.json` |
| `cypress.env.qauto.json` | юзер для qauto | `cypress.env.qauto.example.json` |
| `cypress.env.qauto2.json` | юзер для qauto2 | `cypress.env.qauto2.example.json` |

```bash
npm run cy:run:qauto     # qauto.forstudy.space, headless
npm run cy:run:qauto2    # qauto2.forstudy.space, headless
npm run cy:open:qauto    # UI режим
npm run cy:open:qauto2
```

## Звіт mochawesome

Кожен спек пише JSON у `cypress/results`. Щоб зібрати HTML звіт у `mochawesome-report`:

```bash
npm run report:clean
npm run cy:run:qauto
npm run report
```
