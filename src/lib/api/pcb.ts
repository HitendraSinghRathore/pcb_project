import { apiClient } from '../api';
import { PriceBreakdown, LeadTime } from '../../types';

export interface PcbQuoteRequest {
  projectName: string;
  useForAssembly: boolean;
  units: 'mm' | 'in';
  width: number;
  height: number;
  layers: number;
  material: string;
  thicknessMm: number;
  copperOz: number;
  solderMask: string;
  silkscreen: string;
  finish: string;
  impedance: {
    enabled: boolean;
    target?: number;
    tolerance?: number;
  };
  designRules: {
    minTrace: number;
    minSpace: number;
    minDrill: number;
    viaType: string;
    solderMaskExpand: number;
  };
  panelization: {
    type: 'single' | 'panel';
    by?: 'customer' | 'vendor';
    designsPerPanel?: number;
    route?: 'v-cut' | 'tab-route';
    rail?: boolean;
    railSize?: number;
  };
  quantity: number;
  leadTime: string;
  testing: {
    etest: boolean;
    aoi: boolean;
    certs: string[];
  };
  files: FileList | null;
  notes?: string;
}

export const pcbApi = {
  getQuote: (data: PcbQuoteRequest) => 
    apiClient.post<PriceBreakdown>('/services/pcb/quote', data),
    
  getLeadTimes: () => 
    apiClient.get<LeadTime[]>('/meta/lead-times?service=pcb'),
    
  getMaterials: () => 
    apiClient.get<string[]>('/meta/materials?service=pcb'),
    
  getFinishes: () => 
    apiClient.get<string[]>('/meta/finishes?service=pcb'),
    
  uploadFiles: (files: FormData) => 
    apiClient.post<{ fileIds: string[] }>('/services/pcb/upload', files, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
};