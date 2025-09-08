import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Plus, Minus, HelpCircle, MessageSquare, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../components/ui/breadcrumb';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Link } from 'react-router-dom';

const faqCategories = [
  {
    id: 'general',
    name: 'General',
    icon: HelpCircle,
    count: 8
  },
  {
    id: 'products',
    name: 'Products',
    icon: MessageSquare,
    count: 12
  },
  {
    id: 'support',
    name: 'Support',
    icon: Phone,
    count: 6
  }
];

const faqs = {
  general: [
    {
      id: 'g1',
      question: 'How long has Serverwale been in business?',
      answer: 'Serverwale has been serving enterprise customers since 2009, with over 15 years of experience in providing reliable server solutions and hosting services.'
    },
    {
      id: 'g2',
      question: 'What types of businesses do you serve?',
      answer: 'We serve businesses of all sizes, from small startups to large enterprises across various industries including e-commerce, fintech, healthcare, education, and gaming.'
    },
    {
      id: 'g3',
      question: 'Do you offer custom server configurations?',
      answer: 'Yes, we specialize in custom server configurations tailored to your specific requirements. Our technical team will work with you to design the perfect solution for your needs.'
    },
    {
      id: 'g4',
      question: 'What are your payment terms?',
      answer: 'We offer flexible payment terms including monthly, quarterly, and annual billing cycles. Enterprise customers can also arrange custom payment terms through our sales team.'
    },
    {
      id: 'g5',
      question: 'Do you provide installation and setup services?',
      answer: 'Yes, all our server solutions include free installation and basic configuration. We also offer advanced setup services and migration assistance for complex deployments.'
    },
    {
      id: 'g6',
      question: 'What is your uptime guarantee?',
      answer: 'We provide a 99.9% uptime guarantee backed by our robust infrastructure, redundant systems, and 24/7 monitoring. If we fail to meet this commitment, you may be eligible for service credits.'
    },
    {
      id: 'g7',
      question: 'Can I upgrade my server configuration later?',
      answer: 'Absolutely! Our solutions are designed to scale with your business. You can upgrade RAM, storage, CPU, or move to a higher-tier plan as your requirements grow.'
    },
    {
      id: 'g8',
      question: 'Do you offer managed services?',
      answer: 'Yes, we provide comprehensive managed services including server monitoring, security updates, backup management, and performance optimization to keep your systems running smoothly.'
    }
  ],
  products: [
    {
      id: 'p1',
      question: 'What is the difference between dedicated servers and VPS hosting?',
      answer: 'Dedicated servers provide exclusive use of entire physical hardware, offering maximum performance and control. VPS hosting uses virtualization to share physical resources among multiple virtual servers, providing cost-effective scalability with good performance isolation.'
    },
    {
      id: 'p2',
      question: 'Which server configuration is right for my business?',
      answer: 'The right configuration depends on your specific requirements including expected traffic, application type, performance needs, and budget. Our technical consultants can help analyze your needs and recommend the optimal solution.'
    },
    {
      id: 'p3',
      question: 'Do your servers come with operating systems pre-installed?',
      answer: 'Yes, we offer servers with various pre-installed operating systems including Windows Server, Ubuntu, CentOS, Debian, and others. You can also install your preferred OS or use custom images.'
    },
    {
      id: 'p4',
      question: 'What kind of storage options do you provide?',
      answer: 'We offer various storage options including traditional SATA HDDs for bulk storage, high-performance SAS drives, and ultra-fast NVMe SSDs for maximum IOPS and low latency applications.'
    },
    {
      id: 'p5',
      question: 'Can I get additional IP addresses?',
      answer: 'Yes, additional IP addresses are available for justified use cases. Each server comes with at least one public IP address, and you can request additional IPs based on your requirements.'
    },
    {
      id: 'p6',
      question: 'What network speeds do you offer?',
      answer: 'Our servers come with Gigabit (1 Gbps) network connections as standard. Higher bandwidth options including 10 Gbps connections are available for high-traffic applications.'
    },
    {
      id: 'p7',
      question: 'Do you provide backup solutions?',
      answer: 'Yes, we offer automated backup solutions including daily incremental backups, weekly full backups, and custom backup schedules. Off-site backup storage is also available for additional data protection.'
    },
    {
      id: 'p8',
      question: 'What security features are included?',
      answer: 'Our servers include DDoS protection, firewall configuration, intrusion detection, regular security updates, and 24/7 security monitoring. Advanced security services are available as add-ons.'
    },
    {
      id: 'p9',
      question: 'Can I use my own software licenses?',
      answer: 'Yes, you can bring your own licenses (BYOL) for software like Windows Server, SQL Server, or other applications. We also offer licensing options for various software through our partnerships.'
    },
    {
      id: 'p10',
      question: 'What virtualization technologies do you support?',
      answer: 'We support various virtualization platforms including VMware vSphere, Microsoft Hyper-V, KVM, and Docker containers. Our team can help set up and configure your preferred virtualization environment.'
    },
    {
      id: 'p11',
      question: 'Do you offer load balancing solutions?',
      answer: 'Yes, we provide both hardware and software load balancing solutions to distribute traffic across multiple servers, ensuring high availability and optimal performance for your applications.'
    },
    {
      id: 'p12',
      question: 'What monitoring tools do you provide?',
      answer: 'We offer comprehensive monitoring including server health, resource utilization, network performance, and application metrics. Custom monitoring solutions and alerts can be configured based on your requirements.'
    }
  ],
  support: [
    {
      id: 's1',
      question: 'How can I contact technical support?',
      answer: 'Technical support is available 24/7 through phone (+91-XXX-XXX-XXXX), email (support@serverwale.com), and our customer portal. Emergency support is available for critical issues.'
    },
    {
      id: 's2',
      question: 'What is your typical response time?',
      answer: 'We respond to support tickets within 2 hours for standard issues and within 30 minutes for critical emergencies. Phone support is available immediately during business hours.'
    },
    {
      id: 's3',
      question: 'Do you provide on-site support?',
      answer: 'Yes, on-site support is available for enterprise customers in major cities. This includes hardware replacement, installation assistance, and troubleshooting services.'
    },
    {
      id: 's4',
      question: 'What is included in your standard support?',
      answer: 'Standard support includes hardware monitoring, basic troubleshooting, OS updates, security patches, backup monitoring, and assistance with server configuration issues.'
    },
    {
      id: 's5',
      question: 'Do you offer training for server management?',
      answer: 'Yes, we provide training sessions for your IT team covering server administration, monitoring tools, backup procedures, and security best practices. Both on-site and remote training options are available.'
    },
    {
      id: 's6',
      question: 'What happens if my server hardware fails?',
      answer: 'In case of hardware failure, we provide immediate replacement through our spare parts inventory. Most hardware issues are resolved within 4 hours, and we maintain redundant systems to minimize downtime.'
    }
  ]
};

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState('general');
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<string[]>([]);

  // Filter FAQs based on search query
  const getFilteredFAQs = (category: string) => {
    const categoryFAQs = faqs[category as keyof typeof faqs] || [];
    if (!searchQuery) return categoryFAQs;
    
    return categoryFAQs.filter(faq =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const getAllFilteredFAQs = () => {
    if (!searchQuery) return [];
    
    const allFAQs = Object.values(faqs).flat();
    return allFAQs.filter(faq =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const toggleAccordion = (value: string) => {
    setOpenItems(prev =>
      prev.includes(value)
        ? prev.filter(item => item !== value)
        : [...prev, value]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>FAQ</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl lg:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Find quick answers to common questions about our services, products, and support. 
            Can't find what you're looking for? Contact our team for personalized assistance.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </motion.div>

        {/* Search Results */}
        {searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Search Results</h2>
                  <Badge variant="secondary">{getAllFilteredFAQs().length} results</Badge>
                </div>
                
                {getAllFilteredFAQs().length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">
                      No FAQs found matching "{searchQuery}"
                    </p>
                    <Button onClick={() => setSearchQuery('')} variant="outline">
                      Clear Search
                    </Button>
                  </div>
                ) : (
                  <Accordion type="multiple" value={openItems} onValueChange={setOpenItems}>
                    {getAllFilteredFAQs().map((faq) => (
                      <AccordionItem key={faq.id} value={faq.id}>
                        <AccordionTrigger className="text-left">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Category Tabs */}
        {!searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                {faqCategories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id} className="space-x-2">
                    <category.icon className="h-4 w-4" />
                    <span>{category.name}</span>
                    <Badge variant="secondary" className="ml-2">
                      {category.count}
                    </Badge>
                  </TabsTrigger>
                ))}
              </TabsList>

              {faqCategories.map((category) => (
                <TabsContent key={category.id} value={category.id}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="mb-6">
                        <div className="flex items-center space-x-3 mb-2">
                          <category.icon className="h-6 w-6 text-primary" />
                          <h2 className="text-2xl font-bold">{category.name} Questions</h2>
                        </div>
                        <p className="text-muted-foreground">
                          {category.id === 'general' && 'General questions about Serverwale and our services'}
                          {category.id === 'products' && 'Questions about our server products and configurations'}
                          {category.id === 'support' && 'Information about our support services and procedures'}
                        </p>
                      </div>

                      <Accordion type="multiple" value={openItems} onValueChange={setOpenItems}>
                        {getFilteredFAQs(category.id).map((faq, index) => (
                          <motion.div
                            key={faq.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <AccordionItem value={faq.id}>
                              <AccordionTrigger className="text-left hover:no-underline">
                                <span className="font-medium">{faq.question}</span>
                              </AccordionTrigger>
                              <AccordionContent className="text-muted-foreground leading-relaxed pt-4">
                                {faq.answer}
                              </AccordionContent>
                            </AccordionItem>
                          </motion.div>
                        ))}
                      </Accordion>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>
        )}

        {/* Contact Support Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <Card className="bg-muted/30">
            <CardContent className="p-8 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Still Need Help?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Can't find the answer you're looking for? Our expert support team is here to help. 
                Contact us for personalized assistance with your specific requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <Link to="/contact">Contact Support</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="tel:+91XXXXXXXXXX">Call Now</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          <Card className="p-4 text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-2">
              <Phone className="h-8 w-8 text-primary mx-auto mb-2" />
              <h4 className="font-semibold mb-1">24/7 Phone Support</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Immediate assistance for urgent issues
              </p>
              <Button variant="outline" size="sm" asChild>
                <a href="tel:+91XXXXXXXXXX">Call Now</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="p-4 text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-2">
              <MessageSquare className="h-8 w-8 text-primary mx-auto mb-2" />
              <h4 className="font-semibold mb-1">Email Support</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Detailed support within 2 hours
              </p>
              <Button variant="outline" size="sm" asChild>
                <a href="mailto:support@serverwale.com">Send Email</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="p-4 text-center hover:shadow-lg transition-shadow">
            <CardContent className="p-2">
              <HelpCircle className="h-8 w-8 text-primary mx-auto mb-2" />
              <h4 className="font-semibold mb-1">Contact Sales</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Get product recommendations
              </p>
              <Button variant="outline" size="sm" asChild>
                <Link to="/contact?type=sales">Contact Sales</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}