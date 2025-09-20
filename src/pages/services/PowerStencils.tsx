import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { 
  Upload, 
  Calculator, 
  ShoppingCart, 
  Grid3X3,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { useCartStore } from '@/store/cart';
import { useToast } from '@/hooks/use-toast';

const stencilSchema = z.object({
  projectName: z.string().min(2, 'Project name must be at least 2 characters'),
  type: z.enum(['laser', 'nano']).default('laser'),
  frame: z.enum(['framed', 'frameless']).default('framed'),
  width: z.number().min(1, 'Width must be greater than 0'),
  height: z.number().min(1, 'Height must be greater than 0'),
  thickness: z.number().min(0.05, 'Thickness must be at least 0.05mm'),
  sides: z.enum(['top', 'bottom', 'both']).default('top'),
  globalReduction: z.number().min(0).max(30).default(0),
  finePitchReduction: z.number().min(0).max(30).default(0),
  electropolish: z.boolean().default(false),
  fiducials: z.boolean().default(false),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  leadTime: z.string().min(1, 'Please select lead time'),
  notes: z.string().optional(),
});

type StencilForm = z.infer<typeof stencilSchema>;

const thicknessOptions = [0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25];
const leadTimes = [
  { value: '24h', label: '24 Hours (Express)', multiplier: 2 },
  { value: '48h', label: '48 Hours (Rush)', multiplier: 1.5 },
  { value: '3d', label: '3 Days (Standard)', multiplier: 1 },
  { value: '5d', label: '5 Days (Economy)', multiplier: 0.8 },
];

export function PowerStencils() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { toast } = useToast();
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm({
    resolver: zodResolver(stencilSchema),
    defaultValues: {
      projectName: '',
      type: 'laser',
      frame: 'framed',
      width: 100,
      height: 80,
      thickness: 0.12,
      sides: 'top',
      globalReduction: 0,
      finePitchReduction: 0,
      electropolish: false,
      fiducials: false,
      quantity: 1,
      leadTime: '',
      notes: '',
    },
  });

  useEffect(() => {
    if (location.state?.prefillData) {
      const data = location.state.prefillData;
      if (data.width) form.setValue('width', parseFloat(data.width));
      if (data.height) form.setValue('height', parseFloat(data.height));
      if (data.quantity) form.setValue('quantity', parseInt(data.quantity));
      if (data.notes) form.setValue('notes', data.notes);
    }
  }, [location.state, form]);

  const calculatePrice = async () => {
    const formData = form.getValues();
    if (!formData.width || !formData.height || !formData.quantity) return;

    setIsCalculating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const area = formData.width * formData.height / 10000;
      const typeMultiplier = formData.type === 'nano' ? 1.5 : 1;
      const frameMultiplier = formData.frame === 'framed' ? 1.3 : 1;
      const sidesMultiplier = formData.sides === 'both' ? 1.8 : 1;
      const optionsMultiplier = (formData.electropolish ? 1.2 : 1) * (formData.fiducials ? 1.1 : 1);
      const leadTimeMultiplier = leadTimes.find(lt => lt.value === formData.leadTime)?.multiplier || 1;
      
      const basePrice = area * typeMultiplier * frameMultiplier * sidesMultiplier * optionsMultiplier * 200;
      const totalPrice = basePrice * formData.quantity * leadTimeMultiplier;
      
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

  const onSubmit = async (data: StencilForm) => {
    try {
      addItem({
        serviceType: 'stencil',
        name: data.projectName,
        quantity: data.quantity,
        unitPrice: estimatedPrice ? Math.round(estimatedPrice / data.quantity) : 0,
        totalPrice: estimatedPrice || 0,
        leadTime: leadTimes.find(lt => lt.value === data.leadTime)?.label || data.leadTime,
        payload: data,
      });

      toast({
        title: 'Added to Cart',
        description: 'Power stencil quote has been added to your cart.',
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
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-500/5 via-background to-purple-600/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-foreground">
              Power <span className="text-purple-600">Stencils</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Precision solder paste stencils for perfect assembly. 
              Laser-cut accuracy with custom frames and advanced options.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">Laser Cut</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">Nano Coating</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">Custom Frames</span>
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
                    <Grid3X3 className="h-5 w-5 text-purple-600" />
                    Stencil Specifications
                  </CardTitle>
                  <CardDescription>
                    Configure your solder paste stencil requirements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <Tabs defaultValue="basic" className="w-full">
                      <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="basic">Basic</TabsTrigger>
                        <TabsTrigger value="specs">Specifications</TabsTrigger>
                        <TabsTrigger value="options">Options</TabsTrigger>
                        <TabsTrigger value="files">Files</TabsTrigger>
                      </TabsList>

                      <TabsContent value="basic" className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="projectName">Project Name *</Label>
                            <Input
                              id="projectName"
                              placeholder="My Stencil Project"
                              {...form.register('projectName')}
                            />
                            {form.formState.errors.projectName && (
                              <p className="text-sm text-destructive">
                                {form.formState.errors.projectName.message}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="type">Stencil Type *</Label>
                            <Select 
                              value={form.watch('type')} 
                              onValueChange={(value: 'laser' | 'nano') => form.setValue('type', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="laser">Laser Cut</SelectItem>
                                <SelectItem value="nano">Nano Coating</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="width">Width (mm) *</Label>
                            <Input
                              id="width"
                              type="number"
                              step="0.1"
                              placeholder="100"
                              {...form.register('width', { valueAsNumber: true })}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="height">Height (mm) *</Label>
                            <Input
                              id="height"
                              type="number"
                              step="0.1"
                              placeholder="80"
                              {...form.register('height', { valueAsNumber: true })}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="thickness">Thickness (mm) *</Label>
                            <Select 
                              value={form.watch('thickness')?.toString()} 
                              onValueChange={(value) => form.setValue('thickness', parseFloat(value))}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {thicknessOptions.map(thickness => (
                                  <SelectItem key={thickness} value={thickness.toString()}>
                                    {thickness}mm
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="frame">Frame Type *</Label>
                            <Select 
                              value={form.watch('frame')} 
                              onValueChange={(value: 'framed' | 'frameless') => form.setValue('frame', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="framed">Framed</SelectItem>
                                <SelectItem value="frameless">Frameless</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="sides">Sides *</Label>
                            <Select 
                              value={form.watch('sides')} 
                              onValueChange={(value: 'top' | 'bottom' | 'both') => form.setValue('sides', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="top">Top Side Only</SelectItem>
                                <SelectItem value="bottom">Bottom Side Only</SelectItem>
                                <SelectItem value="both">Both Sides</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="quantity">Quantity *</Label>
                            <Input
                              id="quantity"
                              type="number"
                              min="1"
                              placeholder="1"
                              {...form.register('quantity', { valueAsNumber: true })}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="leadTime">Lead Time *</Label>
                          <Select 
                            value={form.watch('leadTime')} 
                            onValueChange={(value) => form.setValue('leadTime', value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select lead time" />
                            </SelectTrigger>
                            <SelectContent>
                              {leadTimes.map(lt => (
                                <SelectItem key={lt.value} value={lt.value}>
                                  {lt.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </TabsContent>

                      <TabsContent value="specs" className="space-y-6">
                        <div className="space-y-6">
                          <div className="space-y-4">
                            <Label>Global Reduction: {form.watch('globalReduction') || 0}%</Label>
                            <Slider
                              value={[form.watch('globalReduction') || 0]}
                              onValueChange={(value) => form.setValue('globalReduction', value[0])}
                              max={30}
                              step={1}
                              className="w-full"
                            />
                            <p className="text-sm text-muted-foreground">
                              Reduces all aperture sizes by the specified percentage
                            </p>
                          </div>

                          <div className="space-y-4">
                            <Label>Fine Pitch Reduction: {form.watch('finePitchReduction') || 0}%</Label>
                            <Slider
                              value={[form.watch('finePitchReduction') || 0]}
                              onValueChange={(value) => form.setValue('finePitchReduction', value[0])}
                              max={30}
                              step={1}
                              className="w-full"
                            />
                            <p className="text-sm text-muted-foreground">
                              Additional reduction for fine pitch components (≤0.5mm)
                            </p>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="options" className="space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="electropolish"
                              checked={form.watch('electropolish')}
                              onCheckedChange={(checked) => form.setValue('electropolish', !!checked)}
                            />
                            <Label htmlFor="electropolish" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                              Electropolish finish for smoother paste release
                            </Label>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="fiducials"
                              checked={form.watch('fiducials')}
                              onCheckedChange={(checked) => form.setValue('fiducials', !!checked)}
                            />
                            <Label htmlFor="fiducials" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                              Add fiducial markers for alignment
                            </Label>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="notes">Additional Notes</Label>
                          <Textarea
                            id="notes"
                            placeholder="Any special requirements for your stencil..."
                            rows={4}
                            {...form.register('notes')}
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="files" className="space-y-6">
                        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                          <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                          <h3 className="text-lg font-medium text-foreground mb-2">Upload Paste Gerber Files</h3>
                          <p className="text-muted-foreground mb-4">
                            Upload your solder paste layer files
                          </p>
                          <Button variant="outline">
                            Choose Files
                          </Button>
                          <p className="text-xs text-muted-foreground mt-2">
                            Supported formats: .gbr, .zip, .rar (Max 25MB)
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
                    <Calculator className="h-5 w-5 text-purple-600" />
                    Price Estimate
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {estimatedPrice ? (
                    <>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-purple-600">
                          ₹{estimatedPrice.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Total for {form.watch('quantity') || 1} stencil{(form.watch('quantity') || 1) > 1 ? 's' : ''}
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Type:</span>
                          <span className="text-foreground capitalize">{form.watch('type')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Frame:</span>
                          <span className="text-foreground capitalize">{form.watch('frame')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Sides:</span>
                          <span className="text-foreground capitalize">{form.watch('sides')}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <Calculator className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                      <p className="text-muted-foreground">
                        Configure your stencil and get an instant quote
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
