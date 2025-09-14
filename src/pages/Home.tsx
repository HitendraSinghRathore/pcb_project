import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Calculator, 
  CheckCircle, 
  Star, 
  Users,
  Globe,
  Award,
  Zap,
  ChevronRight,
  Cpu,
  Package,
  Grid3X3,
  Layers,
  PenTool,
  Clock,
  Shield,
  TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';

const services = [
  {
    title: 'PCB Fabrication',
    description: 'High-quality rigid PCBs with industry-leading turnaround times',
    icon: Cpu,
    href: '/services/pcb-fabrication',
    features: ['1-32 layers', '24hr express', 'IPC standards'],
    color: 'from-blue-500 to-blue-600'
  },
  {
    title: 'Flex PCB',
    description: 'Flexible and rigid-flex boards for complex applications',
    icon: Layers,
    href: '/services/flex-pcb',
    features: ['Bendable designs', 'Space-saving', 'High reliability'],
    color: 'from-green-500 to-green-600'
  },
  {
    title: 'Power Stencils',
    description: 'Precision solder paste stencils for perfect assembly',
    icon: Grid3X3,
    href: '/services/power-stencils',
    features: ['Laser cut', 'Nano coating', 'Custom frames'],
    color: 'from-purple-500 to-purple-600'
  },
  {
    title: 'Component Sourcing',
    description: 'Global component procurement with authentic parts',
    icon: Package,
    href: '/services/component-sourcing',
    features: ['Verified suppliers', 'Competitive pricing', 'Quality assured'],
    color: 'from-orange-500 to-orange-600'
  },
  {
    title: 'PCB Layout',
    description: 'Professional design services from schematic to production',
    icon: PenTool,
    href: '/services/pcb-layout',
    features: ['Expert designers', 'DFM analysis', 'Fast delivery'],
    color: 'from-red-500 to-red-600'
  }
];

const testimonials = [
  {
    name: 'Sarah Chen',
    company: 'TechCorp Solutions',
    content: 'Outstanding quality and service. Caelorium delivered our complex 16-layer boards ahead of schedule.',
    rating: 5,
    avatar: 'SC'
  },
  {
    name: 'Michael Rodriguez',
    company: 'IoT Innovations',
    content: 'Their flex PCB expertise helped us create a revolutionary wearable device. Highly recommended!',
    rating: 5,
    avatar: 'MR'
  },
  {
    name: 'David Park',
    company: 'Automotive Systems',
    content: 'Reliable partner for automotive-grade PCBs. Consistent quality and excellent support.',
    rating: 5,
    avatar: 'DP'
  }
];

const stats = [
  { label: 'Projects Completed', value: '50,000+', icon: TrendingUp },
  { label: 'Countries Served', value: '80+', icon: Globe },
  { label: 'Average Rating', value: '4.9/5', icon: Star },
  { label: 'Response Time', value: '<2hrs', icon: Clock }
];

