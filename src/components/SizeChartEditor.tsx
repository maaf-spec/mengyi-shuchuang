import React from 'react';
import { Plus, X } from 'lucide-react';
import type { SizeChartColumn, SizeChartRow } from '../types';

interface SizeChartEditorProps {
  columns: SizeChartColumn[];
  rows: SizeChartRow[];
  onColumnsChange: (columns: SizeChartColumn[]) => void;
  onRowsChange: (rows: SizeChartRow[]) => void;
}

export function SizeChartEditor(props: SizeChartEditorProps) {
  const handleCellChange = (rowId: string, colId: string, value: string) => {
    const newRows = props.rows.map(row =>
      row.id === rowId ? { ...row, values: { ...row.values, [colId]: value } } : row
    );
    props.onRowsChange(newRows);
  };

  const addRow = () => {
    const newRows = [...props.rows, { id: `row${Date.now()}`, values: {} }];
    props.onRowsChange(newRows);
  };

  const removeRow = (rowId: string) => {
    const newRows = props.rows.filter(row => row.id !== rowId);
    props.onRowsChange(newRows);
  };

  const addColumn = () => {
    const label = window.prompt('请输入列名：');
    if (label?.trim()) {
      const newColumns = [...props.columns, { id: `col${Date.now()}`, label: label.trim() }];
      props.onColumnsChange(newColumns);
    }
  };

  const removeColumn = (colId: string) => {
    const newColumns = props.columns.filter(col => col.id !== colId);
    const newRows = props.rows.map(row => {
      const newValues = { ...row.values };
      delete newValues[colId];
      return { ...row, values: newValues };
    });
    props.onColumnsChange(newColumns);
    props.onRowsChange(newRows);
  };

  return (
    <div className="size-chart-content">
      <div className="size-chart-wrapper">
        <table className="size-chart-table">
          <thead>
            <tr>
              {props.columns.map(col => (
                <th key={col.id}>
                  {col.label}
                  <button type="button" onClick={() => removeColumn(col.id)} className="size-chart-remove-column">
                    <X size={12} />
                  </button>
                </th>
              ))}
              <th className="size-chart-action-head">操作</th>
            </tr>
          </thead>
          <tbody>
            {props.rows.map(row => (
              <tr key={row.id}>
                {props.columns.map(col => (
                  <td key={col.id}>
                    <input
                      type="text"
                      value={row.values[col.id] || ''}
                      onChange={(e) => handleCellChange(row.id, col.id, e.target.value)}
                      placeholder="-"
                    />
                  </td>
                ))}
                <td>
                  <button type="button" onClick={() => removeRow(row.id)} className="size-chart-remove-row">
                    <X size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="size-chart-actions">
        <button type="button" onClick={addColumn} className="btn">
          <Plus size={14} /> 新增列
        </button>
        <button type="button" onClick={addRow} className="btn">
          <Plus size={14} /> 新增行
        </button>
      </div>
    </div>
  );
}