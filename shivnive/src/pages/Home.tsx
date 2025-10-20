import { Button } from '@/components/ui/button';
import { ArrowRight, Leaf, TrendingUp, Users, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Leaf className="h-8 w-8 text-primary" />,
      title: 'Direct Farm Connection',
      description: 'Connect directly with farmers and get fresh produce at the best prices',
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: 'AI Price Predictions',
      description: 'Smart pricing tools powered by AI to help you make informed decisions',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Farmer Community',
      description: 'Join a thriving community of farmers and buyers across India',
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: 'Secure Transactions',
      description: 'Safe and secure payment methods with buyer protection guarantee',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Empowering India's
              <span className="block text-primary mt-2">Agriculture Future</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Connect farmers directly with buyers. AI-powered pricing. Transparent marketplace.
              Building the future of agriculture, together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                onClick={() => navigate('/marketplace')}
                className="glow-button text-lg px-8 py-6 bg-primary hover:bg-primary/90"
              >
                Explore Marketplace
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/auth')}
                className="text-lg px-8 py-6 border-primary/30 hover:bg-primary/10"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-transparent to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Why Choose Agro Vision 360?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're revolutionizing agriculture with technology that benefits everyone
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-card p-6 hover-lift text-center space-y-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex p-4 bg-primary/10 rounded-2xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass-card p-8 md:p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Transform Your Agricultural Business?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of farmers and buyers already using Agro Vision 360
            </p>
            <Button
              size="lg"
              onClick={() => navigate('/auth')}
              className="glow-button text-lg px-8 py-6"
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
