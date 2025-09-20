import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  Smartphone, 
  Building, 
  Shield,
  ArrowLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/store/cart';
import { useAuthStore } from '@/store/auth';
import { useToast } from '@/hooks/use-toast';
// import { razorpayService, RazorpayResponse } from '@/lib/razorpay';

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
    country: 'India'
  }
];

export function Checkout() {
  const navigate = useNavigate();
  const { items, getTotal } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const { toast } = useToast();
  
  const [selectedAddress, setSelectedAddress] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('');
  const [orderNotes, setOrderNotes] = useState('');

  const subtotal = getTotal();
  const tax = Math.round(subtotal * 0.18); // 18% GST
  const shipping = subtotal > 5000 ? 0 : 200; // Free shipping above ₹5000
  const total = subtotal + tax + shipping;

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth/login');
      return;
    }

    if (items.length === 0) {
      navigate('/cart');
      return;
    }

    // Set default address if available
    if (mockAddresses.length > 0) {
      setSelectedAddress(mockAddresses[0].id);
    }
  }, [isAuthenticated, items.length, navigate]);

  const handleRazorpayPayment = async () => {
    if (!selectedAddress) {
      toast({
        title: 'Address Required',
        description: 'Please select a delivery address.',
        variant: 'destructive',
      });
      return;
    }

    // Razorpay integration temporarily disabled
    toast({
      title: 'Payment Service Unavailable',
      description: 'Payment processing is temporarily disabled. This is a demo version.',
      variant: 'destructive',
    });

    // For demo purposes, simulate successful order placement
    // setIsProcessing(true);
    // setTimeout(() => {
    //   clearCart();
    //   toast({
    //     title: 'Demo Order Placed!',
    //     description: 'This is a demo. No actual payment was processed.',
    //   });
    //   navigate('/payment-success', {
    //     state: {
    //       paymentId: 'demo_payment_' + Date.now(),
    //       orderId: 'demo_order_' + Date.now(),
    //       amount: total,
    //     },
    //   });
    //   setIsProcessing(false);
    // }, 2000);
  };

  // Original Razorpay payment function (commented out)
  /*
  const handleRazorpayPayment = async () => {
    if (!selectedAddress) {
      toast({
        title: 'Address Required',
        description: 'Please select a delivery address.',
        variant: 'destructive',
      });
      return;
    }

    setIsProcessing(true);

    try {
      // Create Razorpay order
      const order = await razorpayService.createOrder(total);
      
      // Open Razorpay checkout
      const response: RazorpayResponse = await razorpayService.openCheckout({
        amount: total * 100, // Convert to paise
        currency: 'INR',
        name: 'Caelorium',
        description: `PCB Manufacturing Services - ${items.length} item(s)`,
        order_id: order.id,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: mockAddresses.find(a => a.id === selectedAddress)?.phone || '',
        },
        notes: {
          order_notes: orderNotes,
          user_id: user?.id || '',
        },
        theme: {
          color: '#8B5CF6',
        },
      });

      // Verify payment
      const isVerified = await razorpayService.verifyPayment(
        response.razorpay_payment_id,
        response.razorpay_order_id,
        response.razorpay_signature
      );

      if (isVerified) {
        // Clear cart and redirect to success
        clearCart();
        toast({
          title: 'Payment Successful!',
          description: 'Your order has been placed successfully.',
        });
        navigate('/payment-success', {
          state: {
            paymentId: response.razorpay_payment_id,
            orderId: response.razorpay_order_id,
            amount: total,
          },
        });
      } else {
        throw new Error('Payment verification failed');
      }
    } catch (error: any) {
      console.error('Payment error:', error);
      toast({
        title: 'Payment Failed',
        description: error.message || 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
    }
  };
  */

  const selectedAddressData = mockAddresses.find(a => a.id === selectedAddress);

  if (!isAuthenticated || items.length === 0) {
    return null;
  }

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
              <Button variant="ghost" size="sm" onClick={() => navigate('/cart')}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Cart
              </Button>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Delivery Address */}
                <Card className="border-0 bg-card shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-foreground">Delivery Address</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Select value={selectedAddress} onValueChange={setSelectedAddress}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select delivery address" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockAddresses.map((address) => (
                          <SelectItem key={address.id} value={address.id}>
                            {address.name} - {address.city}, {address.state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {selectedAddressData && (
                      <div className="p-4 bg-muted/30 rounded-lg">
                        <div className="font-medium text-foreground">{selectedAddressData.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {selectedAddressData.phone}
                        </div>
                        <div className="text-sm text-muted-foreground mt-2">
                          {selectedAddressData.address1}
                          {selectedAddressData.address2 && `, ${selectedAddressData.address2}`}
                          <br />
                          {selectedAddressData.city}, {selectedAddressData.state} {selectedAddressData.pincode}
                          <br />
                          {selectedAddressData.country}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card className="border-0 bg-card shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-foreground">Payment Method</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4">
                      <div 
                        className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                          paymentMethod === 'razorpay' ? 'border-primary bg-primary/5' : 'border-border'
                        }`}
                        onClick={() => setPaymentMethod('razorpay')}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="flex space-x-2">
                            <CreditCard className="h-5 w-5 text-primary" />
                            <Smartphone className="h-5 w-5 text-primary" />
                            <Building className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <div className="font-medium text-foreground">Cards, UPI, Wallets & More</div>
                            <div className="text-sm text-muted-foreground">
                              Pay securely with Razorpay - Credit/Debit Cards, UPI, Net Banking, Wallets
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Shield className="h-4 w-4" />
                      <span>Your payment information is secure and encrypted</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Order Notes */}
                <Card className="border-0 bg-card shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-foreground">Order Notes (Optional)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Label htmlFor="orderNotes">Special instructions for your order</Label>
                    <textarea
                      id="orderNotes"
                      className="w-full mt-2 p-3 border rounded-lg resize-none"
                      rows={3}
                      placeholder="Any special requirements or notes for your order..."
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div>
                <Card className="border-0 bg-card shadow-lg sticky top-4">
                  <CardHeader>
                    <CardTitle className="text-foreground">Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <div className="flex-1">
                            <div className="font-medium text-foreground">{item.name}</div>
                            <div className="text-muted-foreground">
                              Qty: {item.quantity} × ₹{item.unitPrice.toLocaleString()}
                            </div>
                          </div>
                          <div className="font-medium text-foreground">
                            ₹{item.totalPrice.toLocaleString()}
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal:</span>
                        <span className="text-foreground">₹{subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">GST (18%):</span>
                        <span className="text-foreground">₹{tax.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Shipping:</span>
                        <span className="text-foreground">
                          {shipping === 0 ? 'Free' : `₹${shipping.toLocaleString()}`}
                        </span>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex justify-between text-lg font-semibold">
                      <span className="text-foreground">Total:</span>
                      <span className="text-foreground">₹{total.toLocaleString()}</span>
                    </div>

                    <Button
                      onClick={handleRazorpayPayment}
                      disabled={!selectedAddress || !paymentMethod}
                      className="w-full"
                      size="lg"
                    >
                      <Shield className="mr-2 h-4 w-4" />
                      Pay ₹{total.toLocaleString()}
                    </Button>

                    <div className="text-xs text-muted-foreground text-center">
                      By placing this order, you agree to our Terms & Conditions
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
