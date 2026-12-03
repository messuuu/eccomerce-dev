export function formatMoney(amountCents) {
  const cents = Number(amountCents ?? 0);
  return `$${(cents / 100).toFixed(2)}`;
}