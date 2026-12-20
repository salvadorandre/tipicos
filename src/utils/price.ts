const formatter = new Intl.NumberFormat('es-GT', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: 'always',
});

export function formatQuetzales(price: number) {
  return `Q ${formatter.format(price)}`;
}
