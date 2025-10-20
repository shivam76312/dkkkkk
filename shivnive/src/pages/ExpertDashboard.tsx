import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { BookOpen, MessageSquare, TrendingUp, Users } from 'lucide-react';

export default function ExpertDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!user) {
    navigate('/auth');
    return null;
  }

  if (user.role !== 'expert') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="inline-flex p-8 bg-destructive/10 rounded-full">
            <Users className="h-16 w-16 text-destructive" />
          </div>
          <h2 className="text-2xl font-bold">Access Denied</h2>
          <p className="text-muted-foreground">This page is only accessible to agricultural experts</p>
          <Button onClick={() => navigate('/')} className="glow-button mt-4">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const features = [
    {
      icon: <MessageSquare className="h-8 w-8 text-primary" />,
      title: 'Farmer Consultations',
      description: 'Provide expert advice to farmers on crop management and best practices',
      action: 'View Requests',
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: 'Knowledge Base',
      description: 'Create and manage educational content for the farming community',
      action: 'Manage Content',
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: 'Market Analysis',
      description: 'Access detailed market trends and pricing analytics',
      action: 'View Analytics',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Community Forums',
      description: 'Engage with farmers and answer their questions',
      action: 'Join Forum',
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Expert Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user.name}! Manage your consultations and help farmers succeed
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-4">
            <p className="text-sm text-muted-foreground mb-1">Active Consultations</p>
            <p className="text-3xl font-bold text-primary">12</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-sm text-muted-foreground mb-1">Farmers Helped</p>
            <p className="text-3xl font-bold text-primary">156</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-sm text-muted-foreground mb-1">Articles Published</p>
            <p className="text-3xl font-bold text-primary">24</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-sm text-muted-foreground mb-1">Rating</p>
            <p className="text-3xl font-bold text-primary">4.8⭐</p>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="glass-card p-6 hover-lift">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                  <Button variant="outline" className="border-primary/30 hover:bg-primary/10">
                    {feature.action}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Placeholder Note */}
        <div className="glass-card p-6 mt-8 bg-primary/5 border-primary/30">
          <h3 className="text-lg font-bold mb-2">🚧 Coming Soon</h3>
          <p className="text-muted-foreground">
            This is a placeholder for the Expert Dashboard. Future features will include:
          </p>
          <ul className="list-disc list-inside mt-3 space-y-1 text-muted-foreground">
            <li>Real-time consultation scheduling and video calls</li>
            <li>Content management system for articles and guides</li>
            <li>Analytics dashboard for market insights</li>
            <li>Community forum moderation tools</li>
            <li>Earnings and payment management</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
