import { useState, useEffect, useRef } from 'react';
import { ArrowTrendingUp, Cog8Tooth, Cube16Solid, ChartPie, ArrowPath } from '../assets/svg/icons';
import './Hero.css';

export default function Hero() {
  const [metrics, setMetrics] = useState({
    throughput: 8421,
    latency: 14.2,
    activePipelines: 12,
  });

  const [logs, setLogs] = useState([
    'INFO: Initializing Vectra Agent Engine...',
    'SUCCESS: Connected to Snowflake warehouse (db_prod)',
    'INFO: Stream listener active on port 8080',
  ]);

  // Update metrics dynamically
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        throughput: prev.throughput + Math.floor(Math.random() * 41) - 20,
        latency: parseFloat((prev.latency + (Math.random() * 0.4 - 0.2)).toFixed(1)),
        activePipelines: Math.random() > 0.85 ? Math.floor(Math.random() * 4) + 10 : prev.activePipelines,
      }));
    }, 1500);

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
    ];

    const interval = setInterval(() => {
      const randomAction = actions[Math.floor(Math.random() * actions.length)];
      const timestamp = new Date().toLocaleTimeString();
      setLogs((prev) => [...prev.slice(-4), `[${timestamp}] ${randomAction}`]);
    }, 3000);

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
            Automate Your Data
            <br />
            <span className="hero__title-accent">Pipeline with AI</span>
          </h1>

          {/* Subtitle */}
          <p className="hero__subtitle animate-entry animate-entry-3">
            Transform raw information into production-ready schemas. Vectra&apos;s 
            autonomous agents manage ingestion, cleanups, mapping, and routing — with zero maintenance.
          </p>

          {/* CTAs */}
          <div className="hero__ctas animate-entry animate-entry-4">
            <a href="#pricing" className="hero__cta-primary">
              Deploy Instantly
            </a>
            <a href="#features" className="hero__cta-secondary">
              Explore Architecture
            </a>
          </div>

          {/* Customer Logos Row */}
          <div className="hero__logos animate-entry animate-entry-5">
            <p className="hero__logos-title">Trusted by teams at</p>
            <div className="hero__logos-row">
              <span className="hero__logo-item">⚡ VERCEL</span>
              <span className="hero__logo-item">▲ LINEAR</span>
              <span className="hero__logo-item">◆ STRIPE</span>
              <span className="hero__logo-item">● RAYCAST</span>
            </div>
          </div>
        </div>

        {/* Right Column: Live Animated Dashboard */}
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
                <span>ONLINE</span>
              </div>
            </div>

            {/* Dashboard Workspace */}
            <div className="dashboard-body">
              {/* Nodes Layout */}
              <div className="dashboard-nodes">
                {/* Node 1: Ingestion */}
                <div className="node-card node-ingestion">
                  <div className="node-icon"><ArrowPath size={16} /></div>
                  <div className="node-info">
                    <h4>Ingestion</h4>
                    <span className="node-status text-accent">Active</span>
                  </div>
                </div>

                {/* Node 2: AI Processor */}
                <div className="node-card node-ai-processor">
                  <div className="node-icon accent-icon"><Cog8Tooth size={16} /></div>
                  <div className="node-info">
                    <h4>AI Model</h4>
                    <span className="node-status font-mono text-dim">gpt-4o</span>
                  </div>
                </div>

                {/* Node 3: Target */}
                <div className="node-card node-target">
                  <div className="node-icon"><Cube16Solid size={16} /></div>
                  <div className="node-info">
                    <h4>Target</h4>
                    <span className="node-status text-saffron">Syncing</span>
                  </div>
                </div>

                {/* Interactive SVG Lines connecting nodes */}
                <svg className="nodes-connections" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 120 70 L 220 70" className="wire-base" />
                  <path d="M 120 70 L 220 70" className="wire-active" />
                  
                  <path d="M 330 70 L 430 70" className="wire-base" />
                  <path d="M 330 70 L 430 70" className="wire-active" />

                  {/* Pulsing data packets */}
                  <circle r="4" className="data-packet p1">
                    <animateMotion dur="2.5s" repeatCount="indefinite" path="M 120 70 L 220 70" />
                  </circle>
                  <circle r="4" className="data-packet p2">
                    <animateMotion dur="3s" repeatCount="indefinite" path="M 330 70 L 430 70" />
                  </circle>
                </svg>
              </div>

              {/* Dynamic Metrics Row */}
              <div className="dashboard-grid">
                <div className="metric-box">
                  <span className="metric-label">THROUGHPUT</span>
                  <span className="metric-value font-mono">{metrics.throughput.toLocaleString()}/s</span>
                </div>
                <div className="metric-box">
                  <span className="metric-label">LATENCY</span>
                  <span className="metric-value font-mono">{metrics.latency}ms</span>
                </div>
                <div className="metric-box">
                  <span className="metric-label">ACTIVE JOBS</span>
                  <span className="metric-value font-mono">{metrics.activePipelines}</span>
                </div>
              </div>

              {/* Live Terminal logs */}
              <div className="dashboard-terminal">
                <div className="terminal-header">Real-Time Engine Logs</div>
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
