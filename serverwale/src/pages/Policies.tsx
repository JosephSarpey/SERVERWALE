import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useParams } from 'react-router-dom';
import { Shield, FileText, RotateCcw, Truck, Calendar, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../components/ui/breadcrumb';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Separator } from '../components/ui/separator';

const policyTypes = {
  privacy: {
    icon: Shield,
    title: 'Privacy Policy',
    lastUpdated: '2024-01-01',
    content: {
      introduction: 'At Serverwale, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, and safeguard your data.',
      sections: [
        {
          title: 'Information We Collect',
          content: `
            <h3>Personal Information</h3>
            <p>We collect personal information that you provide to us directly, including:</p>
            <ul>
              <li>Name, email address, and contact information</li>
              <li>Company details and job title</li>
              <li>Billing and payment information</li>
              <li>Communication preferences</li>
            </ul>

            <h3>Technical Information</h3>
            <p>We automatically collect certain technical information when you use our services:</p>
            <ul>
              <li>IP addresses and device identifiers</li>
              <li>Browser type and version</li>
              <li>Usage patterns and preferences</li>
              <li>Server logs and performance data</li>
            </ul>
          `
        },
        {
          title: 'How We Use Your Information',
          content: `
            <p>We use your information for the following purposes:</p>
            <ul>
              <li>Providing and maintaining our services</li>
              <li>Processing payments and managing accounts</li>
              <li>Communicating with you about services and support</li>
              <li>Improving our products and services</li>
              <li>Ensuring security and preventing fraud</li>
              <li>Complying with legal obligations</li>
            </ul>
          `
        },
        {
          title: 'Data Sharing and Disclosure',
          content: `
            <p>We do not sell your personal information. We may share your information in the following circumstances:</p>
            <ul>
              <li>With your explicit consent</li>
              <li>With service providers who assist in our operations</li>
              <li>For legal compliance or to protect our rights</li>
              <li>In connection with business transfers or mergers</li>
            </ul>
          `
        },
        {
          title: 'Data Security',
          content: `
            <p>We implement appropriate security measures to protect your information:</p>
            <ul>
              <li>Encryption of data in transit and at rest</li>
              <li>Regular security assessments and updates</li>
              <li>Access controls and authentication measures</li>
              <li>Employee training on data protection</li>
            </ul>
          `
        },
        {
          title: 'Your Rights',
          content: `
            <p>You have the following rights regarding your personal information:</p>
            <ul>
              <li>Access and review your personal data</li>
              <li>Request corrections or updates</li>
              <li>Request deletion of your data</li>
              <li>Object to processing or request restrictions</li>
              <li>Data portability rights</li>
            </ul>
          `
        }
      ]
    }
  },
  terms: {
    icon: FileText,
    title: 'Terms of Service',
    lastUpdated: '2024-01-01',
    content: {
      introduction: 'These Terms of Service govern your use of Serverwale\'s products and services. By using our services, you agree to be bound by these terms.',
      sections: [
        {
          title: 'Service Agreement',
          content: `
            <h3>Service Provision</h3>
            <p>Serverwale provides enterprise server solutions, hosting services, and related technical support. Our services are provided subject to these terms and applicable service level agreements.</p>

            <h3>Account Registration</h3>
            <p>To use our services, you must:</p>
            <ul>
              <li>Provide accurate and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Notify us immediately of any unauthorized access</li>
              <li>Comply with all applicable laws and regulations</li>
            </ul>
          `
        },
        {
          title: 'Acceptable Use',
          content: `
            <p>You agree not to use our services for:</p>
            <ul>
              <li>Illegal activities or content</li>
              <li>Spam, malware, or malicious software</li>
              <li>Unauthorized access to other systems</li>
              <li>Resource abuse or excessive consumption</li>
              <li>Activities that may harm our infrastructure</li>
            </ul>
          `
        },
        {
          title: 'Payment Terms',
          content: `
            <p>Payment obligations include:</p>
            <ul>
              <li>Timely payment of all fees and charges</li>
              <li>Responsibility for all taxes and duties</li>
              <li>Automatic renewal unless cancelled</li>
              <li>Late payment penalties may apply</li>
            </ul>
          `
        },
        {
          title: 'Service Level Agreement',
          content: `
            <p>We strive to provide:</p>
            <ul>
              <li>99.9% uptime guarantee for our services</li>
              <li>24/7 technical support availability</li>
              <li>Regular maintenance windows with advance notice</li>
              <li>Service credits for qualifying outages</li>
            </ul>
          `
        }
      ]
    }
  },
  refund: {
    icon: RotateCcw,
    title: 'Refund Policy',
    lastUpdated: '2024-01-01',
    content: {
      introduction: 'We want you to be completely satisfied with our services. This Refund Policy outlines the circumstances under which refunds may be provided.',
      sections: [
        {
          title: 'Refund Eligibility',
          content: `
            <h3>Service Refunds</h3>
            <p>Refunds may be available in the following circumstances:</p>
            <ul>
              <li>Service cancellation within 30 days of initial purchase</li>
              <li>Failure to deliver promised service levels</li>
              <li>Technical issues that cannot be resolved</li>
              <li>Billing errors or overcharges</li>
            </ul>

            <h3>Non-Refundable Items</h3>
            <p>The following are generally not eligible for refunds:</p>
            <ul>
              <li>Setup fees and one-time charges</li>
              <li>Services used for more than 30 days</li>
              <li>Custom configuration work</li>
              <li>Third-party software licenses</li>
            </ul>
          `
        },
        {
          title: 'Refund Process',
          content: `
            <h3>How to Request a Refund</h3>
            <ol>
              <li>Contact our support team within the eligible timeframe</li>
              <li>Provide your account details and reason for refund</li>
              <li>Allow our team to investigate and attempt resolution</li>
              <li>If approved, refunds are processed within 5-10 business days</li>
            </ol>

            <h3>Refund Methods</h3>
            <p>Refunds are typically processed using the original payment method. Alternative arrangements may be made in special circumstances.</p>
          `
        },
        {
          title: 'Prorated Refunds',
          content: `
            <p>In certain cases, we may provide prorated refunds for unused portions of services:</p>
            <ul>
              <li>Early cancellation of annual plans</li>
              <li>Downgrade to lower service tiers</li>
              <li>Service interruptions beyond our control</li>
            </ul>
          `
        }
      ]
    }
  },
  shipping: {
    icon: Truck,
    title: 'Shipping Policy',
    lastUpdated: '2024-01-01',
    content: {
      introduction: 'This Shipping Policy applies to physical hardware products and equipment ordered from Serverwale. Most of our services are delivered digitally.',
      sections: [
        {
          title: 'Shipping Methods',
          content: `
            <h3>Available Shipping Options</h3>
            <ul>
              <li><strong>Standard Shipping:</strong> 5-7 business days within India</li>
              <li><strong>Express Shipping:</strong> 2-3 business days within major cities</li>
              <li><strong>On-site Installation:</strong> Available for enterprise customers</li>
              <li><strong>White Glove Service:</strong> Full setup and configuration included</li>
            </ul>

            <h3>Shipping Costs</h3>
            <p>Shipping costs are calculated based on:</p>
            <ul>
              <li>Package weight and dimensions</li>
              <li>Delivery location and distance</li>
              <li>Selected shipping method</li>
              <li>Free shipping available for orders above ₹50,000</li>
            </ul>
          `
        },
        {
          title: 'Delivery Information',
          content: `
            <h3>Delivery Process</h3>
            <p>Our delivery process includes:</p>
            <ul>
              <li>Order confirmation and processing</li>
              <li>Tracking information provided via email</li>
              <li>SMS notifications for delivery updates</li>
              <li>Signature required for high-value items</li>
            </ul>

            <h3>Delivery Locations</h3>
            <p>We deliver to:</p>
            <ul>
              <li>All major cities across India</li>
              <li>Business addresses and data centers</li>
              <li>Residential addresses (with restrictions)</li>
              <li>International shipping available on request</li>
            </ul>
          `
        },
        {
          title: 'Special Handling',
          content: `
            <h3>Enterprise Equipment</h3>
            <p>For server hardware and enterprise equipment:</p>
            <ul>
              <li>Professional packaging and handling</li>
              <li>Insurance coverage included</li>
              <li>Installation services available</li>
              <li>Technical support during setup</li>
            </ul>

            <h3>Damaged or Missing Items</h3>
            <p>If you receive damaged or missing items:</p>
            <ul>
              <li>Contact us within 48 hours of delivery</li>
              <li>Provide photos of damaged packaging/items</li>
              <li>Keep all original packaging materials</li>
              <li>We'll arrange replacement or refund promptly</li>
            </ul>
          `
        }
      ]
    }
  }
};

export default function Policies() {
  const { type } = useParams();
  const [selectedPolicy, setSelectedPolicy] = useState<string>('privacy');

  useEffect(() => {
    if (type && type in policyTypes) {
      setSelectedPolicy(type);
    }
  }, [type]);

  const policy = policyTypes[selectedPolicy as keyof typeof policyTypes];

  if (!policy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Policy Not Found</h1>
          <p className="text-muted-foreground">The requested policy page could not be found.</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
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
              <BreadcrumbPage>Policies</BreadcrumbPage>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{policy.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Policy Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Tabs value={selectedPolicy} onValueChange={setSelectedPolicy} className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
              {Object.entries(policyTypes).map(([key, policyInfo]) => (
                <TabsTrigger key={key} value={key} className="flex items-center space-x-2">
                  <policyInfo.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{policyInfo.title}</span>
                  <span className="sm:hidden">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Policy Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader className="text-center pb-8">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-primary/10 p-4 rounded-2xl">
                  <policy.icon className="h-10 w-10 text-primary" />
                </div>
              </div>
              <CardTitle className="text-3xl lg:text-4xl mb-4">{policy.title}</CardTitle>
              <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  Last updated: {formatDate(policy.lastUpdated)}
                </div>
                <Badge variant="outline" className="flex items-center">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Current Version
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-8">
              {/* Introduction */}
              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {policy.content.introduction}
                </p>
              </div>

              <Separator />

              {/* Policy Sections */}
              <div className="space-y-8">
                {policy.content.sections.map((section, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="space-y-4"
                  >
                    <h2 className="text-2xl font-semibold">{section.title}</h2>
                    <div 
                      className="prose prose-lg max-w-none text-muted-foreground"
                      dangerouslySetInnerHTML={{ __html: section.content }}
                    />
                    {index < policy.content.sections.length - 1 && (
                      <Separator className="mt-8" />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Contact Information */}
              <div className="bg-muted/30 rounded-xl p-6 mt-12">
                <h3 className="text-xl font-semibold mb-4">Questions About This Policy?</h3>
                <p className="text-muted-foreground mb-4">
                  If you have any questions about this {policy.title.toLowerCase()}, please contact us:
                </p>
                <div className="space-y-2 text-sm">
                  <p><strong>Email:</strong> legal@serverwale.com</p>
                  <p><strong>Phone:</strong> +91-XXX-XXX-XXXX</p>
                  <p><strong>Address:</strong> 123 Tech Park, Mumbai, Maharashtra 400001</p>
                </div>
              </div>

              {/* Effective Date */}
              <div className="text-center pt-8 border-t">
                <p className="text-sm text-muted-foreground">
                  This {policy.title.toLowerCase()} is effective as of {formatDate(policy.lastUpdated)} and 
                  applies to all users of Serverwale's services.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Additional Policies */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold mb-6">Related Policies</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(policyTypes)
              .filter(([key]) => key !== selectedPolicy)
              .slice(0, 2)
              .map(([key, policyInfo]) => (
                <Card key={key} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedPolicy(key)}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <policyInfo.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{policyInfo.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          Last updated: {formatDate(policyInfo.lastUpdated)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {policyInfo.content.introduction.substring(0, 120)}...
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}