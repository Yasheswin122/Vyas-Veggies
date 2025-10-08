import React, { useState } from 'react';
import { Search, Clock, Star, ChefHat, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Recipes() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Desserts', 'Beverages'];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  const recipes = [
    {
      id: 1,
      title: 'Mediterranean Quinoa Bowl',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
      rating: 4.8,
      time: '25 min',
      difficulty: 'Easy',
      category: 'Lunch',
      description: 'A healthy and delicious quinoa bowl with fresh vegetables',
      ingredients: ['Quinoa', 'Tomatoes', 'Cucumber', 'Feta cheese', 'Olives'],
      servings: 4
    },
    {
      id: 2,
      title: 'Green Detox Smoothie',
      image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop',
      rating: 4.9,
      time: '10 min',
      difficulty: 'Easy',
      category: 'Beverages',
      description: 'Refreshing smoothie packed with nutrients',
      ingredients: ['Spinach', 'Banana', 'Apple', 'Ginger', 'Lemon'],
      servings: 2
    },
    {
      id: 3,
      title: 'Roasted Vegetable Medley',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
      rating: 4.7,
      time: '40 min',
      difficulty: 'Medium',
      category: 'Dinner',
      description: 'Perfectly roasted seasonal vegetables with herbs',
      ingredients: ['Bell peppers', 'Zucchini', 'Carrots', 'Onions', 'Herbs'],
      servings: 6
    },
    {
      id: 4,
      title: 'Avocado Toast Deluxe',
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop',
      rating: 4.6,
      time: '15 min',
      difficulty: 'Easy',
      category: 'Breakfast',
      description: 'Classic avocado toast with a gourmet twist',
      ingredients: ['Avocado', 'Sourdough bread', 'Eggs', 'Cherry tomatoes'],
      servings: 2
    },
    {
      id: 5,
      title: 'Thai Green Curry',
      image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop',
      rating: 4.9,
      time: '35 min',
      difficulty: 'Medium',
      category: 'Dinner',
      description: 'Authentic Thai curry with vegetables and coconut milk',
      ingredients: ['Green curry paste', 'Coconut milk', 'Vegetables', 'Basil'],
      servings: 4
    },
    {
      id: 6,
      title: 'Berry Parfait',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop',
      rating: 4.5,
      time: '10 min',
      difficulty: 'Easy',
      category: 'Desserts',
      description: 'Layered yogurt parfait with fresh berries and granola',
      ingredients: ['Greek yogurt', 'Mixed berries', 'Granola', 'Honey'],
      servings: 2
    },
    {
      id: 7,
      title: 'Vegetable Stir Fry',
      image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop',
      rating: 4.7,
      time: '20 min',
      difficulty: 'Easy',
      category: 'Lunch',
      description: 'Quick and healthy stir-fried vegetables',
      ingredients: ['Broccoli', 'Carrots', 'Snow peas', 'Soy sauce', 'Garlic'],
      servings: 4
    },
    {
      id: 8,
      title: 'Caprese Salad',
      image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&h=300&fit=crop',
      rating: 4.8,
      time: '10 min',
      difficulty: 'Easy',
      category: 'Snacks',
      description: 'Fresh mozzarella, tomatoes, and basil',
      ingredients: ['Mozzarella', 'Tomatoes', 'Basil', 'Olive oil', 'Balsamic'],
      servings: 4
    },
    {
      id: 9,
      title: 'Mushroom Risotto',
      image: 'https://images.unsplash.com/photo-1476124369491-c4f3c9c0e1e6?w=400&h=300&fit=crop',
      rating: 4.9,
      time: '45 min',
      difficulty: 'Hard',
      category: 'Dinner',
      description: 'Creamy Italian risotto with wild mushrooms',
      ingredients: ['Arborio rice', 'Mushrooms', 'Parmesan', 'White wine'],
      servings: 4
    },
  ];

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || recipe.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Recipe Collection</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Discover delicious and healthy recipes for every occasion
            </p>
            
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b bg-background sticky top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Category Filter */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Filter className="h-4 w-4" />
                <span className="text-sm font-medium">Category</span>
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

            {/* Difficulty Filter */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <ChefHat className="h-4 w-4" />
                <span className="text-sm font-medium">Difficulty</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {difficulties.map(difficulty => (
                  <Button
                    key={difficulty}
                    variant={selectedDifficulty === difficulty ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedDifficulty(difficulty)}
                  >
                    {difficulty}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recipe Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <p className="text-muted-foreground">
              Showing {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
            </p>
          </div>

          {filteredRecipes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">No recipes found. Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecipes.map(recipe => (
                <Card key={recipe.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-3 right-3" variant="secondary">
                      {recipe.category}
                    </Badge>
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant={
                        recipe.difficulty === 'Easy' ? 'default' :
                        recipe.difficulty === 'Medium' ? 'secondary' : 'destructive'
                      }>
                        {recipe.difficulty}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{recipe.rating}</span>
                      </div>
                    </div>
                    <CardTitle className="text-xl">{recipe.title}</CardTitle>
                    <CardDescription>{recipe.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{recipe.time}</span>
                        <span>•</span>
                        <span>{recipe.servings} servings</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {recipe.ingredients.slice(0, 3).map((ingredient, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {ingredient}
                          </Badge>
                        ))}
                        {recipe.ingredients.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{recipe.ingredients.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Button className="flex-1">View Recipe</Button>
                    <Button variant="outline" size="icon">
                      <Star className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
