import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Star, ChefHat, ShoppingBag, Leaf, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const categories = [
    { name: 'Vegetables', icon: '🥬', count: 45 },
    { name: 'Fruits', icon: '🍎', count: 38 },
    { name: 'Herbs', icon: '🌿', count: 22 },
    { name: 'Organic', icon: '🌱', count: 56 },
    { name: 'Salads', icon: '🥗', count: 28 },
    { name: 'Smoothies', icon: '🥤', count: 19 },
  ];

  const featuredRecipes = [
    {
      id: 1,
      title: 'Mediterranean Quinoa Bowl',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
      rating: 4.8,
      time: '25 min',
      difficulty: 'Easy',
      description: 'A healthy and delicious quinoa bowl with fresh vegetables'
    },
    {
      id: 2,
      title: 'Green Detox Smoothie',
      image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop',
      rating: 4.9,
      time: '10 min',
      difficulty: 'Easy',
      description: 'Refreshing smoothie packed with nutrients'
    },
    {
      id: 3,
      title: 'Roasted Vegetable Medley',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
      rating: 4.7,
      time: '40 min',
      difficulty: 'Medium',
      description: 'Perfectly roasted seasonal vegetables with herbs'
    },
  ];

  const features = [
    {
      icon: <Leaf className="h-8 w-8" />,
      title: 'Fresh & Organic',
      description: 'Sourced directly from local farms'
    },
    {
      icon: <ChefHat className="h-8 w-8" />,
      title: 'Expert Recipes',
      description: 'Curated by professional chefs'
    },
    {
      icon: <ShoppingBag className="h-8 w-8" />,
      title: 'Easy Ordering',
      description: 'Quick checkout and fast delivery'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Quality Guaranteed',
      description: '100% satisfaction or money back'
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="w-fit">🌟 Fresh Arrivals Daily</Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Fresh Vegetables & 
                <span className="text-primary"> Delicious Recipes</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Discover farm-fresh produce and explore hundreds of healthy recipes. 
                Order online and get it delivered to your doorstep.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/order">
                  <Button size="lg" className="gap-2">
                    Order Now <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/recipes">
                  <Button size="lg" variant="outline">
                    Browse Recipes
                  </Button>
                </Link>
              </div>
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Products</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">1000+</div>
                  <div className="text-sm text-muted-foreground">Recipes</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">50k+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=600&fit=crop"
                alt="Fresh vegetables"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground">Explore our wide range of fresh produce</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Card key={category.name} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-3">{category.icon}</div>
                  <h3 className="font-semibold mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.count} items</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Recipes</h2>
              <p className="text-muted-foreground">Try these popular recipes from our community</p>
            </div>
            <Link to="/recipes">
              <Button variant="outline" className="gap-2">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRecipes.map((recipe) => (
              <Card key={recipe.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-48 object-cover"
                />
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{recipe.difficulty}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{recipe.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-xl">{recipe.title}</CardTitle>
                  <CardDescription>{recipe.description}</CardDescription>
                </CardHeader>
                <CardFooter className="flex justify-between">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {recipe.time}
                  </div>
                  <Button variant="ghost" size="sm">View Recipe</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Vyas Veggies?</h2>
            <p className="text-muted-foreground">We're committed to bringing you the best</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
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
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Healthy Journey?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join thousands of happy customers enjoying fresh produce and delicious recipes
          </p>
          <Link to="/order">
            <Button size="lg" variant="secondary" className="gap-2">
              Start Shopping <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
