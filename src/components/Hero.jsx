import { useState, useEffect, useRef } from 'react';
import { ArrowTrendingUp, Cog8Tooth, Cube16Solid, ArrowPath } from '../assets/svg/icons';
import './Hero.css';

export default function Hero() {
  const [metrics, setMetrics] = useState({
    throughput: 8420,
    latency: 14.2,
    activePipelines: 12,
    cpu: 42,
    memory: 68,
    queue: 15,
  });

  const [logs, setLogs] = useState([
    'INFO: Initializing Vectra Agent Engine...',
    'SUCCESS: Connected to Snowflake warehouse (db_prod)',
    'INFO: Stream listener active on port 8080',
    'INFO: Processing batch events #2389...',
  ]);

  // Update telemetry metrics dynamically
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        throughput: prev.throughput + Math.floor(Math.random() * 41) - 20,
        latency: parseFloat((prev.latency + (Math.random() * 0.4 - 0.2)).toFixed(1)),
        activePipelines: Math.random() > 0.85 ? Math.floor(Math.random() * 3) + 11 : prev.activePipelines,
        cpu: Math.max(15, Math.min(95, prev.cpu + Math.floor(Math.random() * 9) - 4)),
        memory: Math.max(50, Math.min(90, prev.memory + Math.floor(Math.random() * 3) - 1)),
        queue: Math.max(5, Math.min(45, prev.queue + Math.floor(Math.random() * 5) - 2)),
      }));
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  // Update terminal logs
  useEffect(() => {
    const actions = [
      'INFO: Triggering data transformation pipeline #14...',
      'SUCCESS: Cleaned 12,840 records in 180ms',
      'WARNING: Elevated latency detected on node_us_east',
      'INFO: Optimizing cache keys for regional routing...',
      'SUCCESS: Dispatched pipeline summary report via webhook',
      'INFO: Syncing schema migrations for BigQuery target...',
      'SUCCESS: Auto-repaired type discrepancy on field: age',
    ];

    const interval = setInterval(() => {
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      const timestamp = new Date().toLocaleTimeString();
      setLogs((prev) => [...prev.slice(-3), `[${timestamp}] ${randomAction}`]);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="container hero__container">
        {/* Left Column: Copy & CTAs */}
        <div className="hero__content">
          {/* Trust Badge */}
          <div className="hero__badge animate-entry animate-entry-1">
            <span className="hero__badge-pulse" />
            <span className="hero__badge-text">Now in Public Beta — Vectra v2.0</span>
          </div>

          {/* Headline */}
          <h1 className="hero__title animate-entry animate-entry-2">
            Deploy pipelines in minutes.
            <br />
            <span className="hero__title-accent">Scale without overhead.</span>
          </h1>

          {/* Subtitle */}
          <p className="hero__subtitle animate-entry animate-entry-3">
            Process millions of events in real time. Vectra&apos;s intelligent agents 
            automatically manage schema mappings, validation checks, and target synchronization.
          </p>

          {/* CTAs */}
          <div className="hero__ctas animate-entry animate-entry-4">
            <a href="#pricing" className="hero__cta-primary">
              Deploy Instantly
            </a>
            <a href="#demo" className="hero__cta-secondary">
              Explore Architecture
            </a>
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

        {/* Right Column: Live Telemetry Control Plane */}
        <div className="hero__visual animate-fade">
          <div className="dashboard-container">
            {/* Ambient Background Aura */}
            <div className="dashboard-aurora" />

            {/* Dashboard Header Bar */}
            <div className="dashboard-header">
              <div className="dashboard-dots">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <div className="dashboard-title">vectra_control_plane</div>
              <div className="dashboard-status">
                <span className="status-indicator animate-pulse" />
                <span>ACTIVE</span>
              </div>
            </div>

            {/* Dashboard Workspace */}
            <div className="dashboard-body">
              {/* Nodes Layout */}
              <div className="dashboard-nodes">
                <div className="node-card node-ingestion">
                  <div className="node-icon"><ArrowPath size={16} /></div>
                  <div className="node-info">
                    <h4>Kafka Ingest</h4>
                    <span className="node-status text-accent font-mono">Stream: OK</span>
                  </div>
                </div>

                <div className="node-card node-ai-processor">
                  <div className="node-icon accent-icon"><Cog8Tooth size={16} /></div>
                  <div className="node-info">
                    <h4>Agent Model</h4>
                    <span className="node-status text-dim font-mono">vectra-v2</span>
                  </div>
                </div>

                <div className="node-card node-target">
                  <div className="node-icon"><Cube16Solid size={16} /></div>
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

                  <circle r="4" className="data-packet p1">
                    <animateMotion dur="2s" repeatCount="indefinite" path="M 120 70 L 220 70" />
                  </circle>
                  <circle r="4" className="data-packet p2">
                    <animateMotion dur="2.4s" repeatCount="indefinite" path="M 330 70 L 430 70" />
                  </circle>
                </svg>
              </div>

              {/* Advanced System Core Telemetry */}
              <div className="dashboard-system-grid">
                {/* Resource bars */}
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
                      <div className="res-bar-fill" style={{ width: `${metrics.memory}%` }} />
                    </div>
                    <span className="res-val font-mono">{metrics.memory}%</span>
                  </div>

                  <div className="resource-bar-row">
                    <span className="res-label font-mono">QUEUE</span>
                    <div className="res-bar-track">
                      <div className="res-bar-fill saffron-fill" style={{ width: `${metrics.queue}%` }} />
                    </div>
                    <span className="res-val font-mono">{metrics.queue} jobs</span>
                  </div>
                </div>

                {/* Metrics Numbers */}
                <div className="system-numbers-box">
                  <div className="metric-mini">
                    <span className="mini-lbl font-mono">THROUGHPUT</span>
                    <span className="mini-val font-mono text-accent">{metrics.throughput.toLocaleString()}/s</span>
                  </div>
                  <div className="metric-mini">
                    <span className="mini-lbl font-mono">LATENCY</span>
                    <span className="mini-val font-mono">{metrics.latency}ms</span>
                  </div>
                </div>
              </div>

              {/* Logs output */}
              <div className="dashboard-terminal">
                <div className="terminal-header font-mono">CLUSTER CONSOLE STREAM</div>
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
