import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Terms() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex items-center space-x-4 mb-8">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/" className="flex items-center space-x-2">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Home</span>
                </Link>
              </Button>
            </div>

            <div className="space-y-6">
              <h1 className="text-4xl font-bold text-foreground">Terms and Conditions</h1>
              <p className="text-muted-foreground">Last updated: January 2025</p>
            </div>

            <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground">
                  By accessing and using Caelorium's services, you accept and agree to be bound by the terms 
                  and provision of this agreement. If you do not agree to abide by the above, please do not 
                  use this service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">2. Services</h2>
                <p className="text-muted-foreground mb-4">
                  Caelorium provides PCB manufacturing services including but not limited to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  <li>PCB Fabrication (Rigid and Flex)</li>
                  <li>Power Stencils Manufacturing</li>
                  <li>Component Sourcing</li>
                  <li>PCB Layout Design Services</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">3. Pricing and Payment</h2>
                <p className="text-muted-foreground">
                  All prices are quoted in Indian Rupees (INR) unless otherwise specified. Payment terms 
                  are net 30 days from invoice date for established accounts. New customers may be required 
                  to pay in advance or provide credit references.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">4. Quality and Specifications</h2>
                <p className="text-muted-foreground">
                  All PCBs are manufactured to IPC standards. Customers are responsible for providing 
                  accurate specifications and design files. Caelorium will perform a design review 
                  but final responsibility for design accuracy remains with the customer.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">5. Delivery and Lead Times</h2>
                <p className="text-muted-foreground">
                  Lead times are estimates and may vary based on order complexity and current production 
                  schedule. Express services are available for urgent orders at additional cost.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">6. Limitation of Liability</h2>
                <p className="text-muted-foreground">
                  Caelorium's liability is limited to the cost of the products supplied. We are not 
                  liable for any indirect, special, or consequential damages arising from the use of 
                  our products or services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">7. Contact Information</h2>
                <p className="text-muted-foreground">
                  For questions about these terms, please contact us at:
                  <br />
                  Email: legal@caelorium.com
                  <br />
                  Phone: +1 (555) 123-4567
                </p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}