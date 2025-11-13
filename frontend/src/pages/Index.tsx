import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FileText, ArrowRight, Zap, Download, Eye, Sparkles } from 'lucide-react';

/* Landing Page Component
-------------------------------------------------- */
const Index = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      navigate('/builder');
    }
  }, [user, loading, navigate]);

  const features = [
    {
      icon: <Eye className="h-8 w-8 text-primary" />,
      title: 'Real-time Preview',
      description: 'See your changes instantly as you type. What you see is exactly what you get in your final PDF.',
    },
    {
      icon: <Sparkles className="h-8 w-8 text-primary" />,
      title: 'Professional Layout',
      description: 'Clean, modern design that hiring managers love. Perfect A4 formatting optimized for ATS systems.',
    },
    {
      icon: <Download className="h-8 w-8 text-primary" />,
      title: 'Instant PDF Export',
      description: 'Download your CV as a professional PDF with one click. Ready to send to employers immediately.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Auto-Save',
      description: 'Never lose your work. Your CV is automatically saved as you type, keeping your data secure.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="flex items-center justify-center mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="p-4 rounded-2xl bg-primary/10">
              <FileText className="h-16 w-16 text-primary" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-100">
            Build Your Perfect CV
            <span className="block text-primary mt-2">in Minutes</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            Create a professional, ATS-friendly resume with our intuitive builder. 
            Real-time preview, instant PDF export, and beautiful formatting.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            <Button size="lg" className="text-lg px-8 py-6" onClick={() => navigate('/register')}>
              Get Started for Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6" onClick={() => navigate('/login')}>
              Sign In
            </Button>
          </div>
        </div>

        {/* Demo Preview Section not implemented yet*/}
          {/*
        <div className="max-w-5xl mx-auto mt-20 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-2">
            <div className="aspect-video bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <FileText className="h-24 w-24 text-primary mx-auto opacity-50" />
                <p className="text-lg text-muted-foreground">Interactive CV builder preview</p>
                <p className="text-sm text-muted-foreground">Sign up to see the magic happen!</p>
              </div>
            </div>
          </Card>
        </div>
          */}

        {/* Features Grid */}
        <div className="max-w-6xl mx-auto mt-24 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-1000"
              style={{ animationDelay: `${600 + index * 100}ms` }}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-3 rounded-xl bg-primary/10">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto mt-24 text-center">
          <Card className="p-12 bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-1000">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Create Your CV?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of professionals who've already built their perfect resume
            </p>
            <Button size="lg" className="text-lg px-8 py-6" onClick={() => navigate('/register')}>
              Start Building Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
