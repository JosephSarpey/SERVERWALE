import React, { useState } from 'react';
import { Plus, Edit, Trash2, FolderTree } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

// Mock categories data
const mockCategories = [
  { id: '1', name: 'Servers', slug: 'servers', parentId: null, productCount: 45 },
  { id: '2', name: 'Dedicated Servers', slug: 'dedicated-servers', parentId: '1', productCount: 28 },
  { id: '3', name: 'Cloud Servers', slug: 'cloud-servers', parentId: '1', productCount: 17 },
  { id: '4', name: 'Hosting', slug: 'hosting', parentId: null, productCount: 32 },
  { id: '5', name: 'Shared Hosting', slug: 'shared-hosting', parentId: '4', productCount: 15 },
  { id: '6', name: 'VPS Hosting', slug: 'vps-hosting', parentId: '4', productCount: 12 },
  { id: '7', name: 'Dedicated Hosting', slug: 'dedicated-hosting', parentId: '4', productCount: 5 },
  { id: '8', name: 'Network', slug: 'network', parentId: null, productCount: 18 },
  { id: '9', name: 'Accessories', slug: 'accessories', parentId: null, productCount: 24 },
];

export default function AdminCategories() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    parentId: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement save logic
    console.log('Saving category:', formData);
    setIsDialogOpen(false);
    setFormData({ name: '', slug: '', parentId: '' });
  };

  const getRootCategories = () => {
    return mockCategories.filter(cat => !cat.parentId);
  };

  const getChildCategories = (parentId: string) => {
    return mockCategories.filter(cat => cat.parentId === parentId);
  };

  const generateSlug = (name: string) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  };

  const handleNameChange = (name: string) => {
    setFormData({
      ...formData,
      name,
      slug: generateSlug(name)
    });
  };

  const renderCategoryTree = () => {
    const rootCategories = getRootCategories();
    
    return rootCategories.map(category => (
      <React.Fragment key={category.id}>
        <TableRow>
          <TableCell>
            <div className="flex items-center space-x-2">
              <FolderTree className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">{category.name}</span>
            </div>
          </TableCell>
          <TableCell className="font-mono text-sm">{category.slug}</TableCell>
          <TableCell>-</TableCell>
          <TableCell>{category.productCount}</TableCell>
          <TableCell>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <Edit className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </TableCell>
        </TableRow>
        {getChildCategories(category.id).map(childCategory => (
          <TableRow key={childCategory.id} className="bg-muted/30">
            <TableCell>
              <div className="flex items-center space-x-2 ml-6">
                <div className="w-4 h-4 border-l border-b border-border"></div>
                <span>{childCategory.name}</span>
              </div>
            </TableCell>
            <TableCell className="font-mono text-sm">{childCategory.slug}</TableCell>
            <TableCell>{category.name}</TableCell>
            <TableCell>{childCategory.productCount}</TableCell>
            <TableCell>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </React.Fragment>
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Categories</h1>
          <p className="text-muted-foreground">
            Organize your products with categories and subcategories
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Category</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Category Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Enter category name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData({...formData, slug: e.target.value})}
                  placeholder="category-slug"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="parent">Parent Category</Label>
                <Select value={formData.parentId} onValueChange={(value) => setFormData({...formData, parentId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select parent category (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">None (Root Category)</SelectItem>
                    {getRootCategories().map(category => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end space-x-3">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create Category</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockCategories.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Root Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getRootCategories().length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subcategories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockCategories.length - getRootCategories().length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Products/Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(mockCategories.reduce((sum, cat) => sum + cat.productCount, 0) / mockCategories.length)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Categories Table */}
      <Card>
        <CardHeader>
          <CardTitle>Category Hierarchy</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Parent</TableHead>
                <TableHead>Products</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {renderCategoryTree()}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}