import { LearningResource } from '../types/models';

interface ResourceDetailProps {
  resource: LearningResource;
  onClose: () => void;
}

export default function ResourceDetail({ resource, onClose }: ResourceDetailProps) {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '8px',
          maxWidth: '600px',
          width: '90%',
          maxHeight: '80vh',
          overflow: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px' }}>
          <h2 style={{ margin: 0 }}>{resource.title}</h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              padding: '0 10px'
            }}
          >
            ×
          </button>
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Description:</strong>
          <p style={{ margin: '5px 0' }}>{resource.description}</p>
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Resource Type:</strong> {resource.resourceType}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Difficulty:</strong> {resource.difficulty}
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Estimated Time:</strong> {resource.estimatedMinutes} minutes
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <strong>Tags:</strong>
          <div style={{ marginTop: '5px' }}>
            {resource.tags.map((tag, index) => (
              <span
                key={index}
                style={{
                  display: 'inline-block',
                  backgroundColor: '#e0e0e0',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  marginRight: '5px',
                  marginBottom: '5px',
                  fontSize: '14px'
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div style={{ fontSize: '12px', color: '#666', marginTop: '20px' }}>
          <div>Created: {new Date(resource.createdAt).toLocaleString()}</div>
          <div>Updated: {new Date(resource.updatedAt).toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}

