import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Verified Customer',
    rating: 5,
    text: "This hydrating serum has completely transformed my skin! I've noticed a visible difference in just two weeks. My skin feels so soft and looks radiant.",
    avatar: 'SJ',
  },
  {
    id: 2,
    name: 'Emily Chen',
    role: 'Beauty Blogger',
    rating: 5,
    text: "As someone with sensitive skin, finding the right products is challenging. GLOW's gentle cleanser is perfect - no irritation, just clean, happy skin!",
    avatar: 'EC',
  },
  {
    id: 3,
    name: 'Michael Brown',
    role: 'Verified Customer',
    rating: 5,
    text: 'I was skeptical about natural skincare, but these products really work! The night cream is amazing - I wake up with glowing, refreshed skin.',
    avatar: 'MB',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gradient-to-br from-rose-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-rose-400 uppercase tracking-wider text-sm">Testimonials</span>
          <h2 className="mt-2 text-3xl md:text-4xl text-gray-900">Loved By Thousands</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            See what our happy customers have to say about their skincare journey
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-4">
                <Quote className="w-8 h-8 text-rose-200" />
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 mb-6">{testimonial.text}</p>

              {/* Customer Info */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center">
                  <span>{testimonial.avatar}</span>
                </div>
                <div>
                  <p className="text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
