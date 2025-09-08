import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Share2, Heart, Zap, Shield, Clock, Award, Check, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../components/ui/breadcrumb';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner@2.0.3';
import ProductCard from '../components/ProductCard';

// Mock product data - in real app would fetch from API
const mockProduct = {
  id: '1',
  title: 'Enterprise Server E3-1240',
  slug: 'enterprise-server-e3-1240',
  sku: 'SRV-E3-1240',
  price: 45000,
  originalPrice: 50000,
  images: [
    'https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxkZWRpY2F0ZWQlMjBzZXJ2ZXIlMjBob3N0aW5nfGVufDF8fHx8MTc1NzE3MDM5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/flagged/photo-1579274216947-86eaa4b00475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjB0ZWNobm9sb2d5JTIwZGF0YSUyMGNlbnRlcnxlbnwxfHx8fDE3NTcxNzAzMTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
  ],
  badge: 'Popular',
  featured: true,
  category: 'servers',
  tags: ['enterprise', 'high-performance', 'intel-xeon'],
  rating: 4.8,
  reviewCount: 156,
  description: 'High-performance enterprise server powered by Intel Xeon E3-1240 processor. Perfect for business-critical applications requiring maximum reliability and performance.',
  features: [
    'Intel Xeon E3-1240 Quad-Core Processor',
    '32GB DDR4 ECC RAM (Expandable to 128GB)',
    '1TB NVMe SSD + 2TB HDD Storage',
    'Redundant Power Supply Units',
    'Remote Management Interface',
    '24/7 Hardware Monitoring'
  ],
  specifications: {
    'Processor': 'Intel Xeon E3-1240 v6 (3.7GHz, 4 cores/8 threads)',
    'Memory': '32GB DDR4 ECC RAM',
    'Storage': '1TB NVMe SSD + 2TB SATA HDD',
    'Network': 'Dual Gigabit Ethernet',
    'Power': 'Redundant 750W PSU',
    'Form Factor': '1U Rackmount',
    'OS Support': 'Windows Server, Linux, VMware',
    'Warranty': '3 Years Onsite'
  },
  benefits: [
    {
      icon: Zap,
      title: 'High Performance',
      description: 'Intel Xeon processor delivers exceptional computing power for demanding workloads.'
    },
    {
      icon: Shield,
      title: 'Enterprise Reliability',
      description: 'ECC memory and redundant components ensure maximum uptime and data integrity.'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock technical support and hardware monitoring included.'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Enterprise-grade components with comprehensive 3-year warranty.'
    }
  ]
};

const relatedProducts = [
  {
    id: '2',
    title: 'Cloud VPS Pro 8GB',
    slug: 'cloud-vps-pro-8gb',
    sku: 'VPS-PRO-8GB',
    price: 8999,
    image: 'https://images.unsplash.com/flagged/photo-1579274216947-86eaa4b00475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjB0ZWNobm9sb2d5JTIwZGF0YSUyMGNlbnRlcnxlbnwxfHx8fDE3NTcxNzAzMTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    badge: 'Best Value',
    featured: true,
    category: 'hosting'
  },
  {
    id: '3',
    title: 'Network Switch 24-Port',
    slug: 'network-switch-24-port',
    sku: 'NSW-24P-GIG',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHh0ZWNoJTIwbW9kZXJuJTIwb2ZmaWNlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzE3MDM5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    badge: 'New',
    featured: true,
    category: 'network'
  }
];

