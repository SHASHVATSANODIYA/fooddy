import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { addToCart } from '@/store/slices/cartSlice';
import { MenuItem, menuCategories } from '@/data/mockMenu';
import { rpcClient } from '@/lib/rpcClient';
import { useToast } from '@/hooks/use-toast';
import { Plus, Star, Leaf } from 'lucide-react';

// Import food images
import burgerImage from '@/assets/burger-classic.jpg';
import pizzaImage from '@/assets/pizza-margherita.jpg';
import saladImage from '@/assets/salad-caesar.jpg';
import drinkImage from '@/assets/drink-lemonade.jpg';

const imageMap: { [key: string]: string } = {
  'src/assets/burger-classic.jpg': burgerImage,
  'src/assets/pizza-margherita.jpg': pizzaImage,
  'src/assets/salad-caesar.jpg': saladImage,
  'src/assets/drink-lemonade.jpg': drinkImage,
};

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const { toast } = useToast();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const items = await rpcClient.getMenu();
        setMenuItems(items);
      } catch (error) {
        console.error('Failed to fetch menu:', error);
        toast({
          title: "Error",
          description: "Failed to load menu. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [toast]);

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const handleAddToCart = (item: MenuItem) => {
    dispatch(addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
    }));
    
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart.`,
    });
  };

  if (loading) {
    return (
      <Layout>
        <div className="space-y-8">
          <div className="text-center">
            <Skeleton className="h-8 w-48 mx-auto mb-4" />
            <Skeleton className="h-4 w-64 mx-auto" />
          </div>
          
          <div className="flex flex-wrap gap-2 justify-center">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-10 w-20" />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <CardHeader>
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-4 w-full" />
                </CardHeader>
                <CardFooter>
                  <Skeleton className="h-10 w-24" />
                  <Skeleton className="h-10 w-20 ml-auto" />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Our Menu</h1>
          <p className="text-xl text-muted-foreground">
            Discover our delicious selection of freshly prepared dishes
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center">
          {menuCategories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 group">
              <div className="relative overflow-hidden">
                <img
                  src={imageMap[item.image] || item.image}
                  alt={item.name}
                  className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 flex gap-1">
                  {item.isPopular && (
                    <Badge className="bg-food-red">
                      <Star className="h-3 w-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                  {item.isVegetarian && (
                    <Badge className="bg-success">
                      <Leaf className="h-3 w-3 mr-1" />
                      Veggie
                    </Badge>
                  )}
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-lg">{item.name}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {item.description}
                </CardDescription>
              </CardHeader>
              
              <CardFooter className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">
                  ${item.price.toFixed(2)}
                </span>
                <Button 
                  onClick={() => handleAddToCart(item)}
                  className="rounded-full"
                  size="sm"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredItems.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">
              No items found in this category.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}