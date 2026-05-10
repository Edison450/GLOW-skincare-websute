import { Leaf, Sparkles, Heart, Shield } from 'lucide-react';

const benefits = [
  {
    icon: Leaf,
    title: '100% Natural',
    description: 'All our products are made from organic, plant-based ingredients sourced sustainably.',
  },
  {
    icon: Sparkles,
    title: 'Clinically Tested',
    description: 'Dermatologically tested and proven to deliver visible results within weeks.',
  },
  {
    icon: Heart,
    title: 'Cruelty Free',
    description: 'We never test on animals and are committed to ethical beauty practices.',
  },
  {
    icon: Shield,
    title: 'Hypoallergenic',
    description: 'Gentle formulas suitable for all skin types, even the most sensitive skin.',
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-rose-400 uppercase tracking-wider text-sm">Why Choose Us</span>
          <h2 className="mt-2 text-3xl md:text-4xl text-gray-900">Our Commitment to You</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We believe in transparent, ethical skincare that delivers real results
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-2xl hover:bg-rose-50 transition-colors duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-rose-100 text-rose-400 rounded-full mb-4">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
