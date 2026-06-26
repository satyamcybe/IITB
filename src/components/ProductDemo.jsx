import { useState, useEffect, useRef } from 'react';
import './ProductDemo.css';

export default function ProductDemo() {
  const [isVisible, setIsVisible] = useState(false);
  const [metrics, setMetrics] = useState({
    ingested: 0,
    activeAgents: 0,
    successRate: 98.4,
  });
  const [logs, setLogs] = useState([]);
  const containerRef = useRef(null);

  // Set up intersection observer to start animations when scrolled into view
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

  // Animate metrics once visible
  useEffect(() => {
    if (!isVisible) return;
    
    // Count up ingested
    let ingestedVal = 1042000;
    const ingestedInterval = setInterval(() => {
      ingestedVal += Math.floor(Math.random() * 1200) + 200;
      setMetrics((prev) => ({
        ...prev,
        ingested: ingestedVal,
      }));
    }, 400);

    // Count up agents
    let agentVal = 0;
    const agentInterval = setInterval(() => {
      if (agentVal < 42) {
        agentVal += 1;
        setMetrics((prev) => ({
          ...prev,
          activeAgents: agentVal,
        }));
      } else {
        clearInterval(agentInterval);
      }
    }, 40);

    return () => {
      clearInterval(ingestedInterval);
      clearInterval(agentInterval);
    };
  }, [isVisible]);

  // Stream logs
  useEffect(() => {
    if (!isVisible) return;
    
    const demoLogs = [
      '⚡ [Engine] Starting agent pool daemon...',
      '⚙️  [Transform] Parsing 8,240 records from Kafka stream...',
      '🔍 [Validate] Checking metadata schema validity... OK',
      '💾 [Warehouse] Buffering writes to Snowflake target (5.2MB)',
      '🌐 [Deploy] Target warehouse updated successfully.',
      '🤖 [AI Agent] Automatically repaired broken typecast in field: user_id',
      '📊 [Analytics] Latency: 12ms | SLA compliance: 100%',
    ];

    let logIdx = 0;
    const logInterval = setInterval(() => {
      if (logIdx < demoLogs.length) {
        setLogs((prev) => [...prev, demoLogs[logIdx]]);
        logIdx++;
      } else {
        clearInterval(logInterval);
      }
    }, 800);

    return () => clearInterval(logInterval);
  }, [isVisible]);

  return (
    <section className="product-demo-section" id="demo" ref={containerRef} aria-labelledby="demo-heading">
      <div className="container">
        <div className="demo-header">
          <p className="eyebrow">Interactive Demo</p>
          <h2 id="demo-heading" className="demo-title">Powering production data at scale</h2>
          <p className="demo-subtitle">See Vectra's background compiler detect schema anomalies and rewrite processing tasks dynamically.</p>
        </div>

        <div className={`demo-canvas-wrapper ${isVisible ? 'demo-canvas-wrapper--active' : ''}`}>
          <div className="demo-dashboard">
            {/* Top Navigation */}
            <div className="demo-nav-bar">
              <span className="demo-nav-btn">vectra-production-cluster</span>
              <span className="demo-nav-tag font-mono">us-east-1</span>
            </div>

            {/* Content Split */}
            <div className="demo-grid-layout">
              {/* Left Column: Visual Graph Nodes */}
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
              </div>

              {/* Right Column: Live Telemetry */}
              <div className="demo-card demo-metrics-card">
                <h3>Live Telemetry Status</h3>
                <div className="demo-stats-grid">
                  <div className="demo-stat-box">
                    <span className="demo-stat-label">TOTAL INGESTED</span>
                    <span className="demo-stat-val font-mono">
                      {metrics.ingested > 0 ? metrics.ingested.toLocaleString() : '1,042,000'}
                    </span>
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
              </div>

              {/* Bottom Full-Width Column: Live Logs Terminal */}
              <div className="demo-card demo-terminal-card">
                <h3>System Cluster Console Output</h3>
                <div className="demo-terminal font-mono">
                  {logs.map((log, idx) => (
                    <div key={idx} className="demo-terminal-line">{log}</div>
                  ))}
                  {logs.length === 0 && <div className="demo-terminal-line opacity-50">Awaiting cluster initialization...</div>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
