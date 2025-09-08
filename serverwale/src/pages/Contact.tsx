import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, ShoppingCart, User, Building } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../components/ui/breadcrumb';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner@2.0.3';

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    details: ['+91-XXX-XXX-XXXX', 'Available 24/7'],
    action: 'tel:+91XXXXXXXXXX'
  },
  {
    icon: Mail,
    title: 'Email',
    details: ['sales@serverwale.com', 'Response within 2 hours'],
    action: 'mailto:sales@serverwale.com'
  },
  {
    icon: MapPin,
    title: 'Office',
    details: ['123 Tech Park', 'Mumbai, Maharashtra 400001'],
    action: null
  },
  {
    icon: Clock,
    title: 'Business Hours',
    details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM'],
    action: null
  }
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const { state: cartState } = useCart();
  const [activeTab, setActiveTab] = useState('general');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form states
  const [generalForm, setGeneralForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });
  
  const [salesForm, setSalesForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    budget: '',
    timeline: '',
    requirements: ''
  });

  // Check if we should show sales tab based on URL param or cart items
  useEffect(() => {
    const type = searchParams.get('type');
    if (type === 'sales' || cartState.itemCount > 0) {
      setActiveTab('sales');
    }
  }, [searchParams, cartState.itemCount]);

  const handleGeneralSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setGeneralForm({
      name: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  const handleSalesSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call with cart data
    const submissionData = {
      ...salesForm,
      cartItems: cartState.items,
      cartTotal: cartState.total,
      submissionType: 'sales'
    };
    
    console.log('Sales inquiry submitted:', submissionData);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success('Sales inquiry sent successfully! Our team will contact you within 24 hours.');
    setSalesForm({
      name: '',
      email: '',
      phone: '',
      company: '',
      budget: '',
      timeline: '',
      requirements: ''
    });
    setIsSubmitting(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Contact</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl lg:text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to discuss your server needs? Our expert team is here to help you find 
            the perfect solution for your business requirements.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <info.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{info.title}</h3>
                        {info.details.map((detail, i) => (
                          <p key={i} className={`text-sm ${i === 0 ? 'font-medium' : 'text-muted-foreground'}`}>
                            {info.action && i === 0 ? (
                              <a href={info.action} className="hover:text-primary transition-colors">
                                {detail}
                              </a>
                            ) : (
                              detail
                            )}
                          </p>
                        ))}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Why Choose Us */}
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Why Choose Serverwale?</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-sm">15+ Years Experience</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-sm">24/7 Technical Support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-sm">99.9% Uptime Guarantee</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-sm">Enterprise-Grade Hardware</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span className="text-sm">Competitive Pricing</span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Contact Forms */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="general" className="flex items-center space-x-2">
                  <MessageSquare className="h-4 w-4" />
                  <span>General Inquiry</span>
                </TabsTrigger>
                <TabsTrigger value="sales" className="flex items-center space-x-2">
                  <ShoppingCart className="h-4 w-4" />
                  <span>Sales Inquiry</span>
                  {cartState.itemCount > 0 && (
                    <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                      {cartState.itemCount}
                    </span>
                  )}
                </TabsTrigger>
              </TabsList>

              {/* General Inquiry Form */}
              <TabsContent value="general">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MessageSquare className="h-5 w-5" />
                      <span>General Inquiry</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleGeneralSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="general-name">Name *</Label>
                          <Input
                            id="general-name"
                            type="text"
                            required
                            value={generalForm.name}
                            onChange={(e) => setGeneralForm({...generalForm, name: e.target.value})}
                            placeholder="Your full name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="general-email">Email *</Label>
                          <Input
                            id="general-email"
                            type="email"
                            required
                            value={generalForm.email}
                            onChange={(e) => setGeneralForm({...generalForm, email: e.target.value})}
                            placeholder="your.email@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="general-phone">Phone</Label>
                          <Input
                            id="general-phone"
                            type="tel"
                            value={generalForm.phone}
                            onChange={(e) => setGeneralForm({...generalForm, phone: e.target.value})}
                            placeholder="+91-XXX-XXX-XXXX"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="general-company">Company</Label>
                          <Input
                            id="general-company"
                            type="text"
                            value={generalForm.company}
                            onChange={(e) => setGeneralForm({...generalForm, company: e.target.value})}
                            placeholder="Your company name"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="general-subject">Subject *</Label>
                        <Select
                          value={generalForm.subject}
                          onValueChange={(value) => setGeneralForm({...generalForm, subject: value})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select inquiry type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="technical-support">Technical Support</SelectItem>
                            <SelectItem value="billing">Billing Question</SelectItem>
                            <SelectItem value="partnership">Partnership Inquiry</SelectItem>
                            <SelectItem value="feedback">Feedback</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="general-message">Message *</Label>
                        <Textarea
                          id="general-message"
                          required
                          value={generalForm.message}
                          onChange={(e) => setGeneralForm({...generalForm, message: e.target.value})}
                          placeholder="Please describe your inquiry in detail..."
                          rows={5}
                        />
                      </div>

                      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Sales Inquiry Form */}
              <TabsContent value="sales">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <ShoppingCart className="h-5 w-5" />
                      <span>Sales Inquiry</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {/* Cart Summary */}
                    {cartState.itemCount > 0 && (
                      <div className="mb-6 p-4 bg-muted/30 rounded-lg">
                        <h4 className="font-semibold mb-3">Items in your cart:</h4>
                        <div className="space-y-2">
                          {cartState.items.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                              <span>{item.title} (x{item.quantity})</span>
                              <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                          ))}
                          <div className="border-t pt-2 font-semibold">
                            <div className="flex justify-between">
                              <span>Total:</span>
                              <span>₹{cartState.total.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <form onSubmit={handleSalesSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="sales-name">Name *</Label>
                          <Input
                            id="sales-name"
                            type="text"
                            required
                            value={salesForm.name}
                            onChange={(e) => setSalesForm({...salesForm, name: e.target.value})}
                            placeholder="Your full name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="sales-email">Email *</Label>
                          <Input
                            id="sales-email"
                            type="email"
                            required
                            value={salesForm.email}
                            onChange={(e) => setSalesForm({...salesForm, email: e.target.value})}
                            placeholder="your.email@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="sales-phone">Phone *</Label>
                          <Input
                            id="sales-phone"
                            type="tel"
                            required
                            value={salesForm.phone}
                            onChange={(e) => setSalesForm({...salesForm, phone: e.target.value})}
                            placeholder="+91-XXX-XXX-XXXX"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="sales-company">Company *</Label>
                          <Input
                            id="sales-company"
                            type="text"
                            required
                            value={salesForm.company}
                            onChange={(e) => setSalesForm({...salesForm, company: e.target.value})}
                            placeholder="Your company name"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="sales-budget">Budget Range</Label>
                          <Select
                            value={salesForm.budget}
                            onValueChange={(value) => setSalesForm({...salesForm, budget: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="under-50k">Under ₹50,000</SelectItem>
                              <SelectItem value="50k-1l">₹50,000 - ₹1,00,000</SelectItem>
                              <SelectItem value="1l-5l">₹1,00,000 - ₹5,00,000</SelectItem>
                              <SelectItem value="5l-10l">₹5,00,000 - ₹10,00,000</SelectItem>
                              <SelectItem value="above-10l">Above ₹10,00,000</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="sales-timeline">Timeline</Label>
                          <Select
                            value={salesForm.timeline}
                            onValueChange={(value) => setSalesForm({...salesForm, timeline: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="When do you need this?" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="asap">As soon as possible</SelectItem>
                              <SelectItem value="1-month">Within 1 month</SelectItem>
                              <SelectItem value="3-months">Within 3 months</SelectItem>
                              <SelectItem value="6-months">Within 6 months</SelectItem>
                              <SelectItem value="planning">Just planning ahead</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="sales-requirements">Requirements & Additional Information</Label>
                        <Textarea
                          id="sales-requirements"
                          value={salesForm.requirements}
                          onChange={(e) => setSalesForm({...salesForm, requirements: e.target.value})}
                          placeholder="Please describe your specific requirements, use case, technical specifications, or any questions you have..."
                          rows={6}
                        />
                      </div>

                      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            Submit Sales Inquiry
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">How quickly can I get a response?</h3>
                <p className="text-muted-foreground text-sm">
                  We respond to all sales inquiries within 24 hours, typically much sooner. 
                  For urgent technical support, we offer 24/7 phone support.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Do you provide custom configurations?</h3>
                <p className="text-muted-foreground text-sm">
                  Yes! We specialize in custom server configurations tailored to your specific 
                  requirements. Our experts will work with you to design the perfect solution.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">What about warranty and support?</h3>
                <p className="text-muted-foreground text-sm">
                  All our products come with comprehensive warranties and 24/7 technical support. 
                  We also offer on-site support for enterprise customers.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Can I visit your office?</h3>
                <p className="text-muted-foreground text-sm">
                  Absolutely! We welcome office visits by appointment. Contact us to schedule 
                  a meeting with our technical team and see our solutions in action.
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}