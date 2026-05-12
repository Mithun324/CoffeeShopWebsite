import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProduct } from '../api';

export default function ProductDetail({ onAddToCart }) {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await fetchProduct(slug);
        setProduct(data);
      } catch (err) {
        console.error('Failed to load product:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
    window.scrollTo(0, 0);
  }, [slug]);

  const handleAdd = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        onAddToCart(product.id);
      }
    }
  };

  if (loading) {
    return (
      <div className="pt-28 pb-32 min-h-screen flex items-center justify-center">
        <div className="text-primary animate-pulse font-headline text-2xl italic">
          Loading...
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-28 pb-32 min-h-screen flex flex-col items-center justify-center text-center">
        <span className="material-symbols-outlined text-6xl text-outline-variant mb-6">
          error
        </span>
        <p className="text-on-surface-variant font-headline text-xl italic mb-4">
          Product not found
        </p>
        <Link
          to="/shop"
          className="text-primary hover:text-primary-fixed transition-colors underline"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const flavorNotes = product.flavor_notes
    ? product.flavor_notes.split(',').map((n) => n.trim())
    : [];

  const roastPercent =
    product.roast_level === 'light' ? 33 : product.roast_level === 'medium' ? 66 : 100;

  return (
    <div className="pt-28 pb-32">
      <div className="container mx-auto px-8">
        {/* Breadcrumb */}
        <div className="mb-12 flex items-center gap-2 text-xs text-on-surface-variant uppercase tracking-widest">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-on-surface">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Product Image */}
          <div className="relative group">
            <div className="absolute -inset-8 bg-primary/10 rounded-full blur-[100px] opacity-30 group-hover:opacity-50 transition-opacity duration-1000" />
            <div className="relative aspect-square overflow-hidden bg-surface-container-high">
              {product.image_url && (
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[1500ms] ease-out"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
              {product.badge && (
                <div className="absolute top-8 left-8 px-4 py-2 bg-primary text-on-primary text-xs font-bold uppercase tracking-widest">
                  {product.badge}
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4 font-semibold">
                {product.origin}
              </p>
              <h1 className="text-4xl md:text-6xl font-headline text-on-surface mb-6 leading-tight">
                {product.name}
              </h1>
              <p className="text-on-surface-variant font-light text-lg leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Flavor Notes */}
            {flavorNotes.length > 0 && (
              <div className="mb-10">
                <h3 className="text-xs uppercase tracking-widest text-on-surface-variant mb-4 font-semibold">
                  Tasting Notes
                </h3>
                <div className="flex flex-wrap gap-3">
                  {flavorNotes.map((note) => (
                    <span
                      key={note}
                      className="px-4 py-2 bg-surface-container-high text-on-surface-variant text-xs uppercase tracking-widest ghost-border"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Roast Level Bar */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
                  Roast Level
                </h3>
                <span className="text-xs text-primary uppercase tracking-widest font-semibold">
                  {product.roast_level}
                </span>
              </div>
              <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full transition-all duration-700"
                  style={{ width: `${roastPercent}%` }}
                />
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-10 pb-10 border-b border-outline-variant/10">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`material-symbols-outlined text-lg ${
                      star <= Math.round(product.rating)
                        ? 'text-primary'
                        : 'text-outline-variant'
                    }`}
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>
              <span className="text-sm text-on-surface-variant">
                {product.rating} · {product.review_count} reviews
              </span>
            </div>

            {/* Price & Add to Cart */}
            <div className="flex items-center gap-8">
              <span className="text-4xl font-headline text-primary">
                ${parseFloat(product.price).toFixed(2)}
              </span>
              <span className="text-xs text-on-surface-variant uppercase tracking-widest">
                / {product.weight_grams}g bag
              </span>
            </div>

            <div className="flex items-center gap-4 mt-8">
              {/* Quantity */}
              <div className="flex items-center ghost-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all"
                >
                  <span className="material-symbols-outlined">remove</span>
                </button>
                <span className="w-12 h-12 flex items-center justify-center text-on-surface font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-all"
                >
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>

              <button
                onClick={handleAdd}
                className="flex-1 py-4 gradient-btn text-on-primary font-semibold uppercase tracking-widest text-sm rounded transition-all duration-300"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
