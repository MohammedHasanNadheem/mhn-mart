export function downloadCsv(filename, rows, columns) {
  const escape = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`;
  const lines = [columns.map((column) => escape(column.label)).join(',')];
  rows.forEach((row) => lines.push(columns.map((column) => escape(column.get ? column.get(row) : row[column.key])).join(',')));
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
