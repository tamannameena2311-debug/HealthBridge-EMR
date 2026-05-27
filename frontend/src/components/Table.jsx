import React from 'react';

const Table = ({ columns, data, keyField }) => {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8 bg-white rounded-lg border border-slate-100">
        <p className="text-slate-500">No records found.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-slate-200">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 text-slate-600 uppercase text-xs font-semibold tracking-wider">
            {columns.map((col, index) => (
              <th key={index} className="px-6 py-4 border-b border-slate-200">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((row) => (
            <tr key={row[keyField] || Math.random()} className="hover:bg-slate-50/50 transition-colors">
              {columns.map((col, colIndex) => (
                <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                  {col.cell ? col.cell(row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
