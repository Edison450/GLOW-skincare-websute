import { useState } from 'react';
import { Star, ShoppingCart, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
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
  },
];

const categories = ['All', 'Serums', 'Moisturizers', 'Cleansers', 'Treatments', 'Eye Care', 'Sun Protection', 'Exfoliators', 'Masks', 'Lip Care'];

export function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { dispatch } = useCart();

  const filteredProducts = selectedCategory === 'All'
    ? allProducts
    : allProducts.filter(product => product.category === selectedCategory);

  const handleAddToCart = (product: typeof allProducts[0]) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-rose-400 uppercase tracking-wider text-sm">Our Collection</span>
          <h1 className="mt-2 text-3xl md:text-4xl text-gray-900">All Products</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our complete range of premium skincare products
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                selectedCategory === category
                  ? 'bg-rose-400 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
            >
              <Link to={`/products/${product.id}`}>
                <div className="relative overflow-hidden aspect-square">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="mt-2 text-lg text-gray-900">{product.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">{product.description}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mt-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-900">{product.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">({product.reviews})</span>
                  </div>

                  {/* Price & Cart */}
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl text-gray-900">{product.price}</span>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleAddToCart(product);
                      }}
                      className="p-2 bg-gray-900 text-white rounded-full hover:bg-rose-400 transition-colors"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}