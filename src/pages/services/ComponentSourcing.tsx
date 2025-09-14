import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { 
  Upload, 
  Calculator, 
  ShoppingCart, 
  Package,
  CheckCircle,
  FileText,
  Download,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCartStore } from '@/store/cart';
import { useToast } from '@/hooks/use-toast';

const sourcingSchema = z.object({
  projectName: z.string().min(2, 'Project name must be at least 2 characters'),
  allowAlternates: z.boolean().default(true),
  rohs: z.boolean().default(true),
  lifecycle: z.enum(['Active', 'NRND', 'Any']).default('Active'),
  stockRegion: z.enum(['India', 'Global', 'Any']).default('India'),
  consolidate: z.boolean().default(true),
  splitShipments: z.boolean().default(false),
  budgetInr: z.number().optional(),
  notes: z.string().optional(),
});

type SourcingForm = z.infer<typeof sourcingSchema>;

interface BomItem {
  designator: string;
  quantity: number;
  mpn?: string;
  manufacturer?: string;
  description?: string;
  package?: string;
  notes?: string;
  unitPrice?: number;
  availability?: number;
  leadTime?: string;
}

const mockBomData: BomItem[] = [
  {
    designator: 'R1, R2, R3',
    quantity: 3,
    mpn: 'RC0603FR-0710KL',
    manufacturer: 'Yageo',
    description: '10K Ohm Resistor 1% 1/10W',
    package: '0603',
    unitPrice: 0.05,
    availability: 50000,
    leadTime: '2 weeks'
  },
  {
    designator: 'C1, C2',
    quantity: 2,
    mpn: 'GRM188R71H104KA93D',
    manufacturer: 'Murata',
    description: '100nF Ceramic Capacitor 50V',
    package: '0603',
    unitPrice: 0.08,
    availability: 25000,
    leadTime: '1 week'
  },
  {
    designator: 'U1',
    quantity: 1,
    mpn: 'STM32F103C8T6',
    manufacturer: 'STMicroelectronics',
    description: '32-bit ARM Cortex-M3 MCU',
    package: 'LQFP-48',
    unitPrice: 2.50,
    availability: 1000,
    leadTime: '4 weeks'
  }
];

