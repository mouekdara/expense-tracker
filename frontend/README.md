# Expense Tracker

A client-side expense tracker built with Vue 3, Vue Router, Pinia, Vite, and Tailwind CSS v4. It includes a dashboard, a searchable and filterable transaction list, transaction entry, and a demo login flow.

## Requirements

- Node.js 20.19+ or 22.12+
- pnpm

## Getting started

From this directory, install dependencies and start the development server:

```sh
pnpm install
pnpm dev
```

Vite prints the local URL when the server starts.

## Available scripts

```sh
pnpm dev      # Start the development server
pnpm build    # Create a production build in dist/
pnpm preview  # Preview the production build locally
```

## Features and data

- The dashboard summarizes transactions and balances.
- The transaction page supports searching by note and filtering by type and category.
- The add-transaction form accepts amounts in dollars and stores them as whole cents.
- `public/transactions.json` provides the initial transaction data.
- Login is a client-side demo only: any valid email can be used, and the password is not authenticated. The email and display name are stored in browser local storage.
- There is no backend. Transaction additions and removals are held in memory and reset when the page is reloaded.
