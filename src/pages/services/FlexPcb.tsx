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
  FileText,
  CheckCircle,
  Layers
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

const flexSchema = z.object({
  projectName: z.string().min(2, 'Project name must be at least 2 characters'),
  flexType: z.enum(['flex', 'rigid-flex']).default('flex'),
  units: z.enum(['mm', 'in']).default('mm'),
  width: z.number().min(1, 'Width must be greater than 0'),
  height: z.number().min(1, 'Height must be greater than 0'),
  layers: z.number().min(1).max(16),
  polyimideThickness: z.number().min(0.025, 'Thickness must be at least 0.025mm'),
  bendRadius: z.number().min(0.1, 'Bend radius must be at least 0.1mm'),
  coverlay: z.string().min(1, 'Please select coverlay'),
  adhesive: z.enum(['adhesive', 'adhesiveless']).default('adhesive'),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  leadTime: z.string().min(1, 'Please select lead time'),
  notes: z.string().optional(),
});

type FlexForm = z.infer<typeof flexSchema>;

const coverlayOptions = ['Yellow', 'Black', 'Clear', 'White'];
const leadTimes = [
  { value: '48h', label: '48 Hours (Express)', multiplier: 2.5 },
  { value: '5d', label: '5 Days (Standard)', multiplier: 1 },
  { value: '7d', label: '7 Days (Economy)', multiplier: 0.8 },
  { value: '10d', label: '10 Days (Budget)', multiplier: 0.6 },
];

