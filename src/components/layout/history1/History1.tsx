import { useEffect, useState } from "react";
import "./History1.css";

type HistoryItem = {
  id: string;
  city: string;
  country: string;
  date: string;
};

export default function SearchHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const loadHistory = () => {
      try {
        const saved = localStorage.getItem("searchHistory");

        if (saved) {
          setHistory(JSON.parse(saved));
        } else {
          setHistory([]);
        }
      } catch (error) {
        console.error("Failed to load history:", error);
        setHistory([]);
      }
    };

    // initial load
    loadHistory();

    // sync from other tabs/components
    const handleStorageChange = () => {
      loadHistory();
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("searchHistory");
    setHistory([]);
  };

  return (
    <div className="history-container">
      <h1>Search History</h1>

      <button className="clear-btn" onClick={clearHistory}>
        Clear History
      </button>

      <table>
        <thead>
          <tr>
            <th>Date & Time</th>
            <th>City</th>
            <th>Country</th>
          </tr>
        </thead>

        <tbody>
          {history.length === 0 ? (
            <tr>
              <td colSpan={3} style={{ textAlign: "center" }}>
                No search history yet 🌤️
              </td>
            </tr>
          ) : (
            history.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>{item.city}</td>
                <td>{item.country}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}