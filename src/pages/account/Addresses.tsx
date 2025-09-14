import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Plus, 
  Edit, 
  Trash2, 
  ArrowLeft,
  Home,
  Building
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { AddressSelector } from '@/components/maps/AddressSelector';
import { useToast } from '@/hooks/use-toast';

interface Address {
  id: string;
  name: string;
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  type: 'home' | 'office' | 'other';
  isDefault: boolean;
  gstin?: string;
  lat?: number;
  lng?: number;
}

const mockAddresses: Address[] = [
  {
    id: '1',
    name: 'John Doe',
    phone: '+91 9876543210',
    address1: '123 Tech Park',
    address2: 'Sector 62',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201301',
    country: 'India',
    type: 'office',
    isDefault: true,
    gstin: '09ABCDE1234F1Z5',
    lat: 28.6139,
    lng: 77.2090
  },
  {
    id: '2',
    name: 'John Doe',
    phone: '+91 9876543210',
    address1: '456 Residential Complex',
    address2: 'Apartment 4B',
    city: 'Gurgaon',
    state: 'Haryana',
    pincode: '122001',
    country: 'India',
    type: 'home',
    isDefault: false,
    lat: 28.4595,
    lng: 77.0266
  }
];

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal', 'Delhi'
];

export function Addresses() {
  const [addresses, setAddresses] = useState<Address[]>(mockAddresses);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [formData, setFormData] = useState<Partial<Address>>({
    type: 'home',
    country: 'India',
    isDefault: false
  });
  const { toast } = useToast();

  const handleAddressSelect = (addressData: any) => {
    setFormData(prev => ({
      ...prev,
      address1: addressData.address,
      city: addressData.city,
      state: addressData.state,
      pincode: addressData.pincode,
      country: addressData.country,
      lat: addressData.lat,
      lng: addressData.lng
    }));
  };

  const handleSaveAddress = () => {
    if (!formData.name || !formData.phone || !formData.address1 || !formData.city || !formData.state || !formData.pincode) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    const newAddress: Address = {
      id: editingAddress?.id || Date.now().toString(),
      name: formData.name!,
      phone: formData.phone!,
      address1: formData.address1!,
      address2: formData.address2,
      city: formData.city!,
      state: formData.state!,
      pincode: formData.pincode!,
      country: formData.country!,
      type: formData.type as 'home' | 'office' | 'other',
      isDefault: formData.isDefault!,
      gstin: formData.gstin,
      lat: formData.lat,
      lng: formData.lng
    };

    if (editingAddress) {
      setAddresses(prev => prev.map(addr => addr.id === editingAddress.id ? newAddress : addr));
      toast({
        title: 'Address Updated',
        description: 'Your address has been updated successfully.',
      });
    } else {
      // If this is set as default, remove default from others
      if (newAddress.isDefault) {
        setAddresses(prev => prev.map(addr => ({ ...addr, isDefault: false })));
      }
      setAddresses(prev => [...prev, newAddress]);
      toast({
        title: 'Address Added',
        description: 'Your new address has been added successfully.',
      });
    }

    setIsAddDialogOpen(false);
    setEditingAddress(null);
    setFormData({ type: 'home', country: 'India', isDefault: false });
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setFormData(address);
    setIsAddDialogOpen(true);
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses(prev => prev.filter(addr => addr.id !== id));
    toast({
      title: 'Address Deleted',
      description: 'The address has been removed from your account.',
    });
  };

  const handleSetDefault = (id: string) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
    toast({
      title: 'Default Address Updated',
      description: 'Your default address has been updated.',
    });
  };

  const getAddressTypeIcon = (type: string) => {
    switch (type) {
      case 'home': return <Home className="h-4 w-4" />;
      case 'office': return <Building className="h-4 w-4" />;
      default: return <MapPin className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex items-center space-x-4 mb-8">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/account" className="flex items-center space-x-2">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Account</span>
                </Link>
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">My Addresses</h1>
                <p className="text-muted-foreground">Manage your shipping and billing addresses</p>
              </div>
              
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={() => {
                    setEditingAddress(null);
                    setFormData({ type: 'home', country: 'India', isDefault: false });
                  }}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Address
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>
                      {editingAddress ? 'Edit Address' : 'Add New Address'}
                    </DialogTitle>
                  </DialogHeader>
                  
                  <div className="grid lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            value={formData.name || ''}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="John Doe"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            value={formData.phone || ''}
                            onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                            placeholder="+91 9876543210"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address1">Address Line 1 *</Label>
                        <Input
                          id="address1"
                          value={formData.address1 || ''}
                          onChange={(e) => setFormData(prev => ({ ...prev, address1: e.target.value }))}
                          placeholder="House/Flat/Office No., Building Name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address2">Address Line 2</Label>
                        <Input
                          id="address2"
                          value={formData.address2 || ''}
                          onChange={(e) => setFormData(prev => ({ ...prev, address2: e.target.value }))}
                          placeholder="Area, Landmark"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">City *</Label>
                          <Input
                            id="city"
                            value={formData.city || ''}
                            onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                            placeholder="Mumbai"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="pincode">PIN Code *</Label>
                          <Input
                            id="pincode"
                            value={formData.pincode || ''}
                            onChange={(e) => setFormData(prev => ({ ...prev, pincode: e.target.value }))}
                            placeholder="400001"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="state">State *</Label>
                        <Select 
                          value={formData.state || ''} 
                          onValueChange={(value) => setFormData(prev => ({ ...prev, state: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select state" />
                          </SelectTrigger>
                          <SelectContent>
                            {indianStates.map(state => (
                              <SelectItem key={state} value={state}>{state}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="type">Address Type</Label>
                          <Select 
                            value={formData.type || 'home'} 
                            onValueChange={(value: 'home' | 'office' | 'other') => setFormData(prev => ({ ...prev, type: value }))}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="home">Home</SelectItem>
                              <SelectItem value="office">Office</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="gstin">GSTIN (Optional)</Label>
                          <Input
                            id="gstin"
                            value={formData.gstin || ''}
                            onChange={(e) => setFormData(prev => ({ ...prev, gstin: e.target.value }))}
                            placeholder="09ABCDE1234F1Z5"
                          />
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="isDefault"
                          checked={formData.isDefault || false}
                          onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isDefault: !!checked }))}
                        />
                        <Label htmlFor="isDefault">Set as default address</Label>
                      </div>

                      <div className="flex gap-4 pt-4">
                        <Button onClick={handleSaveAddress} className="flex-1">
                          {editingAddress ? 'Update Address' : 'Save Address'}
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => {
                            setIsAddDialogOpen(false);
                            setEditingAddress(null);
                            setFormData({ type: 'home', country: 'India', isDefault: false });
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>

                    <div>
                      <AddressSelector 
                        onAddressSelect={handleAddressSelect}
                        initialAddress={formData.lat && formData.lng ? {
                          address: formData.address1 || '',
                          lat: formData.lat,
                          lng: formData.lng,
                          city: formData.city || '',
                          state: formData.state || '',
                          pincode: formData.pincode || '',
                          country: formData.country || 'India'
                        } : undefined}
                      />
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {addresses.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <MapPin className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No Addresses Added</h3>
                  <p className="text-muted-foreground mb-6">
                    Add your first address to make checkout faster and easier.
                  </p>
                  <Button onClick={() => setIsAddDialogOpen(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Address
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {addresses.map((address, index) => (
                  <motion.div
                    key={address.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="border-0 bg-card shadow-lg relative">
                      {address.isDefault && (
                        <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                          Default
                        </Badge>
                      )}
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-foreground">
                          {getAddressTypeIcon(address.type)}
                          {address.type.charAt(0).toUpperCase() + address.type.slice(1)}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <p className="font-medium text-foreground">{address.name}</p>
                          <p className="text-sm text-muted-foreground">{address.phone}</p>
                        </div>
                        
                        <div className="text-sm text-muted-foreground">
                          <p>{address.address1}</p>
                          {address.address2 && <p>{address.address2}</p>}
                          <p>{address.city}, {address.state} {address.pincode}</p>
                          <p>{address.country}</p>
                          {address.gstin && <p>GSTIN: {address.gstin}</p>}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t">
                          <div className="flex space-x-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleEditAddress(address)}
                            >
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </Button>
                            {!address.isDefault && (
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleSetDefault(address.id)}
                              >
                                Set Default
                              </Button>
                            )}
                          </div>
                          
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteAddress(address.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}