export default function ProductDetail() {
  const { slug } = useParams();
  const { addItem, openCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id: mockProduct.id,
      title: mockProduct.title,
      slug: mockProduct.slug,
      sku: mockProduct.sku,
      price: mockProduct.price,
      image: mockProduct.images[0],
    });

    toast.success(`${mockProduct.title} added to cart!`, {
      action: {
        label: 'View Cart',
        onClick: () => openCart(),
      },
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: mockProduct.title,
          text: mockProduct.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback - copy to clipboard
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Product link copied to clipboard!');
    }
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
              <BreadcrumbLink href="/products">Products</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{mockProduct.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/products">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
        </Button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden border-2">
                <ImageWithFallback
                  src={mockProduct.images[selectedImage]}
                  alt={mockProduct.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {mockProduct.images.length > 1 && (
                <div className="flex space-x-2">
                  {mockProduct.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square w-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        index === selectedImage
                          ? 'border-primary'
                          : 'border-muted hover:border-primary/50'
                      }`}
                    >
                      <ImageWithFallback
                        src={image}
                        alt={`${mockProduct.title} view ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <div>
              {mockProduct.badge && (
                <Badge className="mb-2">{mockProduct.badge}</Badge>
              )}
              <h1 className="text-3xl lg:text-4xl font-bold">{mockProduct.title}</h1>
              <p className="text-muted-foreground">SKU: {mockProduct.sku}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(mockProduct.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{mockProduct.rating}</span>
              <span className="text-sm text-muted-foreground">
                ({mockProduct.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-primary">
                  ₹{mockProduct.price.toLocaleString()}
                </span>
                {mockProduct.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    ₹{mockProduct.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                *Prices exclude taxes. Contact sales for final pricing
              </p>
            </div>

            {/* Description */}
            <p className="text-lg leading-relaxed">{mockProduct.description}</p>

            {/* Key Features */}
            <div>
              <h3 className="font-semibold mb-3">Key Features:</h3>
              <div className="grid grid-cols-1 gap-2">
                {mockProduct.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <Check className="h-5 w-5 text-green-500 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={handleAddToCart} size="lg" className="flex-1">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="px-4"
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current text-red-500' : ''}`} />
                </Button>
                <Button variant="outline" size="lg" onClick={handleShare} className="px-4">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Details Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-16"
        >
          <Tabs defaultValue="specifications" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="specifications">Specifications</TabsTrigger>
              <TabsTrigger value="benefits">Benefits</TabsTrigger>
              <TabsTrigger value="support">Support</TabsTrigger>
            </TabsList>
            
            <TabsContent value="specifications" className="mt-8">
              <Card>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries(mockProduct.specifications).map(([key, value]) => (
                      <div key={key} className="flex flex-col space-y-2">
                        <span className="font-medium text-sm text-muted-foreground uppercase tracking-wider">
                          {key}
                        </span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="benefits" className="mt-8">
              <div className="grid md:grid-cols-2 gap-6">
                {mockProduct.benefits.map((benefit, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-primary/10 p-3 rounded-lg">
                          <benefit.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-2">{benefit.title}</h3>
                          <p className="text-muted-foreground">{benefit.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="support" className="mt-8">
              <Card>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h3 className="font-semibold mb-3">What's Included</h3>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-green-500" />
                        <span>3-Year On-site Hardware Warranty</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-green-500" />
                        <span>24/7 Technical Support</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-green-500" />
                        <span>Remote Management Setup</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-green-500" />
                        <span>Free Installation & Configuration</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-3">Support Channels</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Phone Support</h4>
                        <p className="text-sm text-muted-foreground">+91-XXX-XXX-XXXX</p>
                        <p className="text-sm text-muted-foreground">Available 24/7</p>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-medium mb-2">Email Support</h4>
                        <p className="text-sm text-muted-foreground">support@serverwale.com</p>
                        <p className="text-sm text-muted-foreground">Response within 2 hours</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Related Products */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-20"
        >
          <h2 className="text-2xl font-bold mb-8">Related Products</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {relatedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-20 bg-muted/30 rounded-2xl p-8 lg:p-12 text-center"
        >
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            Need Help Choosing the Right Server?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our technical experts are here to help you find the perfect server solution 
            for your specific requirements. Get personalized recommendations today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/contact">Contact Sales Team</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/products">Browse All Products</Link>
            </Button>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}