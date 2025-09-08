import React from 'react';
import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock, Tag, Share2, BookmarkPlus, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../components/ui/breadcrumb';
import { Separator } from '../components/ui/separator';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

// Mock blog post data - in real app would fetch based on slug
const mockPost = {
  id: '1',
  title: 'The Future of Enterprise Server Infrastructure in 2024',
  slug: 'future-enterprise-server-infrastructure-2024',
  excerpt: 'Explore the latest trends and technologies shaping enterprise server infrastructure, from edge computing to AI-powered management.',
  coverImage: 'https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxkZWRpY2F0ZWQlMjBzZXJ2ZXIlMjBob3N0aW5nfGVufDF8fHx8MTc1NzE3MDM5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  author: 'Rajesh Sharma',
  authorRole: 'Founder & CEO',
  publishedAt: '2024-01-15',
  readTime: '8 min read',
  tags: ['infrastructure', 'enterprise', 'trends'],
  category: 'Technology',
  content: `
    <p>The enterprise server infrastructure landscape is undergoing rapid transformation. As businesses increasingly rely on digital operations, the demand for more efficient, scalable, and intelligent server solutions continues to grow.</p>

    <h2>Edge Computing Revolution</h2>
    <p>One of the most significant trends shaping 2024 is the widespread adoption of edge computing. Organizations are moving computational resources closer to data sources and end-users to reduce latency and improve performance.</p>

    <blockquote>
      "Edge computing isn't just about reducing latency—it's about creating more resilient and responsive business operations." - Industry Expert
    </blockquote>

    <h2>AI-Powered Infrastructure Management</h2>
    <p>Artificial Intelligence is revolutionizing how we manage server infrastructure. From predictive maintenance to automated scaling, AI is making server management more efficient and proactive.</p>

    <ul>
      <li>Predictive failure analysis</li>
      <li>Automated resource optimization</li>
      <li>Intelligent workload distribution</li>
      <li>Enhanced security monitoring</li>
    </ul>

    <h2>Sustainability Focus</h2>
    <p>Environmental consciousness is driving significant changes in server design and data center operations. Companies are increasingly prioritizing energy-efficient solutions and carbon-neutral operations.</p>

    <h3>Key Sustainability Initiatives:</h3>
    <ol>
      <li>Energy-efficient processor architectures</li>
      <li>Advanced cooling technologies</li>
      <li>Renewable energy adoption</li>
      <li>Hardware lifecycle optimization</li>
    </ol>

    <h2>Hybrid and Multi-Cloud Strategies</h2>
    <p>The future of enterprise infrastructure lies in hybrid approaches that combine on-premise, cloud, and edge resources. This flexibility allows organizations to optimize for performance, cost, and compliance requirements.</p>

    <h2>Security-First Design</h2>
    <p>With increasing cyber threats, security is being built into the foundation of server infrastructure rather than added as an afterthought. Zero-trust architectures and hardware-level security features are becoming standard.</p>

    <h2>Conclusion</h2>
    <p>The enterprise server infrastructure of 2024 will be more intelligent, sustainable, and secure than ever before. Organizations that embrace these trends will be better positioned to compete in an increasingly digital world.</p>

    <p>At Serverwale, we're committed to staying ahead of these trends and providing our customers with cutting-edge solutions that prepare them for the future of enterprise computing.</p>
  `
};

const relatedPosts = [
  {
    id: '2',
    title: 'Cloud vs On-Premise: Making the Right Choice',
    slug: 'cloud-vs-on-premise-business-choice',
    excerpt: 'A comprehensive guide to help you decide between cloud hosting and on-premise solutions.',
    coverImage: 'https://images.unsplash.com/flagged/photo-1579274216947-86eaa4b00475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjB0ZWNobm9sb2d5JTIwZGF0YSUyMGNlbnRlcnxlbnwxfHx8fDE3NTcxNzAzMTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    readTime: '6 min read'
  },
  {
    id: '3',
    title: 'Cybersecurity Best Practices for Server Management',
    slug: 'cybersecurity-best-practices-server-management',
    excerpt: 'Essential security measures every business should implement to protect their server infrastructure.',
    coverImage: 'https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHh0ZWNoJTIwbW9kZXJuJTIwb2ZmaWNlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzE3MDM5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    readTime: '10 min read'
  }
];

export default function BlogPost() {
  const { slug } = useParams();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: mockPost.title,
          text: mockPost.excerpt,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Article link copied to clipboard!');
    }
  };

  const handleBookmark = () => {
    toast.success('Article bookmarked!');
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
              <BreadcrumbLink href="/blog">Blog</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{mockPost.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/blog">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Link>
        </Button>

        {/* Article Header */}
        <motion.article
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="space-y-6">
            <div className="space-y-4">
              <Badge variant="secondary">{mockPost.category}</Badge>
              <h1 className="text-3xl lg:text-5xl font-bold leading-tight">
                {mockPost.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {mockPost.excerpt}
              </p>
            </div>

            {/* Article Meta */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4 border-y">
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  <div>
                    <span className="font-medium text-foreground">{mockPost.author}</span>
                    <span className="block text-xs">{mockPost.authorRole}</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {formatDate(mockPost.publishedAt)}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {mockPost.readTime}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm" onClick={handleBookmark}>
                  <BookmarkPlus className="h-4 w-4 mr-2" />
                  Bookmark
                </Button>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {mockPost.tags.map(tag => (
                <Badge key={tag} variant="outline">
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </motion.article>

        {/* Featured Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <div className="aspect-video rounded-2xl overflow-hidden">
            <ImageWithFallback
              src={mockPost.coverImage}
              alt={mockPost.title}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Article Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="prose prose-lg max-w-none mb-12"
        >
          <div
            className="space-y-6 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: mockPost.content }}
          />
        </motion.div>

        <Separator className="my-12" />

        {/* Author Bio */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-12"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-1">{mockPost.author}</h3>
                  <p className="text-primary font-medium mb-3">{mockPost.authorRole}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    With over 15 years of experience in enterprise technology, Rajesh leads Serverwale's 
                    vision for innovative server solutions. He's passionate about helping businesses 
                    leverage technology for growth and efficiency.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Related Posts */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {relatedPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="aspect-video overflow-hidden">
                    <ImageWithFallback
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                      <Link to={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-1" />
                        {post.readTime}
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link to={`/blog/${post.slug}`}>
                          <MessageCircle className="h-4 w-4 mr-1" />
                          Read More
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-20 bg-primary text-primary-foreground rounded-2xl p-8 lg:p-12 text-center"
        >
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            Ready to Upgrade Your Server Infrastructure?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Let our experts help you implement the latest technologies and best practices 
            discussed in this article. Contact us for a personalized consultation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">Get Expert Consultation</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link to="/products">View Our Solutions</Link>
            </Button>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}