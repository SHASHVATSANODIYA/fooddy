import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChefHat, Clock, Truck, Star } from 'lucide-react';

const Index = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const features = [
    {
      icon: ChefHat,
      title: 'Fresh Ingredients',
      description: 'We use only the freshest, locally-sourced ingredients in all our dishes.',
    },
    {
      icon: Clock,
      title: 'Quick Delivery',
      description: 'Hot, delicious meals delivered to your door in 30 minutes or less.',
    },
    {
      icon: Truck,
      title: 'Real-time Tracking',
      description: 'Track your order from kitchen to doorstep with live updates.',
    },
    {
      icon: Star,
      title: 'Top Rated',
      description: 'Join thousands of satisfied customers who love our food.',
    },
  ];

  return (
    <Layout>
      <div className="space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            Delicious Food, Delivered Fast
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover amazing dishes from local restaurants and get them delivered 
            hot and fresh to your doorstep in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={isAuthenticated ? "/menu" : "/login"}>
              <Button size="lg" className="rounded-full px-8">
                {isAuthenticated ? 'Order Now' : 'Sign In to Order'}
              </Button>
            </Link>
            <Link to="/menu">
              <Button variant="outline" size="lg" className="rounded-full px-8">
                Browse Menu
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="text-center shadow-card hover:shadow-glow transition-all">
                <CardHeader>
                  <div className="w-12 h-12 mx-auto rounded-full bg-gradient-primary flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default Index;
