import { Leaf, Target, Eye, Users } from 'lucide-react';

export default function About() {
  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      bio: '20+ years in agriculture technology',
    },
    {
      name: 'Priya Sharma',
      role: 'CTO',
      bio: 'AI/ML expert, former tech lead at major agritech firm',
    },
    {
      name: 'Dr. Amit Patel',
      role: 'Chief Agricultural Officer',
      bio: 'Ph.D. in Agricultural Sciences, 15+ years field experience',
    },
    {
      name: 'Sneha Reddy',
      role: 'Head of Operations',
      bio: 'Supply chain expert, MBA from IIM',
    },
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex p-6 bg-primary/10 rounded-2xl mb-6">
            <Leaf className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Agro Vision 360</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Empowering Indian agriculture through technology, connecting farmers directly with buyers,
            and building a sustainable future for farming communities.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="glass-card p-8">
            <div className="flex items-center space-x-3 mb-4">
              <Target className="h-8 w-8 text-primary" />
              <h2 className="text-2xl font-bold">Our Mission</h2>
            </div>
            <p className="text-muted-foreground">
              To revolutionize Indian agriculture by eliminating middlemen, ensuring fair prices for farmers,
              and providing consumers with fresh, quality produce directly from the source. We leverage AI and
              technology to make farming more profitable and sustainable.
            </p>
          </div>

          <div className="glass-card p-8">
            <div className="flex items-center space-x-3 mb-4">
              <Eye className="h-8 w-8 text-primary" />
              <h2 className="text-2xl font-bold">Our Vision</h2>
            </div>
            <p className="text-muted-foreground">
              To become India's most trusted agricultural marketplace, where every farmer has access to fair
              markets, modern technology, and financial independence. We envision a future where agriculture
              is profitable, sustainable, and powered by innovation.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="glass-card p-8 mb-16">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">10,000+</p>
              <p className="text-muted-foreground">Active Farmers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">50,000+</p>
              <p className="text-muted-foreground">Happy Buyers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">₹100Cr+</p>
              <p className="text-muted-foreground">Transactions</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">28</p>
              <p className="text-muted-foreground">States Covered</p>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Users className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Our Team</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Led by industry experts passionate about transforming Indian agriculture
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="glass-card p-6 text-center hover-lift">
                <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                <p className="text-sm text-primary mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-flex p-4 bg-primary/10 rounded-full mb-3">
                <Leaf className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Sustainability</h3>
              <p className="text-sm text-muted-foreground">
                Promoting eco-friendly farming practices for a greener future
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 bg-primary/10 rounded-full mb-3">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Transparency</h3>
              <p className="text-sm text-muted-foreground">
                Fair pricing and honest dealings at every step
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 bg-primary/10 rounded-full mb-3">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Community</h3>
              <p className="text-sm text-muted-foreground">
                Building strong relationships between farmers and buyers
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
