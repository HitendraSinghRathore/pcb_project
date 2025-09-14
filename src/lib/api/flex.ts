import { apiClient } from '../api';
import { PriceBreakdown, LeadTime } from '../../types';

export interface FlexQuoteRequest {
  projectName: string;
  useForAssembly: boolean;
  flexSubtype: 'flex' | 'rigid-flex';
  units: 'mm' | 'in';
  width: number;
  height: number;
  layers: number;
  polyimideThk: number;
  bendRadiusMm: number;
  stiffeners: Array<{
    type: string;
    thickness: number;
  }>;
  coverlay: {
    color: string;
    thickness: number;
  };
  adhesive: 'adhesive' | 'adhesiveless';
  psa: boolean;
  dynamicCycles?: number;
  rigidSection?: {
    thickness: number;
    outline: string;
  };
  quantity: number;
  leadTime: string;
  files: FileList | null;
  notes?: string;
}

export const flexApi = {
  getQuote: (data: FlexQuoteRequest) => 
    apiClient.post<PriceBreakdown>('/services/flex/quote', data),
    
  getLeadTimes: () => 
    apiClient.get<LeadTime[]>('/meta/lead-times?service=flex'),
    
  getStiffenerTypes: () => 
    apiClient.get<string[]>('/meta/stiffener-types'),
};