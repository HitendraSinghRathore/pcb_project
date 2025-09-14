import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { 
  Upload, 
  Calculator, 
  ShoppingCart, 
  PenTool,
  CheckCircle,
  FileText,
  Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useCartStore } from '@/store/cart';
import { useToast } from '@/hooks/use-toast';

const layoutSchema = z.object({
  projectName: z.string().min(2, 'Project name must be at least 2 characters'),
  engagement: z.enum(['schematic-layout', 'layout-only']).default('layout-only'),
  compCount: z.number().min(1, 'Component count must be at least 1'),
  targetLayers: z.number().min(2).max(32),
  impedance: z.boolean().default(false),
  ddr: z.boolean().default(false),
  lvds: z.boolean().default(false),
  usb3: z.boolean().default(false),
  ethernet: z.boolean().default(false),
  schematicSource: z.enum(['provided', 'need-help']).default('provided'),
  cad: z.enum(['altium', 'kicad', 'allegro', 'other']).default('altium'),
  libraries: z.enum(['provided', 'create-from-datasheets']).default('provided'),
  haveFabRules: z.boolean().default(false),
  minTrace: z.number().min(0.05, 'Minimum trace width must be at least 0.05mm'),
  minSpace: z.number().min(0.05, 'Minimum spacing must be at least 0.05mm'),
  minDrill: z.number().min(0.1, 'Minimum drill size must be at least 0.1mm'),
  targetDate: z.string().min(1, 'Please select target date'),
  nda: z.boolean().default(false),
  deliverables: z.array(z.string()).min(1, 'Please select at least one deliverable'),
  notes: z.string().optional(),
});

type LayoutForm = z.infer<typeof layoutSchema>;

const cadOptions = ['Altium Designer', 'KiCad', 'Cadence Allegro', 'Other'];
const deliverableOptions = [
  'Gerber Files',
  'ODB++ Files',
  'CAD Source Files',
  'BOM & Pick & Place',
  'Fabrication Drawings',
  '3D STEP Model',
  'Assembly Drawings'
];

