import './History.css'

export default function History() {
    const historyStr = localStorage.getItem("HistoryCityWeather");

    return (
        <div className="History">
            <h2>History</h2>
            <p>This is the History page.</p>
        </div>
    )
}