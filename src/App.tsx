import { useState } from 'react';
import ResourceCatalogue from './components/ResourceCatalogue';
import LearningPathAdvisor from './components/LearningPathAdvisor';

function App() {
  const [activeTab, setActiveTab] = useState<'catalogue' | 'advisor'>('catalogue');
  
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <header style={{ backgroundColor: '#333', color: 'white', padding: '20px' }}>
        <h1 style={{ margin: 0 }}>Learning Path Advisor</h1>
      </header>
      
      <nav style={{ backgroundColor: '#444', padding: '10px 20px' }}>
        <button
          onClick={() => setActiveTab('catalogue')}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: activeTab === 'catalogue' ? '#007bff' : '#666',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Resource Catalogue
        </button>
        <button
          onClick={() => setActiveTab('advisor')}
          style={{
            padding: '10px 20px',
            backgroundColor: activeTab === 'advisor' ? '#007bff' : '#666',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          AI Learning Path Advisor
        </button>
      </nav>
      
      <main>
        {activeTab === 'catalogue' && <ResourceCatalogue />}
        {activeTab === 'advisor' && <LearningPathAdvisor />}
      </main>
    </div>
  );
}

export default App;

