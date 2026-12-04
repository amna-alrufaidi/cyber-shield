

import { useState, useEffect } from 'react'

import {
  ShieldCheck,
  Activity,
  Server,
  Wifi,
  Zap,
  Lock,
  Globe,
  Radio,
  ChevronRight,
  Bell,
  Power,
  ShieldAlert,
  LayoutDashboard,
  BarChart3,
  ClipboardList,
} from 'lucide-react'

import Scene from './scene/Scene'
import AttackLog from './components/AttackLog'
import Analytics from './pages/Analytics'

import './App.css'

function App() {
  const [systemActive, setSystemActive] = useState(true)
  const [attackCount, setAttackCount] = useState(0)
  const [logs, setLogs] = useState([])
  const [blockedCount, setBlockedCount] = useState(1284)
  const [currentPage, setCurrentPage] = useState('dashboard')

  // WINDOWS EVENTS
  const [windowsEvents, setWindowsEvents] = useState([])
  const [apiStatus, setApiStatus] = useState(
    import.meta.env.DEV ? 'connecting' : 'offline'
  )

  // CONNECT TO LOCAL WINDOWS API ONLY IN DEVELOPMENT
  useEffect(() => {
    // Public production build does not access local Windows logs
    if (!import.meta.env.DEV) {
      setApiStatus('offline')
      return
    }

    let isMounted = true

    const fetchWindowsEvents = async () => {
      try {
        const response = await fetch(
          'http://localhost:4000/api/events'
        )

        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`)
        }

        const data = await response.json()

        if (!data.success || !Array.isArray(data.events)) {
          throw new Error('Invalid API response')
        }

        if (isMounted) {
          setWindowsEvents(data.events)
          setApiStatus('online')
        }
      } catch (error) {
        if (isMounted) {
          setApiStatus('offline')
        }

        console.error(
          'Windows API connection error:',
          error.message
        )
      }
    }

    fetchWindowsEvents()

    const interval = setInterval(
      fetchWindowsEvents,
      10000
    )

    return () => {
      isMounted = false
      clearInterval(interval)
    }
  }, [])

  // SIMULATE ATTACK
  const simulateAttack = () => {
    if (!systemActive) return

    const attackTypes = [
      { type: 'DDoS Simulation', severity: 'Critical' },
      { type: 'SQL Injection Simulation', severity: 'High' },
      { type: 'Phishing Simulation', severity: 'Medium' },
      { type: 'Brute Force Simulation', severity: 'High' },
      { type: 'Port Scan Simulation', severity: 'Medium' },
    ]

    const attack = attackTypes[
      attackCount % attackTypes.length
    ]

    const newLog = {
      id: Date.now(),
      type: attack.type,
      severity: attack.severity,
      status: 'Blocked',
      time: new Date().toLocaleTimeString(),
    }

    setAttackCount(value => value + 1)
    setBlockedCount(value => value + 1)

    setLogs(previous => [
      newLog,
      ...previous,
    ].slice(0, 50))
  }

  // NAVIGATION
  const navigation = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
    },
    {
      id: 'logs',
      label: 'Attack Log',
      icon: ClipboardList,
    },
  ]

  return (
    <main className="cyber-app">

      {/* 3D BACKGROUND */}
      <div className="world-background">
        <Scene attackTrigger={attackCount} />
      </div>

      <div className="interface-overlay">

        {/* HEADER */}
        <header className="topbar">

          <div className="brand">

            <div className="brand-icon">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h1>
                CYBER<span>SHIELD</span>
              </h1>

              <p>ADVANCED SECURITY OPERATIONS</p>
            </div>

          </div>

          <div className="header-center">

            <span
              className={
                apiStatus === 'online'
                  ? 'live-dot'
                  : 'status-dot offline'
              }
            />

            {apiStatus === 'online'
              ? 'WINDOWS EVENT LOG CONNECTED'
              : apiStatus === 'connecting'
                ? 'CONNECTING TO WINDOWS...'
                : 'WINDOWS API OFFLINE'}

          </div>

          <div className="header-right">

            <div className="system-status">

              <span
                className={
                  systemActive
                    ? 'status-dot'
                    : 'status-dot offline'
                }
              />

              {systemActive
                ? 'SYSTEM ONLINE'
                : 'SYSTEM PAUSED'}

            </div>

            <button
              className="icon-button"
              aria-label="Notifications"
            >
              <Bell size={19} />
            </button>

            <div className="user-avatar">
              CS
            </div>

          </div>

        </header>

        {/* NAVIGATION */}
        <nav className="main-navigation">

          {navigation.map(item => {
            const Icon = item.icon

            return (
              <button
                key={item.id}
                className={
                  currentPage === item.id
                    ? 'nav-button active'
                    : 'nav-button'
                }
                onClick={() => setCurrentPage(item.id)}
              >
                <Icon size={17} />
                {item.label}
              </button>
            )
          })}

        </nav>

        {/* DASHBOARD PAGE */}
        {currentPage === 'dashboard' && (

          <section className="main-content">

            {/* LEFT PANEL */}
            <aside className="side-panel left-panel">

              <div className="panel-heading">

                <div>
                  <span className="eyebrow">
                    NETWORK OVERVIEW
                  </span>

                  <h2>Network Status</h2>
                </div>

                <Wifi size={19} />

              </div>

              <div className="network-status-card">

                <div className="network-icon">
                  <Globe size={22} />
                </div>

                <div>
                  <span>Network Health</span>

                  <strong>
                    {systemActive ? 'OPTIMAL' : 'PAUSED'}
                  </strong>
                </div>

                <span className="health-indicator" />

              </div>

              <div className="mini-stat">

                <span>
                  <Server size={16} />
                  Connected Devices
                </span>

                <strong>
                  24 <small>/ 24</small>
                </strong>

              </div>

              <div className="mini-stat">

                <span>
                  <Activity size={16} />
                  Network Traffic
                </span>

                <strong>
                  2.48 <small>GB/s</small>
                </strong>

              </div>

              <div className="mini-stat">

                <span>
                  <Radio size={16} />
                  Active Connections
                </span>

                <strong>186</strong>

              </div>

              {/* WINDOWS EVENTS */}
              <div className="mini-stat">

                <span>
                  <ShieldCheck size={16} />
                  Windows Events
                </span>

                <strong>{windowsEvents.length}</strong>

              </div>

              {/* WINDOWS API STATUS */}
              <div className="mini-stat">

                <span>
                  <Activity size={16} />
                  Windows API
                </span>

                <strong
                  style={{
                    color:
                      apiStatus === 'online'
                        ? '#35d9ff'
                        : '#ff6464',
                    fontSize: '12px',
                  }}
                >
                  {apiStatus === 'online'
                    ? 'CONNECTED'
                    : apiStatus === 'connecting'
                      ? 'CONNECTING'
                      : 'OFFLINE'}
                </strong>

              </div>

              <div className="panel-divider" />

              <div className="section-label">
                SECURITY LEVEL
              </div>

              <div className="security-level">

                <div className="security-level-top">
                  <span>Protection</span>
                  <strong>98.7%</strong>
                </div>

                <div className="progress-track">
                  <div className="progress-fill" />
                </div>

                <p>All security layers operational</p>

              </div>

            </aside>

            {/* CENTER AREA */}
            <div className="center-stage">

              <div className="core-label">
                <span className="live-dot" />
                CENTRAL SECURITY CORE
              </div>

              <div className="core-caption">

                <span>GLOBAL NETWORK DEFENSE</span>

                <h2>Digital Fortress</h2>

                <p>
                  Real-time threat monitoring simulation
                </p>

              </div>

              <div className="core-controls">

                <button
                  className="action-button primary"
                  onClick={simulateAttack}
                  disabled={!systemActive}
                >
                  <Zap size={17} />
                  SIMULATE ATTACK
                  <ChevronRight size={16} />
                </button>

                <button
                  className="action-button secondary"
                  onClick={() => setSystemActive(value => !value)}
                >
                  <Power size={16} />

                  {systemActive
                    ? 'PAUSE SYSTEM'
                    : 'RESUME SYSTEM'}

                </button>

              </div>

            </div>

            {/* RIGHT PANEL */}
            <aside className="side-panel right-panel">

              <div className="panel-heading">

                <div>
                  <span className="eyebrow">
                    THREAT INTELLIGENCE
                  </span>

                  <h2>Security Analytics</h2>
                </div>

                <ShieldCheck size={20} />

              </div>

              <div className="analytics-card">

                <span className="analytics-label">
                  <ShieldAlert size={15} />
                  BLOCKED SIMULATIONS
                </span>

                <strong className="big-number">
                  {blockedCount.toLocaleString()}
                </strong>

                <span className="positive-change">
                  +{attackCount} simulated attacks
                </span>

              </div>

              <div className="analytics-card">

                <span className="analytics-label">
                  <Activity size={15} />
                  SIMULATED ATTACKS
                </span>

                <strong className="big-number">
                  {attackCount}
                </strong>

                <span className="muted-text">
                  Current session
                </span>

              </div>

              <div className="analytics-card">

                <span className="analytics-label">
                  <Lock size={15} />
                  FIREWALL STATUS
                </span>

                <strong className="firewall-state">
                  {systemActive ? 'ACTIVE' : 'PAUSED'}
                </strong>

                <span className="muted-text">
                  Defense layer 01
                </span>

              </div>

            </aside>

          </section>
        )}

        {/* ANALYTICS PAGE */}
        {currentPage === 'analytics' && (

          <section className="independent-page">

            <Analytics
              logs={logs}
              windowsEvents={windowsEvents}
              attackCount={attackCount}
              blockedCount={blockedCount}
              systemActive={systemActive}
            />

          </section>
        )}

        {/* ATTACK LOG PAGE */}
        {currentPage === 'logs' && (

          <section className="independent-page">

            <AttackLog
              logs={logs}
              windowsEvents={windowsEvents}
            />

          </section>
        )}

        {/* FOOTER */}
        <footer className="bottom-bar">

          <div className="footer-left">

            <span className="live-dot" />

            ENCRYPTED CONNECTION

            <span className="footer-separator">|</span>

            AES-256

          </div>

          <div className="footer-center">

            CYBER SHIELD
            <span> • </span>
            SECURITY SIMULATION PLATFORM

          </div>

          <div className="footer-right">

            <span>WINDOWS API</span>

            <strong>
              {apiStatus === 'online'
                ? 'CONNECTED'
                : apiStatus === 'connecting'
                  ? 'CONNECTING'
                  : 'OFFLINE'}
            </strong>

          </div>

        </footer>

      </div>
    </main>
  )
}

export default App
