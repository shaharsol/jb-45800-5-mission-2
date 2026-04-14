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
        <h2>היסטוריה</h2>

        {history.length === 0 && <p>אין נתונים להצגה</p>}

        <button onClick={clearHistory}>נקה היסטוריה</button>

        <table>
          <tbody>
            {history.map((item, i) => (
              <tr key={i}>
                <td>{item.city}</td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default History;