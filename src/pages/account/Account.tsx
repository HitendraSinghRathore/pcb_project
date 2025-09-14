import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  User, 
  MapPin, 
  Package, 
  CreditCard, 
  FileText, 
  Settings,
  ChevronRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/store/auth';

const accountSections = [
  {
    title: 'Profile',
    description: 'Manage your personal information',
    icon: User,
    href: '/account/profile',
    color: 'from-blue-500 to-blue-600'
  },
  {
    title: 'Addresses',
    description: 'Manage shipping and billing addresses',
    icon: MapPin,
    href: '/account/addresses',
    color: 'from-green-500 to-green-600'
  },
  {
    title: 'Orders',
    description: 'View and track your orders',
    icon: Package,
    href: '/account/orders',
    color: 'from-purple-500 to-purple-600'
  },
  {
    title: 'Transactions',
    description: 'View payment history and invoices',
    icon: CreditCard,
    href: '/account/transactions',
    color: 'from-orange-500 to-orange-600'
  }
];

export function Account() {
  const { user } = useAuthStore();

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
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold text-foreground">My Account</h1>
              <p className="text-xl text-muted-foreground">
                Welcome back, {user?.name}! Manage your account and preferences.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {accountSections.map((section, index) => {
                const IconComponent = section.icon;
                return (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Link to={section.href}>
                      <Card className="h-full hover:shadow-lg transition-all duration-300 group cursor-pointer border-0 bg-card">
                        <CardHeader className="text-center">
                          <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${section.color} flex items-center justify-center mx-auto mb-4`}>
                            <IconComponent className="h-8 w-8 text-white" />
                          </div>
                          <CardTitle className="group-hover:text-primary transition-colors text-foreground">
                            {section.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                          <p className="text-muted-foreground mb-4">{section.description}</p>
                          <div className="flex items-center justify-center text-primary font-medium text-sm group-hover:text-primary/80">
                            Manage
                            <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <Card className="border-0 bg-card shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">12</div>
                  <div className="text-muted-foreground">Total Orders</div>
                </CardContent>
              </Card>
              
              <Card className="border-0 bg-card shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">₹45,230</div>
                  <div className="text-muted-foreground">Total Spent</div>
                </CardContent>
              </Card>
              
              <Card className="border-0 bg-card shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">3</div>
                  <div className="text-muted-foreground">Active Projects</div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}