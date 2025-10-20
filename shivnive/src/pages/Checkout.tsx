import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';
import { Address, PaymentMethod, Order } from '@/types';
import { getAddress, setAddress, addOrder } from '@/lib/storage';
import { CreditCard, Smartphone, Banknote } from 'lucide-react';

export default function Checkout() {
  const navigate = useNavigate();
  const { cartWithProducts, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);

  const savedAddress = getAddress();
  const [address, setAddressState] = useState<Address>(
    savedAddress || {
      name: user?.name || '',
      phone: user?.phone || '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
    }
  );

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');

  if (!user) {
    navigate('/auth');
    return null;
  }

  if (cartWithProducts.length === 0) {
    navigate('/cart');
    return null;
  }

  const validateAddress = (): boolean => {
    if (!address.name || !address.phone || !address.addressLine1 || !address.city || !address.state || !address.pincode) {
      toast.error('Please fill in all required address fields');
      return false;
    }
    if (address.pincode.length !== 6) {
      toast.error('Pincode must be 6 digits');
      return false;
    }
    return true;
  };

  const validatePayment = (): boolean => {
    if (paymentMethod === 'card') {
      if (!cardNumber || cardNumber.length < 16) {
        toast.error('Please enter a valid card number');
        return false;
      }
      if (!cardExpiry || !cardCvv) {
        toast.error('Please enter card expiry and CVV');
        return false;
      }
    } else if (paymentMethod === 'upi') {
      if (!upiId || !upiId.includes('@')) {
        toast.error('Please enter a valid UPI ID');
        return false;
      }
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validateAddress() || !validatePayment()) {
      return;
    }

    setIsProcessing(true);

    // Save address for future use
    setAddress(address);

    // Simulate payment processing
    // TODO: Integrate real payment gateway
    // For Razorpay: https://razorpay.com/docs/payment-gateway/web-integration/
    // For Stripe: https://stripe.com/docs/payments/checkout
    
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Create order
    const order: Order = {
      id: `order_${Date.now()}`,
      userId: user.id,
      items: cartWithProducts,
      total: cartTotal,
      address,
      paymentMethod,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    addOrder(order);
    clearCart();

    toast.success('Order placed successfully!');
    setIsProcessing(false);
    navigate('/orders');
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-4">Delivery Address</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={address.name}
                    onChange={(e) => setAddressState({ ...address, name: e.target.value })}
                    className="bg-input/50 border-primary/20 mt-1"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={address.phone}
                    onChange={(e) => setAddressState({ ...address, phone: e.target.value })}
                    className="bg-input/50 border-primary/20 mt-1"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="address1">Address Line 1 *</Label>
                  <Input
                    id="address1"
                    value={address.addressLine1}
                    onChange={(e) => setAddressState({ ...address, addressLine1: e.target.value })}
                    className="bg-input/50 border-primary/20 mt-1"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="address2">Address Line 2</Label>
                  <Input
                    id="address2"
                    value={address.addressLine2}
                    onChange={(e) => setAddressState({ ...address, addressLine2: e.target.value })}
                    className="bg-input/50 border-primary/20 mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={address.city}
                    onChange={(e) => setAddressState({ ...address, city: e.target.value })}
                    className="bg-input/50 border-primary/20 mt-1"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="state">State *</Label>
                  <Input
                    id="state"
                    value={address.state}
                    onChange={(e) => setAddressState({ ...address, state: e.target.value })}
                    className="bg-input/50 border-primary/20 mt-1"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="pincode">Pincode *</Label>
                  <Input
                    id="pincode"
                    value={address.pincode}
                    onChange={(e) => setAddressState({ ...address, pincode: e.target.value })}
                    maxLength={6}
                    className="bg-input/50 border-primary/20 mt-1"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-4">Payment Method</h2>
              <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as PaymentMethod)}>
                <div className="space-y-3">
                  <Label
                    htmlFor="upi"
                    className="flex items-center space-x-3 p-4 border border-primary/20 rounded-lg cursor-pointer hover:bg-primary/5"
                  >
                    <RadioGroupItem value="upi" id="upi" />
                    <Smartphone className="h-5 w-5 text-primary" />
                    <span className="flex-1">UPI</span>
                  </Label>

                  <Label
                    htmlFor="card"
                    className="flex items-center space-x-3 p-4 border border-primary/20 rounded-lg cursor-pointer hover:bg-primary/5"
                  >
                    <RadioGroupItem value="card" id="card" />
                    <CreditCard className="h-5 w-5 text-primary" />
                    <span className="flex-1">Credit/Debit Card</span>
                  </Label>

                  <Label
                    htmlFor="cod"
                    className="flex items-center space-x-3 p-4 border border-primary/20 rounded-lg cursor-pointer hover:bg-primary/5"
                  >
                    <RadioGroupItem value="cod" id="cod" />
                    <Banknote className="h-5 w-5 text-primary" />
                    <span className="flex-1">Cash on Delivery</span>
                  </Label>
                </div>
              </RadioGroup>

              {/* Payment Details */}
              {paymentMethod === 'upi' && (
                <div className="mt-4">
                  <Label htmlFor="upi-id">UPI ID</Label>
                  <Input
                    id="upi-id"
                    placeholder="yourname@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="bg-input/50 border-primary/20 mt-1"
                  />
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="mt-4 space-y-4">
                  <div>
                    <Label htmlFor="card-number">Card Number</Label>
                    <Input
                      id="card-number"
                      placeholder="1234 5678 9012 3456"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, ''))}
                      maxLength={16}
                      className="bg-input/50 border-primary/20 mt-1"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry (MM/YY)</Label>
                      <Input
                        id="expiry"
                        placeholder="12/25"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        maxLength={5}
                        className="bg-input/50 border-primary/20 mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        maxLength={3}
                        className="bg-input/50 border-primary/20 mt-1"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {/* TODO: Replace with real payment gateway */}
                    Note: This is a demo. In production, integrate Razorpay or Stripe.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {cartWithProducts.map(item => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.product.name} x {item.quantity}
                    </span>
                    <span>₹{(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-3 border-t border-primary/20">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery</span>
                  <span className="text-primary">FREE</span>
                </div>
                <div className="pt-2 flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-primary">₹{cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="w-full glow-button text-lg py-6 mt-6"
              >
                {isProcessing ? 'Processing...' : 'Place Order'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
