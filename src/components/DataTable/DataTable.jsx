import { List } from "react-window";
import { columns } from "./columns";

export default function DataTable({ data, selectedId, onSelect }) {
  function Row({ index, style }) {
    const row = data[index];

    return (
      <div
        style={{
          ...style,
          display: "flex",
          background: row.id === selectedId ? "#cce5ff" : "white",
          cursor: "pointer",
          borderBottom: "1px solid #ddd"
        }}
        onClick={() => onSelect(row.id)}
      >
        {columns.map((col) => (
          <div key={col} style={{ width: "20%", padding: 8 }}>
            {row[col]}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      
      <div style={{ display: "flex", fontWeight: "bold" }}>
        {columns.map((c) => (
          <div key={c} style={{ width: "20%", padding: 8 }}>
            {c}
          </div>
        ))}
      </div>

      
      <List
        rowComponent={Row}
        rowCount={data.length}
        rowHeight={40}
        style={{ height: 600 }}
        rowProps={{}}
      />
    </div>
  );
}
