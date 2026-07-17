// src/components/IncidentLogs.jsx
import { useEffect, useRef } from 'react';

export default function IncidentLogs({ logs }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="game-footer">
      <div className="status-log">
        <h4>Security Activity Logs</h4>
        <div ref={containerRef} className="log-content" tabIndex="0">
          {logs.map((log, index) => (
            <div key={index} className={`log-entry ${log.type}`}>
              [{log.year}] {log.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
