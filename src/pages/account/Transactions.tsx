import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  CreditCard, 
  Download, 
  ArrowLeft,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  Receipt
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface Transaction {
  id: string;
  transactionId: string;
  orderId: string;
  date: string;
  amount: number;
  status: 'success' | 'failed' | 'pending';
  method: string;
  description: string;
  invoiceUrl?: string;
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    transactionId: 'TXN-2024-001',
    orderId: 'ORD-2024-001',
    date: '2024-01-15',
    amount: 3300,
    status: 'success',
    method: 'Credit Card',
    description: 'PCB Fabrication + Power Stencil',
    invoiceUrl: '/invoices/inv-001.pdf'
  },
  {
    id: '2',
    transactionId: 'TXN-2024-002',
    orderId: 'ORD-2024-002',
    date: '2024-01-20',
    amount: 4200,
    status: 'success',
    method: 'UPI',
    description: 'Flex PCB Design',
    invoiceUrl: '/invoices/inv-002.pdf'
  },
  {
    id: '3',
    transactionId: 'TXN-2024-003',
    orderId: 'ORD-2024-003',
    date: '2024-01-22',
    amount: 15000,
    status: 'pending',
    method: 'Bank Transfer',
    description: 'Component Sourcing'
  },
  {
    id: '4',
    transactionId: 'TXN-2024-004',
    orderId: 'ORD-2024-004',
    date: '2024-01-18',
    amount: 2500,
    status: 'failed',
    method: 'Credit Card',
    description: 'PCB Layout Service'
  }
];

const statusConfig = {
  success: { color: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300', icon: CheckCircle },
  failed: { color: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300', icon: XCircle },
  pending: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300', icon: Clock }
};

export function Transactions() {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [filteredTransactions, setFilteredTransactions] = useState(mockTransactions);

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status);
    if (status === 'all') {
      setFilteredTransactions(mockTransactions);
    } else {
      setFilteredTransactions(mockTransactions.filter(txn => txn.status === status));
    }
  };

  const getTotalAmount = () => {
    return filteredTransactions
      .filter(txn => txn.status === 'success')
      .reduce((sum, txn) => sum + txn.amount, 0);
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
                <h1 className="text-3xl font-bold text-foreground">Transaction History</h1>
                <p className="text-muted-foreground">View your payment history and download invoices</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Select value={statusFilter} onValueChange={handleStatusFilter}>
                  <SelectTrigger className="w-40">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Transactions</SelectItem>
                    <SelectItem value="success">Successful</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="border-0 bg-card shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-green-600 mb-2">
                    ₹{getTotalAmount().toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Paid</div>
                </CardContent>
              </Card>
              
              <Card className="border-0 bg-card shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-primary mb-2">
                    {filteredTransactions.filter(t => t.status === 'success').length}
                  </div>
                  <div className="text-sm text-muted-foreground">Successful</div>
                </CardContent>
              </Card>
              
              <Card className="border-0 bg-card shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-yellow-600 mb-2">
                    {filteredTransactions.filter(t => t.status === 'pending').length}
                  </div>
                  <div className="text-sm text-muted-foreground">Pending</div>
                </CardContent>
              </Card>
              
              <Card className="border-0 bg-card shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-red-600 mb-2">
                    {filteredTransactions.filter(t => t.status === 'failed').length}
                  </div>
                  <div className="text-sm text-muted-foreground">Failed</div>
                </CardContent>
              </Card>
            </div>

            {filteredTransactions.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <CreditCard className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
                  <h3 className="text-lg font-medium text-foreground mb-2">No Transactions Found</h3>
                  <p className="text-muted-foreground mb-6">
                    {statusFilter === 'all' 
                      ? "You haven't made any transactions yet." 
                      : `No ${statusFilter} transactions found.`}
                  </p>
                  <Button asChild>
                    <Link to="/services">Browse Services</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-0 bg-card shadow-lg">
                <CardHeader>
                  <CardTitle className="text-foreground">Recent Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg border overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Transaction ID</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Method</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Amount</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredTransactions.map((transaction, index) => {
                          const StatusIcon = statusConfig[transaction.status].icon;
                          return (
                            <motion.tr
                              key={transaction.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.6, delay: index * 0.1 }}
                              className="hover:bg-muted/50"
                            >
                              <TableCell className="font-medium">
                                {transaction.transactionId}
                              </TableCell>
                              <TableCell>
                                {new Date(transaction.date).toLocaleDateString()}
                              </TableCell>
                              <TableCell>{transaction.description}</TableCell>
                              <TableCell>{transaction.method}</TableCell>
                              <TableCell>
                                <Badge className={statusConfig[transaction.status].color}>
                                  <StatusIcon className="h-3 w-3 mr-1" />
                                  {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right font-medium">
                                ₹{transaction.amount.toLocaleString()}
                              </TableCell>
                              <TableCell>
                                <div className="flex space-x-2">
                                  {transaction.invoiceUrl && transaction.status === 'success' && (
                                    <Button variant="outline" size="sm">
                                      <Download className="h-4 w-4 mr-2" />
                                      Invoice
                                    </Button>
                                  )}
                                  <Button variant="outline" size="sm">
                                    <Receipt className="h-4 w-4 mr-2" />
                                    Receipt
                                  </Button>
                                </div>
                              </TableCell>
                            </motion.tr>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}