export function PcbLayout() {
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { toast } = useToast();
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<LayoutForm>({
    resolver: zodResolver(layoutSchema),
    defaultValues: {
      projectName: '',
      engagement: 'layout-only',
      compCount: 50,
      targetLayers: 4,
      impedance: false,
      ddr: false,
      lvds: false,
      usb3: false,
      ethernet: false,
      schematicSource: 'provided',
      cad: 'altium',
      libraries: 'provided',
      haveFabRules: false,
      minTrace: 0.1,
      minSpace: 0.1,
      minDrill: 0.2,
      targetDate: '',
      nda: false,
      deliverables: ['Gerber Files'],
      notes: '',
    },
  });

  const calculatePrice = async () => {
    const formData = form.getValues();
    if (!formData.compCount || !formData.targetLayers) return;

    setIsCalculating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const basePrice = formData.compCount * 10; // Base price per component
      const layerMultiplier = formData.targetLayers * 0.5;
      const engagementMultiplier = formData.engagement === 'schematic-layout' ? 1.8 : 1;
      const complexityMultiplier = (
        (formData.impedance ? 1.3 : 1) *
        (formData.ddr ? 1.4 : 1) *
        (formData.lvds ? 1.2 : 1) *
        (formData.usb3 ? 1.3 : 1) *
        (formData.ethernet ? 1.2 : 1)
      );
      
      const totalPrice = basePrice * layerMultiplier * engagementMultiplier * complexityMultiplier;
      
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

  const onSubmit = async (data: LayoutForm) => {
    try {
      addItem({
        serviceType: 'layout',
        name: data.projectName,
        quantity: 1,
        unitPrice: estimatedPrice || 0,
        totalPrice: estimatedPrice || 0,
        leadTime: '2-3 weeks',
        payload: data,
      });

      toast({
        title: 'Added to Cart',
        description: 'PCB layout service has been added to your cart.',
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

  const toggleDeliverable = (deliverable: string) => {
    const current = form.watch('deliverables');
    const updated = current.includes(deliverable)
      ? current.filter(d => d !== deliverable)
      : [...current, deliverable];
    form.setValue('deliverables', updated);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <section className="relative overflow-hidden bg-gradient-to-br from-red-500/5 via-background to-red-600/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-foreground">
              PCB <span className="text-red-600">Layout</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Professional PCB design services from schematic to production. 
              Expert designers with DFM analysis and fast delivery.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">Expert Designers</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">DFM Analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">Fast Delivery</span>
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
                    <PenTool className="h-5 w-5 text-red-600" />
                    PCB Layout Service
                  </CardTitle>
                  <CardDescription>
                    Professional PCB design from concept to production
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <Tabs defaultValue="project" className="w-full">
                      <TabsList className="grid w-full grid-cols-5">
                        <TabsTrigger value="project">Project</TabsTrigger>
                        <TabsTrigger value="specs">Specifications</TabsTrigger>
                        <TabsTrigger value="inputs">Inputs</TabsTrigger>
                        <TabsTrigger value="deliverables">Deliverables</TabsTrigger>
                        <TabsTrigger value="files">Files</TabsTrigger>
                      </TabsList>

                      <TabsContent value="project" className="space-y-6">
                        <div className="space-y-2">
                          <Label htmlFor="projectName">Project Name *</Label>
                          <Input
                            id="projectName"
                            placeholder="My PCB Layout Project"
                            {...form.register('projectName')}
                          />
                          {form.formState.errors.projectName && (
                            <p className="text-sm text-destructive">
                              {form.formState.errors.projectName.message}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="engagement">Engagement Type *</Label>
                          <Select 
                            value={form.watch('engagement')} 
                            onValueChange={(value: 'schematic-layout' | 'layout-only') => form.setValue('engagement', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="schematic-layout">Schematic + Layout</SelectItem>
                              <SelectItem value="layout-only">Layout Only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="compCount">Component Count *</Label>
                            <Input
                              id="compCount"
                              type="number"
                              min="1"
                              placeholder="50"
                              {...form.register('compCount', { valueAsNumber: true })}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="targetLayers">Target Layers *</Label>
                            <Select 
                              value={form.watch('targetLayers')?.toString()} 
                              onValueChange={(value) => form.setValue('targetLayers', parseInt(value))}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {[2, 4, 6, 8, 10, 12, 16, 20, 24, 32].map(layer => (
                                  <SelectItem key={layer} value={layer.toString()}>
                                    {layer} Layers
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="targetDate">Target Completion Date *</Label>
                          <Input
                            id="targetDate"
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            {...form.register('targetDate')}
                          />
                          {form.formState.errors.targetDate && (
                            <p className="text-sm text-destructive">
                              {form.formState.errors.targetDate.message}
                            </p>
                          )}
                        </div>
                      </TabsContent>

                      <TabsContent value="specs" className="space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="impedance"
                              checked={form.watch('impedance')}
                              onCheckedChange={(checked) => form.setValue('impedance', !!checked)}
                            />
                            <Label htmlFor="impedance">Controlled impedance required</Label>
                          </div>

                          <div>
                            <Label className="text-sm font-medium text-foreground mb-3 block">High-Speed Signals</Label>
                            <div className="grid md:grid-cols-2 gap-4">
                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id="ddr"
                                  checked={form.watch('ddr')}
                                  onCheckedChange={(checked) => form.setValue('ddr', !!checked)}
                                />
                                <Label htmlFor="ddr">DDR Memory</Label>
                              </div>

                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id="lvds"
                                  checked={form.watch('lvds')}
                                  onCheckedChange={(checked) => form.setValue('lvds', !!checked)}
                                />
                                <Label htmlFor="lvds">LVDS</Label>
                              </div>

                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id="usb3"
                                  checked={form.watch('usb3')}
                                  onCheckedChange={(checked) => form.setValue('usb3', !!checked)}
                                />
                                <Label htmlFor="usb3">USB 3.0+</Label>
                              </div>

                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id="ethernet"
                                  checked={form.watch('ethernet')}
                                  onCheckedChange={(checked) => form.setValue('ethernet', !!checked)}
                                />
                                <Label htmlFor="ethernet">Ethernet</Label>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="minTrace">Min Trace Width (mm)</Label>
                            <Input
                              id="minTrace"
                              type="number"
                              step="0.01"
                              placeholder="0.1"
                              {...form.register('minTrace', { valueAsNumber: true })}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="minSpace">Min Spacing (mm)</Label>
                            <Input
                              id="minSpace"
                              type="number"
                              step="0.01"
                              placeholder="0.1"
                              {...form.register('minSpace', { valueAsNumber: true })}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="minDrill">Min Drill (mm)</Label>
                            <Input
                              id="minDrill"
                              type="number"
                              step="0.01"
                              placeholder="0.2"
                              {...form.register('minDrill', { valueAsNumber: true })}
                            />
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="inputs" className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="schematicSource">Schematic Source</Label>
                            <Select 
                              value={form.watch('schematicSource')} 
                              onValueChange={(value: 'provided' | 'need-help') => form.setValue('schematicSource', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="provided">I will provide schematics</SelectItem>
                                <SelectItem value="need-help">Need help with schematics</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="cad">Preferred CAD Tool</Label>
                            <Select 
                              value={form.watch('cad')} 
                              onValueChange={(value: 'altium' | 'kicad' | 'allegro' | 'other') => form.setValue('cad', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="altium">Altium Designer</SelectItem>
                                <SelectItem value="kicad">KiCad</SelectItem>
                                <SelectItem value="allegro">Cadence Allegro</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="libraries">Component Libraries</Label>
                          <Select 
                            value={form.watch('libraries')} 
                            onValueChange={(value: 'provided' | 'create-from-datasheets') => form.setValue('libraries', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="provided">I will provide libraries</SelectItem>
                              <SelectItem value="create-from-datasheets">Create from datasheets</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="haveFabRules"
                              checked={form.watch('haveFabRules')}
                              onCheckedChange={(checked) => form.setValue('haveFabRules', !!checked)}
                            />
                            <Label htmlFor="haveFabRules">I have specific fabrication rules</Label>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="nda"
                              checked={form.watch('nda')}
                              onCheckedChange={(checked) => form.setValue('nda', !!checked)}
                            />
                            <Label htmlFor="nda">NDA required</Label>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="deliverables" className="space-y-6">
                        <div>
                          <Label className="text-sm font-medium text-foreground mb-3 block">
                            Select Deliverables *
                          </Label>
                          <div className="grid md:grid-cols-2 gap-3">
                            {deliverableOptions.map((deliverable) => (
                              <div key={deliverable} className="flex items-center space-x-2">
                                <Checkbox
                                  id={deliverable}
                                  checked={form.watch('deliverables').includes(deliverable)}
                                  onCheckedChange={() => toggleDeliverable(deliverable)}
                                />
                                <Label htmlFor={deliverable} className="text-sm">
                                  {deliverable}
                                </Label>
                              </div>
                            ))}
                          </div>
                          {form.formState.errors.deliverables && (
                            <p className="text-sm text-destructive mt-2">
                              {form.formState.errors.deliverables.message}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="notes">Additional Requirements</Label>
                          <Textarea
                            id="notes"
                            placeholder="Any specific requirements, constraints, or notes about your project..."
                            rows={5}
                            {...form.register('notes')}
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="files" className="space-y-6">
                        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                          <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                          <h3 className="text-lg font-medium text-foreground mb-2">Upload Reference Files</h3>
                          <p className="text-muted-foreground mb-4">
                            Upload schematics, datasheets, mechanical drawings, or reference designs
                          </p>
                          <Button variant="outline">
                            Choose Files
                          </Button>
                          <p className="text-xs text-muted-foreground mt-2">
                            Supported formats: PDF, DWG, SCH, ZIP (Max 100MB)
                          </p>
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
                        {isCalculating ? 'Calculating...' : 'Get Estimate'}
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
                    <Calculator className="h-5 w-5 text-red-600" />
                    Service Estimate
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {estimatedPrice ? (
                    <>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-red-600">
                          ₹{estimatedPrice.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Professional PCB Layout Service
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Components:</span>
                          <span className="text-foreground">{form.watch('compCount')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Layers:</span>
                          <span className="text-foreground">{form.watch('targetLayers')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Timeline:</span>
                          <span className="text-foreground">2-3 weeks</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <PenTool className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                      <p className="text-muted-foreground">
                        Fill in your project details to get a service estimate
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="border-0 bg-red-50 dark:bg-red-900/20">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <Calendar className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-medium text-foreground mb-1">Professional Service</h3>
                      <p className="text-sm text-muted-foreground">
                        Our expert designers will work with you throughout the process to ensure your PCB meets all requirements and is optimized for manufacturing.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}