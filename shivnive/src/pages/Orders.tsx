import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { getOrders } from '@/lib/storage';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Package, MapPin, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export default function Orders() {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!user) {
    navigate('/auth');
    return null;
  }

  const orders = getOrders(user.id);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-primary/20 text-primary';
      case 'shipped':
        return 'bg-blue-500/20 text-blue-400';
      case 'delivered':
        return 'bg-green-500/20 text-green-400';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="inline-flex p-8 bg-primary/10 rounded-full">
            <Package className="h-16 w-16 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">No orders yet</h2>
          <p className="text-muted-foreground">Start shopping to see your orders here</p>
          <Button onClick={() => navigate('/marketplace')} className="glow-button mt-4">
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">My Orders</h1>

        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="glass-card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Order ID: {order.id}</p>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    {format(new Date(order.createdAt), 'PPP')}
                  </div>
                </div>
                <Badge className={getStatusColor(order.status)}>
                  {order.status.toUpperCase()}
                </Badge>
              </div>

              <div className="space-y-3 mb-4">
                {order.items.map(item => (
                  <div key={item.productId} className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{item.product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Qty: {item.quantity} • ₹{item.product.price} each
                      </p>
                    </div>
                    <p className="font-bold text-primary">
                      ₹{(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-primary/20">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">{order.address.name}</p>
                      <p className="text-muted-foreground">
                        {order.address.addressLine1}, {order.address.addressLine2 && `${order.address.addressLine2}, `}
                        {order.address.city}, {order.address.state} - {order.address.pincode}
                      </p>
                      <p className="text-muted-foreground">{order.address.phone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Total Amount</p>
                    <p className="text-2xl font-bold text-primary">₹{order.total.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
