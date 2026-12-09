import './ContentTable.css';

export function ContentTable({ headers = [], rows = [], caption, children }) {
  const note = children ?? caption;

  return (
    <div className="content-table-wrapper">
      <table className="content-table">
        {headers.length > 0 && (
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={index}>{header}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {note && <div className="content-table__caption">{note}</div>}
    </div>
  );
}