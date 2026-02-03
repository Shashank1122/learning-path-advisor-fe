export type ResourceType = 'Article' | 'Video' | 'Tutorial' | 'Course';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface LearningResource {
  id: string;
  title: string;
  slug: string;
  description: string;
  resourceType: ResourceType;
  difficulty: Difficulty;
  tags: string[];
  estimatedMinutes: number;
  createdAt: string;
  updatedAt: string;
}

export interface ResourceListResponse {
  items: LearningResource[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface RecommendedResource {
  id: string;
  title: string;
  difficulty: Difficulty;
  resourceType: ResourceType;
  estimatedMinutes: number;
}

export interface RecommendPathResponse {
  summary: string;
  resources: RecommendedResource[];
  totalEstimatedMinutes: number;
  explanation: string;
}

export interface RecommendPathRequest {
  goal: string;
  maxItems?: number;
}

