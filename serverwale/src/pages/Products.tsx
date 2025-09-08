import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Filter, Grid, List, SlidersHorizontal } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../components/ui/breadcrumb';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../components/ui/sheet';
import { Checkbox } from '../components/ui/checkbox';
import { Slider } from '../components/ui/slider';
import { Separator } from '../components/ui/separator';
import { Card } from '../components/ui/card';
import ProductCard from '../components/ProductCard';

// Mock products data
const mockProducts = [
  {
    id: '1',
    title: 'Enterprise Server E3-1240',
    slug: 'enterprise-server-e3-1240',
    sku: 'SRV-E3-1240',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxkZWRpY2F0ZWQlMjBzZXJ2ZXIlMjBob3N0aW5nfGVufDF8fHx8MTc1NzE3MDM5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    badge: 'Popular',
    featured: true,
    category: 'servers',
    tags: ['enterprise', 'high-performance', 'intel-xeon']
  },
  {
    id: '2',
    title: 'Cloud VPS Pro 8GB',
    slug: 'cloud-vps-pro-8gb',
    sku: 'VPS-PRO-8GB',
    price: 8999,
    image: 'https://images.unsplash.com/flagged/photo-1579274216947-86eaa4b00475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjB0ZWNobm9sb2d5JTIwZGF0YSUyMGNlbnRlcnxlbnwxfHx8fDE3NTcxNzAzMTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    badge: 'Best Value',
    featured: true,
    category: 'hosting',
    tags: ['cloud', 'scalable', 'ssd']
  },
  {
    id: '3',
    title: 'Network Switch 24-Port',
    slug: 'network-switch-24-port',
    sku: 'NSW-24P-GIG',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHh0ZWNoJTIwbW9kZXJuJTIwb2ZmaWNlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzE3MDM5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    badge: 'New',
    featured: true,
    category: 'network',
    tags: ['networking', 'gigabit', 'managed']
  },
  // Add more products...
  {
    id: '4',
    title: 'Dedicated Server Pro Max',
    slug: 'dedicated-server-pro-max',
    sku: 'SRV-PRO-MAX',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxkZWRpY2F0ZWQlMjBzZXJ2ZXIlMjBob3N0aW5nfGVufDF8fHx8MTc1NzE3MDM5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    badge: null,
    featured: false,
    category: 'servers',
    tags: ['enterprise', 'high-performance', 'dedicated']
  },
  {
    id: '5',
    title: 'Shared Hosting Starter',
    slug: 'shared-hosting-starter',
    sku: 'SH-STARTER',
    price: 2499,
    image: 'https://images.unsplash.com/flagged/photo-1579274216947-86eaa4b00475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjB0ZWNobm9sb2d5JTIwZGF0YSUyMGNlbnRlcnxlbnwxfHx8fDE3NTcxNzAzMTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    badge: 'Affordable',
    featured: false,
    category: 'hosting',
    tags: ['shared', 'beginner', 'cpanel']
  },
  {
    id: '6',
    title: 'Firewall Security Pro',
    slug: 'firewall-security-pro',
    sku: 'FW-SEC-PRO',
    price: 18500,
    image: 'https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHh0ZWNoJTIwbW9kZXJuJTIwb2ZmaWNlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc1NzE3MDM5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    badge: null,
    featured: false,
    category: 'network',
    tags: ['security', 'firewall', 'protection']
  }
];

const categories = [
  { id: 'servers', name: 'Servers', count: 2 },
  { id: 'hosting', name: 'Hosting', count: 2 },
  { id: 'network', name: 'Network', count: 2 },
  { id: 'accessories', name: 'Accessories', count: 0 }
];

