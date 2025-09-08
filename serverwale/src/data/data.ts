import { Server, Users, Clock, Award, Shield, Zap, TrendingUp } from 'lucide-react';

export const featuredProducts = [
  {
    id: '1',
    title: 'Enterprise Server E3-1240',
    slug: 'enterprise-server-e3-1240',
    sku: 'SRV-E3-1240',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxkZWRpY2F0ZWQlMjBzZXJ2ZXIlMjBob3N0aW5nfGVufDF8fHx8MTc1NzE3MDM5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: 'Popular',
    featured: true,
    category: 'servers',
    description: 'High-performance enterprise server with Intel Xeon E3-1240 processor, ideal for business-critical applications.'
  },
  {
    id: '2',
    title: 'Cloud VPS Pro 8GB',
    slug: 'cloud-vps-pro-8gb',
    sku: 'VPS-PRO-8GB',
    price: 8999,
    image: 'https://images.unsplash.com/flagged/photo-1579274216947-86eaa4b00475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjB0ZWNobm9sb2d5JTIwZGF0YSUyMGNlbnRlcnxlbnwxfHx8fDE3NTcxNzAzMTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: 'Best Value',
    featured: true,
    category: 'hosting',
    description: 'High-performance virtual private server with 8GB RAM, perfect for growing businesses.'
  },
  {
    id: '3',
    title: 'Network Switch 24-Port',
    slug: 'network-switch-24-port',
    sku: 'NSW-24P-GIG',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHh0ZWNoJTIwbW9kZXJuJTIwb2ZmaWNlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzE3MDM5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    badge: 'New',
    featured: true,
    category: 'network',
    description: '24-port Gigabit Ethernet switch with advanced management features for enterprise networks.'
  }
];

export const stats = [
  { icon: Users, label: 'Happy Clients', value: '2500+' },
  { icon: Server, label: 'Servers Deployed', value: '10K+' },
  { icon: Clock, label: 'Uptime', value: '99.9%' },
  { icon: Award, label: 'Years Experience', value: '15+' }
];

export const features = [
  {
    icon: Shield,
    title: 'Advanced Security',
    description: 'Multi-layered security with DDoS protection, firewalls, and 24/7 monitoring to keep your data safe.'
  },
  {
    icon: Clock,
    title: '24/7 Expert Support',
    description: 'Round-the-clock technical support from certified engineers. Get help whenever you need it.'
  },
  {
    icon: Zap,
    title: 'Lightning Fast Performance',
    description: 'Optimized infrastructure with high-speed networks and premium bandwidth for exceptional performance.'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CTO at TechCorp',
    content: 'The server performance has been exceptional. Our website load times have improved by 70% since we migrated.',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'DevOps Lead at InnovateX',
    content: '24/7 support is a game-changer. The team is always there when we need them, day or night.',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Director of IT at GlobalNet',
    content: 'The security features give us peace of mind. We know our data is in safe hands.',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg'
  }
];

export default {
  featuredProducts,
  stats,
  features,
  testimonials
};
