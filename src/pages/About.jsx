import React from 'react';
import { Leaf, Heart, Users, Award, Target, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function About() {
  const values = [
    {
      icon: <Leaf className="h-8 w-8" />,
      title: 'Sustainability',
      description: 'We work with local farms that practice sustainable agriculture'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Quality',
      description: 'Only the freshest, highest quality produce makes it to your table'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Community',
      description: 'Supporting local farmers and building stronger communities'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Excellence',
      description: 'Committed to providing exceptional service and products'
    },
  ];

  const team = [
    {
      name: 'Rajesh Vyas',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    },
    {
      name: 'Priya Sharma',
      role: 'Head Chef',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    },
    {
      name: 'Amit Patel',
      role: 'Operations Manager',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 py-20">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Vyas Veggies</h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            We're passionate about bringing fresh, organic produce from local farms directly to your doorstep. 
            Our mission is to make healthy eating accessible, convenient, and delicious for everyone.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <img
                src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600&h=600&fit=crop"
                alt="Farm fresh vegetables"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="h-6 w-6" />
                <span className="font-semibold">Our Story</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">
                From Farm to Your Table
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 2020, Vyas Veggies started with a simple idea: connect people with the freshest, 
                most nutritious produce while supporting local farmers. What began as a small farmers market 
                stall has grown into a thriving online platform serving thousands of families.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We partner with over 50 local farms, ensuring that every vegetable, fruit, and herb meets 
                our strict quality standards. Our commitment to sustainability means we use eco-friendly 
                packaging and carbon-neutral delivery methods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground">
              These core principles guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-2 text-primary mb-4">
                <Target className="h-6 w-6" />
                <span className="font-semibold">Our Mission</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Making Healthy Living Easy
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe that everyone deserves access to fresh, nutritious food. Our platform combines 
                the convenience of online shopping with the quality of a farmers market, making it easy 
                to eat healthy and support local agriculture.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Partner Farms</div>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">50k+</div>
                <div className="text-muted-foreground">Happy Customers</div>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Products</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground">
              Passionate people dedicated to bringing you the best
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join Our Community
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Start your journey to healthier eating today
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="/order">
              <button className="bg-background text-foreground px-8 py-3 rounded-md font-semibold hover:bg-background/90 transition-colors">
                Start Shopping
              </button>
            </a>
            <a href="/contact">
              <button className="border-2 border-primary-foreground px-8 py-3 rounded-md font-semibold hover:bg-primary-foreground/10 transition-colors">
                Contact Us
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