const sortOptions = [
  { value: 'featured', label: 'Featured First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
];

export default function Products() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);

  // Parse URL parameters on mount
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get('search') || '';
    const category = params.get('category') || '';
    const sort = params.get('sort') || 'featured';
    
    setSearchQuery(search);
    setSelectedCategory(category);
    setSortBy(sort);
  }, [location.search]);

  // Filter and sort products
  useEffect(() => {
    let filtered = [...mockProducts];

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by tags
    if (selectedTags.length > 0) {
      filtered = filtered.filter(product =>
        selectedTags.some(tag => product.tags.includes(tag))
      );
    }

    // Filter by price range
    filtered = filtered.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort products
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'name-desc':
        filtered.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    setFilteredProducts(filtered);
  }, [searchQuery, selectedCategory, selectedTags, priceRange, sortBy]);

  const updateURL = (updates: Record<string, string>) => {
    const params = new URLSearchParams(location.search);
    
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    navigate(`${location.pathname}?${params.toString()}`, { replace: true });
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    updateURL({ search: query });
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    updateURL({ category });
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
    updateURL({ sort });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedTags([]);
    setPriceRange([0, 100000]);
    setSortBy('featured');
    navigate(location.pathname, { replace: true });
  };

  const allTags = Array.from(new Set(mockProducts.flatMap(p => p.tags)));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-8"
    >
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Products</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Discover our comprehensive range of enterprise server solutions, cloud hosting, 
            and network infrastructure designed for modern businesses.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-72 space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Search Products</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Categories</h3>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <Checkbox
                    checked={selectedCategory === ''}
                    onCheckedChange={() => handleCategoryChange('')}
                  />
                  <span>All Categories ({mockProducts.length})</span>
                </label>
                {categories.map(category => (
                  <label key={category.id} className="flex items-center space-x-2 cursor-pointer">
                    <Checkbox
                      checked={selectedCategory === category.id}
                      onCheckedChange={() => handleCategoryChange(category.id)}
                    />
                    <span>{category.name} ({category.count})</span>
                  </label>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Price Range</h3>
              <div className="space-y-4">
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={100000}
                  step={1000}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>₹{priceRange[0].toLocaleString()}</span>
                  <span>₹{priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">Tags</h3>
              <div className="space-y-2">
                {allTags.map(tag => (
                  <label key={tag} className="flex items-center space-x-2 cursor-pointer">
                    <Checkbox
                      checked={selectedTags.includes(tag)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedTags([...selectedTags, tag]);
                        } else {
                          setSelectedTags(selectedTags.filter(t => t !== tag));
                        }
                      }}
                    />
                    <span className="capitalize">{tag.replace('-', ' ')}</span>
                  </label>
                ))}
              </div>
            </Card>

            {(searchQuery || selectedCategory || selectedTags.length > 0 || priceRange[0] > 0 || priceRange[1] < 100000) && (
              <Button variant="outline" onClick={clearFilters} className="w-full">
                Clear All Filters
              </Button>
            )}
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filter Button & Controls */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1 relative lg:hidden">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex items-center gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden">
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    {/* Mobile filters content (same as desktop sidebar) */}
                    <div className="space-y-6 mt-6">
                      {/* Categories */}
                      <div>
                        <h3 className="font-semibold mb-4">Categories</h3>
                        <div className="space-y-2">
                          <label className="flex items-center space-x-2 cursor-pointer">
                            <Checkbox
                              checked={selectedCategory === ''}
                              onCheckedChange={() => handleCategoryChange('')}
                            />
                            <span>All Categories ({mockProducts.length})</span>
                          </label>
                          {categories.map(category => (
                            <label key={category.id} className="flex items-center space-x-2 cursor-pointer">
                              <Checkbox
                                checked={selectedCategory === category.id}
                                onCheckedChange={() => handleCategoryChange(category.id)}
                              />
                              <span>{category.name} ({category.count})</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      {/* Price Range */}
                      <div>
                        <h3 className="font-semibold mb-4">Price Range</h3>
                        <div className="space-y-4">
                          <Slider
                            value={priceRange}
                            onValueChange={setPriceRange}
                            max={100000}
                            step={1000}
                            className="w-full"
                          />
                          <div className="flex justify-between text-sm text-muted-foreground">
                            <span>₹{priceRange[0].toLocaleString()}</span>
                            <span>₹{priceRange[1].toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      <Separator />

                      {/* Tags */}
                      <div>
                        <h3 className="font-semibold mb-4">Tags</h3>
                        <div className="space-y-2">
                          {allTags.map(tag => (
                            <label key={tag} className="flex items-center space-x-2 cursor-pointer">
                              <Checkbox
                                checked={selectedTags.includes(tag)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setSelectedTags([...selectedTags, tag]);
                                  } else {
                                    setSelectedTags(selectedTags.filter(t => t !== tag));
                                  }
                                }}
                              />
                              <span className="capitalize">{tag.replace('-', ' ')}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      {(searchQuery || selectedCategory || selectedTags.length > 0) && (
                        <Button variant="outline" onClick={clearFilters} className="w-full">
                          Clear All Filters
                        </Button>
                      )}
                    </div>
                  </SheetContent>
                </Sheet>

                <Select value={sortBy} onValueChange={handleSortChange}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="hidden sm:flex border rounded-md">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="rounded-r-none"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {(searchQuery || selectedCategory || selectedTags.length > 0) && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-sm text-muted-foreground">Active filters:</span>
                {searchQuery && (
                  <Badge variant="secondary">
                    Search: {searchQuery}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 ml-2"
                      onClick={() => handleSearch('')}
                    >
                      ×
                    </Button>
                  </Badge>
                )}
                {selectedCategory && (
                  <Badge variant="secondary">
                    Category: {categories.find(c => c.id === selectedCategory)?.name}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 ml-2"
                      onClick={() => handleCategoryChange('')}
                    >
                      ×
                    </Button>
                  </Badge>
                )}
                {selectedTags.map(tag => (
                  <Badge key={tag} variant="secondary">
                    {tag.replace('-', ' ')}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 ml-2"
                      onClick={() => setSelectedTags(selectedTags.filter(t => t !== tag))}
                    >
                      ×
                    </Button>
                  </Badge>
                ))}
              </div>
            )}

            {/* Results Summary */}
            <div className="mb-6">
              <p className="text-muted-foreground">
                Showing {filteredProducts.length} of {mockProducts.length} products
              </p>
            </div>

            {/* Products Grid/List */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button onClick={clearFilters}>Clear All Filters</Button>
              </div>
            ) : (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard 
                      product={product} 
                      className={viewMode === 'list' ? 'flex-row' : ''} 
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}