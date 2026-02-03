import { useState } from 'react';
import { RecommendPathResponse, RecommendedResource, LearningResource } from '../types/models';
import { apiService } from '../services/api';
import ResourceDetail from './ResourceDetail';

export default function LearningPathAdvisor() {
  const [goal, setGoal] = useState('');
  const [maxItems, setMaxItems] = useState<number>(4);
  const [recommendation, setRecommendation] = useState<RecommendPathResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedResource, setSelectedResource] = useState<LearningResource | null>(null);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!goal.trim()) {
      setError('Please enter a learning goal');
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      const result = await apiService.recommendPath({ goal, maxItems });
      setRecommendation(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get recommendation');
      setRecommendation(null);
    } finally {
      setLoading(false);
    }
  };
  
  const handleResourceClick = async (id: string) => {
    try {
      const resource = await apiService.getResourceById(id);
      setSelectedResource(resource);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load resource details');
    }
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>AI Learning Path Advisor</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="goal" style={{ display: 'block', marginBottom: '5px' }}>
            Describe your learning goal:
          </label>
          <textarea
            id="goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="e.g., I want to learn the basics of AEM as a backend developer"
            rows={4}
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              fontFamily: 'inherit',
              maxWidth: '600px'
            }}
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="maxItems" style={{ display: 'block', marginBottom: '5px' }}>
            Maximum items (optional):
          </label>
          <input
            id="maxItems"
            type="number"
            value={maxItems}
            onChange={(e) => setMaxItems(parseInt(e.target.value) || 4)}
            min="1"
            max="20"
            style={{ padding: '8px', width: '100px' }}
          />
        </div>
        
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1
          }}
        >
          {loading ? 'Generating...' : 'Get Recommendation'}
        </button>
      </form>
      
      {/* Error message */}
      {error && (
        <div style={{ color: 'red', marginBottom: '10px' }}>
          Error: {error}
        </div>
      )}
      
      {/* Recommendation results */}
      {recommendation && (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '4px', backgroundColor: '#f9f9f9' }}>
          <h3 style={{ marginTop: 0 }}>Recommended Learning Path</h3>
          
          <div style={{ marginBottom: '15px' }}>
            <strong>Summary:</strong>
            <p style={{ margin: '5px 0' }}>{recommendation.summary}</p>
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <strong>Resources ({recommendation.resources.length}):</strong>
            <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
              {recommendation.resources.map((resource: RecommendedResource) => (
                <li key={resource.id} style={{ marginBottom: '10px' }}>
                  <button
                    onClick={() => handleResourceClick(resource.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#007bff',
                      textDecoration: 'underline',
                      cursor: 'pointer',
                      fontSize: '16px',
                      padding: 0,
                      textAlign: 'left'
                    }}
                  >
                    {resource.title}
                  </button>
                  <span style={{ marginLeft: '10px', fontSize: '14px', color: '#666' }}>
                    ({resource.resourceType} • {resource.difficulty} • {resource.estimatedMinutes} min)
                  </span>
                </li>
              ))}
            </ul>
          </div>
          
          <div style={{ marginBottom: '15px' }}>
            <strong>Total Estimated Time:</strong> {recommendation.totalEstimatedMinutes} minutes
          </div>
          
          <div>
            <strong>Explanation:</strong>
            <p style={{ margin: '5px 0', fontStyle: 'italic' }}>{recommendation.explanation}</p>
          </div>
        </div>
      )}
      
      {/* Resource Detail Modal */}
      {selectedResource && (
        <ResourceDetail
          resource={selectedResource}
          onClose={() => setSelectedResource(null)}
        />
      )}
    </div>
  );
}

