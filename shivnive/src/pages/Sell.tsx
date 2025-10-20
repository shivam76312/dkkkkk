import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Product } from '@/types';
import { addProduct } from '@/lib/storage';
import { Sprout } from 'lucide-react';

export default function Sell() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'vegetables',
    location: '',
    quantity: '',
    unit: 'kg',
  });

  if (!user) {
    navigate('/auth');
    return null;
  }

  if (user.role !== 'farmer') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="inline-flex p-8 bg-destructive/10 rounded-full">
            <Sprout className="h-16 w-16 text-destructive" />
          </div>
          <h2 className="text-2xl font-bold">Access Denied</h2>
          <p className="text-muted-foreground">Only farmers can list products for sale</p>
          <Button onClick={() => navigate('/')} className="glow-button mt-4">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.description || !formData.price || !formData.location || !formData.quantity) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (parseFloat(formData.price) <= 0) {
      toast.error('Price must be greater than 0');
      return;
    }

    if (parseInt(formData.quantity) <= 0) {
      toast.error('Quantity must be greater than 0');
      return;
    }

    setIsSubmitting(true);

    const product: Product = {
      id: `prod_${Date.now()}`,
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      category: formData.category,
      location: formData.location,
      quantity: parseInt(formData.quantity),
      unit: formData.unit,
      image: '/placeholder.svg', // TODO: Add image upload functionality
      farmerId: user.id,
      farmerName: user.name,
      createdAt: new Date().toISOString(),
    };

    addProduct(product);
    toast.success('Product listed successfully!');
    
    // Reset form
    setFormData({
      name: '',
      description: '',
      price: '',
      category: 'vegetables',
      location: '',
      quantity: '',
      unit: 'kg',
    });

    setIsSubmitting(false);
    
    // Navigate to marketplace after a short delay
    setTimeout(() => navigate('/marketplace'), 1000);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">List Your Product</h1>
          <p className="text-muted-foreground">
            Add your agricultural products to reach buyers across India
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-6">
          <div>
            <Label htmlFor="name">Product Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Organic Basmati Rice"
              className="bg-input/50 border-primary/20 mt-1"
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe your product, quality, farming methods..."
              rows={4}
              className="bg-input/50 border-primary/20 mt-1"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger id="category" className="bg-input/50 border-primary/20 mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vegetables">Vegetables</SelectItem>
                  <SelectItem value="fruits">Fruits</SelectItem>
                  <SelectItem value="grains">Grains</SelectItem>
                  <SelectItem value="pulses">Pulses</SelectItem>
                  <SelectItem value="spices">Spices</SelectItem>
                  <SelectItem value="dairy">Dairy</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., Punjab"
                className="bg-input/50 border-primary/20 mt-1"
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="price">Price (₹) *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
                className="bg-input/50 border-primary/20 mt-1"
                required
              />
            </div>

            <div>
              <Label htmlFor="quantity">Quantity *</Label>
              <Input
                id="quantity"
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                placeholder="0"
                className="bg-input/50 border-primary/20 mt-1"
                required
              />
            </div>

            <div>
              <Label htmlFor="unit">Unit *</Label>
              <Select value={formData.unit} onValueChange={(value) => setFormData({ ...formData, unit: value })}>
                <SelectTrigger id="unit" className="bg-input/50 border-primary/20 mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kg">Kilogram (kg)</SelectItem>
                  <SelectItem value="quintal">Quintal</SelectItem>
                  <SelectItem value="ton">Ton</SelectItem>
                  <SelectItem value="liter">Liter (L)</SelectItem>
                  <SelectItem value="dozen">Dozen</SelectItem>
                  <SelectItem value="piece">Piece</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="pt-4">
            <p className="text-sm text-muted-foreground mb-4">
              * All fields are required
            </p>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full glow-button text-lg py-6"
            >
              {isSubmitting ? 'Listing Product...' : 'List Product'}
            </Button>
          </div>
        </form>

        <div className="mt-6 glass-card p-4">
          <p className="text-sm text-muted-foreground">
            💡 <strong>Tip:</strong> Provide accurate details and competitive pricing to attract more buyers.
            Your product will appear in the marketplace immediately after listing.
          </p>
        </div>
      </div>
    </div>
  );
}
