function ResultList({ items }) {
  return (
    <table className="standardtable">
      <thead className="bgblue fontwhite">
        <tr>
          <th>Item No.</th>
          <th>Item Name</th>
          <th>Qty.</th>
          <th>Units</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => (
          <tr key={index}>
            <td>{index + 1}</td>
            <td>{item.name}</td>
            <td>{item.qty}</td>
            <td>{item.unit}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ResultList;