export function FlexPcb() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { toast } = useToast();
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<FlexForm>({
    resolver: zodResolver(flexSchema),
    defaultValues: {
      projectName: '',
      flexType: 'flex',
      units: 'mm',
      width: 50,
      height: 30,
      layers: 2,
      polyimideThickness: 0.05,
      bendRadius: 1,
      coverlay: '',
      adhesive: 'adhesive',
      quantity: 10,
      leadTime: '',
      notes: '',
    },
  });

  useEffect(() => {
    if (location.state?.prefillData) {
      const data = location.state.prefillData;
      if (data.width) form.setValue('width', parseFloat(data.width));
      if (data.height) form.setValue('height', parseFloat(data.height));
      if (data.layers) form.setValue('layers', parseInt(data.layers));
      if (data.quantity) form.setValue('quantity', parseInt(data.quantity));
      if (data.notes) form.setValue('notes', data.notes);
    }
  }, [location.state, form]);

  const calculatePrice = async () => {
    const formData = form.getValues();
    if (!formData.width || !formData.height || !formData.layers || !formData.quantity) return;

    setIsCalculating(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const area = formData.width * formData.height / 10000;
      const layerMultiplier = formData.layers <= 2 ? 1.5 : formData.layers * 0.8;
      const flexMultiplier = formData.flexType === 'rigid-flex' ? 1.8 : 1.2;
      const leadTimeMultiplier = leadTimes.find(lt => lt.value === formData.leadTime)?.multiplier || 1;
      
      const basePrice = area * layerMultiplier * flexMultiplier * 80;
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

  const onSubmit = async (data: FlexForm) => {
    try {
      addItem({
        serviceType: 'flex',
        name: data.projectName,
        quantity: data.quantity,
        unitPrice: estimatedPrice ? Math.round(estimatedPrice / data.quantity) : 0,
        totalPrice: estimatedPrice || 0,
        leadTime: leadTimes.find(lt => lt.value === data.leadTime)?.label || data.leadTime,
        payload: data,
      });

      toast({
        title: 'Added to Cart',
        description: 'Flex PCB quote has been added to your cart.',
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
      <section className="relative overflow-hidden bg-gradient-to-br from-green-500/5 via-background to-green-600/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-foreground">
              Flex <span className="text-green-600">PCB</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Flexible and rigid-flex PCBs for complex applications. 
              Perfect for wearables, medical devices, and space-constrained designs.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">Bendable Designs</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">Space-Saving</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">High Reliability</span>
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
                    <Layers className="h-5 w-5 text-green-600" />
                    Flex PCB Specifications
                  </CardTitle>
                  <CardDescription>
                    Configure your flexible PCB requirements
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <Tabs defaultValue="basic" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="basic">Basic</TabsTrigger>
                        <TabsTrigger value="specs">Specifications</TabsTrigger>
                        <TabsTrigger value="files">Files</TabsTrigger>
                      </TabsList>

                      <TabsContent value="basic" className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="projectName">Project Name *</Label>
                            <Input
                              id="projectName"
                              placeholder="My Flex PCB Project"
                              {...form.register('projectName')}
                            />
                            {form.formState.errors.projectName && (
                              <p className="text-sm text-destructive">
                                {form.formState.errors.projectName.message}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="flexType">Type *</Label>
                            <Select 
                              value={form.watch('flexType')} 
                              onValueChange={(value: 'flex' | 'rigid-flex') => form.setValue('flexType', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="flex">Flexible PCB</SelectItem>
                                <SelectItem value="rigid-flex">Rigid-Flex PCB</SelectItem>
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
                              placeholder="50"
                              {...form.register('width', { valueAsNumber: true })}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="height">Height (mm) *</Label>
                            <Input
                              id="height"
                              type="number"
                              step="0.1"
                              placeholder="30"
                              {...form.register('height', { valueAsNumber: true })}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="layers">Layers *</Label>
                            <Select 
                              value={form.watch('layers')?.toString()} 
                              onValueChange={(value) => form.setValue('layers', parseInt(value))}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {[1, 2, 4, 6, 8, 10, 12, 16].map(layer => (
                                  <SelectItem key={layer} value={layer.toString()}>
                                    {layer} Layer{layer > 1 ? 's' : ''}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="quantity">Quantity *</Label>
                            <Input
                              id="quantity"
                              type="number"
                              min="1"
                              placeholder="10"
                              {...form.register('quantity', { valueAsNumber: true })}
                            />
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
                        </div>
                      </TabsContent>

                      <TabsContent value="specs" className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="polyimideThickness">Polyimide Thickness (mm) *</Label>
                            <Select 
                              value={form.watch('polyimideThickness')?.toString()} 
                              onValueChange={(value) => form.setValue('polyimideThickness', parseFloat(value))}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select thickness" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="0.025">0.025mm</SelectItem>
                                <SelectItem value="0.05">0.05mm</SelectItem>
                                <SelectItem value="0.075">0.075mm</SelectItem>
                                <SelectItem value="0.1">0.1mm</SelectItem>
                                <SelectItem value="0.125">0.125mm</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="bendRadius">Bend Radius (mm) *</Label>
                            <Input
                              id="bendRadius"
                              type="number"
                              step="0.1"
                              placeholder="1.0"
                              {...form.register('bendRadius', { valueAsNumber: true })}
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="coverlay">Coverlay *</Label>
                            <Select 
                              value={form.watch('coverlay')} 
                              onValueChange={(value) => form.setValue('coverlay', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select coverlay" />
                              </SelectTrigger>
                              <SelectContent>
                                {coverlayOptions.map(option => (
                                  <SelectItem key={option} value={option}>
                                    {option}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="adhesive">Adhesive Type *</Label>
                            <Select 
                              value={form.watch('adhesive')} 
                              onValueChange={(value: 'adhesive' | 'adhesiveless') => form.setValue('adhesive', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="adhesive">Adhesive</SelectItem>
                                <SelectItem value="adhesiveless">Adhesiveless</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="notes">Additional Notes</Label>
                          <Textarea
                            id="notes"
                            placeholder="Any special requirements for your flex PCB..."
                            rows={4}
                            {...form.register('notes')}
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="files" className="space-y-6">
                        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                          <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                          <h3 className="text-lg font-medium text-foreground mb-2">Upload Design Files</h3>
                          <p className="text-muted-foreground mb-4">
                            Upload your flex PCB design files
                          </p>
                          <Button variant="outline">
                            Choose Files
                          </Button>
                          <p className="text-xs text-muted-foreground mt-2">
                            Supported formats: .zip, .rar, .7z (Max 50MB)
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
                    <Calculator className="h-5 w-5 text-green-600" />
                    Price Estimate
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {estimatedPrice ? (
                    <>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">
                          ₹{estimatedPrice.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Total for {form.watch('quantity')} pieces
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Unit Price:</span>
                          <span className="text-foreground">₹{Math.round(estimatedPrice / (form.watch('quantity') || 1)).toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Type:</span>
                          <span className="text-foreground capitalize">{form.watch('flexType')}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <Calculator className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                      <p className="text-muted-foreground">
                        Configure your flex PCB and get an instant quote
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