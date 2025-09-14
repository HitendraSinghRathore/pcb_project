import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Command } from 'cmdk';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { 
  Search, 
  FileText, 
  ShoppingCart, 
  User,
  Home,
  Info,
  Phone,
  Cpu,
  Package,
  Grid3X3,
  Layers,
  PenTool
} from 'lucide-react';
import { useAuthStore } from '@/store/auth';
import { SearchResult } from '@/types';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Mock data - would come from API in real app
const mockResults: SearchResult[] = [
  { id: '1', type: 'page', title: 'Home', url: '/', icon: 'home' },
  { id: '2', type: 'page', title: 'About Us', url: '/about', icon: 'info' },
  { id: '3', type: 'service', title: 'PCB Fabrication', url: '/services/pcb-fabrication', icon: 'cpu', description: 'High-quality rigid PCBs' },
  { id: '4', type: 'service', title: 'Flex PCB', url: '/services/flex-pcb', icon: 'layers', description: 'Flexible and rigid-flex boards' },
  { id: '5', type: 'service', title: 'Power Stencils', url: '/services/power-stencils', icon: 'grid', description: 'Precision solder paste stencils' },
  { id: '6', type: 'service', title: 'Component Sourcing', url: '/services/component-sourcing', icon: 'package', description: 'Global component procurement' },
  { id: '7', type: 'service', title: 'PCB Layout', url: '/services/pcb-layout', icon: 'layout', description: 'Professional design services' },
  { id: '8', type: 'page', title: 'Contact', url: '/contact', icon: 'phone' },
  { id: '9', type: 'page', title: 'Cart', url: '/cart', icon: 'shopping-cart' },
];

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [search, setSearch] = useState('');
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([]);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (search.trim()) {
      const filtered = mockResults.filter(result =>
        result.title.toLowerCase().includes(search.toLowerCase()) ||
        result.description?.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredResults(filtered);
    } else {
      setFilteredResults(mockResults.slice(0, 8));
    }
  }, [search]);

  const handleSelect = (result: SearchResult) => {
    navigate(result.url);
    onOpenChange(false);
    setSearch('');
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'home': return <Home className="h-4 w-4" />;
      case 'info': return <Info className="h-4 w-4" />;
      case 'cpu': return <Cpu className="h-4 w-4" />;
      case 'layers': return <Layers className="h-4 w-4" />;
      case 'grid': return <Grid3X3 className="h-4 w-4" />;
      case 'package': return <Package className="h-4 w-4" />;
      case 'layout': return <PenTool className="h-4 w-4" />;
      case 'phone': return <Phone className="h-4 w-4" />;
      case 'shopping-cart': return <ShoppingCart className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  // Keyboard shortcut handler
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0 shadow-lg max-w-2xl">
        <DialogTitle className="sr-only">Search Command Palette</DialogTitle>
        <Command className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          <div className="flex items-center border-b px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
            <Command.Input
              placeholder="Type a command or search..."
              value={search}
              onValueChange={setSearch}
              className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 text-foreground"
            />
          </div>
          <Command.List className="max-h-[300px] overflow-y-auto overflow-x-hidden">
            <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
              No results found.
            </Command.Empty>
            
            <Command.Group heading="Pages">
              {filteredResults
                .filter(r => r.type === 'page')
                .map((result) => (
                <Command.Item
                  key={result.id}
                  value={result.title}
                  onSelect={() => handleSelect(result)}
                  className="cursor-pointer flex items-center space-x-2 text-foreground hover:bg-accent"
                >
                  {getIcon(result.icon || 'file')}
                  <span>{result.title}</span>
                </Command.Item>
              ))}
            </Command.Group>
            
            <Command.Group heading="Services">
              {filteredResults
                .filter(r => r.type === 'service')
                .map((result) => (
                <Command.Item
                  key={result.id}
                  value={result.title}
                  onSelect={() => handleSelect(result)}
                  className="cursor-pointer flex items-center justify-between text-foreground hover:bg-accent"
                >
                  <div className="flex items-center space-x-2">
                    {getIcon(result.icon || 'settings')}
                    <span>{result.title}</span>
                  </div>
                  {result.description && (
                    <span className="text-xs text-muted-foreground">
                      {result.description}
                    </span>
                  )}
                </Command.Item>
              ))}
            </Command.Group>

            {isAuthenticated && (
              <Command.Group heading="Account">
                <Command.Item
                  value="account"
                  onSelect={() => handleSelect({ id: 'account', type: 'page', title: 'Account', url: '/account' })}
                  className="cursor-pointer flex items-center space-x-2 text-foreground hover:bg-accent"
                >
                  <User className="h-4 w-4" />
                  <span>Account Settings</span>
                </Command.Item>
              </Command.Group>
            )}
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}