// ShoppingCart.tsx
import React, { useState, useEffect } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  gst: number;
}

interface Coupon {
  code: string;
  discount: number;
  description: string;
  autoApply?: boolean;
  minAmount?: number;
}

interface PaymentMethod {
  id: string;
  name: string;
  type: 'upi' | 'card' | 'wallet';
}

const mockCoupons: Coupon[] = [
  { code: 'SAVE10', discount: 10, description: '10% off on orders above $50', minAmount: 50 },
  { code: 'WELCOME15', discount: 15, description: '15% off for new customers', autoApply: true },
  { code: 'FESTIVE20', discount: 20, description: 'Festive season offer', minAmount: 100 }
];

const paymentMethods: PaymentMethod[] = [
  { id: 'upi', name: 'UPI', type: 'upi' },
  { id: 'visa', name: 'Visa Card', type: 'card' },
  { id: 'mastercard', name: 'Mastercard', type: 'card' },
  { id: 'paytm', name: 'Paytm Wallet', type: 'wallet' },
  { id: 'phonepe', name: 'PhonePe', type: 'wallet' }
];

const ShoppingCart: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Educational Robot Kit",
      price: 59.99,
      quantity: 1,
      image: "https://via.placeholder.com/100x100?text=Robot+Kit",
      gst: 18
    },
    {
      id: 2,
      name: "Wooden Building Blocks",
      price: 34.99,
      quantity: 2,
      image: "https://via.placeholder.com/100x100?text=Building+Blocks",
      gst: 12
    }
  ]);
  
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [useRewardPoints, setUseRewardPoints] = useState(false);
  const [rewardPoints, setRewardPoints] = useState(250);
  const [selectedPayment, setSelectedPayment] = useState<string>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const gstAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity * item.gst / 100), 0);
  const discountAmount = appliedCoupon 
    ? Math.min(subtotal * (appliedCoupon.discount / 100), appliedCoupon.minAmount ? subtotal : Infinity)
    : 0;
  const rewardDiscount = useRewardPoints ? Math.min(rewardPoints * 0.01, subtotal - discountAmount) : 0;
  const totalAmount = subtotal + gstAmount - discountAmount - rewardDiscount;

  useEffect(() => {
    const autoCoupon = mockCoupons.find(coupon => 
      coupon.autoApply && 
      (!coupon.minAmount || subtotal >= coupon.minAmount)
    );
    
    if (autoCoupon && !appliedCoupon) {
      setAppliedCoupon(autoCoupon);
      setCouponCode(autoCoupon.code);
    }
  }, [subtotal, appliedCoupon]);

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) return;
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const applyCoupon = () => {
    const coupon = mockCoupons.find(c => 
      c.code === couponCode.toUpperCase() && 
      (!c.minAmount || subtotal >= c.minAmount)
    );
    
    if (coupon) {
      setAppliedCoupon(coupon);
    } else {
      alert('Invalid coupon code or minimum amount not reached');
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
  };

  const processPayment = () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      setIsProcessing(false);
      setOrderPlaced(true);
      
      setTimeout(() => {
        setCartItems([]);
        setOrderPlaced(false);
      }, 3000);
    }, 2000);
  };

  const renderCartItem = (item: CartItem) => {
    const itemTotal = item.price * item.quantity;
    const itemGst = itemTotal * item.gst / 100;
    const itemWithGst = itemTotal + itemGst;
    
    return (
      <div key={item.id} className="cart-item">
        <div className="item-image">
          <img src={item.image} alt={item.name} />
        </div>
        
        <div className="item-details">
          <h4>{item.name}</h4>
          <div className="item-price">
            <span className="base-price">${item.price.toFixed(2)}</span>
            <span className="gst-info">(incl. {item.gst}% GST)</span>
          </div>
        </div>
        
        <div className="item-quantity">
          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
        </div>
        
        <div className="item-total">
          ${itemWithGst.toFixed(2)}
        </div>
        
        <button className="remove-btn" onClick={() => removeItem(item.id)}>
          ×
        </button>
      </div>
    );
  };

  const renderPaymentMethod = (method: PaymentMethod) => (
    <div 
      key={method.id} 
      className={`payment-method ${selectedPayment === method.id ? 'selected' : ''}`}
      onClick={() => setSelectedPayment(method.id)}
    >
      <div className="payment-info">
        <div className={`payment-icon ${method.type}`}></div>
        <span>{method.name}</span>
      </div>
      <div className="payment-radio">
        {selectedPayment === method.id && <span>✓</span>}
      </div>
    </div>
  );

  if (orderPlaced) {
    return (
      <div className="order-success">
        <div className="success-icon">✓</div>
        <h2>Order Placed Successfully!</h2>
        <p>Thank you for your purchase. Your order has been confirmed.</p>
        <p>Order ID: #{Math.floor(Math.random() * 1000000)}</p>
      </div>
    );
  }

  return (
    <div className="shopping-cart">
      <div className="cart-container">
        <div className="cart-items">
          <div className="section-header">
            <h2>Your Cart</h2>
            <span className="item-count">{cartItems.length} items</span>
          </div>
          
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <p>Your cart is empty</p>
              <button className="continue-shopping">Continue Shopping</button>
            </div>
          ) : (
            <>
              <div className="items-list">
                {cartItems.map(renderCartItem)}
              </div>
              
              <div className="cart-summary">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>GST:</span>
                  <span>${gstAmount.toFixed(2)}</span>
                </div>
                
                {appliedCoupon && (
                  <div className="summary-row discount">
                    <span>Discount ({appliedCoupon.discount}%):</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                
                {useRewardPoints && (
                  <div className="summary-row discount">
                    <span>Reward Points:</span>
                    <span>-${rewardDiscount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </>
          )}
        </div>
        
        <div className="checkout-section">
          <h2>Checkout</h2>
          
          {cartItems.length > 0 && (
            <>
              <div className="checkout-card">
                <h3>Apply Coupon</h3>
                <div className="coupon-input">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter coupon code"
                  />
                  <button onClick={applyCoupon}>Apply</button>
                </div>
                
                {appliedCoupon && (
                  <div className="applied-coupon">
                    <span>{appliedCoupon.code} applied: {appliedCoupon.description}</span>
                    <button onClick={removeCoupon}>Remove</button>
                  </div>
                )}
                
                <div className="available-coupons">
                  <h4>Available Coupons:</h4>
                  {mockCoupons.map(coupon => (
                    <div key={coupon.code} className="coupon-item">
                      <span>{coupon.code} - {coupon.description}</span>
                      {coupon.minAmount && <span>(Min. ${coupon.minAmount})</span>}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="checkout-card">
                <h3>Reward Points</h3>
                <div className="reward-toggle">
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={useRewardPoints}
                      onChange={(e) => setUseRewardPoints(e.target.checked)}
                    />
                    <span className="slider"></span>
                  </label>
                  <span>Use {rewardPoints} points (${(rewardPoints * 0.01).toFixed(2)})</span>
                </div>
              </div>
              
              <div className="checkout-card">
                <h3>Payment Method</h3>
                <div className="payment-methods">
                  {paymentMethods.map(renderPaymentMethod)}
                </div>
                
                <div className="payment-details">
                  {selectedPayment === 'upi' && (
                    <div className="upi-details">
                      <input type="text" placeholder="Enter UPI ID" />
                    </div>
                  )}
                  
                  {selectedPayment === 'visa' && (
                    <div className="card-details">
                      <input type="text" placeholder="Card Number" />
                      <div className="card-row">
                        <input type="text" placeholder="MM/YY" />
                        <input type="text" placeholder="CVV" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <button 
                className="checkout-btn" 
                onClick={processPayment}
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : `Pay $${totalAmount.toFixed(2)}`}
              </button>
              
              <div className="security-info">
                <span>🔒 Secure payment powered by Razorpay</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;