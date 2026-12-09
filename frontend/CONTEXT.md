# Context pack — Expense Tracker

Paste this at the top of every AI prompt about this project.

## 1. Component tree

```text
App.vue               owns: transactions
├─ SummaryCards       prop: summary
├─ TransactionList    prop: transactions · emits: delete
│   └─ TransactionItem   prop: transaction · emits: delete
└─ AddExpenseForm     no props · emits: add
```

## 2. Contract: AddExpenseForm

| | AddExpenseForm |
| --- | --- |
| **Props** (in) | none |
| **Events** (out) | `add` with the payload `{ note: string, category: string, amountCents: number }` |
| **Rules** | `amountCents` is a **whole number of cents**, more than 0. `note` is not empty. The form clears after `add` |

## 3. Project rules

```text
Project: Expense Tracker. Vue 3 + Vite, <script setup>, plain JavaScript, Tailwind CSS v4 for styling.
No other libraries. Money is whole cents (integers), never decimals.
```
