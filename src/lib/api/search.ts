import { apiClient } from '../api';
import { SearchResult } from '../../types';

export const searchApi = {
  search: (query: string) => 
    apiClient.get<SearchResult[]>(`/search?q=${encodeURIComponent(query)}`),
    
  getRecentSearches: () => 
    apiClient.get<string[]>('/search/recent'),
    
  addRecentSearch: (query: string) => 
    apiClient.post('/search/recent', { query }),
};