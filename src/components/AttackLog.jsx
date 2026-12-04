
import './AttackLog.css'

const severityColors = {
  Critical: 'critical',
  High: 'high',
  Medium: 'medium',
  Error: 'critical',
  Warning: 'high',
  Information: 'medium',
}

function formatEventTime(value) {
  if (!value) return '--'

  // Windows JSON date format: /Date(timestamp)/
  const match = String(value).match(/\/Date\((\d+)\)\//)
  const date = match
    ? new Date(Number(match[1]))
    : new Date(value)

  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleTimeString()
}

export default function AttackLog({
  logs = [],
  windowsEvents = [],
}) {
  return (
    <section className="attack-log-panel">

      <div className="attack-log-header">
        <div>
          <span className="eyebrow">SECURITY EVENTS</span>
          <h2>Live Security Log</h2>
        </div>

        <span className="log-live">
          <span className="live-dot" />
          LIVE
        </span>
      </div>

      {/* REAL WINDOWS EVENTS */}
      <div className="attack-log-section">
        <div className="attack-log-section-title">
          <span className="live-dot" />
          REAL WINDOWS EVENTS
          <small>{windowsEvents.length} EVENTS</small>
        </div>

        <div className="attack-log-table">
          <div className="attack-log-row table-heading">
            <span>EVENT</span>
            <span>LEVEL</span>
            <span>SOURCE</span>
            <span>TIME</span>
          </div>

          {windowsEvents.length === 0 ? (
            <div className="empty-log">
              <span>◈</span>
              <p>No Windows events available</p>
              <small>Waiting for Windows Event Log...</small>
            </div>
          ) : (
            windowsEvents.map((event, index) => {
              const level = event.LevelDisplayName || 'Information'

              return (
                <div className="attack-log-row" key={event.RecordId || `${event.Id}-${index}`}>
                  <div className="attack-type">
                    <span className="attack-symbol">⌁</span>
                    <span>Event ID: {event.Id ?? '--'}</span>
                  </div>

                  <span className={`severity ${severityColors[level] || 'medium'}`}>
                    {level}
                  </span>

                  <span className="attack-status">
                    {event.ProviderName || 'Windows'}
                  </span>

                  <time>{formatEventTime(event.TimeCreated)}</time>
                </div>
              )
            })
          )}
        </div>
      </div>

      {/* SIMULATED ATTACKS */}
      <div className="attack-log-section">
        <div className="attack-log-section-title">
          <span className="simulation-dot" />
          SIMULATED ATTACKS
          <small>{logs.length} ATTACKS</small>
        </div>

        <div className="attack-log-table">
          <div className="attack-log-row table-heading">
            <span>ATTACK TYPE</span>
            <span>SEVERITY</span>
            <span>STATUS</span>
            <span>TIME</span>
          </div>

          {logs.length === 0 ? (
            <div className="empty-log">
              <span>◈</span>
              <p>No simulated attacks yet</p>
              <small>Use Simulate Attack on the dashboard</small>
            </div>
          ) : (
            logs.map((log) => (
              <div className="attack-log-row" key={log.id}>
                <div className="attack-type">
                  <span className="attack-symbol">⌁</span>
                  <span>{log.type}</span>
                </div>

                <span className={`severity ${severityColors[log.severity] || 'medium'}`}>
                  {log.severity}
                </span>

                <span className="attack-status">
                  <span className="blocked-dot" />
                  {log.status}
                </span>

                <time>{log.time}</time>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="attack-log-footer">
        <span>
          {windowsEvents.length + logs.length} TOTAL EVENTS
        </span>
        <span>REAL DATA + SIMULATION</span>
      </div>

    </section>
  )
}
