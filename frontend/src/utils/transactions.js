
export function totalCents(list) {
  return list.reduce((sum, tx) => sum + tx.amountCents, 0);
}

export function filterByCategory(list, category) {
  return list.filter((tx) => tx.category === category);
}

export function filterByType(list, type) {
  return list.filter((tx) => tx.type === type);
}

export function summarize(list) {
  const incomeCents = totalCents(filterByType(list, "income"));
  const expensesCents = totalCents(filterByType(list, "expense"));
  return {
    incomeCents: incomeCents,
    expensesCents: expensesCents,
    balanceCents: incomeCents - expensesCents,
  };
}

export function addTransaction(list, tx) {
  return [...list, tx];
}

export function removeTransaction(list, id) {
  return list.filter((tx) => tx.id !== id);
}
