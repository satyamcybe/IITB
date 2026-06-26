import { useState, useEffect } from 'react';
import { ArrowPath, Cog8Tooth, Cube16Solid, ChartPie, ArrowTrendingUp } from '../assets/svg/icons';
import './Hero.css';

export default function Hero() {
  const [metrics, setMetrics] = useState({
    throughput: 8420,
    latency: 12.4,
    cpu: 34,
    mem: 62,
    queue: 8,
    deployments: 142,
    apiCalls: 1042000,
  });

  const [logs, setLogs] = useState([
    'INFO: Connected to Kafka event broker (us-east)',
    'SUCCESS: Auto-repaired data type on field: user_id',
    'INFO: Dispatched batch summary metrics to Datadog',
  ]);

  // Update telemetry metrics dynamically
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        throughput: prev.throughput + Math.floor(Math.random() * 31) - 15,
        latency: parseFloat((prev.latency + (Math.random() * 0.2 - 0.1)).toFixed(1)),
        cpu: Math.max(10, Math.min(95, prev.cpu + Math.floor(Math.random() * 7) - 3)),
        mem: Math.max(50, Math.min(85, prev.mem + Math.floor(Math.random() * 3) - 1)),
        queue: Math.max(2, Math.min(25, prev.queue + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0))),
        deployments: prev.deployments + (Math.random() > 0.95 ? 1 : 0),
        apiCalls: prev.apiCalls + Math.floor(Math.random() * 5) + 1,
      }));
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Update terminal logs
  useEffect(() => {
    const events = [
      'INFO: Compiling pipeline graph node_proc_02...',
      'SUCCESS: Ingested 4,210 events in 42ms',
      'INFO: Syncing database migration targets...',
      'SUCCESS: Stream connections verified',
      'WARNING: Processing delay detected in region us-west',
    ];

    const interval = setInterval(() => {
      const randomEvent = events[Math.floor(Math.random() * events.length)];
      const time = new Date().toLocaleTimeString();
      setLogs((prev) => [...prev.slice(-2), `[${time}] ${randomEvent}`]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="container hero__container">
        {/* Left Column Content */}
        <div className="hero__content">
          {/* Trust Badge */}
          <div className="hero__badge animate-entry animate-entry-1">
            <span className="hero__badge-pulse" />
            <span className="hero__badge-text">Now in Public Beta — Vectra v2.0</span>
          </div>

          {/* Headline */}
          <h1 className="hero__title animate-entry animate-entry-2">
            Process millions of events.
            <br />
            <span className="hero__title-accent">Scale without overhead.</span>
          </h1>

          {/* Subtitle */}
          <p className="hero__subtitle animate-entry animate-entry-3">
            Deploy pipelines in minutes. Vectra&apos;s autonomous agent engine automates schema mappings,
            detects drift, and routes raw payloads to your warehouse with zero operations maintenance.
          </p>

          {/* CTAs */}
          <div className="hero__ctas animate-entry animate-entry-4">
            <a href="#pricing" className="hero__cta-primary">
              Deploy in 5 Minutes
            </a>
            <a href="#demo" className="hero__cta-secondary">
              Request Sandbox Access
            </a>
          </div>

          {/* Security Badges */}
          <div className="hero__security animate-entry animate-entry-5">
            <div className="security-badge">
              <span className="badge-check">✓</span>
              <span>SOC2 COMPLIANT</span>
            </div>
            <div className="security-badge">
              <span className="badge-check">✓</span>
              <span>ISO 27001</span>
            </div>
            <div className="security-badge">
              <span className="badge-check">✓</span>
              <span>GDPR READY</span>
            </div>
          </div>

          {/* Customer Logos Row */}
          <div className="hero__logos animate-entry animate-entry-5">
            <p className="hero__logos-title">Trusted by engineering teams at</p>
            <div className="hero__logos-row">
              <span className="hero__logo-item">⚡ VERCEL</span>
              <span className="hero__logo-item">▲ LINEAR</span>
              <span className="hero__logo-item">◆ STRIPE</span>
              <span className="hero__logo-item">● RAYCAST</span>
            </div>
          </div>
        </div>

        {/* Right Column: Realistic SaaS Dashboard Window */}
        <div className="hero__visual animate-fade">
          <div className="dashboard-container">
            <div className="dashboard-aurora" />

            {/* Titlebar */}
            <div className="dashboard-header">
              <div className="dashboard-dots">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <div className="dashboard-title">vectra_control_plane</div>
              <div className="dashboard-status">
                <span className="status-indicator animate-pulse" />
                <span>CLUSTER ONLINE</span>
              </div>
            </div>

            {/* Dashboard Workspace */}
            <div className="dashboard-body">
              {/* Node Pipeline Builder */}
              <div className="dashboard-nodes">
                <div className="node-card">
                  <div className="node-icon"><ArrowPath size={14} /></div>
                  <div className="node-info">
                    <h4>Kafka Ingest</h4>
                    <span className="node-status text-accent font-mono">Stream active</span>
                  </div>
                </div>

                <div className="node-card">
                  <div className="node-icon accent-icon"><Cog8Tooth size={14} /></div>
                  <div className="node-info">
                    <h4>Agent Node</h4>
                    <span className="node-status text-dim font-mono">gpt-4o</span>
                  </div>
                </div>

                <div className="node-card">
                  <div className="node-icon"><Cube16Solid size={14} /></div>
                  <div className="node-info">
                    <h4>Snowflake</h4>
                    <span className="node-status text-saffron font-mono">Syncd</span>
                  </div>
                </div>

                <svg className="nodes-connections" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 120 70 L 220 70" className="wire-base" />
                  <path d="M 120 70 L 220 70" className="wire-active" />
                  
                  <path d="M 330 70 L 430 70" className="wire-base" />
                  <path d="M 330 70 L 430 70" className="wire-active" />

                  <circle r="3.5" className="data-packet p1">
                    <animateMotion dur="2.2s" repeatCount="indefinite" path="M 120 70 L 220 70" />
                  </circle>
                  <circle r="3.5" className="data-packet p2">
                    <animateMotion dur="2.6s" repeatCount="indefinite" path="M 330 70 L 430 70" />
                  </circle>
                </svg>
              </div>

              {/* Resource Core Analytics */}
              <div className="dashboard-system-grid">
                <div className="system-resource-box">
                  <div className="resource-bar-row">
                    <span className="res-label font-mono">CPU</span>
                    <div className="res-bar-track">
                      <div className="res-bar-fill accent-fill" style={{ width: `${metrics.cpu}%` }} />
                    </div>
                    <span className="res-val font-mono">{metrics.cpu}%</span>
                  </div>
                  
                  <div className="resource-bar-row">
                    <span className="res-label font-mono">MEM</span>
                    <div className="res-bar-track">
                      <div className="res-bar-fill" style={{ width: `${metrics.mem}%` }} />
                    </div>
                    <span className="res-val font-mono">{metrics.mem}%</span>
                  </div>

                  <div className="resource-bar-row">
                    <span className="res-label font-mono">QUEUE</span>
                    <div className="res-bar-track">
                      <div className="res-bar-fill saffron-fill" style={{ width: `${(metrics.queue / 25) * 100}%` }} />
                    </div>
                    <span className="res-val font-mono">{metrics.queue} jobs</span>
                  </div>
                </div>

                <div className="system-numbers-box">
                  <div className="metric-mini">
                    <span className="mini-lbl font-mono">THROUGHPUT</span>
                    <span className="mini-val font-mono text-accent">{metrics.throughput}/s</span>
                  </div>
                  <div className="metric-mini">
                    <span className="mini-lbl font-mono">API REQUESTS</span>
                    <span className="mini-val font-mono">{metrics.apiCalls.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* System Console Logs */}
              <div className="dashboard-terminal">
                <div className="terminal-header font-mono">VECTRA_DAEMON_LOGS</div>
                <div className="terminal-content font-mono">
                  {logs.map((log, i) => (
                    <div key={i} className="terminal-line">{log}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
