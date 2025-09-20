import { useForm } from 'react-hook-form';
import React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { pcbFabricationSchema, PcbFabricationFormData } from '@/schemas/pcb-fabrication.schema';
import { motion } from 'framer-motion';
import { 
  Calculator, 
  ShoppingCart, 
  Cpu,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileDropzone } from './FileDropzone';
import { useCartStore } from '@/store/cart';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

interface PcbFabricationFormProps {
  defaultValues?: Partial<PcbFabricationFormData>;
  readonly?: boolean;
}

export function PcbFabricationForm({ defaultValues, readonly = false }: PcbFabricationFormProps) {
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { toast } = useToast();
  const [estimatedPrice, setEstimatedPrice] = React.useState<number | null>(null);
  const [isCalculating, setIsCalculating] = React.useState(false);

  const form = useForm({
    resolver: zodResolver(pcbFabricationSchema),
    mode: 'onChange',
    defaultValues: {
      pcbName: '',
      requireAssembly: false,
      dispatchUnit: 'single' as const,
      orderQuantityUnit: 'pcb' as const,
      layers: 2,
      boardThicknessMm: 1.6,
      material: 'FR4' as const,
      boardSizeXmm: 10,
      boardSizeYmm: 10,
      pcbQty: 1,
      blindBuriedVia: 'no' as const,
      surfaceFinish: 'HASL_SnPb' as const,
      finishCuThickness: 1,
      innerCuThickness: 0.5,
      solderMaskTop: 'green' as const,
      solderMaskBottom: 'green' as const,
      legendTop: 'white' as const,
      legendBottom: 'white' as const,
      peelOff: 'no' as const,
      counterSunk: 'no' as const,
      impedanceControl: false,
      viaFill: false,
      carbonContacts: 'no' as const,
      serialization: false,
      pcbPowerLogo: false,
      roundEdgePlating: false,
      bevelling: false,
      ulLogo: false,
      dateCode: false,
      microsectionReport: false,
      qualityStandard: 'IPC-600A-CLASS-II' as const,
      dataApproval: false,
      etLogo: false,
      specialBuildUp: false,
      gerberZip: undefined as any,
      ...defaultValues
    }
  });

  const watchDispatchUnit = form.watch('dispatchUnit');
  const watchOrderQuantityUnit = form.watch('orderQuantityUnit');
  const watchImpedanceControl = form.watch('impedanceControl');
  const watchRequireAssembly = form.watch('requireAssembly');
  const watchGoldAreaTop = form.watch('goldAreaTopPct');
  const watchGoldAreaBottom = form.watch('goldAreaBottomPct');

  const calculatePrice = async () => {
    const formData = form.getValues();
    if (!formData.boardSizeXmm || !formData.boardSizeYmm || !formData.layers || !formData.pcbQty) return;

    setIsCalculating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const area = formData.boardSizeXmm * formData.boardSizeYmm / 10000;
      const layerMultiplier = formData.layers <= 2 ? 1 : formData.layers * 0.5;
      const materialMultiplier = formData.material === 'FR4' ? 1 : 1.5;
      const assemblyMultiplier = formData.requireAssembly ? 2 : 1;
      
      const basePrice = area * layerMultiplier * materialMultiplier * assemblyMultiplier * 100;
      const totalPrice = basePrice * (formData.pcbQty || 1);
      
      setEstimatedPrice(Math.round(totalPrice));
    } catch (error) {
      toast({
        title: 'Calculation Error',
        description: 'Failed to calculate price. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsCalculating(false);
    }
  };

  const onSubmit = async (data: PcbFabricationFormData) => {
    try {
      addItem({
        serviceType: 'pcb',
        name: data.pcbName,
        quantity: data.pcbQty || 1,
        unitPrice: estimatedPrice ? Math.round(estimatedPrice / (data.pcbQty || 1)) : 0,
        totalPrice: estimatedPrice || 0,
        leadTime: '5-7 days',
        payload: data,
      });

      toast({
        title: 'Added to Cart',
        description: 'PCB fabrication quote has been added to your cart.',
      });

      navigate('/cart');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to add item to cart. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-500/5 via-background to-blue-600/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-foreground">
              PCB <span className="text-blue-600">Fabrication</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              High-quality rigid PCBs with industry-leading turnaround times. 
              Configure your specifications and get an instant quote.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">1-32 layers</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">24hr express</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">IPC standards</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="border-0 bg-card shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Cpu className="h-5 w-5 text-blue-600" />
                    PCB Specifications
                  </CardTitle>
                  <CardDescription>
                    Configure your rigid PCB requirements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <Tabs defaultValue="project" className="w-full">
                      <TabsList className="grid w-full grid-cols-6">
                        <TabsTrigger value="project">Project</TabsTrigger>
                        <TabsTrigger value="board">Board</TabsTrigger>
                        <TabsTrigger value="materials">Materials</TabsTrigger>
                        <TabsTrigger value="technology">Technology</TabsTrigger>
                        <TabsTrigger value="assembly">Assembly</TabsTrigger>
                        <TabsTrigger value="files">Files</TabsTrigger>
                      </TabsList>

                      <TabsContent value="project" className="space-y-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="pcbName">PCB Name *</Label>
            <Input
              id="pcbName"
              {...form.register('pcbName')}
              placeholder="Enter PCB project name"
              disabled={readonly}
              aria-describedby="pcbName-help"
            />
            <p id="pcbName-help" className="text-xs text-muted-foreground">
              A descriptive name for your PCB project (2-80 characters)
            </p>
            {form.formState.errors.pcbName && (
              <p className="text-sm text-destructive">{form.formState.errors.pcbName.message}</p>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="requireAssembly"
              checked={watchRequireAssembly}
              onCheckedChange={(checked) => form.setValue('requireAssembly', !!checked)}
              disabled={readonly}
            />
            <Label htmlFor="requireAssembly">Require Assembly Services</Label>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dispatchUnit">Dispatch Unit *</Label>
              <Select
                value={watchDispatchUnit}
                onValueChange={(value: 'single' | 'panel') => form.setValue('dispatchUnit', value)}
                disabled={readonly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single PCB</SelectItem>
                  <SelectItem value="panel">Panel</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="orderQuantityUnit">Order Quantity Unit *</Label>
              <Select
                value={watchOrderQuantityUnit}
                onValueChange={(value: 'pcb' | 'panel') => form.setValue('orderQuantityUnit', value)}
                disabled={readonly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pcb">Per PCB</SelectItem>
                  <SelectItem value="panel">Per Panel</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {watchDispatchUnit === 'panel' && (
            <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
              <h4 className="font-medium text-foreground">Panel Configuration</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="panelBy">Panel By *</Label>
                  <Select
                    value={form.watch('panelBy') || ''}
                    onValueChange={(value: 'customer' | 'pcbPower') => form.setValue('panelBy', value)}
                    disabled={readonly}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="customer">Customer</SelectItem>
                      <SelectItem value="pcbPower">PCB Power</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="boardSeparation">Board Separation</Label>
                  <Select
                    value={form.watch('boardSeparation') || ''}
                    onValueChange={(value: 'break-routing' | 'v-cut' | 'vcut-plus-break') => form.setValue('boardSeparation', value)}
                    disabled={readonly}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select separation method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="break-routing">Break Routing</SelectItem>
                      <SelectItem value="v-cut">V-Cut</SelectItem>
                      <SelectItem value="vcut-plus-break">V-Cut + Break</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}
        </div>
                      </TabsContent>

                      <TabsContent value="board" className="space-y-6">
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="boardSizeXmm">Board Width (mm) *</Label>
              <Input
                id="boardSizeXmm"
                type="number"
                step="0.1"
                min="5"
                max="420"
                {...form.register('boardSizeXmm', { valueAsNumber: true })}
                disabled={readonly}
              />
              {form.formState.errors.boardSizeXmm && (
                <p className="text-sm text-destructive">{form.formState.errors.boardSizeXmm.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="boardSizeYmm">Board Height (mm) *</Label>
              <Input
                id="boardSizeYmm"
                type="number"
                step="0.1"
                min="5"
                max="575"
                {...form.register('boardSizeYmm', { valueAsNumber: true })}
                disabled={readonly}
              />
              {form.formState.errors.boardSizeYmm && (
                <p className="text-sm text-destructive">{form.formState.errors.boardSizeYmm.message}</p>
              )}
            </div>
          </div>

          {watchOrderQuantityUnit === 'pcb' && (
            <div className="space-y-2">
              <Label htmlFor="pcbQty">PCB Quantity *</Label>
              <Input
                id="pcbQty"
                type="number"
                min="1"
                {...form.register('pcbQty', { valueAsNumber: true })}
                disabled={readonly}
              />
              {form.formState.errors.pcbQty && (
                <p className="text-sm text-destructive">{form.formState.errors.pcbQty.message}</p>
              )}
            </div>
          )}
        </div>
                      </TabsContent>

                      <TabsContent value="materials" className="space-y-6">
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="material">Material *</Label>
              <Select
                value={form.watch('material')}
                onValueChange={(value: any) => form.setValue('material', value)}
                disabled={readonly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="FR4">FR4</SelectItem>
                  <SelectItem value="MCPCB">MCPCB</SelectItem>
                  <SelectItem value="RO4350B">RO4350B</SelectItem>
                  <SelectItem value="RO4003C">RO4003C</SelectItem>
                  <SelectItem value="RT5880">RT5880</SelectItem>
                  <SelectItem value="RT3003">RT3003</SelectItem>
                  <SelectItem value="RO4534">RO4534</SelectItem>
                  <SelectItem value="RO6002">RO6002</SelectItem>
                  <SelectItem value="FR4Black">FR4 Black</SelectItem>
                  <SelectItem value="combo">Combo</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="layers">Layers *</Label>
              <Select
                value={form.watch('layers')?.toString()}
                onValueChange={(value) => form.setValue('layers', parseInt(value) as any)}
                disabled={readonly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24].map(layer => (
                    <SelectItem key={layer} value={layer.toString()}>
                      {layer} Layer{layer > 1 ? 's' : ''}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="boardThicknessMm">Thickness (mm) *</Label>
              <Select
                value={form.watch('boardThicknessMm')?.toString()}
                onValueChange={(value) => form.setValue('boardThicknessMm', parseFloat(value) as any)}
                disabled={readonly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1.0, 1.2, 1.6, 2.0, 2.4, 3.2].map(thickness => (
                    <SelectItem key={thickness} value={thickness.toString()}>
                      {thickness}mm
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="surfaceFinish">Surface Finish *</Label>
            <Select
              value={form.watch('surfaceFinish')}
              onValueChange={(value: any) => form.setValue('surfaceFinish', value)}
              disabled={readonly}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="HASL_SnPb">HASL (SnPb)</SelectItem>
                <SelectItem value="ImSn">Immersion Tin</SelectItem>
                <SelectItem value="ENIG">ENIG</SelectItem>
                <SelectItem value="LeadFree">Lead Free</SelectItem>
                <SelectItem value="LeadFree_HASL">Lead Free HASL</SelectItem>
                <SelectItem value="NoCopper">No Copper</SelectItem>
                <SelectItem value="OnlyCopper">Only Copper</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {(watchGoldAreaTop && watchGoldAreaTop > 30) || (watchGoldAreaBottom && watchGoldAreaBottom > 30) ? (
            <div className="flex items-start space-x-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                Gold area exceeding 30% may result in additional costs. Please contact us for pricing.
              </p>
            </div>
          ) : null}
        </div>
                      </TabsContent>

                      <TabsContent value="technology" className="space-y-6">
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="solderMaskTop">Solder Mask Top *</Label>
              <Select
                value={form.watch('solderMaskTop')}
                onValueChange={(value: any) => form.setValue('solderMaskTop', value)}
                disabled={readonly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="green">Green</SelectItem>
                  <SelectItem value="red">Red</SelectItem>
                  <SelectItem value="blue">Blue</SelectItem>
                  <SelectItem value="black">Black</SelectItem>
                  <SelectItem value="white">White</SelectItem>
                  <SelectItem value="yellow">Yellow</SelectItem>
                  <SelectItem value="clear">Clear</SelectItem>
                  <SelectItem value="purple">Purple</SelectItem>
                  <SelectItem value="orange">Orange</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="solderMaskBottom">Solder Mask Bottom *</Label>
              <Select
                value={form.watch('solderMaskBottom')}
                onValueChange={(value: any) => form.setValue('solderMaskBottom', value)}
                disabled={readonly}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="green">Green</SelectItem>
                  <SelectItem value="red">Red</SelectItem>
                  <SelectItem value="blue">Blue</SelectItem>
                  <SelectItem value="black">Black</SelectItem>
                  <SelectItem value="white">White</SelectItem>
                  <SelectItem value="yellow">Yellow</SelectItem>
                  <SelectItem value="clear">Clear</SelectItem>
                  <SelectItem value="purple">Purple</SelectItem>
                  <SelectItem value="orange">Orange</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="impedanceControl"
              checked={watchImpedanceControl}
              onCheckedChange={(checked) => form.setValue('impedanceControl', !!checked)}
              disabled={readonly}
            />
            <Label htmlFor="impedanceControl">Controlled Impedance</Label>
          </div>

          {watchImpedanceControl && (
            <div className="grid md:grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
              <div className="space-y-2">
                <Label htmlFor="impedanceTargetOhms">Target Impedance (Ω) *</Label>
                <Input
                  id="impedanceTargetOhms"
                  type="number"
                  min="10"
                  max="150"
                  {...form.register('impedanceTargetOhms', { valueAsNumber: true })}
                  disabled={readonly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="impedanceTolerancePct">Tolerance (%) *</Label>
                <Input
                  id="impedanceTolerancePct"
                  type="number"
                  min="5"
                  max="20"
                  {...form.register('impedanceTolerancePct', { valueAsNumber: true })}
                  disabled={readonly}
                />
              </div>
            </div>
          )}
        </div>
                      </TabsContent>

                      <TabsContent value="assembly" className="space-y-6">
                        {watchRequireAssembly ? (
                          <div className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="sourcingMode">Sourcing Mode</Label>
                                <Select
                                  value={form.watch('sourcingMode') || ''}
                                  onValueChange={(value: 'Turnkey' | 'Combo' | 'Consigned') => form.setValue('sourcingMode', value)}
                                  disabled={readonly}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select sourcing mode" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Turnkey">Turnkey</SelectItem>
                                    <SelectItem value="Combo">Combo</SelectItem>
                                    <SelectItem value="Consigned">Consigned</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="assemblyQtyPcb">Assembly Quantity</Label>
                                <Input
                                  id="assemblyQtyPcb"
                                  type="number"
                                  min="1"
                                  {...form.register('assemblyQtyPcb', { valueAsNumber: true })}
                                  disabled={readonly}
                                />
                              </div>
                            </div>

                            <div className="grid md:grid-cols-3 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="thCount">Through-hole Components</Label>
                                <Input
                                  id="thCount"
                                  type="number"
                                  min="0"
                                  {...form.register('thCount', { valueAsNumber: true })}
                                  disabled={readonly}
                                />
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="smdCount">SMD Components</Label>
                                <Input
                                  id="smdCount"
                                  type="number"
                                  min="0"
                                  {...form.register('smdCount', { valueAsNumber: true })}
                                  disabled={readonly}
                                />
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor="bgaQfnLgaCount">BGA/QFN/LGA Count</Label>
                                <Input
                                  id="bgaQfnLgaCount"
                                  type="number"
                                  min="0"
                                  {...form.register('bgaQfnLgaCount', { valueAsNumber: true })}
                                  disabled={readonly}
                                />
                              </div>
                            </div>

                            <div className="space-y-4">
                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id="conformalCoating"
                                  checked={form.watch('conformalCoating')}
                                  onCheckedChange={(checked) => form.setValue('conformalCoating', !!checked)}
                                  disabled={readonly}
                                />
                                <Label htmlFor="conformalCoating">Conformal Coating</Label>
                              </div>

                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id="depaneling"
                                  checked={form.watch('depaneling')}
                                  onCheckedChange={(checked) => form.setValue('depaneling', !!checked)}
                                  disabled={readonly}
                                />
                                <Label htmlFor="depaneling">Depaneling Required</Label>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-12 text-muted-foreground">
                            <p>Enable "Require Assembly Services" in the Project tab to configure assembly options.</p>
                          </div>
                        )}
                      </TabsContent>

                      <TabsContent value="files" className="space-y-6">
        <div className="space-y-6">
          <FileDropzone
            label="Gerber Files"
            accept={{ 'application/zip': ['.zip'], 'application/x-rar-compressed': ['.rar'] }}
            maxSize={50 * 1024 * 1024}
            required
            value={form.watch('gerberZip')}
            onChange={(file) => form.setValue('gerberZip', file as File)}
            error={form.formState.errors.gerberZip?.message}
            helpText="Upload your Gerber files in ZIP or RAR format (max 50MB)"
          />

          {watchRequireAssembly && (
            <FileDropzone
              label="BOM File"
              accept={{ 
                'application/vnd.ms-excel': ['.xls'], 
                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
                'text/csv': ['.csv']
              }}
              maxSize={20 * 1024 * 1024}
              required={watchRequireAssembly}
              value={form.watch('bomFile')}
              onChange={(file) => form.setValue('bomFile', file as File)}
              error={form.formState.errors.bomFile?.message}
              helpText="Required for assembly services (max 20MB)"
            />
          )}

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              {...form.register('notes')}
              placeholder="Any special requirements or notes..."
              rows={4}
              disabled={readonly}
              maxLength={1000}
            />
            <p className="text-xs text-muted-foreground">
              {form.watch('notes')?.length || 0}/1000 characters
            </p>
            {form.formState.errors.notes && (
              <p className="text-sm text-destructive">{form.formState.errors.notes.message}</p>
            )}
          </div>
        </div>
                      </TabsContent>
                    </Tabs>

                    <div className="flex gap-4">
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={calculatePrice}
                        disabled={isCalculating}
                        className="flex-1"
                      >
                        <Calculator className="mr-2 h-4 w-4" />
                        {isCalculating ? 'Calculating...' : 'Calculate Price'}
                      </Button>
                      <Button 
                        type="submit" 
                        disabled={!estimatedPrice}
                        className="flex-1"
                      >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Add to Cart
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-0 bg-card shadow-lg sticky top-4">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Calculator className="h-5 w-5 text-blue-600" />
                    Price Estimate
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {estimatedPrice ? (
                    <>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600">
                          ₹{estimatedPrice.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Total for {form.watch('pcbQty') || 1} PCB{(form.watch('pcbQty') || 1) > 1 ? 's' : ''}
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Unit Price:</span>
                          <span className="text-foreground">₹{Math.round(estimatedPrice / (form.watch('pcbQty') || 1)).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Layers:</span>
                          <span className="text-foreground">{form.watch('layers')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Material:</span>
                          <span className="text-foreground">{form.watch('material')}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <Calculator className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                      <p className="text-muted-foreground">
                        Configure your PCB and get an instant quote
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
