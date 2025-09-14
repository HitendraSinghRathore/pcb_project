import { apiClient } from '../api';

export interface BomItem {
  designator: string;
  quantity: number;
  mpn?: string;
  manufacturer?: string;
  description?: string;
  package?: string;
  notes?: string;
}

export interface SourcingRequest {
  bom: BomItem[];
  constraints: {
    allowAlternates: boolean;
    manufacturerWhitelist: string[];
    rohs: boolean;
    lifecycle: 'Active' | 'NRND' | 'Any';
    packages: string[];
    budgetInr?: number;
    stockRegion: 'India' | 'Global' | 'Any';
    consolidate: boolean;
    splitShipments: boolean;
  };
}

export interface SourcingResult {
  designator: string;
  mpn: string;
  manufacturer: string;
  description: string;
  package: string;
  priceBreaks: Array<{
    quantity: number;
    unitPrice: number;
  }>;
  moq: number;
  availability: number;
  leadTime: string;
  alternates?: SourcingResult[];
}

export const sourcingApi = {
  uploadBom: (file: File) => 
    apiClient.post<{ columns: string[]; preview: any[][] }>('/services/sourcing/upload-bom', 
      { file }, 
      { headers: { 'Content-Type': 'multipart/form-data' } }
    ),
    
  mapColumns: (data: { fileId: string; mapping: Record<string, string> }) => 
    apiClient.post<BomItem[]>('/services/sourcing/map-columns', data),
    
  getQuote: (data: SourcingRequest) => 
    apiClient.post<SourcingResult[]>('/services/sourcing/quote', data),
    
  exportBom: (bomId: string) => 
    apiClient.get<Blob>(`/services/sourcing/export/${bomId}`, { responseType: 'blob' }),
};