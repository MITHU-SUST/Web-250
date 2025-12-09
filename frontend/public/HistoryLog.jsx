import React, { useState, useEffect } from 'react';

const HistoryLog = () => {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        // Replace with your API endpoint
        const response = await fetch('/api/user/history');
        const data = await response.json();
        setHistory(data);
    };

    const clearHistory = async () => {
        // Replace with your API endpoint
        await fetch('/api/user/history/clear', { method: 'DELETE' });
        setHistory([]);
    };

    return (
        <div>
            <h2>User History Log</h2>
            <button onClick={clearHistory}>Clear History</button>
            <ul>
                {history.map((entry) => (
                    <li key={entry.timestamp}>
                        <strong>{entry.action_type}</strong>: {entry.item_name || 'N/A'} 
                        <br />
                        Date: {new Date(entry.timestamp).toLocaleString()}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default HistoryLog;