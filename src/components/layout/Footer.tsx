import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Shield, Award, Truck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xs">C</span>
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Caelorium
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Professional PCB manufacturing and electronics services with global reach and uncompromising quality.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>contact@caelorium.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services/pcb-fabrication" className="text-muted-foreground hover:text-primary transition-colors">PCB Fabrication</Link></li>
              <li><Link to="/services/flex-pcb" className="text-muted-foreground hover:text-primary transition-colors">Flex PCB</Link></li>
              <li><Link to="/services/power-stencils" className="text-muted-foreground hover:text-primary transition-colors">Power Stencils</Link></li>
              <li><Link to="/services/component-sourcing" className="text-muted-foreground hover:text-primary transition-colors">Component Sourcing</Link></li>
              <li><Link to="/services/pcb-layout" className="text-muted-foreground hover:text-primary transition-colors">PCB Layout</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/quality" className="text-muted-foreground hover:text-primary transition-colors">Quality</Link></li>
              <li><Link to="/careers" className="text-muted-foreground hover:text-primary transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Certifications & Trust Badges */}
        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>ISO 9001:2015</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Award className="h-4 w-4" />
                <span>IPC-A-600</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Truck className="h-4 w-4" />
                <span>Global Shipping</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Caelorium. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}