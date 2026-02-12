import React from 'react';

function LogPanel({ logs }) {
  return (
    <div className="panel">
      <div className="panel-title">📜 事件记录</div>
      <div className="panel-content">
        <div className="log-content">
          {logs.slice().reverse().map((log, idx) => (
            <div key={idx} className={`log-entry ${log.type}`}>
              {log.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LogPanel;
