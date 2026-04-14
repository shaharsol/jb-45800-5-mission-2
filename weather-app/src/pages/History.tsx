import { useEffect, useState } from "react";

const History = () => {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("history") || "[]");
    setHistory(data);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("history");
    setHistory([]);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>היסטוריה</h1>

        <button onClick={clearHistory}>נקה היסטוריה</button>

        <table>
          <thead>
            <tr>
              <th>תאריך</th>
              <th>עיר</th>
              <th>מדינה</th>
            </tr>
          </thead>

          <tbody>
            {history.map((item, i) => (
              <tr key={i}>
                <td>{item.date}</td>
                <td>{item.city}</td>
                <td>{item.country}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default History;