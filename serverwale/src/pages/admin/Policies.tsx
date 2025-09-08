import React, { useState } from 'react';
import { Save, FileText, Shield, RefreshCw, Truck } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Textarea } from '../../components/ui/textarea';
import { Alert, AlertDescription } from '../../components/ui/alert';

// Mock policies data
const mockPolicies = {
  privacy: {
    type: 'privacy',
    content: `# Privacy Policy

Last updated: January 15, 2024

## Information We Collect

We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support.

## How We Use Your Information

We use the information we collect to:
- Provide, maintain, and improve our services
- Process transactions and send related information
- Respond to your comments and questions
- Send you technical notices and support messages

## Information Sharing

We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.

## Data Security

We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.

## Contact Us

If you have any questions about this Privacy Policy, please contact us at privacy@serverwale.com.`,
    updatedAt: '2024-01-15T10:30:00Z'
  },
  terms: {
    type: 'terms',
    content: `# Terms of Service

Last updated: January 15, 2024

## Acceptance of Terms

By accessing and using Serverwale services, you accept and agree to be bound by the terms and provision of this agreement.

## Service Description

Serverwale provides web hosting, server management, and related technical services to businesses and individuals.

## User Responsibilities

Users are responsible for:
- Maintaining the confidentiality of account information
- All activities that occur under their account
- Compliance with applicable laws and regulations

## Service Availability

We strive to maintain 99.9% uptime for our services, but we do not guarantee uninterrupted service availability.

## Limitation of Liability

Serverwale shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use of our services.

## Contact Information

For questions regarding these terms, contact us at legal@serverwale.com.`,
    updatedAt: '2024-01-15T10:30:00Z'
  },
  refund: {
    type: 'refund',
    content: `# Refund Policy

Last updated: January 15, 2024

## 30-Day Money Back Guarantee

We offer a 30-day money-back guarantee for all new hosting accounts. If you're not satisfied with our service, you can request a full refund within 30 days of your initial purchase.

## Refund Process

To request a refund:
1. Contact our billing department at billing@serverwale.com
2. Provide your account details and reason for refund
3. Allow 5-7 business days for processing

## Exceptions

The following services are not eligible for refunds:
- Domain name registrations
- SSL certificates
- Setup fees
- Third-party services

## Partial Refunds

For annual plans, partial refunds may be available on a pro-rated basis after the initial 30-day period, subject to our discretion.

## Contact Us

For refund requests or questions, contact billing@serverwale.com.`,
    updatedAt: '2024-01-15T10:30:00Z'
  },
  shipping: {
    type: 'shipping',
    content: `# Shipping Policy

Last updated: January 15, 2024

## Physical Products

For physical hardware orders:

## Shipping Methods

- Standard Shipping (5-7 business days): Free for orders over $500
- Express Shipping (2-3 business days): $25
- Overnight Shipping (1 business day): $50

## Processing Time

Orders are typically processed within 1-2 business days. Custom configurations may require additional processing time.

## Shipping Locations

We currently ship to:
- United States (all 50 states)
- Canada
- European Union countries

## Tracking

All shipments include tracking information that will be emailed to you once your order ships.

## Damaged Items

If you receive a damaged item, please contact us within 48 hours at shipping@serverwale.com with photos of the damage.

## Contact Information

For shipping questions, contact shipping@serverwale.com.`,
    updatedAt: '2024-01-15T10:30:00Z'
  }
};

const policyTypes = [
  { key: 'privacy', label: 'Privacy Policy', icon: Shield },
  { key: 'terms', label: 'Terms of Service', icon: FileText },
  { key: 'refund', label: 'Refund Policy', icon: RefreshCw },
  { key: 'shipping', label: 'Shipping Policy', icon: Truck }
];

export default function AdminPolicies() {
  const [activePolicy, setActivePolicy] = useState('privacy');
  const [content, setContent] = useState(mockPolicies[activePolicy as keyof typeof mockPolicies].content);
  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handlePolicyChange = (policyKey: string) => {
    if (hasChanges) {
      if (!confirm('You have unsaved changes. Are you sure you want to switch policies?')) {
        return;
      }
    }
    setActivePolicy(policyKey);
    setContent(mockPolicies[policyKey as keyof typeof mockPolicies].content);
    setHasChanges(false);
  };

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    // TODO: Implement save logic
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Saving policy:', activePolicy, content);
    setHasChanges(false);
    setIsSaving(false);
  };

  const currentPolicy = mockPolicies[activePolicy as keyof typeof mockPolicies];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Policies</h1>
          <p className="text-muted-foreground">
            Manage your website policies and legal documents
          </p>
        </div>
        <Button 
          onClick={handleSave} 
          disabled={!hasChanges || isSaving}
          className="min-w-[100px]"
        >
          <Save className="w-4 h-4 mr-2" />
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      {hasChanges && (
        <Alert>
          <AlertDescription>
            You have unsaved changes. Don't forget to save before switching policies.
          </AlertDescription>
        </Alert>
      )}

      {/* Policy Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {policyTypes.map((policy) => {
          const Icon = policy.icon;
          const policyData = mockPolicies[policy.key as keyof typeof mockPolicies];
          return (
            <Card key={policy.key}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{policy.label}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {policyData.content.split('\n').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  Updated {new Date(policyData.updatedAt).toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Policy Editor */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Policy Editor</CardTitle>
            <div className="text-sm text-muted-foreground">
              Last updated: {new Date(currentPolicy.updatedAt).toLocaleString()}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activePolicy} onValueChange={handlePolicyChange}>
            <TabsList className="grid w-full grid-cols-4">
              {policyTypes.map((policy) => {
                const Icon = policy.icon;
                return (
                  <TabsTrigger key={policy.key} value={policy.key} className="flex items-center space-x-2">
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{policy.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {policyTypes.map((policy) => (
              <TabsContent key={policy.key} value={policy.key} className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="content" className="text-base font-semibold">
                      {policy.label} Content
                    </Label>
                    <div className="text-sm text-muted-foreground">
                      Markdown supported
                    </div>
                  </div>
                  <Textarea
                    id="content"
                    value={content}
                    onChange={(e) => handleContentChange(e.target.value)}
                    className="min-h-[500px] font-mono text-sm"
                    placeholder={`Enter your ${policy.label.toLowerCase()} content here...`}
                  />
                  <div className="text-xs text-muted-foreground">
                    <strong>Tip:</strong> Use Markdown formatting for headers (#), lists (-), and links ([text](url)).
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Preview Card */}
      <Card>
        <CardHeader>
          <CardTitle>Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none">
            <div className="whitespace-pre-wrap text-sm leading-relaxed">
              {content.split('\n').map((line, index) => {
                if (line.startsWith('# ')) {
                  return <h1 key={index} className="text-xl font-bold mt-4 mb-2">{line.substring(2)}</h1>;
                }
                if (line.startsWith('## ')) {
                  return <h2 key={index} className="text-lg font-semibold mt-3 mb-2">{line.substring(3)}</h2>;
                }
                if (line.startsWith('- ')) {
                  return <li key={index} className="ml-4">{line.substring(2)}</li>;
                }
                if (line.trim() === '') {
                  return <br key={index} />;
                }
                return <p key={index} className="mb-2">{line}</p>;
              })}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}