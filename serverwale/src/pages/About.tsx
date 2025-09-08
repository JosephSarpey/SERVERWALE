import React from 'react';
import { motion } from 'motion/react';
import { Award, Users, Target, Zap, Shield, Globe, TrendingUp, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../components/ui/breadcrumb';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Years in Business', value: '15+', icon: Award },
  { label: 'Happy Customers', value: '2,500+', icon: Users },
  { label: 'Servers Deployed', value: '10,000+', icon: Globe },
  { label: 'Uptime Achieved', value: '99.9%', icon: TrendingUp }
];

const values = [
  {
    icon: Shield,
    title: 'Reliability First',
    description: 'We prioritize rock-solid reliability in every solution we provide, ensuring your business never stops running.'
  },
  {
    icon: Zap,
    title: 'Performance Excellence',
    description: 'Our commitment to cutting-edge technology ensures maximum performance for your critical applications.'
  },
  {
    icon: Heart,
    title: 'Customer Success',
    description: 'Your success is our success. We go above and beyond to ensure you achieve your business goals.'
  },
  {
    icon: Target,
    title: 'Innovation Driven',
    description: 'We continuously invest in the latest technologies to keep you ahead of the competition.'
  }
];

const team = [
  {
    name: 'Rajesh Sharma',
    role: 'Founder & CEO',
    bio: '15+ years in enterprise technology. Former Solutions Architect at major tech companies.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face'
  },
  {
    name: 'Priya Patel',
    role: 'CTO',
    bio: 'Expert in cloud infrastructure and enterprise solutions. 12+ years experience in server technologies.',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b04db4ee?w=300&h=300&fit=crop&crop=face'
  },
  {
    name: 'Mohammed Khan',
    role: 'Head of Sales',
    bio: 'Strategic sales leader with deep understanding of enterprise IT needs and solutions.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face'
  },
  {
    name: 'Sneha Reddy',
    role: 'Head of Support',
    bio: 'Passionate about customer success with expertise in technical support and service delivery.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face'
  }
];

const milestones = [
  { year: '2009', event: 'Company Founded', description: 'Started with a vision to democratize enterprise server technology' },
  { year: '2012', event: 'First 100 Customers', description: 'Reached our first major milestone of serving 100 enterprise customers' },
  { year: '2015', event: 'Cloud Services Launch', description: 'Expanded into cloud hosting and virtualization services' },
  { year: '2018', event: '24/7 Support Center', description: 'Established round-the-clock technical support operations' },
  { year: '2020', event: '5,000 Servers Deployed', description: 'Milestone achievement in server deployment and management' },
  { year: '2022', event: 'AI Integration', description: 'Integrated AI-powered monitoring and predictive maintenance' },
  { year: '2024', event: 'Sustainable Operations', description: 'Achieved carbon-neutral data center operations' }
];

export default function About() {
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
              <BreadcrumbPage>About</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="w-fit">About Serverwale</Badge>
              <h1 className="text-3xl lg:text-5xl font-bold">
                Powering Business Growth Through 
                <span className="text-primary"> Reliable Technology</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Since 2009, we've been dedicated to providing enterprise-grade server solutions, 
                cloud hosting, and network infrastructure that businesses can depend on. Our mission 
                is to make advanced technology accessible, reliable, and affordable for organizations 
                of all sizes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link to="/contact">Get Started</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/products">View Products</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHh0ZWNoJTIwbW9kZXJuJTIwb2ZmaWNlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzE3MDM5M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Serverwale Office"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </motion.section>

        {/* Stats Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0 space-y-4">
                    <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
                      <stat.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold">{stat.value}</div>
                      <div className="text-muted-foreground">{stat.label}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              These values guide every decision we make and every solution we deliver
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full p-6 text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-0 space-y-4">
                    <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Industry experts passionate about delivering exceptional technology solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square overflow-hidden">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {member.bio}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Timeline Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Key milestones in our growth and evolution as a technology leader
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-border transform lg:-translate-x-px"></div>
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 lg:left-1/2 w-3 h-3 bg-primary rounded-full transform -translate-x-1.5 lg:-translate-x-1.5 z-10"></div>
                  
                  {/* Content */}
                  <div className={`flex-1 ml-12 lg:ml-0 ${
                    index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'
                  }`}>
                    <Card className="p-6">
                      <CardContent className="p-0">
                        <div className="flex items-center space-x-3 mb-3">
                          <Badge variant="outline" className="font-bold">
                            {milestone.year}
                          </Badge>
                          <h3 className="text-xl font-semibold">{milestone.event}</h3>
                        </div>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary text-primary-foreground rounded-2xl p-8 lg:p-12 text-center"
        >
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Experience the Serverwale Difference?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
            Join thousands of satisfied customers who trust us with their critical infrastructure needs. 
            Let's discuss how we can power your business growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">Contact Our Team</Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link to="/products">Explore Solutions</Link>
            </Button>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}