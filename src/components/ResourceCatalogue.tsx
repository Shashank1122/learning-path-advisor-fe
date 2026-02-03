import { useState, useEffect } from 'react';
import { LearningResource, ResourceType, Difficulty } from '../types/models';
import { apiService } from '../services/api';
import ResourceDetail from './ResourceDetail';

export default function ResourceCatalogue() {
  const [resources, setResources] = useState<LearningResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedResourceType, setSelectedResourceType] = useState<ResourceType | ''>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | ''>('');
  const [tagFilter, setTagFilter] = useState('');
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });
  
  // Detail view state
  const [selectedResource, setSelectedResource] = useState<LearningResource | null>(null);
  
  useEffect(() => {
    // Reset to page 1 when filters change
    setCurrentPage(1);
  }, [searchQuery, selectedResourceType, selectedDifficulty, tagFilter]);
  
  useEffect(() => {
    loadResources();
  }, [searchQuery, selectedResourceType, selectedDifficulty, tagFilter, currentPage, itemsPerPage]);
  
  const loadResources = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiService.getResources({
        q: searchQuery || undefined,
        resourceType: selectedResourceType || undefined,
        difficulty: selectedDifficulty || undefined,
        tag: tagFilter || undefined,
        page: currentPage,
        limit: itemsPerPage
      });
      setResources(response.items);
      setPagination(response.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load resources');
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
      <h2>Resource Catalogue</h2>
      
      {/* Filters */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search (q)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ padding: '8px', flex: '1', minWidth: '200px' }}
        />
        
        <select
          value={selectedResourceType}
          onChange={(e) => setSelectedResourceType(e.target.value as ResourceType | '')}
          style={{ padding: '8px' }}
        >
          <option value="">All Types</option>
          <option value="Article">Article</option>
          <option value="Video">Video</option>
          <option value="Tutorial">Tutorial</option>
          <option value="Course">Course</option>
        </select>
        
        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value as Difficulty | '')}
          style={{ padding: '8px' }}
        >
          <option value="">All Difficulties</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
        
        <input
          type="text"
          placeholder="Filter by tag..."
          value={tagFilter}
          onChange={(e) => setTagFilter(e.target.value)}
          style={{ padding: '8px', minWidth: '150px' }}
        />
      </div>
      
      {/* Error message */}
      {error && (
        <div style={{ color: 'red', marginBottom: '10px' }}>
          Error: {error}
        </div>
      )}
      
      {/* Loading state */}
      {loading && <div>Loading resources...</div>}
      
      {/* Resource list */}
      {!loading && !error && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <p style={{ margin: 0 }}>
              Showing {resources.length} of {pagination.total} resource(s)
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <label htmlFor="itemsPerPage" style={{ fontSize: '14px' }}>Items per page:</label>
              <select
                id="itemsPerPage"
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(parseInt(e.target.value));
                  setCurrentPage(1);
                }}
                style={{ padding: '5px' }}
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </div>
          </div>
          
          <div style={{ display: 'grid', gap: '10px', marginBottom: '20px' }}>
            {resources.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
                No resources found matching your criteria.
              </div>
            ) : (
              resources.map((resource) => (
                <div
                  key={resource.id}
                  onClick={() => handleResourceClick(resource.id)}
                  style={{
                    border: '1px solid #ccc',
                    padding: '15px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    backgroundColor: selectedResource?.id === resource.id ? '#f0f0f0' : 'white'
                  }}
                >
                  <h3 style={{ margin: '0 0 10px 0' }}>{resource.title}</h3>
                  <div style={{ display: 'flex', gap: '15px', fontSize: '14px', color: '#666' }}>
                    <span>Type: {resource.resourceType}</span>
                    <span>Difficulty: {resource.difficulty}</span>
                    <span>Time: {resource.estimatedMinutes} min</span>
                  </div>
                </div>
              ))
            )}
          </div>
          
          {/* Pagination controls */}
          {pagination.totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginTop: '20px' }}>
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                style={{
                  padding: '8px 16px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  backgroundColor: currentPage === 1 ? '#f5f5f5' : 'white',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                  opacity: currentPage === 1 ? 0.5 : 1
                }}
              >
                Previous
              </button>
              
              <div style={{ display: 'flex', gap: '5px', alignItems: 'center', flexWrap: 'wrap' }}>
                {(() => {
                  const pages: (number | string)[] = [];
                  const totalPages = pagination.totalPages;
                  
                  if (totalPages <= 7) {
                    // Show all pages if 7 or fewer
                    for (let i = 1; i <= totalPages; i++) {
                      pages.push(i);
                    }
                  } else {
                    // Always show first page
                    pages.push(1);
                    
                    if (currentPage > 3) {
                      pages.push('...');
                    }
                    
                    // Show pages around current
                    const start = Math.max(2, currentPage - 1);
                    const end = Math.min(totalPages - 1, currentPage + 1);
                    
                    for (let i = start; i <= end; i++) {
                      pages.push(i);
                    }
                    
                    if (currentPage < totalPages - 2) {
                      pages.push('...');
                    }
                    
                    // Always show last page
                    pages.push(totalPages);
                  }
                  
                  return pages.map((page, index) => {
                    if (page === '...') {
                      return (
                        <span key={`ellipsis-${index}`} style={{ padding: '0 5px' }}>
                          ...
                        </span>
                      );
                    }
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page as number)}
                        style={{
                          padding: '8px 12px',
                          border: '1px solid #ccc',
                          borderRadius: '4px',
                          backgroundColor: currentPage === page ? '#007bff' : 'white',
                          color: currentPage === page ? 'white' : 'black',
                          cursor: 'pointer',
                          minWidth: '40px'
                        }}
                      >
                        {page}
                      </button>
                    );
                  });
                })()}
              </div>
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(pagination.totalPages, prev + 1))}
                disabled={currentPage === pagination.totalPages}
                style={{
                  padding: '8px 16px',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  backgroundColor: currentPage === pagination.totalPages ? '#f5f5f5' : 'white',
                  cursor: currentPage === pagination.totalPages ? 'not-allowed' : 'pointer',
                  opacity: currentPage === pagination.totalPages ? 0.5 : 1
                }}
              >
                Next
              </button>
              
              <span style={{ fontSize: '14px', color: '#666', marginLeft: '10px' }}>
                Page {pagination.page} of {pagination.totalPages}
              </span>
            </div>
          )}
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

