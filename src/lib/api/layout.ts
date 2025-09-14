import { apiClient } from '../api';

export interface LayoutRequest {
  engagement: 'schematic-layout' | 'layout-only';
  compCount: number;
  targetLayers: number;
  impedance: boolean;
  highSpeed: {
    ddr: boolean;
    lvds: boolean;
    usb3: boolean;
    ethernet: boolean;
    other: string[];
  };
  inputs: {
    schematicSource: 'provided' | 'need-help';
    cad: 'altium' | 'kicad' | 'allegro' | 'other';
    libraries: 'provided' | 'create-from-datasheets';
  };
  dfm: {
    haveFabRules: boolean;
    fabRulesFile?: File;
    minTrace: number;
    minSpace: number;
    minDrill: number;
    stackupPreference?: string;
  };
  deliverables: string[];
  timeline: {
    targetDate: string;
    nda: boolean;
    ndaFile?: File;
  };
  files: FileList | null;
  notes?: string;
}

export const layoutApi = {
  submitIntake: (data: LayoutRequest) => 
    apiClient.post<{ jobId: string; estimatedCost: number }>('/services/layout/intake', data),
    
  getDeliverables: () => 
    apiClient.get<string[]>('/meta/layout-deliverables'),
    
  getCadOptions: () => 
    apiClient.get<string[]>('/meta/cad-options'),
};