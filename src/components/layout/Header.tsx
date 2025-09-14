import { useState } from 'react';
import * as React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  X,
  ChevronDown,
  Cpu,
  Package,
  Grid3X3,
  Layers,
  PenTool
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/auth';
import { useCartStore } from '@/store/cart';
import { CommandPalette } from '@/components/search/CommandPalette';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

const services = [
  { 
    name: 'PCB Fabrication', 
    href: '/services/pcb-fabrication', 
    description: 'High-quality rigid PCBs',
    icon: Cpu
  },
  { 
    name: 'Flex PCB', 
    href: '/services/flex-pcb', 
    description: 'Flexible and rigid-flex boards',
    icon: Layers
  },
  { 
    name: 'Power Stencils', 
    href: '/services/power-stencils', 
    description: 'Precision solder paste stencils',
    icon: Grid3X3
  },
  { 
    name: 'Component Sourcing', 
    href: '/services/component-sourcing', 
    description: 'Global component procurement',
    icon: Package
  },
  { 
    name: 'PCB Layout', 
    href: '/services/pcb-layout', 
    description: 'Professional design services',
    icon: PenTool
  },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  
  const { user, isAuthenticated, logout } = useAuthStore();
  const { getItemCount, toggleCart } = useCartStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const itemCount = getItemCount();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-border/20 frosted-glass shadow-lg header-transition">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">C</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Caelorium
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link to="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              
              <div className="relative">
                <button 
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  onMouseEnter={() => setIsServicesOpen(true)}
                >
                  <span>Services</span>
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-80 rounded-lg border bg-popover p-4 shadow-lg z-50"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <div className="grid gap-3">
                      {services.map((service) => {
                        const IconComponent = service.icon;
                        return (
                          <Link
                            key={service.href}
                            to={service.href}
                            className="flex items-start space-x-3 rounded-lg p-3 hover:bg-accent transition-colors"
                            onClick={() => setIsServicesOpen(false)}
                          >
                            <IconComponent className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <div>
                              <div className="font-medium text-foreground">{service.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {service.description}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </div>
              
              <Link to="/contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              {!isAuthenticated ? (
                <div className="hidden md:flex items-center space-x-2">
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/auth/login">Login</Link>
                  </Button>
                  <Button size="sm" asChild>
                    <Link to="/auth/register">Sign Up</Link>
                  </Button>
                </div>
              ) : (
                <div className="relative group">
                  <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span className="hidden md:inline">{user?.name}</span>
                  </Button>
                  <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border bg-popover p-2 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                    <Link to="/account" className="block px-3 py-2 text-sm hover:bg-accent rounded text-foreground">
                      Account
                    </Link>
                    <Link to="/account/orders" className="block px-3 py-2 text-sm hover:bg-accent rounded text-foreground">
                      Orders
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-accent rounded text-foreground"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsCommandPaletteOpen(true)}
                className="hidden sm:flex"
              >
                <Search className="h-4 w-4 mr-2" />
                <span className="hidden md:inline">Search</span>
                <kbd className="hidden md:inline ml-2 pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium">
                  <span className="text-xs">{navigator.platform.toLowerCase().includes('mac') ? '⌘' : 'Ctrl+'}</span>K
                </kbd>
              </Button>

              <ThemeToggle />

              <Button
                variant="ghost"
                size="sm"
                onClick={toggleCart}
                className="relative"
              >
                <ShoppingCart className="h-4 w-4" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Button>

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t bg-background"
          >
            <div className="container mx-auto px-4 py-4 space-y-4 max-w-7xl">
              <Link 
                to="/about" 
                className="block px-3 py-2 text-sm hover:bg-accent rounded text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About Us
              </Link>
              
              <div className="space-y-2">
                <div className="font-medium text-sm text-muted-foreground px-3">Services</div>
                {services.map((service) => {
                  const IconComponent = service.icon;
                  return (
                    <Link
                      key={service.href}
                      to={service.href}
                      className="flex items-center space-x-3 px-3 py-2 text-sm hover:bg-accent rounded text-foreground"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <IconComponent className="h-4 w-4 text-primary" />
                      <span>{service.name}</span>
                    </Link>
                  );
                })}
              </div>
              
              <Link 
                to="/contact" 
                className="block px-3 py-2 text-sm hover:bg-accent rounded text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>

              {!isAuthenticated && (
                <div className="pt-4 border-t space-y-2">
                  <Button variant="ghost" size="sm" asChild className="w-full justify-start">
                    <Link to="/auth/login" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                  </Button>
                  <Button size="sm" asChild className="w-full">
                    <Link to="/auth/register" onClick={() => setIsMobileMenuOpen(false)}>Sign Up</Link>
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </header>

      <CommandPalette 
        open={isCommandPaletteOpen} 
        onOpenChange={setIsCommandPaletteOpen} 
      />
    </>
  );
}