import { motion } from 'framer-motion';
import { 
  Users, 
  Award, 
  Globe, 
  Target, 
  Heart, 
  Lightbulb,
  Shield,
  TrendingUp,
  Clock,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const values = [
  {
    icon: Target,
    title: 'Precision',
    description: 'Every PCB meets exact specifications with zero compromise on quality'
  },
  {
    icon: Heart,
    title: 'Customer First',
    description: 'Your success is our priority, with dedicated support every step of the way'
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Cutting-edge technology and processes to stay ahead of industry demands'
  },
  {
    icon: Shield,
    title: 'Reliability',
    description: 'Consistent quality and on-time delivery you can count on'
  }
];

const milestones = [
  { year: '2015', event: 'Founded with a vision to revolutionize PCB manufacturing' },
  { year: '2017', event: 'Achieved ISO 9001:2015 certification' },
  { year: '2019', event: 'Expanded to serve 50+ countries globally' },
  { year: '2021', event: 'Launched advanced flex PCB capabilities' },
  { year: '2023', event: 'Reached 50,000+ completed projects milestone' },
  { year: '2024', event: 'Introduced AI-powered quality control systems' }
];

const team = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    bio: '15+ years in electronics manufacturing, former Intel engineer',
    avatar: 'SJ'
  },
  {
    name: 'Michael Chen',
    role: 'CTO',
    bio: 'PhD in Electrical Engineering, expert in advanced PCB technologies',
    avatar: 'MC'
  },
  {
    name: 'Emily Rodriguez',
    role: 'VP of Operations',
    bio: 'Lean manufacturing specialist with global supply chain expertise',
    avatar: 'ER'
  },
  {
    name: 'David Kim',
    role: 'Head of Quality',
    bio: 'IPC certified trainer with 20+ years in quality assurance',
    avatar: 'DK'
  }
];

const stats = [
  { number: '50,000+', label: 'Projects Completed', icon: TrendingUp },
  { number: '80+', label: 'Countries Served', icon: Globe },
  { number: '24hrs', label: 'Fastest Turnaround', icon: Clock },
  { number: '99.8%', label: 'Quality Rate', icon: Award }
];

export function About() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-8 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-foreground">
              About <span className="text-primary">Caelorium</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              We're passionate about transforming ideas into reality through precision PCB manufacturing. 
              Since 2015, we've been the trusted partner for engineers and companies worldwide, 
              delivering excellence in every board we produce.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Our Mission</h2>
              <p className="text-lg text-muted-foreground">
                To democratize access to high-quality PCB manufacturing by combining cutting-edge technology 
                with exceptional service. We believe every innovator deserves reliable, fast, and affordable 
                PCB solutions to bring their ideas to life.
              </p>
              <div className="space-y-4">
                {[
                  'Deliver uncompromising quality in every PCB',
                  'Provide lightning-fast turnaround times',
                  'Offer transparent, competitive pricing',
                  'Support innovation across all industries'
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Our Vision</h2>
              <p className="text-lg text-muted-foreground">
                To be the world's most trusted PCB manufacturing partner, enabling breakthrough innovations 
                in electronics. We envision a future where geographical boundaries don't limit access to 
                world-class manufacturing capabilities.
              </p>
              <Card className="border-0 bg-primary/5">
                <CardContent className="p-6">
                  <blockquote className="text-lg italic text-foreground">
                    "Every PCB we manufacture carries someone's dream. Our job is to make sure 
                    that dream becomes reality with the highest quality and reliability."
                  </blockquote>
                  <cite className="text-sm text-muted-foreground mt-4 block">
                    — Sarah Johnson, CEO & Founder
                  </cite>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full text-center border-0 bg-card hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 space-y-4">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <IconComponent className="h-8 w-8 mx-auto mb-2 text-primary-foreground/80" />
                  <div className="text-3xl lg:text-4xl font-bold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-primary-foreground/80">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Our Journey</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Key milestones in our growth and innovation
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-primary/20"></div>
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative flex items-center space-x-6"
                  >
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 relative z-10">
                      <div className="w-3 h-3 bg-primary-foreground rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <div className="text-lg font-semibold text-primary">{milestone.year}</div>
                      <div className="text-foreground">{milestone.event}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Leadership Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Meet the experts driving our mission forward
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="text-center border-0 bg-card hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 space-y-4">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-2xl font-bold text-primary">{member.avatar}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                      <p className="text-primary font-medium">{member.role}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}