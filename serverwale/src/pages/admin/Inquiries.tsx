import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Mail, Phone, ArrowUpDown } from 'lucide-react';

type InquiryType = 'sales' | 'general';

interface Inquiry {
  id: string;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'in_progress' | 'resolved' | 'spam';
  createdAt: string;
  updatedAt: string;
  productId?: string;
  productName?: string;
  budget?: string;
  timeline?: string;
}

export default function Inquiries() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<InquiryType>('sales');
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState<{ key: keyof Inquiry; direction: 'asc' | 'desc' } | null>(null);
  const navigate = useNavigate();

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Simulate API call
    const fetchInquiries = async () => {
      setIsLoading(true);
      try {
        // Replace with actual API call
        const mockInquiries: Inquiry[] = [
          {
            id: '1',
            type: 'sales',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1234567890',
            subject: 'Bulk Order Inquiry',
            message: 'I would like to inquire about bulk pricing for your dedicated servers.',
            status: 'new',
            productId: 'prod123',
            productName: 'Dedicated Server X1',
            budget: '$5000',
            timeline: 'Within 2 weeks',
            createdAt: '2023-12-01T10:30:00Z',
            updatedAt: '2023-12-01T10:30:00Z',
          },
          {
            id: '2',
            type: 'general',
            name: 'Jane Smith',
            email: 'jane@example.com',
            phone: '+1987654321',
            subject: 'Technical Support',
            message: 'I need help with my current hosting setup.',
            status: 'in_progress',
            createdAt: '2023-12-02T14:45:00Z',
            updatedAt: '2023-12-03T09:15:00Z',
          },
        ];
        setInquiries(mockInquiries);
      } catch (error) {
        console.error('Error fetching inquiries:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInquiries();
  }, [activeTab]);

  const filteredInquiries = inquiries
    .filter(inquiry => inquiry.type === activeTab)
    .filter(inquiry => 
      Object.values(inquiry).some(
        (value: unknown) => value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

  const handleSort = (key: keyof Inquiry) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedInquiries = [...filteredInquiries].sort((a, b) => {
    if (!sortConfig) return 0;
    
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    
    if (aValue === bValue) return 0;
    if (aValue == null) return 1;
    if (bValue == null) return -1;
    
    return sortConfig.direction === 'asc' 
      ? aValue > bValue ? 1 : -1 
      : aValue < bValue ? 1 : -1;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return <Badge variant="secondary">New</Badge>;
      case 'in_progress':
        return <Badge className="bg-blue-500 hover:bg-blue-600">In Progress</Badge>;
      case 'resolved':
        return <Badge variant="outline">Resolved</Badge>;
      case 'spam':
        return <Badge variant="destructive">Spam</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };


  const handleViewInquiry = (inquiryId: string) => {
    navigate(`/admin/inquiries/${inquiryId}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Inquiries</h1>
        <p className="text-muted-foreground">
          Manage all customer inquiries in one place
        </p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search inquiries..."
                className="w-full pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button variant="outline" size="sm" className="ml-auto">
                Export
              </Button>
              <Button size="sm">New Inquiry</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="sales" onValueChange={(value:any) => setActiveTab(value as InquiryType)}>
            <TabsList>
              <TabsTrigger value="sales">Sales Inquiries</TabsTrigger>
              <TabsTrigger value="general">General Inquiries</TabsTrigger>
            </TabsList>
            <TabsContent value={activeTab} className="mt-6">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Customer</TableHead>
                      {activeTab === 'sales' && (
                        <TableHead>Product</TableHead>
                      )}
                      <TableHead>Subject</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">
                        <button 
                          className="flex items-center gap-1 ml-auto"
                          onClick={() => handleSort('createdAt')}
                        >
                          <span>Date</span>
                          <ArrowUpDown className="h-4 w-4" />
                        </button>
                      </TableHead>
                      <TableHead className="w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoading ? (
                      <TableRow>
                        <TableCell colSpan={activeTab === 'sales' ? 7 : 6} className="h-24 text-center">
                          Loading...
                        </TableCell>
                      </TableRow>
                    ) : sortedInquiries.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={activeTab === 'sales' ? 7 : 6} className="h-24 text-center">
                          No inquiries found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      sortedInquiries.map((inquiry) => (
                        <TableRow key={inquiry.id}>
                          <TableCell className="font-medium">#{inquiry.id}</TableCell>
                          <TableCell>
                            <div className="font-medium">{inquiry.name}</div>
                            <div className="text-sm text-muted-foreground flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {inquiry.email}
                            </div>
                            <div className="text-sm text-muted-foreground flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {inquiry.phone}
                            </div>
                          </TableCell>
                          {activeTab === 'sales' && (
                            <TableCell>
                              <div className="font-medium">{inquiry.productName || 'N/A'}</div>
                              <div className="text-sm text-muted-foreground">
                                Budget: {inquiry.budget || 'Not specified'}
                              </div>
                            </TableCell>
                          )}
                          <TableCell>
                            <div className="font-medium">{inquiry.subject}</div>
                            <div className="text-sm text-muted-foreground line-clamp-1">
                              {inquiry.message}
                            </div>
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(inquiry.status)}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex flex-col items-end">
                              <div className="text-sm">
                                {new Date(inquiry.createdAt).toLocaleDateString()}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {new Date(inquiry.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-8 w-8 p-0"
                              onClick={() => handleViewInquiry(inquiry.id)}
                            >
                              <span className="sr-only">View</span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                                <circle cx="12" cy="12" r="3" />
                              </svg>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
