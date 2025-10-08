import React, { useState } from 'react';
import { Search, ShoppingCart, Filter, Leaf } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/contexts/CartContext';

export default function Order() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { addToCart } = useCart();

  const categories = ['All', 'Vegetables', 'Fruits', 'Herbs', 'Organic', 'Salads'];

  const products = [
    {
      id: 1,
      name: 'Fresh Tomatoes',
      image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=300&fit=crop',
      price: 3.99,
      unit: 'per lb',
      category: 'Vegetables',
      organic: true,
      inStock: true,
      description: 'Ripe, juicy tomatoes perfect for salads'
    },
    {
      id: 2,
      name: 'Organic Spinach',
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop',
      price: 4.49,
      unit: 'per bunch',
      category: 'Vegetables',
      organic: true,
      inStock: true,
      description: 'Fresh organic spinach leaves'
    },
    {
      id: 3,
      name: 'Red Apples',
      image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop',
      price: 5.99,
      unit: 'per lb',
      category: 'Fruits',
      organic: false,
      inStock: true,
      description: 'Crisp and sweet red apples'
    },
    {
      id: 4,
      name: 'Fresh Basil',
      image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=400&h=300&fit=crop',
      price: 2.99,
      unit: 'per bunch',
      category: 'Herbs',
      organic: true,
      inStock: true,
      description: 'Aromatic fresh basil leaves'
    },
    {
      id: 5,
      name: 'Carrots',
      image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=300&fit=crop',
      price: 2.49,
      unit: 'per lb',
      category: 'Vegetables',
      organic: true,
      inStock: true,
      description: 'Fresh organic carrots'
    },
    {
      id: 6,
      name: 'Bananas',
      image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop',
      price: 1.99,
      unit: 'per lb',
      category: 'Fruits',
      organic: false,
      inStock: true,
      description: 'Ripe yellow bananas'
    },
    {
      id: 7,
      name: 'Bell Peppers',
      image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=300&fit=crop',
      price: 4.99,
      unit: 'per lb',
      category: 'Vegetables',
      organic: false,
      inStock: true,
      description: 'Colorful bell peppers mix'
    },
    {
      id: 8,
      name: 'Fresh Cilantro',
      image: 'https://images.unsplash.com/photo-1583663848850-46af132dc08e?w=400&h=300&fit=crop',
      price: 1.99,
      unit: 'per bunch',
      category: 'Herbs',
      organic: true,
      inStock: true,
      description: 'Fresh cilantro for cooking'
    },
    {
      id: 9,
      name: 'Strawberries',
      image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=300&fit=crop',
      price: 6.99,
      unit: 'per pint',
      category: 'Fruits',
      organic: true,
      inStock: true,
      description: 'Sweet organic strawberries'
    },
    {
      id: 10,
      name: 'Broccoli',
      image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=300&fit=crop',
      price: 3.49,
      unit: 'per head',
      category: 'Vegetables',
      organic: true,
      inStock: true,
      description: 'Fresh broccoli crowns'
    },
    {
      id: 11,
      name: 'Mixed Salad',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
      price: 5.49,
      unit: 'per pack',
      category: 'Salads',
      organic: true,
      inStock: true,
      description: 'Pre-washed mixed salad greens'
    },
    {
      id: 12,
      name: 'Avocados',
      image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=300&fit=crop',
      price: 7.99,
      unit: 'per 4 pack',
      category: 'Fruits',
      organic: true,
      inStock: true,
      description: 'Ripe Hass avocados'
    },
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Order Fresh Produce</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Farm-fresh vegetables and fruits delivered to your doorstep
            </p>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b bg-background sticky top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-4 w-4" />
            <span className="text-sm font-medium">Categories</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-muted-foreground">
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
            <Badge variant="outline" className="gap-1">
              <Leaf className="h-3 w-3" />
              {filteredProducts.filter(p => p.organic).length} Organic
            </Badge>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">No products found. Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                    {product.organic && (
                      <Badge className="absolute top-3 right-3 gap-1" variant="default">
                        <Leaf className="h-3 w-3" />
                        Organic
                      </Badge>
                    )}
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Badge variant="destructive">Out of Stock</Badge>
                      </div>
                    )}
                  </div>
                  <CardHeader className="flex-grow">
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <CardDescription>{product.description}</CardDescription>
                  </CardHeader>
                  <CardFooter className="flex flex-col gap-3">
                    <div className="flex justify-between items-center w-full">
                      <div>
                        <div className="text-2xl font-bold text-primary">
                          ${product.price}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {product.unit}
                        </div>
                      </div>
                      <Button
                        onClick={() => handleAddToCart(product)}
                        disabled={!product.inStock}
                        className="gap-2"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        Add
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Info Banner */}
      <section className="bg-muted py-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">🚚</div>
              <h3 className="font-semibold mb-1">Free Delivery</h3>
              <p className="text-sm text-muted-foreground">On orders over $50</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🌱</div>
              <h3 className="font-semibold mb-1">100% Fresh</h3>
              <p className="text-sm text-muted-foreground">Farm to table guarantee</p>
            </div>
            <div>
              <div className="text-3xl mb-2">💯</div>
              <h3 className="font-semibold mb-1">Quality Assured</h3>
              <p className="text-sm text-muted-foreground">Money back guarantee</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
