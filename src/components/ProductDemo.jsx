import { useState, useEffect, useRef } from 'react';
import './ProductDemo.css';

export default function ProductDemo() {
  const [isVisible, setIsVisible] = useState(false);
  const [metrics, setMetrics] = useState({
    ingested: 1042000,
    activeAgents: 15,
    successRate: 99.98,
    latency: 12,
  });

  const [logs, setLogs] = useState([
    '⚡ [Engine] Starting agent pool daemon...',
    '⚙️  [Transform] Parsing 8,240 records from Kafka stream...',
    '🔍 [Validate] Checking metadata schema validity... OK',
  ]);

  const [deployments, setDeployments] = useState([
    { id: 'dep-98', target: 'Snowflake Target', time: '10s ago', status: 'SUCCESS' },
    { id: 'dep-97', target: 'BigQuery Data Lake', time: '2m ago', status: 'SUCCESS' },
    { id: 'dep-96', target: 'S3 Cold Storage', time: '10m ago', status: 'SUCCESS' },
  ]);

  const containerRef = useRef(null);

  // Set up intersection observer to trigger scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );
    
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  // Update telemetry metrics once visible
  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        ...prev,
        ingested: prev.ingested + Math.floor(Math.random() * 1400) + 300,
        activeAgents: Math.random() > 0.85 ? Math.floor(Math.random() * 4) + 14 : prev.activeAgents,
        latency: Math.max(8, Math.min(22, prev.latency + (Math.random() * 2 - 1))),
      }));
    }, 800);

    return () => clearInterval(interval);
  }, [isVisible]);

  // Stream logs
  useEffect(() => {
    if (!isVisible) return;
    
    const demoLogs = [
      '💾 [Warehouse] Buffering writes to Snowflake target (5.2MB)',
      '🤖 [AI Agent] Automatically repaired broken typecast in field: age',
      '📊 [Analytics] Latency: 12ms | SLA compliance: 100%',
      '⚡ [Engine] Re-routing traffic to backup cluster us-west-2',
      'SUCCESS: Ingested batch 42890 (8,410 events)',
      'INFO: Triggering schema replication check...',
    ];

    let logIdx = 0;
    const logInterval = setInterval(() => {
      if (logIdx < demoLogs.length) {
        setLogs((prev) => [...prev.slice(-3), demoLogs[logIdx]]);
        logIdx++;
      } else {
        logIdx = 0;
      }
    }, 2000);

    return () => clearInterval(logInterval);
  }, [isVisible]);

  return (
    <section className="product-demo-section" id="demo" ref={containerRef} aria-labelledby="demo-heading">
      <div className="container">
        <div className="demo-header">
          <p className="eyebrow">Product Centerpiece</p>
          <h2 id="demo-heading" className="demo-title">Powering production data at scale</h2>
          <p className="demo-subtitle">See Vectra&apos;s background engine compile schema models and monitor query latencies in real time.</p>
        </div>

        <div className={`demo-canvas-wrapper ${isVisible ? 'demo-canvas-wrapper--active' : ''}`}>
          <div className="demo-dashboard">
            {/* Top Navigation */}
            <div className="demo-nav-bar">
              <span className="demo-nav-btn font-mono">vectra-production-cluster</span>
              <span className="demo-nav-tag font-mono">us-east-1</span>
            </div>

            {/* Grid Panels Layout */}
            <div className="demo-grid-layout">
              {/* Left Column: Visual Pipeline Topology */}
              <div className="demo-card demo-graph-card">
                <h3>Autonomous Pipeline Topology</h3>
                <div className="visual-topology">
                  <div className="topo-node topo-in">
                    <span className="topo-pulse" />
                    Kafka Ingest
                  </div>
                  <div className="topo-wire">
                    <span className="topo-packet" />
                  </div>
                  <div className="topo-node topo-ai">
                    Agent Processor
                  </div>
                  <div className="topo-wire">
                    <span className="topo-packet delayed" />
                  </div>
                  <div className="topo-node topo-out">
                    Snowflake
                  </div>
                </div>

                <div className="pipeline-builder-controls">
                  <span className="builder-status font-mono">FLOW RATE: <span className="text-accent">{(metrics.ingested / 100000).toFixed(1)}k/sec</span></span>
                </div>
              </div>

              {/* Right Column: Live Telemetry Status */}
              <div className="demo-card demo-metrics-card">
                <h3>Live Cluster Telemetry</h3>
                <div className="demo-stats-grid">
                  <div className="demo-stat-box">
                    <span className="demo-stat-label">TOTAL INGESTED</span>
                    <span className="demo-stat-val font-mono">{metrics.ingested.toLocaleString()}</span>
                  </div>
                  <div className="demo-stat-box">
                    <span className="demo-stat-label">ACTIVE AGENTS</span>
                    <span className="demo-stat-val font-mono">{metrics.activeAgents}</span>
                  </div>
                  <div className="demo-stat-box">
                    <span className="demo-stat-label">SUCCESS SLA</span>
                    <span className="demo-stat-val font-mono text-accent">{metrics.successRate}%</span>
                  </div>
                </div>

                {/* Heatmap visualization for node status */}
                <div className="telemetry-heatmap">
                  <span className="heatmap-label font-mono text-dim">REGION NODE LATENCY MATRIX</span>
                  <div className="heatmap-cells">
                    <span className="cell active" style={{ opacity: 0.9 }} />
                    <span className="cell active" style={{ opacity: 0.8 }} />
                    <span className="cell active" style={{ opacity: 0.95 }} />
                    <span className="cell warning" style={{ opacity: 0.7 }} />
                    <span className="cell active" style={{ opacity: 0.9 }} />
                    <span className="cell active" style={{ opacity: 0.85 }} />
                    <span className="cell active" style={{ opacity: 0.95 }} />
                    <span className="cell active" style={{ opacity: 0.9 }} />
                  </div>
                </div>
              </div>

              {/* Deployment Timeline list */}
              <div className="demo-card demo-deployments-card">
                <h3>Deployment History</h3>
                <div className="deployments-list font-mono">
                  {deployments.map((dep, idx) => (
                    <div key={idx} className="deployment-row">
                      <span className="dep-id">{dep.id}</span>
                      <span className="dep-target">{dep.target}</span>
                      <span className="dep-time text-dim">{dep.time}</span>
                      <span className="dep-status success">{dep.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Full-Width Column: Live Logs Terminal */}
              <div className="demo-card demo-terminal-card">
                <h3>Console Cluster Output</h3>
                <div className="demo-terminal font-mono">
                  {logs.map((log, idx) => (
                    <div key={idx} className="demo-terminal-line">{log}</div>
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
