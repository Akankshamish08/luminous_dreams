import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Heart, 
  ShoppingBag, 
  Check, 
  Truck, 
  ShieldCheck, 
  RefreshCw, 
  Sparkles, 
  Star,
  ChevronRight,
  Plus,
  Minus,
  Send
} from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { RatingStars } from '../components/common/RatingStars';
import { ProductCard } from '../components/common/ProductCard';
import { formatCurrency, calculateDiscount } from '../utils/formatters';
import { fetchReviewsForProduct, submitReview } from '../firebase/reviewService';
import { useGlobalLoader } from '../context/LoadingContext';
import { LuxuryLoader } from '../components/common/LuxuryLoader';
import toast from 'react-hot-toast';

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, products, loading: productsLoading } = useProducts();
  const { startLoading, stopLoading } = useGlobalLoader();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user } = useAuth();

  const product = getProductById(id);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  // Review Form State
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [reviewName, setReviewName] = useState(user?.displayName || '');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setSelectedImage(0);
      setSelectedVariant(product.variants?.[0]?.name || null);
      setSelectedColor(product.colors?.[0] || null);
      setQuantity(1);
      loadReviews(product.id);
    }
  }, [id, product]);

  const loadReviews = async (productId) => {
    setReviewsLoading(true);
    try {
      const data = await fetchReviewsForProduct(productId);
      setReviews(data);
    } catch (e) {
      console.error(e);
    } finally {
      setReviewsLoading(false);
    }
  };

  if (productsLoading && !product) {
    return <LuxuryLoader mode="section" message="Loading creation..." />;
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="font-serif text-3xl text-luxury-900 mb-3">Product Not Found</h2>
        <p className="text-luxury-500 mb-6">The creation you are seeking may have been retired or moved.</p>
        <Link to="/" className="btn-luxury rounded-xl">Return to Sanctuary</Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const discountPercent = calculateDiscount(product.price, product.discountPrice);
  const images = product.images && product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80'];

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant, selectedColor);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedVariant, selectedColor);
    navigate('/checkout');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewName || !reviewComment) {
      toast.error('Please provide your name and comments.');
      return;
    }
    setSubmittingReview(true);
    startLoading('Submitting your review...');
    try {
      const saved = await submitReview({
        productId: product.id,
        userName: reviewName,
        rating: newRating,
        title: reviewTitle || 'Verified Experience',
        comment: reviewComment
      });
      setReviews(prev => [saved, ...prev]);
      toast.success('Your review has been shared. Thank you!');
      setShowReviewForm(false);
      setReviewComment('');
      setReviewTitle('');
    } catch (err) {
      toast.error('Failed to submit review');
    } finally {
      setSubmittingReview(false);
      stopLoading();
    }
  };

  // Related Products
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-luxury-50/40 min-h-screen py-8 sm:py-14 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs text-luxury-500 mb-8 font-light">
          <Link to="/" className="hover:text-luxury-900">Home</Link>
          <ChevronRight size={12} />
          <Link to={`/${product.category}`} className="capitalize hover:text-luxury-900">
            {product.category}
          </Link>
          <ChevronRight size={12} />
          <span className="text-luxury-900 font-medium truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Product Core Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-luxury-200/80 mb-16">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto sm:w-20 shrink-0 no-scrollbar">
                {images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative rounded-xl overflow-hidden aspect-square border-2 transition-all ${
                      selectedImage === idx
                        ? 'border-luxury-800 scale-95 shadow-sm'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Main Image Display */}
            <div className="relative flex-1 aspect-[4/5] rounded-2xl overflow-hidden bg-luxury-100 border border-luxury-200">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-500"
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNewArrival && (
                  <span className="bg-luxury-900 text-luxury-50 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                    New Arrival
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="bg-luxury-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                    {discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Wishlist Floating Button */}
              <button
                onClick={() => toggleWishlist(product)}
                aria-label="Wishlist toggle"
                className={`absolute top-4 right-4 p-3 rounded-full transition-all shadow-md ${
                  isWishlisted 
                    ? 'bg-rose-50 text-rose-600' 
                    : 'bg-white/90 text-luxury-700 hover:bg-white hover:text-rose-600'
                }`}
              >
                <Heart size={20} className={isWishlisted ? 'fill-rose-500' : ''} />
              </button>
            </div>

          </div>

          {/* Right Column: Product Purchasing & Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              
              {/* Category & Rating */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-luxury-500">
                  {product.subCategory || product.category}
                </span>
                <RatingStars rating={product.rating} reviewCount={reviews.length || product.reviewCount} size={15} />
              </div>

              {/* Product Title */}
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-luxury-950 font-normal leading-tight mb-4">
                {product.name}
              </h1>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-luxury-100">
                <span className="text-2xl sm:text-3xl font-semibold text-luxury-900">
                  {formatCurrency(product.discountPrice || product.price)}
                </span>
                {product.discountPrice && (
                  <span className="text-base text-luxury-400 line-through">
                    {formatCurrency(product.price)}
                  </span>
                )}
                <span className="text-xs text-luxury-500 font-light ml-auto">
                  Taxes included. Free delivery available.
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-luxury-700 font-light leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Candle Fragrance Notes */}
              {product.scents && product.scents.length > 0 && (
                <div className="mb-6 p-4 rounded-2xl bg-luxury-50 border border-luxury-200/80">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-luxury-700 block mb-2">
                    Olfactory Notes
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.scents.map((scent, i) => (
                      <span key={i} className="text-xs px-3 py-1 rounded-full bg-white text-luxury-800 border border-luxury-200">
                        {scent}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Variants Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="mb-6">
                  <span className="text-xs uppercase tracking-wider font-semibold text-luxury-800 block mb-2.5">
                    Select Size / Option: <span className="font-normal text-luxury-500">{selectedVariant}</span>
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {product.variants.map((v, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedVariant(v.name)}
                        className={`p-3 rounded-xl text-left border text-xs transition-all ${
                          selectedVariant === v.name
                            ? 'border-luxury-900 bg-luxury-900 text-white font-medium shadow-sm'
                            : 'border-luxury-200 hover:border-luxury-400 text-luxury-800'
                        }`}
                      >
                        <p className="font-medium">{v.name}</p>
                        {v.burnTime && <p className="text-[10px] opacity-75 mt-0.5">{v.burnTime}</p>}
                        {v.height && <p className="text-[10px] opacity-75 mt-0.5">{v.height}</p>}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Options */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-6">
                  <span className="text-xs uppercase tracking-wider font-semibold text-luxury-800 block mb-2.5">
                    Color: <span className="font-normal text-luxury-500">{selectedColor}</span>
                  </span>
                  <div className="flex items-center gap-3">
                    {product.colors.map((color, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedColor(color)}
                        className={`px-3.5 py-1.5 rounded-full text-xs border transition-all ${
                          selectedColor === color
                            ? 'bg-luxury-900 text-white border-luxury-900 font-medium'
                            : 'bg-white text-luxury-700 border-luxury-300 hover:border-luxury-500'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Stock Status & Quantity Selector */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-luxury-100">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${product.stock > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                  <span className="text-xs font-medium text-luxury-800">
                    {product.stock > 0 
                      ? product.stock < 5 
                        ? `Only ${product.stock} items remaining!` 
                        : `In Stock (${product.stock} units)`
                      : 'Out of Stock'}
                  </span>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center border border-luxury-300 rounded-xl bg-white overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="p-2 text-luxury-700 hover:bg-luxury-100 disabled:opacity-30"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center text-xs font-semibold text-luxury-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock || 99, quantity + 1))}
                    disabled={quantity >= (product.stock || 99)}
                    className="p-2 text-luxury-700 hover:bg-luxury-100 disabled:opacity-30"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 mb-8">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                  className="w-full btn-luxury rounded-xl py-4 flex items-center justify-center gap-2 shadow-md hover:shadow-luxury disabled:opacity-50"
                >
                  <ShoppingBag size={17} />
                  <span>Add to Shopping Bag</span>
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={product.stock <= 0}
                  className="w-full btn-gold rounded-xl py-3.5 text-xs font-semibold tracking-widest uppercase disabled:opacity-50"
                >
                  <span>Buy Now</span>
                </button>
              </div>

              {/* Reassurances */}
              <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[11px] text-luxury-600">
                <div className="p-2 rounded-xl bg-luxury-50 flex flex-col items-center gap-1">
                  <Truck size={16} className="text-luxury-500" />
                  <span>Free Express Delivery</span>
                </div>
                <div className="p-2 rounded-xl bg-luxury-50 flex flex-col items-center gap-1">
                  <Sparkles size={16} className="text-luxury-500" />
                  <span>Gift Boxed</span>
                </div>
                <div className="p-2 rounded-xl bg-luxury-50 flex flex-col items-center gap-1">
                  <RefreshCw size={16} className="text-luxury-500" />
                  <span>7-Day Returns</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Product Details & Specifications */}
        {product.details && product.details.length > 0 && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-luxury-200/80 mb-16 shadow-sm">
            <h3 className="font-serif text-2xl text-luxury-900 font-normal mb-6">
              Artisan Craftsmanship & Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.details.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-luxury-50/50">
                  <Check size={16} className="text-luxury-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-luxury-800 leading-relaxed">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Customer Reviews Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-luxury-200/80 mb-16 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-luxury-100 gap-4">
            <div>
              <h3 className="font-serif text-2xl text-luxury-900 font-normal">
                Customer Reviews
              </h3>
              <div className="flex items-center gap-3 mt-1">
                <RatingStars rating={product.rating} size={16} />
                <span className="text-xs text-luxury-500">Based on {reviews.length} authentic impressions</span>
              </div>
            </div>

            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="btn-luxury-outline rounded-xl text-xs py-2.5 px-4 self-start sm:self-auto"
            >
              {showReviewForm ? 'Close Review Form' : 'Write a Review'}
            </button>
          </div>

          {/* New Review Form */}
          {showReviewForm && (
            <form onSubmit={handleReviewSubmit} className="mb-10 p-6 rounded-2xl bg-luxury-50/80 border border-luxury-200 space-y-4 animate-fade-in">
              <h4 className="font-serif text-lg text-luxury-900">Share Your Experience</h4>
              
              {/* Rating Star Selection */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">Rating</label>
                <div className="flex gap-1.5 text-luxury-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setNewRating(s)}
                      className="p-1"
                    >
                      <Star size={20} className={newRating >= s ? 'fill-luxury-500 text-luxury-500' : 'text-luxury-300'} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    required
                    placeholder="e.g. Maya Patel"
                    className="w-full text-xs p-3 rounded-xl bg-white border border-luxury-200 text-luxury-900 focus:outline-none focus:border-luxury-600"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">Review Headline</label>
                  <input
                    type="text"
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="e.g. Gorgeous scent & packaging"
                    className="w-full text-xs p-3 rounded-xl bg-white border border-luxury-200 text-luxury-900 focus:outline-none focus:border-luxury-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-luxury-700 mb-1.5">Comments</label>
                <textarea
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  required
                  placeholder="Describe the fragrance throw, burn quality, or leather feel..."
                  className="w-full text-xs p-3 rounded-xl bg-white border border-luxury-200 text-luxury-900 focus:outline-none focus:border-luxury-600"
                />
              </div>

              <button
                type="submit"
                disabled={submittingReview}
                className="btn-luxury rounded-xl text-xs py-3 px-6 flex items-center gap-2"
              >
                <Send size={14} />
                <span>{submittingReview ? 'Submitting...' : 'Submit Review'}</span>
              </button>
            </form>
          )}

          {/* Reviews List */}
          <div className="space-y-6">
            {reviews.length > 0 ? (
              reviews.map((rev) => (
                <div key={rev.id} className="pb-6 border-b border-luxury-100 last:border-0">
                  <div className="flex items-center justify-between mb-2">
                    <RatingStars rating={rev.rating} size={14} showNumber={false} />
                    <span className="text-[11px] text-luxury-400">{rev.date}</span>
                  </div>
                  {rev.title && (
                    <h5 className="font-serif text-base text-luxury-900 font-semibold mb-1">
                      {rev.title}
                    </h5>
                  )}
                  <p className="text-xs text-luxury-700 font-light leading-relaxed mb-2">
                    {rev.comment}
                  </p>
                  <p className="text-[11px] font-medium text-luxury-500 uppercase tracking-wider">
                    — {rev.userName} <span className="text-emerald-600 text-[10px] ml-1">✓ Verified Purchase</span>
                  </p>
                </div>
              ))
            ) : (
              <p className="text-xs text-luxury-500 text-center py-6">
                Be the first to review this exquisite creation.
              </p>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mb-16">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-500 block mb-1">
                Complementary Pieces
              </span>
              <h3 className="font-serif text-3xl text-luxury-950 font-normal">
                You May Also Adore
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
