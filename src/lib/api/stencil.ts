import { apiClient } from '../api';
import { PriceBreakdown, LeadTime } from '../../types';

export interface StencilQuoteRequest {
  type: 'laser' | 'nano';
  frame: 'framed' | 'frameless';
  width: number;
  height: number;
  thickness: number;
  sides: 'top' | 'bottom' | 'both';
  reductions: {
    globalPct: number;
    finePitchPct: number;
  };
  options: {
    electropolish: boolean;
    fiducials: boolean;
  };
  quantity: number;
  leadTime: string;
  files: FileList | null;
  notes?: string;
}

export const stencilApi = {
  getQuote: (data: StencilQuoteRequest) => 
    apiClient.post<PriceBreakdown>('/services/stencil/quote', data),
    
  getLeadTimes: () => 
    apiClient.get<LeadTime[]>('/meta/lead-times?service=stencil'),
};