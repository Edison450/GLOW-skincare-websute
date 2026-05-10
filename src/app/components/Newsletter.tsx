import { Mail } from 'lucide-react';
import { useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup (frontend only)
    console.log('Newsletter signup:', email);
    setEmail('');
    alert('Thank you for subscribing! 🎉');
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-400 rounded-full mb-6">
            <Mail className="w-8 h-8 text-white" />
          </div>

          {/* Content */}
          <h2 className="text-3xl md:text-4xl text-white mb-4">
            Join Our Glow Community
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Subscribe to get exclusive offers, skincare tips, and be the first to know about 
            new product launches. Plus, get 15% off your first order!
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-3 rounded-full border border-gray-700 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-400"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-rose-400 text-white rounded-full hover:bg-rose-500 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>

          {/* Privacy Note */}
          <p className="mt-4 text-sm text-gray-400">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
}
