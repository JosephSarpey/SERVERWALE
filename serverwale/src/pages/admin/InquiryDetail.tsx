import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Mail, Phone, Calendar, Clock, MessageSquare, Check, X, AlertCircle, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';

type InquiryStatus = 'new' | 'in_progress' | 'resolved' | 'spam';

interface Inquiry {
  id: string;
  type: 'sales' | 'general';
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
  updatedAt: string;
  productId?: string;
  productName?: string;
  budget?: string;
  timeline?: string;
  notes?: string;
}

// Helper function to simulate API delay
const simulateApiCall = async (data: any, success = true, delay = 1000) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) {
        resolve({ data });
      } else {
        reject(new Error('Failed to fetch inquiry'));
      }
    }, delay);
  });
};

export default function InquiryDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [inquiry, setInquiry] = useState<Inquiry | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<InquiryStatus>('new');
  const [reply, setReply] = useState('');

  // Fetch inquiry data
  useEffect(() => {
    const fetchInquiry = async () => {
      if (!id) return;
      
      setIsLoading(true);
      setError(null);
      
      try {
        // Simulate API call
        const response = await simulateApiCall({
          id,
          type: id === '1' ? 'sales' : 'general',
          name: id === '1' ? 'John Doe' : 'Jane Smith',
          email: id === '1' ? 'john@example.com' : 'jane@example.com',
          phone: id === '1' ? '+1234567890' : '+1987654321',
          subject: id === '1' ? 'Bulk Order Inquiry' : 'Technical Support',
          message: id === '1' 
            ? 'I would like to inquire about bulk pricing for your dedicated servers.' 
            : 'I need help with my current hosting setup.',
          status: 'new',
          productId: id === '1' ? 'prod123' : undefined,
          productName: id === '1' ? 'Dedicated Server X1' : undefined,
          budget: id === '1' ? '$5000' : undefined,
          timeline: id === '1' ? 'Within 2 weeks' : undefined,
          notes: 'Customer is interested in enterprise solutions.',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        
        // @ts-ignore - Type assertion for mock data
        setInquiry(response.data);
        // @ts-ignore - Type assertion for mock data
        setStatus(response.data.status);
        // @ts-ignore - Type assertion for mock data
        setNotes(response.data.notes || '');
      } catch (err) {
        console.error('Error fetching inquiry:', err);
        setError('Failed to load inquiry. Please try again.');
        toast.error('Failed to load inquiry');
      } finally {
        setIsLoading(false);
      }
    };

    fetchInquiry();
  }, [id]);

  const handleStatusChange = async (value: string) => {
    const newStatus = value as InquiryStatus;
    setStatus(newStatus);
    
    if (inquiry) {
      await handleSave({ status: newStatus });
    }
  };

  const handleSave = async (updates: Partial<Inquiry> = {}) => {
    if (!inquiry) return;
    
    setIsSaving(true);
    
    try {
      // Simulate API call
      await simulateApiCall({
        ...inquiry,
        ...updates,
        updatedAt: new Date().toISOString(),
      });
      
      // Update local state
      setInquiry(prev => prev ? { ...prev, ...updates } : null);
      
      // Show success message
      toast.success('Inquiry updated successfully');
    } catch (err) {
      console.error('Error updating inquiry:', err);
      toast.error('Failed to update inquiry');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSendReply = async () => {
    if (!inquiry || !reply.trim()) return;
    
    setIsSending(true);
    
    try {
      // Simulate API call to send email
      await simulateApiCall({
        to: inquiry.email,
        subject: `Re: ${inquiry.subject}`,
        message: reply,
      });
      
      // Clear reply field
      setReply('');
      
      // Show success message
      toast.success('Reply sent successfully');
      
      // Update status to in_progress if it was new
      if (inquiry.status === 'new') {
        handleStatusChange('in_progress');
      }
    } catch (err) {
      console.error('Error sending reply:', err);
      toast.error('Failed to send reply');
    } finally {
      setIsSending(false);
    }
  };

  const handleQuickAction = async (action: 'mark_resolved' | 'mark_spam' | 'follow_up' | 'call') => {
    switch (action) {
      case 'mark_resolved':
        await handleStatusChange('resolved');
        break;
      case 'mark_spam':
        await handleStatusChange('spam');
        break;
      case 'follow_up':
        // Implement follow-up logic
        toast.info('Follow-up email template opened');
        break;
      case 'call':
        // Implement call logic
        window.open(`tel:${inquiry?.phone}`, '_blank');
        break;
    }
  };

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

  const handleNotesSave = async () => {
    await handleSave({ notes });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading inquiry details...</p>
        </div>
      </div>
    );
  }

  if (error || !inquiry) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="mx-auto h-12 w-12 text-destructive mb-4" />
        <h3 className="text-lg font-medium mb-2">Error Loading Inquiry</h3>
        <p className="text-muted-foreground mb-6">
          {error || 'The requested inquiry could not be found.'}
        </p>
        <Button onClick={() => navigate('/admin/inquiries')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Inquiries
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/admin/inquiries" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Inquiries
            </Link>
          </Button>
          <h1 className="text-3xl font-bold mt-2">Inquiry #{inquiry.id}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="flex-1 sm:flex-none">
            <Select 
              value={status} 
              onValueChange={handleStatusChange}
              disabled={isSaving}
            >
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="spam">Spam</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {isSaving && (
            <div className="flex items-center justify-center">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Inquiry Details */}
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <CardTitle className="flex items-center gap-2">
                  {inquiry.subject}
                  {getStatusBadge(inquiry.status)}
                </CardTitle>
                <div className="text-sm text-muted-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {format(new Date(inquiry.createdAt), 'MMM d, yyyy')}
                  <Clock className="h-4 w-4 ml-2" />
                  {format(new Date(inquiry.createdAt), 'h:mm a')}
                </div>
              </div>
              <CardDescription className="flex flex-wrap items-center gap-2 mt-2">
                <span className="font-medium">{inquiry.name}</span>
                <span className="text-muted-foreground">•</span>
                <a 
                  href={`mailto:${inquiry.email}`} 
                  className="text-primary hover:underline flex items-center gap-1"
                >
                  <Mail className="h-4 w-4" />
                  {inquiry.email}
                </a>
                <span className="text-muted-foreground">•</span>
                <a 
                  href={`tel:${inquiry.phone}`} 
                  className="text-primary hover:underline flex items-center gap-1"
                >
                  <Phone className="h-4 w-4" />
                  {inquiry.phone}
                </a>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <p className="whitespace-pre-line">{inquiry.message}</p>
                
                {inquiry.type === 'sales' && (
                  <div className="mt-6 space-y-4 p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-medium">Sales Details</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Product</p>
                        <p>{inquiry.productName || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Budget</p>
                        <p>{inquiry.budget || 'Not specified'}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Timeline</p>
                        <p>{inquiry.timeline || 'Not specified'}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Reply Section */}
          <Card>
            <CardHeader>
              <CardTitle>Reply to {inquiry.name}</CardTitle>
              <CardDescription>Your response will be sent to {inquiry.email}</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                className="min-h-[150px]"
                placeholder="Type your response here..."
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                disabled={isSending}
              />
              <div className="mt-4 flex justify-end gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => setReply('')}
                  disabled={isSending || !reply.trim()}
                >
                  Clear
                </Button>
                <Button 
                  onClick={handleSendReply}
                  disabled={isSending || !reply.trim()}
                >
                  {isSending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Send Response
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
              <CardDescription>Add internal notes about this inquiry</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                className="min-h-[150px]"
                placeholder="Add notes here..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                disabled={isSaving}
              />
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
              <Button 
                onClick={handleNotesSave}
                disabled={isSaving}
                className="w-full"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : 'Save Notes'}
              </Button>
            </CardFooter>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => handleQuickAction('follow_up')}
              >
                <Mail className="mr-2 h-4 w-4" />
                Send Follow-up Email
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => handleQuickAction('call')}
                disabled={!inquiry.phone}
              >
                <Phone className="mr-2 h-4 w-4" />
                Call Customer
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => handleQuickAction('mark_resolved')}
                disabled={inquiry.status === 'resolved'}
              >
                <Check className="mr-2 h-4 w-4" />
                Mark as Resolved
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start text-destructive hover:text-destructive"
                onClick={() => handleQuickAction('mark_spam')}
                disabled={inquiry.status === 'spam'}
              >
                <X className="mr-2 h-4 w-4" />
                Mark as Spam
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
