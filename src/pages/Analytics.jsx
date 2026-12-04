
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts'

import './Analytics.css'

// Convert Windows date or regular date to JavaScript Date
function parseEventDate(value) {
  if (!value) return null

  const match = String(value).match(/\/Date\((\d+)\)\//)

  const date = match
    ? new Date(Number(match[1]))
    : new Date(value)

  return Number.isNaN(date.getTime()) ? null : date
}

// Format event time
function formatTime(value) {
  const date = parseEventDate(value)

  return date
    ? date.toLocaleTimeString()
    : value || '--'
}

// Map Windows levels to dashboard severity
function getSeverity(level) {
  const normalized = String(level || '').toLowerCase()

  if (normalized === 'critical' || normalized === 'error') {
    return 'Critical'
  }

  if (normalized === 'warning') {
    return 'High'
  }

  return 'Medium'
}

export default function Analytics({
  logs = [],
  windowsEvents = [],
  attackCount = 0,
  blockedCount = 0,
  systemActive = true,
}) {
  // WINDOWS EVENT COUNTS
  const windowsErrors = windowsEvents.filter(
    event => getSeverity(event.LevelDisplayName) === 'Critical'
  ).length

  const windowsWarnings = windowsEvents.filter(
    event => getSeverity(event.LevelDisplayName) === 'High'
  ).length

  const windowsInformation = windowsEvents.filter(
    event => getSeverity(event.LevelDisplayName) === 'Medium'
  ).length

  // SIMULATED ATTACK COUNTS
  const simulatedCritical = logs.filter(
    log => log.severity === 'Critical'
  ).length

  const simulatedHigh = logs.filter(
    log => log.severity === 'High'
  ).length

  const simulatedMedium = logs.filter(
    log => log.severity === 'Medium'
  ).length

  // COMBINED SEVERITY COUNTS
  const critical = windowsErrors + simulatedCritical
  const high = windowsWarnings + simulatedHigh
  const medium = windowsInformation + simulatedMedium

  const totalEvents = windowsEvents.length + attackCount

  // SEVERITY CHART
  const severityData = [
    { name: 'Critical', value: critical, color: '#ff466f' },
    { name: 'High', value: high, color: '#ffad54' },
    { name: 'Medium', value: medium, color: '#36caff' },
  ]

  const visibleSeverityData = severityData.filter(
    item => item.value > 0
  )

  // WINDOWS EVENT LEVEL CHART
  const windowsLevelData = [
    { name: 'Error', events: windowsErrors, color: '#ff466f' },
    { name: 'Warning', events: windowsWarnings, color: '#ffad54' },
    { name: 'Information', events: windowsInformation, color: '#36caff' },
  ]

  // SIMULATED ATTACK DISTRIBUTION
  const attackCounts = Object.entries(
    logs.reduce((acc, log) => {
      acc[log.type] = (acc[log.type] || 0) + 1
      return acc
    }, {})
  )
    .map(([name, attacks]) => ({ name, attacks }))
    .sort((a, b) => b.attacks - a.attacks)

  // COMBINED EVENT TIMELINE
  const combinedTimeline = [
    ...windowsEvents.map((event, index) => ({
      id: `windows-${event.RecordId || event.Id}-${index}`,
      date: parseEventDate(event.TimeCreated),
      source: 'Windows',
      name: `Event ${event.Id ?? '--'}`,
      severity: getSeverity(event.LevelDisplayName),
    })),

    ...logs.map(log => ({
      id: `simulation-${log.id}`,
      date: parseEventDate(log.time),
      source: 'Simulation',
      name: log.type,
      severity: log.severity,
    })),
  ]
    .filter(event => event.date)
    .sort((a, b) => a.date - b.date)
    .slice(-30)
    .map((event, index) => ({
      event: `Event ${index + 1}`,
      total: index + 1,
      name: event.name,
      source: event.source,
      severity: event.severity,
      time: event.date.toLocaleTimeString(),
    }))

  return (
    <main className="analytics-page">

      {/* HEADER */}
      <header className="analytics-header">
        <div>
          <span className="analytics-eyebrow">
            CYBER SECURITY INTELLIGENCE
          </span>

          <h1>Security Analytics</h1>

          <p>
            Real Windows activity and simulated threat intelligence
          </p>
        </div>

        <div className="analytics-live">
          <span
            style={{
              background: systemActive ? '#36e6a0' : '#ff466f',
            }}
          />

          {systemActive
            ? 'SYSTEM ANALYTICS ACTIVE'
            : 'SYSTEM ANALYTICS PAUSED'}
        </div>
      </header>

      {/* SUMMARY CARDS */}
      <section className="analytics-cards">

        <article className="analytics-card">
          <span>TOTAL EVENTS</span>
          <strong>{totalEvents.toLocaleString()}</strong>
          <small>Windows + Simulation</small>
        </article>

        <article className="analytics-card">
          <span>WINDOWS EVENTS</span>
          <strong className="blue">
            {windowsEvents.length.toLocaleString()}
          </strong>
          <small>Real system event log</small>
        </article>

        <article className="analytics-card">
          <span>SIMULATED ATTACKS</span>
          <strong>{attackCount.toLocaleString()}</strong>
          <small>Current session</small>
        </article>

        <article className="analytics-card">
          <span>CRITICAL EVENTS</span>
          <strong className="red">{critical}</strong>
          <small>Windows errors + critical attacks</small>
        </article>

        <article className="analytics-card">
          <span>HIGH EVENTS</span>
          <strong className="orange">{high}</strong>
          <small>Warnings + high attacks</small>
        </article>

        <article className="analytics-card">
          <span>MEDIUM EVENTS</span>
          <strong className="blue">{medium}</strong>
          <small>Information + medium attacks</small>
        </article>

      </section>

      {/* CHARTS */}
      <section className="analytics-grid">

        {/* COMBINED TIMELINE */}
        <article className="analytics-panel">

          <div className="panel-heading">
            <div>
              <span>REAL + SIMULATED ACTIVITY</span>
              <h2>Security Event Timeline</h2>
            </div>

            <span className="panel-tag">LATEST 30 EVENTS</span>
          </div>

          {combinedTimeline.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={combinedTimeline}>

                <defs>
                  <linearGradient
                    id="securityGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#20dfff"
                      stopOpacity={0.4}
                    />
                    <stop
                      offset="95%"
                      stopColor="#20dfff"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#18344f"
                  vertical={false}
                />

                <XAxis
                  dataKey="event"
                  stroke="#66839e"
                />

                <YAxis
                  allowDecimals={false}
                  stroke="#66839e"
                />

                <Tooltip
                  contentStyle={{
                    background: '#08182e',
                    border: '1px solid #1c729c',
                    color: '#fff',
                  }}
                  formatter={(value, name) => [value, name]}
                  labelStyle={{ color: '#20dfff' }}
                />

                <Area
                  type="monotone"
                  dataKey="total"
                  name="Total events"
                  stroke="#20dfff"
                  fill="url(#securityGradient)"
                  strokeWidth={3}
                  animationDuration={500}
                />

              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="analytics-empty">
              Waiting for security events...
            </div>
          )}

        </article>

        {/* COMBINED SEVERITY */}
        <article className="analytics-panel">

          <div className="panel-heading">
            <div>
              <span>THREAT CLASSIFICATION</span>
              <h2>Severity Analysis</h2>
            </div>
          </div>

          {visibleSeverityData.length > 0 ? (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={visibleSeverityData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={5}
                >
                  {visibleSeverityData.map(item => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    background: '#08182e',
                    border: '1px solid #1c729c',
                    color: '#fff',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="analytics-empty">
              No severity data available yet
            </div>
          )}

          <div className="severity-legend">
            {severityData.map(item => (
              <span key={item.name}>
                <i style={{ background: item.color }} />
                {item.name}: {item.value}
              </span>
            ))}
          </div>

        </article>

        {/* WINDOWS EVENT LEVELS */}
        <article className="analytics-panel">

          <div className="panel-heading">
            <div>
              <span>WINDOWS EVENT LOG</span>
              <h2>Windows Event Levels</h2>
            </div>
          </div>

          {windowsEvents.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={windowsLevelData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#18344f"
                  vertical={false}
                />

                <XAxis
                  dataKey="name"
                  stroke="#66839e"
                />

                <YAxis
                  allowDecimals={false}
                  stroke="#66839e"
                />

                <Tooltip
                  contentStyle={{
                    background: '#08182e',
                    border: '1px solid #1c729c',
                    color: '#fff',
                  }}
                />

                <Bar
                  dataKey="events"
                  name="Windows events"
                  radius={[5, 5, 0, 0]}
                  animationDuration={600}
                >
                  {windowsLevelData.map(item => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="analytics-empty">
              No Windows events available
            </div>
          )}

        </article>

        {/* ATTACK DISTRIBUTION */}
        <article className="analytics-panel attack-distribution">

          <div className="panel-heading">
            <div>
              <span>ATTACK INTELLIGENCE</span>
              <h2>Attack Distribution</h2>
            </div>
          </div>

          {attackCounts.length > 0 ? (
            attackCounts.map(item => (
              <div
                className="distribution-row"
                key={item.name}
              >
                <span>{item.name}</span>
                <strong>{item.attacks}</strong>
              </div>
            ))
          ) : (
            <div className="analytics-empty">
              No simulated attacks recorded yet
            </div>
          )}

        </article>

      </section>

      {/* FOOTER */}
      <footer className="analytics-footer">

        CYBER SHIELD · SECURITY INTELLIGENCE PLATFORM

        <span>
          WINDOWS EVENTS: {windowsEvents.length}
        </span>

        <span>
          SIMULATED ATTACKS: {attackCount}
        </span>

        <span>
          BLOCKED SIMULATIONS: {blockedCount.toLocaleString()}
        </span>

      </footer>

    </main>
  )
}
