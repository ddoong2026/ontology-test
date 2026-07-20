
import { KnowledgeGraphViewer } from './components/graph/KnowledgeGraphViewer.tsx';
import { PipelineManager } from './components/PipelineManager.tsx';

function App() {
  return (
    <div className="layout-container">
      <aside className="sidebar glass-panel">
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--surface-border)' }}>
          <h2 style={{ color: 'var(--primary-accent)' }}>AI-MathGraph</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>2022 Curriculum Ontology</p>
        </div>
        <div style={{ flex: 1, position: 'relative' }}>
          <KnowledgeGraphViewer />
        </div>
      </aside>
      
      <main className="main-content">
        <div className="glass-panel" style={{ flex: 1, padding: '1.5rem', overflowY: 'auto' }}>
          <PipelineManager />
        </div>
      </main>
    </div>
  );
}

export default App;
