import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { useCart } from '@/app/context/CartContext';

const allProducts = [
  {
    id: 1,
    name: 'Hydrating Serum',
    category: 'Serums',
    price: '$48.00',
    rating: 4.9,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1643379850623-7eb6442cd262?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHNlcnVtJTIwYm90dGxlfGVufDF8fHx8MTc2ODkwODc0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Deep hydration with hyaluronic acid',
    fullDescription: 'Our Hydrating Serum is formulated with premium hyaluronic acid and botanical extracts to provide intense moisture to all skin types. This lightweight, fast-absorbing serum penetrates deep into the skin to hydrate from within, leaving your skin plump, smooth, and radiant.',
    ingredients: ['Hyaluronic Acid', 'Aloe Vera', 'Chamomile Extract', 'Vitamin E', 'Glycerin'],
    benefits: ['Deep hydration', 'Reduces fine lines', 'Improves skin texture', 'Non-greasy formula'],
    usage: 'Apply 2-3 drops to clean, dry skin morning and evening. Gently massage until absorbed.',
  },
  {
    id: 2,
    name: 'Vitamin C Glow',
    category: 'Serums',
    price: '$52.00',
    rating: 4.8,
    reviews: 189,
    image: 'https://images.unsplash.com/photo-1651740896477-467ea46b4fe5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc2tpbmNhcmUlMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjkwMDk0OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Brightening formula for radiant skin',
    fullDescription: 'Experience the power of Vitamin C with our Glow Serum. This potent antioxidant serum helps brighten dull skin, fade dark spots, and protect against environmental damage. Formulated with stable Vitamin C and natural brightening agents.',
    ingredients: ['Vitamin C (L-Ascorbic Acid)', 'Ferulic Acid', 'Vitamin E', 'Hyaluronic Acid', 'Licorice Root Extract'],
    benefits: ['Brightens skin tone', 'Fades dark spots', 'Antioxidant protection', 'Improves collagen production'],
    usage: 'Apply 2-3 drops to clean, dry skin in the morning. Follow with sunscreen during the day.',
  },
  {
    id: 3,
    name: 'Night Repair Cream',
    category: 'Moisturizers',
    price: '$64.00',
    rating: 5.0,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1554424518-336ec861b705?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzc3xlbnwxfHx8fDE3Njg5MTUxOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Intensive overnight rejuvenation',
    fullDescription: 'Our Night Repair Cream works while you sleep to restore and rejuvenate your skin. Packed with peptides, antioxidants, and nourishing oils, this rich cream helps repair daily damage and wake up to healthier, more radiant skin.',
    ingredients: ['Peptides', 'Retinol', 'Shea Butter', 'Jojoba Oil', 'Vitamin A', 'Green Tea Extract'],
    benefits: ['Overnight repair', 'Reduces wrinkles', 'Improves elasticity', 'Deep nourishment'],
    usage: 'Apply generously to clean skin before bed. Massage gently until absorbed.',
  },
  {
    id: 4,
    name: 'Gentle Cleanser',
    category: 'Cleansers',
    price: '$38.00',
    rating: 4.7,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1643379850623-7eb6442cd262?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHNlcnVtJTIwYm90dGxlfGVufDF8fHx8MTc2ODkwODc0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'pH-balanced daily cleanser',
    fullDescription: 'A gentle, effective cleanser that removes impurities without stripping the skin\'s natural moisture barrier. Perfect for daily use, this creamy cleanser leaves skin feeling clean, fresh, and balanced.',
    ingredients: ['Coconut Oil', 'Aloe Vera', 'Chamomile', 'Panthenol', 'Allantoin'],
    benefits: ['Gentle cleansing', 'Maintains skin barrier', 'pH-balanced', 'Suitable for sensitive skin'],
    usage: 'Massage onto damp skin, then rinse thoroughly with warm water.',
  },
  {
    id: 5,
    name: 'Retinol Treatment',
    category: 'Treatments',
    price: '$78.00',
    rating: 4.6,
    reviews: 98,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRpbm9sJTIwc2tpbmNhcmV8ZW58MXx8fHwxNzY5MDEyMzMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Advanced anti-aging formula',
    fullDescription: 'Our Retinol Treatment delivers powerful anti-aging benefits with a gentle, effective formula. This treatment helps reduce the appearance of fine lines, improve skin texture, and promote cellular turnover for younger-looking skin.',
    ingredients: ['Retinol', 'Hyaluronic Acid', 'Vitamin E', 'Peptides', 'Green Tea'],
    benefits: ['Reduces fine lines', 'Improves texture', 'Stimulates collagen', 'Gentle formula'],
    usage: 'Apply a small amount to clean skin 2-3 times per week, gradually increasing frequency as tolerated.',
  },
  {
    id: 6,
    name: 'Eye Cream',
    category: 'Eye Care',
    price: '$42.00',
    rating: 4.8,
    reviews: 167,
    image: 'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZWUlMjBjcmVhbSUyMHNraW5jYXJlfGVufDF8fHx8MTc2OTAxMjUwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Reduce fine lines and puffiness',
    fullDescription: 'Targeted eye care with peptides and botanical extracts to reduce the appearance of fine lines, dark circles, and puffiness. This lightweight cream nourishes the delicate eye area for a refreshed, youthful look.',
    ingredients: ['Peptides', 'Caffeine', 'Hyaluronic Acid', 'Vitamin K', 'Chamomile'],
    benefits: ['Reduces puffiness', 'Brightens dark circles', 'Smooths fine lines', 'Hydrates delicate skin'],
    usage: 'Gently pat around the eye area morning and evening.',
  },
  {
    id: 7,
    name: 'SPF 50 Sunscreen',
    category: 'Sun Protection',
    price: '$35.00',
    rating: 4.9,
    reviews: 245,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zY3JlZW4lMjBza2luY2FyZXxlbnwxfHx8fDE3NjkwMTI2NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Broad spectrum protection',
    fullDescription: 'Advanced mineral sunscreen providing broad spectrum protection against UVA and UVB rays. This lightweight, non-greasy formula is perfect for daily use and sensitive skin.',
    ingredients: ['Zinc Oxide', 'Titanium Dioxide', 'Shea Butter', 'Vitamin E', 'Aloe Vera'],
    benefits: ['Broad spectrum protection', 'SPF 50', 'Mineral-based', 'Non-greasy'],
    usage: 'Apply generously to face and neck 15 minutes before sun exposure. Reapply every 2 hours.',
  },
  {
    id: 8,
    name: 'Exfoliating Scrub',
    category: 'Exfoliators',
    price: '$28.00',
    rating: 4.5,
    reviews: 134,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlcGZvbGlhdGluZyUyMHNjcnViJTIwc2tpbmNhcmV8ZW58MXx8fHwxNzY5MDEyNzY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Gentle enzymatic exfoliation',
    fullDescription: 'Our enzymatic scrub gently removes dead skin cells to reveal smoother, brighter skin. Made with natural enzymes and gentle abrasives, this scrub is suitable for all skin types.',
    ingredients: ['Papaya Enzymes', 'Sugar Crystals', 'Aloe Vera', 'Vitamin C', 'Green Tea'],
    benefits: ['Gentle exfoliation', 'Removes dead skin', 'Brightens complexion', 'Suitable for all skin types'],
    usage: 'Apply to damp skin and massage in circular motions. Rinse thoroughly.',
  },
  {
    id: 9,
    name: 'Hydrating Mask',
    category: 'Masks',
    price: '$45.00',
    rating: 4.7,
    reviews: 203,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNlJTIgbWFzayUyMHNraW5jYXJlfGVufDF8fHx8MTc2OTAxMjg3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Intense hydration treatment',
    fullDescription: 'A deeply nourishing mask that delivers intense hydration and plumps the skin. Perfect for dry or dehydrated skin, this mask leaves skin feeling soft, supple, and refreshed.',
    ingredients: ['Hyaluronic Acid', 'Aloe Vera', 'Shea Butter', 'Vitamin E', 'Panthenol'],
    benefits: ['Intense hydration', 'Plumps skin', 'Calms irritation', 'Restores moisture barrier'],
    usage: 'Apply thick layer to clean skin. Leave on for 10-15 minutes, then rinse.',
  },
  {
    id: 10,
    name: 'Lip Balm',
    category: 'Lip Care',
    price: '$18.00',
    rating: 4.8,
    reviews: 289,
    image: 'https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXAlMjBiYWxtJTIwc2tpbmNhcmV8ZW58MXx8fHwxNzY5MDEyOTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Nourishing and protective',
    fullDescription: 'Rich, nourishing lip balm that protects and moisturizes dry, chapped lips. Made with natural butters and oils, this balm provides long-lasting hydration and a subtle, natural shine.',
    ingredients: ['Beeswax', 'Shea Butter', 'Coconut Oil', 'Vitamin E', 'Peppermint Oil'],
    benefits: ['Deeply moisturizing', 'Protects against dryness', 'Natural ingredients', 'Long-lasting'],
    usage: 'Apply to lips as needed throughout the day.',
  },
];

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { dispatch } = useCart();

  const product = allProducts.find(p => p.id === parseInt(id || '0'));

  if (!product) {
    return (
      <div className="pt-24 pb-16 text-center">
        <h1 className="text-2xl text-gray-900">Product not found</h1>
        <button
          onClick={() => navigate('/products')}
          className="mt-4 px-6 py-2 bg-rose-400 text-white rounded-full hover:bg-rose-500 transition-colors"
        >
          Back to Products
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/products')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </button>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <span className="text-sm text-gray-500 uppercase tracking-wider">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl text-gray-900 mt-2">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 mt-3">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg text-gray-900">{product.rating}</span>
                </div>
                <span className="text-gray-500">({product.reviews} reviews)</span>
              </div>
              <p className="text-2xl text-gray-900 mt-4">{product.price}</p>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {product.fullDescription}
            </p>

            <button
              onClick={handleAddToCart}
              className="w-full px-8 py-4 bg-gray-900 text-white rounded-full hover:bg-rose-400 transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>

            {/* Benefits */}
            <div>
              <h3 className="text-lg text-gray-900 mb-3">Benefits</h3>
              <ul className="space-y-2">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-600">
                    <div className="w-1.5 h-1.5 bg-rose-400 rounded-full"></div>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Usage */}
            <div>
              <h3 className="text-lg text-gray-900 mb-3">How to Use</h3>
              <p className="text-gray-600">{product.usage}</p>
            </div>

            {/* Ingredients */}
            <div>
              <h3 className="text-lg text-gray-900 mb-3">Key Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ingredient, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}