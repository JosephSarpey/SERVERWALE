import { Link, useLocation } from 'react-router-dom';
import { cn } from '../ui/utils';
import { 
  LayoutDashboard, 
  Package, 
  FolderTree, 
  Image, 
  Users, 
  ShoppingCart, 
  FileText, 
  MessageSquare, 
  HelpCircle, 
  FileCheck,
  LogOut,
  Inbox
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: Package, label: 'Products', href: '/admin/products' },
  { icon: FolderTree, label: 'Categories', href: '/admin/categories' },
  { icon: Image, label: 'Media', href: '/admin/media' },
  { icon: Users, label: 'Customers', href: '/admin/customers' },
  { icon: ShoppingCart, label: 'Sales', href: '/admin/sales' },
  { icon: Inbox, label: 'Inquiries', href: '/admin/inquiries' },
  { icon: FileText, label: 'Blog', href: '/admin/blog' },
  { icon: MessageSquare, label: 'Testimonials', href: '/admin/testimonials' },
  { icon: HelpCircle, label: 'FAQs', href: '/admin/faqs' },
  { icon: FileCheck, label: 'Policies', href: '/admin/policies' },
];

export default function AdminSidebar() {
  const location = useLocation();
  const { user, logout } = useAdmin();

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link to="/admin" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground text-sm">S</span>
          </div>
          <span className="text-lg">Admin</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3 mb-3">
          <Avatar className="w-8 h-8">
            <AvatarImage src={user?.avatar} />
            <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={logout}
          className="w-full justify-start"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
}