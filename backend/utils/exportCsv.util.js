const escapeCsvValue = (value) => {
    if (value === null || value === undefined) return '';
    const str = String(value);
    if (/[",\n\r]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
};

// columns: [{ header: 'Label', key: 'fieldName' }] or [{ header: 'Label', value: (row) => ... }]
// Use `key` for a plain field on the record, or `value` when you need to
// compute/format it (dates, lookups, joined fields, etc).
const buildCsv = (columns, rows) => {
    const header = columns.map((col) => escapeCsvValue(col.header)).join(',');
    const lines = rows.map((row) =>
        columns
            .map((col) => escapeCsvValue(col.value ? col.value(row) : row[col.key]))
            .join(',')
    );
    return [header, ...lines].join('\r\n');
};

// Writes the CSV straight to the response with the correct headers.
// The leading '\uFEFF' (BOM) makes Excel open UTF-8 CSVs without mangling
// special characters. Any controller can call this with its own column
// spec and rows - this file never needs to change for a new record type.
const sendCsv = (res, filename, columns, rows) => {
    const csv = '\uFEFF' + buildCsv(columns, rows);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.status(200).send(csv);
};

module.exports = { buildCsv, sendCsv, escapeCsvValue };