export function ComponentSourcing() {
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { toast } = useToast();
  const [bomData, setBomData] = useState<BomItem[]>([]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [totalEstimate, setTotalEstimate] = useState<number | null>(null);

  const form = useForm<SourcingForm>({
    resolver: zodResolver(sourcingSchema),
    defaultValues: {
      projectName: '',
      allowAlternates: true,
      rohs: true,
      lifecycle: 'Active',
      stockRegion: 'India',
      consolidate: true,
      splitShipments: false,
      notes: '',
    },
  });

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setIsProcessing(true);
      
      // Simulate file processing
      setTimeout(() => {
        setBomData(mockBomData);
        setIsProcessing(false);
        calculateTotal(mockBomData);
        toast({
          title: 'BOM Uploaded Successfully',
          description: `Processed ${mockBomData.length} components from ${file.name}`,
        });
      }, 2000);
    }
  }, [toast]);

  const calculateTotal = (items: BomItem[]) => {
    const total = items.reduce((sum, item) => {
      return sum + (item.quantity * (item.unitPrice || 0));
    }, 0);
    setTotalEstimate(total);
  };

  const onSubmit = async (data: SourcingForm) => {
    if (bomData.length === 0) {
      toast({
        title: 'No BOM Data',
        description: 'Please upload a BOM file first.',
        variant: 'destructive',
      });
      return;
    }

    try {
      addItem({
        serviceType: 'sourcing',
        name: data.projectName,
        quantity: bomData.reduce((sum, item) => sum + item.quantity, 0),
        unitPrice: totalEstimate || 0,
        totalPrice: totalEstimate || 0,
        leadTime: '2-4 weeks',
        payload: { ...data, bomData },
      });

      toast({
        title: 'Added to Cart',
        description: 'Component sourcing quote has been added to your cart.',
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
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-500/5 via-background to-orange-600/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-foreground">
              Component <span className="text-orange-600">Sourcing</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Global component procurement with authentic parts. 
              Upload your BOM and get competitive pricing from verified suppliers.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">Verified Suppliers</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">Competitive Pricing</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="text-sm font-medium text-foreground">Quality Assured</span>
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
                    <Package className="h-5 w-5 text-orange-600" />
                    Component Sourcing
                  </CardTitle>
                  <CardDescription>
                    Upload your BOM and configure sourcing preferences
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <Tabs defaultValue="upload" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="upload">Upload BOM</TabsTrigger>
                        <TabsTrigger value="constraints">Constraints</TabsTrigger>
                        <TabsTrigger value="results">Results</TabsTrigger>
                      </TabsList>

                      <TabsContent value="upload" className="space-y-6">
                        <div className="space-y-2">
                          <Label htmlFor="projectName">Project Name *</Label>
                          <Input
                            id="projectName"
                            placeholder="My Component Project"
                            {...form.register('projectName')}
                          />
                          {form.formState.errors.projectName && (
                            <p className="text-sm text-destructive">
                              {form.formState.errors.projectName.message}
                            </p>
                          )}
                        </div>

                        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                          <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                          <h3 className="text-lg font-medium text-foreground mb-2">Upload BOM File</h3>
                          <p className="text-muted-foreground mb-4">
                            Upload your Bill of Materials (CSV, Excel, or text format)
                          </p>
                          <input
                            type="file"
                            accept=".csv,.xlsx,.xls,.txt"
                            onChange={handleFileUpload}
                            className="hidden"
                            id="bom-upload"
                          />
                          <Button variant="outline" asChild>
                            <label htmlFor="bom-upload" className="cursor-pointer">
                              Choose File
                            </label>
                          </Button>
                          <p className="text-xs text-muted-foreground mt-2">
                            Supported formats: CSV, Excel (.xlsx, .xls), TXT (Max 10MB)
                          </p>
                          {uploadedFile && (
                            <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                              <p className="text-sm text-green-700 dark:text-green-300">
                                ✓ Uploaded: {uploadedFile.name}
                              </p>
                            </div>
                          )}
                        </div>

                        {isProcessing && (
                          <div className="text-center py-4">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                            <p className="text-sm text-muted-foreground mt-2">Processing BOM...</p>
                          </div>
                        )}
                      </TabsContent>

                      <TabsContent value="constraints" className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="lifecycle">Component Lifecycle</Label>
                            <Select 
                              value={form.watch('lifecycle')} 
                              onValueChange={(value: 'Active' | 'NRND' | 'Any') => form.setValue('lifecycle', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Active">Active Only</SelectItem>
                                <SelectItem value="NRND">Include NRND</SelectItem>
                                <SelectItem value="Any">Any Status</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="stockRegion">Stock Region</Label>
                            <Select 
                              value={form.watch('stockRegion')} 
                              onValueChange={(value: 'India' | 'Global' | 'Any') => form.setValue('stockRegion', value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="India">India</SelectItem>
                                <SelectItem value="Global">Global</SelectItem>
                                <SelectItem value="Any">Any Region</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="allowAlternates"
                              checked={form.watch('allowAlternates')}
                              onCheckedChange={(checked) => form.setValue('allowAlternates', !!checked)}
                            />
                            <Label htmlFor="allowAlternates">Allow alternate components</Label>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="rohs"
                              checked={form.watch('rohs')}
                              onCheckedChange={(checked) => form.setValue('rohs', !!checked)}
                            />
                            <Label htmlFor="rohs">RoHS compliant only</Label>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="consolidate"
                              checked={form.watch('consolidate')}
                              onCheckedChange={(checked) => form.setValue('consolidate', !!checked)}
                            />
                            <Label htmlFor="consolidate">Consolidate from fewer suppliers</Label>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="budgetInr">Budget (INR) - Optional</Label>
                          <Input
                            id="budgetInr"
                            type="number"
                            placeholder="50000"
                            {...form.register('budgetInr', { valueAsNumber: true })}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="notes">Additional Requirements</Label>
                          <Textarea
                            id="notes"
                            placeholder="Any specific requirements or preferences..."
                            rows={4}
                            {...form.register('notes')}
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="results" className="space-y-6">
                        {bomData.length > 0 ? (
                          <>
                            <div className="flex items-center justify-between">
                              <h3 className="text-lg font-semibold text-foreground">BOM Analysis Results</h3>
                              <Button variant="outline" size="sm">
                                <Download className="mr-2 h-4 w-4" />
                                Export Results
                              </Button>
                            </div>
                            
                            <div className="rounded-lg border overflow-hidden">
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead>Designator</TableHead>
                                    <TableHead>Qty</TableHead>
                                    <TableHead>MPN</TableHead>
                                    <TableHead>Manufacturer</TableHead>
                                    <TableHead>Unit Price</TableHead>
                                    <TableHead>Availability</TableHead>
                                    <TableHead>Lead Time</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {bomData.map((item, index) => (
                                    <TableRow key={index}>
                                      <TableCell className="font-medium">{item.designator}</TableCell>
                                      <TableCell>{item.quantity}</TableCell>
                                      <TableCell>{item.mpn}</TableCell>
                                      <TableCell>{item.manufacturer}</TableCell>
                                      <TableCell>₹{item.unitPrice?.toFixed(2)}</TableCell>
                                      <TableCell>{item.availability?.toLocaleString()}</TableCell>
                                      <TableCell>{item.leadTime}</TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </>
                        ) : (
                          <div className="text-center py-12">
                            <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
                            <p className="text-lg font-medium text-foreground mb-2">No BOM Data</p>
                            <p className="text-muted-foreground">
                              Upload a BOM file to see component analysis and pricing
                            </p>
                          </div>
                        )}
                      </TabsContent>
                    </Tabs>

                    <div className="flex gap-4">
                      <Button 
                        type="submit" 
                        disabled={bomData.length === 0}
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
                    <Calculator className="h-5 w-5 text-orange-600" />
                    Cost Estimate
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {totalEstimate ? (
                    <>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-orange-600">
                          ₹{totalEstimate.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Total for {bomData.reduce((sum, item) => sum + item.quantity, 0)} components
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Unique Parts:</span>
                          <span className="text-foreground">{bomData.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Total Quantity:</span>
                          <span className="text-foreground">{bomData.reduce((sum, item) => sum + item.quantity, 0)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Lead Time:</span>
                          <span className="text-foreground">2-4 weeks</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                      <p className="text-muted-foreground">
                        Upload your BOM to get component pricing and availability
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