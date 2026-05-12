import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Checkout({ cart, onClearCart }) {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'apple', 'google'

  const shippingCost = cart.total > 0 ? 5.00 : 0;
  const finalTotal = cart.total + shippingCost;

  // Protect route if cart is empty
  useEffect(() => {
    if (cart.items.length === 0 && !isSuccess) {
      navigate('/shop', { replace: true });
    }
  }, [cart, isSuccess, navigate]);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Mock processing delay
    setTimeout(async () => {
      await onClearCart();
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-24 px-8 flex items-center justify-center bg-surface-container-lowest">
        <div className="max-w-lg w-full bg-surface-container shadow-2xl p-12 text-center rounded-lg border border-outline-variant/10 animate-fade-in-up">
          <span className="material-symbols-outlined text-6xl text-primary mb-6">
            task_alt
          </span>
          <h1 className="text-4xl font-headline text-on-surface mb-4">
            Order Confirmed
          </h1>
          <p className="text-on-surface-variant mb-8 leading-relaxed">
            Your beans are queued for roasting. You will receive an email tracking update once our artisans have prepared your package.
          </p>
          <Link
            to="/shop"
            className="inline-block px-8 py-4 gradient-btn text-on-primary font-semibold uppercase tracking-widest text-sm rounded transition-all duration-300"
          >
            Continue Sourcing
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-32 bg-surface-container-lowest">
      <div className="container mx-auto px-8 max-w-6xl">
        <h1 className="text-4xl font-headline text-on-surface mb-12">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Payment Form */}
          <div className="lg:col-span-7 space-y-12">
            
            <form onSubmit={handlePlaceOrder} className="space-y-10">
              
              {/* Contact Information */}
              <section>
                <h2 className="text-xl font-headline text-on-surface mb-6 border-b border-outline-variant/20 pb-4">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <input 
                    type="email" 
                    required 
                    placeholder="Email Address" 
                    className="w-full bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded text-on-surface focus:outline-none focus:border-primary transition-colors"
                  />
                  <div className="flex gap-4">
                    <input 
                      type="text" 
                      required 
                      placeholder="First Name" 
                      className="w-1/2 bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded text-on-surface focus:outline-none focus:border-primary transition-colors"
                    />
                    <input 
                      type="text" 
                      required 
                      placeholder="Last Name" 
                      className="w-1/2 bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded text-on-surface focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
              </section>

              {/* Shipping Address */}
              <section>
                <h2 className="text-xl font-headline text-on-surface mb-6 border-b border-outline-variant/20 pb-4">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <input 
                    type="text" 
                    required 
                    placeholder="Address" 
                    className="w-full bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded text-on-surface focus:outline-none focus:border-primary transition-colors"
                  />
                  <input 
                    type="text" 
                    placeholder="Apartment, suite, etc. (optional)" 
                    className="w-full bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded text-on-surface focus:outline-none focus:border-primary transition-colors"
                  />
                  <div className="flex gap-4">
                    <input 
                      type="text" 
                      required 
                      placeholder="City" 
                      className="w-1/3 bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded text-on-surface focus:outline-none focus:border-primary transition-colors"
                    />
                    <input 
                      type="text" 
                      required 
                      placeholder="State / Province" 
                      className="w-1/3 bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded text-on-surface focus:outline-none focus:border-primary transition-colors"
                    />
                    <input 
                      type="text" 
                      required 
                      placeholder="Postal Code" 
                      className="w-1/3 bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded text-on-surface focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
              </section>

              {/* Payment Method */}
              <section>
                <h2 className="text-xl font-headline text-on-surface mb-6 border-b border-outline-variant/20 pb-4">
                  Payment Method
                </h2>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-4 px-4 border rounded text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${paymentMethod === 'card' ? 'border-primary bg-primary/10 text-primary' : 'border-outline-variant/30 text-on-surface-variant hover:border-primary/50'}`}
                  >
                    Credit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('apple')}
                    className={`py-4 px-4 border rounded flex flex-col items-center justify-center transition-all duration-300 ${paymentMethod === 'apple' ? 'border-primary bg-[#000] text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]' : 'border-outline-variant/30 text-on-surface-variant hover:border-primary/50'}`}
                  >
                    <span className="material-symbols-outlined text-3xl">shopping_cart_checkout</span>
                    <span className="text-[10px] mt-1 font-semibold tracking-widest uppercase">Apple Pay</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('google')}
                    className={`py-4 px-4 border rounded flex flex-col items-center justify-center transition-all duration-300 ${paymentMethod === 'google' ? 'border-primary bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.8)]' : 'border-outline-variant/30 text-on-surface-variant hover:border-primary/50'}`}
                  >
                    <span className="material-symbols-outlined text-3xl text-blue-500">payments</span>
                    <span className="text-[10px] mt-1 font-semibold tracking-widest uppercase text-gray-800">G Pay</span>
                  </button>
                </div>

                {/* Conditional Fields based on Payment Method */}
                {paymentMethod === 'card' && (
                  <div className="p-6 bg-surface-container border border-outline-variant/10 rounded space-y-4 animate-fade-in text-on-surface">
                    <input 
                      type="text" 
                      required={paymentMethod === 'card'}
                      placeholder="Card Number" 
                      className="w-full bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded focus:outline-none focus:border-primary transition-colors"
                    />
                    <div className="flex gap-4">
                      <input 
                        type="text" 
                        required={paymentMethod === 'card'}
                        placeholder="Expiration Date (MM/YY)" 
                        className="w-1/2 bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded focus:outline-none focus:border-primary transition-colors"
                      />
                      <input 
                        type="password" 
                        required={paymentMethod === 'card'}
                        placeholder="Security Code" 
                        maxLength="4"
                        className="w-1/2 bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                    <input 
                      type="text" 
                      required={paymentMethod === 'card'}
                      placeholder="Name on Card" 
                      className="w-full bg-surface-container-high border border-outline-variant/30 px-5 py-4 rounded focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                )}

                {(paymentMethod === 'apple' || paymentMethod === 'google') && (
                  <div className="p-8 text-center bg-surface-container border border-outline-variant/10 rounded animate-fade-in">
                    <span className="material-symbols-outlined text-4xl text-on-surface-variant mb-4">
                      smartphone
                    </span>
                    <p className="text-on-surface-variant text-sm tracking-wide">
                      You will be prompted to authenticate with {paymentMethod === 'apple' ? 'Apple Pay' : 'Google Pay'} when placing the order.
                    </p>
                  </div>
                )}
              </section>

              <button 
                type="submit" 
                disabled={isProcessing}
                className={`w-full py-5 font-semibold uppercase tracking-widest text-sm rounded transition-all duration-300 ${isProcessing ? 'bg-surface-container-high text-on-surface-variant cursor-wait' : 'gradient-btn text-on-primary hover:shadow-lg hover:shadow-primary/20'}`}
              >
                {isProcessing ? 'Processing Transaction...' : `Place Order — $${finalTotal.toFixed(2)}`}
              </button>
            </form>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-surface-container p-8 rounded border border-outline-variant/10 sticky top-32">
              <h2 className="text-xl font-headline text-on-surface mb-8 border-b border-outline-variant/20 pb-4">
                Order Summary
              </h2>
              
              <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2">
                {cart.items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-surface-container-high rounded overflow-hidden flex-shrink-0 border border-outline-variant/10">
                      {item.image_url && (
                        <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <h4 className="font-headline text-on-surface text-sm truncate">{item.name}</h4>
                      <p className="text-xs text-on-surface-variant">{item.weight_grams}g · QTY: {item.quantity}</p>
                    </div>
                    <div className="text-primary font-headline text-sm flex items-center">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-outline-variant/20 text-sm">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="text-on-surface">${cart.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Shipping</span>
                  <span className="text-on-surface">${shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center pt-6 mt-4 border-t border-outline-variant/20">
                  <span className="text-base uppercase tracking-widest text-on-surface font-semibold">Total</span>
                  <span className="text-3xl font-headline text-primary">${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
