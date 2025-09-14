import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Download, ArrowRight, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function PaymentSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { paymentId, orderId, amount } = location.state || {};

  useEffect(() => {
    // If no payment data, redirect to home
    if (!paymentId || !orderId) {
      navigate('/');
    }
  }, [paymentId, orderId, navigate]);

  if (!paymentId || !orderId) {
    return null;
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8"
          >
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
            </motion.div>

            {/* Success Message */}
            <div className="space-y-4">
              <h1 className="text-4xl font-bold text-foreground">Payment Successful!</h1>
              <p className="text-xl text-muted-foreground">
                Thank you for your order. Your payment has been processed successfully.
              </p>
            </div>

            {/* Payment Details */}
            <Card className="border-0 bg-card shadow-lg max-w-md mx-auto">
              <CardHeader>
                <CardTitle className="text-foreground">Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment ID:</span>
                    <span className="text-foreground font-mono">{paymentId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Order ID:</span>
                    <span className="text-foreground font-mono">{orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount Paid:</span>
                    <span className="text-foreground font-semibold">₹{amount?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment Date:</span>
                    <span className="text-foreground">{new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <div className="space-y-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">What happens next?</h3>
                <ul className="text-left text-muted-foreground space-y-2">
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>You'll receive an order confirmation email shortly</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Our team will review your files and specifications</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Production will begin once files are approved</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>You'll receive tracking information when shipped</span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild>
                  <Link to="/account/orders">
                    View Order Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/">
                    <Home className="mr-2 h-4 w-4" />
                    Back to Home
                  </Link>
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download Receipt
                </Button>
              </div>
            </div>

            {/* Support Contact */}
            <div className="text-center text-sm text-muted-foreground">
              <p>
                Need help? Contact our support team at{' '}
                <a href="mailto:support@caelorium.com" className="text-primary hover:underline">
                  support@caelorium.com
                </a>{' '}
                or call{' '}
                <a href="tel:+915551234567" className="text-primary hover:underline">
                  +91 555 123 4567
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}