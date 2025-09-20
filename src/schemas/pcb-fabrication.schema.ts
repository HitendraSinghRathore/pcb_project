import { z } from 'zod';

export const pcbFabricationSchema = z.object({
  // Project
  pcbName: z.string().min(2, 'PCB name must be at least 2 characters').max(80, 'PCB name must be less than 80 characters'),
  requireAssembly: z.boolean().default(false),

  // Panelization basics
  dispatchUnit: z.enum(['single', 'panel'], { message: 'Please select dispatch unit' }),
  panelBy: z.enum(['customer', 'pcbPower']).optional(),
  differentDesignsPerPanel: z.number().int().min(1).optional(),
  orderQuantityUnit: z.enum(['pcb', 'panel'], { message: 'Please select quantity unit' }),

  // Board & quantity
  boardSizeXmm: z.number().min(5, 'Width must be at least 5mm').max(420, 'Width cannot exceed 420mm'),
  boardSizeYmm: z.number().min(5, 'Height must be at least 5mm').max(575, 'Height cannot exceed 575mm'),
  pcbQty: z.number().int().min(1).optional(),
  repeatX: z.number().int().min(1).optional(),
  repeatY: z.number().int().min(1).optional(),
  pcbPerPanel: z.number().int().min(1).optional(),
  boardSeparation: z.enum(['break-routing', 'v-cut', 'vcut-plus-break']).optional(),

  // Panel geometry
  panelDimXmm: z.number().min(50).max(430).optional(),
  panelDimYmm: z.number().min(50).max(585).optional(),
  distanceBetweenPcbs: z.number().refine(val => [0, 2, 5, 10].includes(val), {
    message: "Distance must be 0, 2, 5, or 10"
  }).optional(),
  panelBorder: z.number().refine(val => [5, 7, 10].includes(val), {
    message: "Panel border must be 5, 7, or 10"
  }).optional(),

  // Materials & stack
  material: z.enum(['FR4', 'MCPCB', 'RO4350B', 'RO4003C', 'RT5880', 'RT3003', 'RO4534', 'RO6002', 'FR4Black', 'combo'], { message: 'Please select material' }),
  layers: z.number().refine(val => [1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24].includes(val), {
    message: "Invalid layer count"
  }),
  boardThicknessMm: z.number().refine(val => [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1.0, 1.2, 1.6, 2.0, 2.4, 3.2].includes(val), {
    message: "Invalid board thickness"
  }),
  surfaceFinish: z.enum(['HASL_SnPb', 'ImSn', 'ENIG', 'LeadFree', 'LeadFree_HASL', 'NoCopper', 'OnlyCopper'], { message: 'Please select surface finish' }),
  tgClass: z.enum(['Std', 'Middle', 'High']).optional(),
  goldAreaTopPct: z.number().min(0).max(30).optional(),
  goldAreaBottomPct: z.number().min(0).max(30).optional(),

  // Technology
  blindBuriedVia: z.enum(['no', 'blind', 'buried', 'both'], { message: 'Please select via option' }),
  finishCuThickness: z.number().refine(val => [0.5, 1, 2, 3, 4].includes(val), {
    message: "Invalid finish copper thickness"
  }),
  innerCuThickness: z.number().refine(val => [0, 0.5, 1, 2].includes(val), {
    message: "Invalid inner copper thickness"
  }),
  solderMaskTop: z.enum(['none', 'green', 'red', 'blue', 'black', 'white', 'yellow', 'clear', 'purple', 'orange'], { message: 'Please select top solder mask' }),
  solderMaskBottom: z.enum(['none', 'green', 'red', 'blue', 'black', 'white', 'yellow', 'clear', 'purple', 'orange'], { message: 'Please select bottom solder mask' }),
  legendTop: z.enum(['none', 'white', 'black'], { message: 'Please select top legend' }),
  legendBottom: z.enum(['none', 'white', 'black'], { message: 'Please select bottom legend' }),
  peelOff: z.enum(['no', 'bottom', 'top', 'both']).default('no'),
  counterSunk: z.enum(['no', 'pth', 'npth']).default('no'),
  impedanceControl: z.boolean().default(false),
  impedanceTargetOhms: z.number().min(10).max(150).optional(),
  impedanceTolerancePct: z.number().min(5).max(20).optional(),
  viaFill: z.boolean().default(false),

  // Additional options
  carbonContacts: z.enum(['no', 'bottom', 'top', 'both']).default('no'),
  hardGoldTabs: z.number().int().min(0).optional(),
  serialization: z.boolean().default(false),
  pcbPowerLogo: z.boolean().default(false),
  roundEdgePlating: z.boolean().default(false),
  bevelling: z.boolean().default(false),
  ulLogo: z.boolean().default(false),
  dateCode: z.boolean().default(false),
  microsectionReport: z.boolean().default(false),
  qualityStandard: z.enum(['IPC-600A-CLASS-II', 'IPC-600A-CLASS-III']).default('IPC-600A-CLASS-II'),
  dataApproval: z.boolean().default(false),
  etLogo: z.boolean().default(false),
  specialBuildUp: z.boolean().default(false),

  // Assembly (optional)
  sourcingMode: z.enum(['Turnkey', 'Combo', 'Consigned']).optional(),
  assemblyQtyPcb: z.number().int().min(1).optional(),
  thCount: z.number().int().min(0).optional(),
  smdCount: z.number().int().min(0).optional(),
  bgaQfnLgaCount: z.number().int().min(0).optional(),
  totalComponentCount: z.number().int().min(0).optional(),
  conformalCoating: z.boolean().optional(),
  depaneling: z.boolean().optional(),
  thPlacementSide: z.enum(['top', 'bottom', 'both', 'none']).optional(),
  smtPlacementSide: z.enum(['top', 'bottom', 'both', 'none']).optional(),
  assemblySide: z.enum(['top', 'bottom', 'both']).optional(),
  stencilSide: z.enum(['top', 'bottom', 'both', 'none']).optional(),
  pcbLeadTimeDays: z.number().refine(val => [3, 5, 7, 10, 15, 20, 25].includes(val), {
    message: "Invalid PCB lead time"
  }).optional(),
  assemblyLeadTimeDays: z.number().refine(val => [1, 3, 5, 7, 10, 15, 20, 25].includes(val), {
    message: "Invalid assembly lead time"
  }).optional(),
  sourcingLeadTimeRange: z.enum(['5-7', '7-10', '10-14', '14-18']).optional(),

  // Files
  gerberZip: z.instanceof(File, { message: 'Gerber file is required' }),
  bomFile: z.instanceof(File).optional(),
  pickPlaceFile: z.instanceof(File).optional(),
  notes: z.string().max(1000, 'Notes cannot exceed 1000 characters').optional(),
}).refine((data) => {
  // Conditional validations
  if (data.dispatchUnit === 'panel' && !data.panelBy) {
    return false;
  }
  if (data.orderQuantityUnit === 'pcb' && !data.pcbQty) {
    return false;
  }
  if (data.impedanceControl && (!data.impedanceTargetOhms || !data.impedanceTolerancePct)) {
    return false;
  }
  if (data.requireAssembly && !data.bomFile) {
    return false;
  }
  return true;
}, {
  message: "Please fill in all required fields based on your selections"
});

export type PcbFabricationFormData = z.infer<typeof pcbFabricationSchema>;
