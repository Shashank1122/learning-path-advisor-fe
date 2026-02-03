import { LearningResource, ResourceListResponse, RecommendPathRequest, RecommendPathResponse } from '../types/models';

const API_BASE = '/api';

export class ApiService {
  async getResources(params?: {
    q?: string;
    resourceType?: string;
    difficulty?: string;
    tag?: string;
    page?: number;
    limit?: number;
  }): Promise<ResourceListResponse> {
    const queryParams = new URLSearchParams();
    if (params?.q) queryParams.append('q', params.q);
    if (params?.resourceType) queryParams.append('resourceType', params.resourceType);
    if (params?.difficulty) queryParams.append('difficulty', params.difficulty);
    if (params?.tag) queryParams.append('tag', params.tag);
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    
    const url = `${API_BASE}/resources${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch resources: ${response.statusText}`);
    }
    
    return response.json();
  }
  
  async getResourceById(id: string): Promise<LearningResource> {
    const response = await fetch(`${API_BASE}/resources/${id}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Resource not found');
      }
      throw new Error(`Failed to fetch resource: ${response.statusText}`);
    }
    
    return response.json();
  }
  
  async recommendPath(request: RecommendPathRequest): Promise<RecommendPathResponse> {
    const response = await fetch(`${API_BASE}/ai/recommend-path`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(request)
    });
    
    if (!response.ok) {
      throw new Error(`Failed to get recommendation: ${response.statusText}`);
    }
    
    return response.json();
  }
}

export const apiService = new ApiService();