export function Home() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState('pcb');
  const [quoteData, setQuoteData] = useState({
    pcbName: '',
    requireAssembly: false,
    dispatchUnit: 'single' as 'single' | 'panel',
    orderQuantityUnit: 'pcb' as 'pcb' | 'panel',
    width: '',
    height: '',
    layers: '',
    quantity: '',
    material: '',
    thickness: '',
    notes: ''
  });

  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);

  const calculateEstimate = () => {
    const { width, height, layers, quantity } = quoteData;
    if (width && height && layers && quantity) {
      // Simple estimation formula (would be more complex in real app)
      const area = parseFloat(width) * parseFloat(height);
      const layerMultiplier = parseInt(layers) * 2.5;
      const basePrice = area * layerMultiplier * 0.1;
      const totalPrice = basePrice * parseInt(quantity);
      setEstimatedPrice(Math.round(totalPrice));
    }
  };

  const handleGetQuote = () => {
    const serviceRoutes = {
      pcb: '/services/pcb-fabrication',
      flex: '/services/flex-pcb',
      stencil: '/services/power-stencils',
      sourcing: '/services/component-sourcing',
      layout: '/services/pcb-layout'
    };
    
    // Navigate to service page with pre-filled data
    if (selectedService === 'pcb') {
      navigate(serviceRoutes.pcb, {
        state: { 
          prefillData: {
            pcbName: quoteData.pcbName,
            requireAssembly: quoteData.requireAssembly,
            dispatchUnit: quoteData.dispatchUnit,
            orderQuantityUnit: quoteData.orderQuantityUnit,
            boardSizeXmm: parseFloat(quoteData.width) || undefined,
            boardSizeYmm: parseFloat(quoteData.height) || undefined,
            layers: parseInt(quoteData.layers) || undefined,
            pcbQty: parseInt(quoteData.quantity) || undefined,
            material: quoteData.material || 'FR4',
            boardThicknessMm: parseFloat(quoteData.thickness) || 1.6,
            notes: quoteData.notes
          }
        }
      });
    } else {
      navigate(serviceRoutes[selectedService as keyof typeof serviceRoutes], {
        state: { prefillData: quoteData }
      });
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-foreground">
                  Professional PCB Manufacturing
                  <span className="text-primary block">Made Simple</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl">
                  From prototype to production, get high-quality PCBs with industry-leading turnaround times. 
                  Upload your files, configure specifications, and we'll handle the rest.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground btn-hover" asChild>
                  <Link to="/services/pcb-fabrication">
                    Get Started Now
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="btn-hover" asChild>
                  <Link 
                    to="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('services')?.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }}
                  >
                    View All Services
                  </Link>
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-sm font-medium text-foreground">24hr Express Available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-sm font-medium text-foreground">IPC Standards</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-6 shadow-lg border-0 bg-card">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Calculator className="h-5 w-5 text-primary" />
                    Quick Quote Request
                  </CardTitle>
                  <CardDescription>
                    Get an instant estimate and proceed to detailed quote
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-0 pb-0 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="service">Service Type</Label>
                    <Select value={selectedService} onValueChange={setSelectedService}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pcb">PCB Fabrication</SelectItem>
                        <SelectItem value="flex">Flex PCB</SelectItem>
                        <SelectItem value="stencil">Power Stencils</SelectItem>
                        <SelectItem value="sourcing">Component Sourcing</SelectItem>
                        <SelectItem value="layout">PCB Layout</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedService === 'pcb' && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="pcbName">PCB Name</Label>
                        <Input
                          id="pcbName"
                          placeholder="My PCB Project"
                          value={quoteData.pcbName}
                          onChange={(e) => setQuoteData(prev => ({ ...prev, pcbName: e.target.value }))}
                        />
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="requireAssembly"
                          checked={quoteData.requireAssembly}
                          onCheckedChange={(checked) => setQuoteData(prev => ({ ...prev, requireAssembly: !!checked }))}
                        />
                        <Label htmlFor="requireAssembly" className="text-sm">Require Assembly</Label>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="dispatchUnit">Dispatch Unit</Label>
                          <Select 
                            value={quoteData.dispatchUnit} 
                            onValueChange={(value: 'single' | 'panel') => setQuoteData(prev => ({ ...prev, dispatchUnit: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="single">Single</SelectItem>
                              <SelectItem value="panel">Panel</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="orderQuantityUnit">Order Unit</Label>
                          <Select 
                            value={quoteData.orderQuantityUnit} 
                            onValueChange={(value: 'pcb' | 'panel') => setQuoteData(prev => ({ ...prev, orderQuantityUnit: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pcb">PCB</SelectItem>
                              <SelectItem value="panel">Panel</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </>
                  )}
                  {(selectedService === 'pcb' || selectedService === 'flex') && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="width">Width (mm)</Label>
                          <Input
                            id="width"
                            type="number"
                            placeholder="100"
                            value={quoteData.width}
                            onChange={(e) => setQuoteData(prev => ({ ...prev, width: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="height">Height (mm)</Label>
                          <Input
                            id="height"
                            type="number"
                            placeholder="80"
                            value={quoteData.height}
                            onChange={(e) => setQuoteData(prev => ({ ...prev, height: e.target.value }))}
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="layers">Layers</Label>
                        <Select value={quoteData.layers} onValueChange={(value) => setQuoteData(prev => ({ ...prev, layers: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select layers" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="2">2 Layers</SelectItem>
                            <SelectItem value="4">4 Layers</SelectItem>
                            <SelectItem value="6">6 Layers</SelectItem>
                            <SelectItem value="8">8 Layers</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input
                          id="quantity"
                          type="number"
                          placeholder="10"
                          value={quoteData.quantity}
                          onChange={(e) => setQuoteData(prev => ({ ...prev, quantity: e.target.value }))}
                        />
                      </div>

                      {selectedService === 'pcb' && (
                        <>
                          <div className="space-y-2">
                            <Label htmlFor="material">Material</Label>
                            <Select value={quoteData.material} onValueChange={(value) => setQuoteData(prev => ({ ...prev, material: value }))}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select material" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="FR4">FR4</SelectItem>
                                <SelectItem value="MCPCB">MCPCB</SelectItem>
                                <SelectItem value="RO4350B">RO4350B</SelectItem>
                                <SelectItem value="RO4003C">RO4003C</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="thickness">Thickness (mm)</Label>
                            <Select value={quoteData.thickness} onValueChange={(value) => setQuoteData(prev => ({ ...prev, thickness: value }))}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select thickness" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="0.8">0.8mm</SelectItem>
                                <SelectItem value="1.0">1.0mm</SelectItem>
                                <SelectItem value="1.2">1.2mm</SelectItem>
                                <SelectItem value="1.6">1.6mm</SelectItem>
                                <SelectItem value="2.0">2.0mm</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </>
                      )}
                    </>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      placeholder="Any specific requirements..."
                      value={quoteData.notes}
                      onChange={(e) => setQuoteData(prev => ({ ...prev, notes: e.target.value }))}
                      rows={3}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <Button onClick={calculateEstimate} variant="outline" className="w-full">
                      Calculate Estimate
                    </Button>
                    <Button onClick={handleGetQuote} className="w-full">
                      Get Quote
                    </Button>
                  </div>
                  
                  {estimatedPrice && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-primary/10 rounded-lg p-4 text-center"
                    >
                      <div className="text-2xl font-bold text-primary">
                        ₹{estimatedPrice.toLocaleString()}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Estimated price (excluding taxes)
                      </div>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Complete electronics manufacturing solutions under one roof
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group cursor-pointer border-0 bg-card">
                    <Link to={service.href}>
                      <CardHeader>
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${service.color} flex items-center justify-center mb-4`}>
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="group-hover:text-primary transition-colors text-foreground">
                          {service.title}
                        </CardTitle>
                        <CardDescription>{service.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 mb-4">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center space-x-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex items-center text-primary font-medium text-sm group-hover:text-primary/80">
                          Learn more
                          <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </CardContent>
                    </Link>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <IconComponent className="h-8 w-8 mx-auto mb-2 text-primary-foreground/80" />
                  <div className="text-3xl lg:text-4xl font-bold mb-2">
                    {stat.value}
                  </div>
                  <div className="text-primary-foreground/80">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Why Choose Caelorium?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Industry-leading quality, speed, and service that you can trust
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="h-8 w-8" />,
                title: 'Lightning Fast',
                description: '24-hour express service available with real-time production tracking'
              },
              {
                icon: <Award className="h-8 w-8" />,
                title: 'Certified Quality',
                description: 'ISO 9001:2015 certified with IPC standards compliance'
              },
              {
                icon: <Globe className="h-8 w-8" />,
                title: 'Global Reach',
                description: 'Serving 80+ countries with local support and international shipping'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center space-y-4"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full text-primary">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">What Our Customers Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of satisfied customers worldwide
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-0 bg-card">
                  <CardContent className="pt-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">{testimonial.avatar}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8 max-w-3xl mx-auto"
          >
            <h2 className="text-3xl lg:text-4xl font-bold">
              Ready to Get Started?
            </h2>
            <p className="text-xl opacity-90">
              Upload your files today and get an instant quote. Join thousands of engineers who trust Caelorium.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="btn-hover" asChild>
                <Link to="/services/pcb-fabrication">
                  Start Your Project
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary hover:bg-primary-foreground hover:text-primary btn-hover" asChild>
                <Link to="/contact">
                  Talk to Expert
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}