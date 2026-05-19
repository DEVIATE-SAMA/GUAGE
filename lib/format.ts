export function formatINR(value: number): string {
  // Custom: ₹2,400 — Indian grouping
  const n = Math.round(value);
  const str = n.toString();
  // Indian style: first group of 3 from right, then groups of 2
  const last3 = str.slice(-3);
  const rest = str.slice(0, -3);
  const grouped =
    rest.length > 0
      ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3
      : last3;
  return `₹${grouped}`;
}
