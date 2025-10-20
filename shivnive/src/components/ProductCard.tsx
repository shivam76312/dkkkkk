import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Package } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export const ProductCard = ({ product, onViewDetails }: ProductCardProps) => {
  const { addToCart } = useCart();

  return (
    <div className="glass-card hover-lift cursor-pointer group">
      <div className="relative overflow-hidden rounded-t-2xl h-48 bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <Badge className="absolute top-3 right-3 bg-primary/90 text-primary-foreground">
          {product.category}
        </Badge>
      </div>
      
      <div className="p-5 space-y-3">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-muted-foreground">
            <MapPin className="h-4 w-4 mr-1" />
            {product.location}
          </div>
          <div className="flex items-center text-muted-foreground">
            <Package className="h-4 w-4 mr-1" />
            {product.quantity} {product.unit}
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-3 border-t border-primary/20">
          <div>
            <p className="text-2xl font-bold text-primary">₹{product.price}</p>
            <p className="text-xs text-muted-foreground">per {product.unit}</p>
          </div>
          
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(product)}
              className="border-primary/30 hover:bg-primary/10"
            >
              View
            </Button>
            <Button
              size="sm"
              onClick={() => addToCart(product.id)}
              className="glow-button bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Add
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
