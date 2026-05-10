import { Leaf, Shield, Heart, Sparkles } from 'lucide-react';

export function LearnMorePage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <span className="text-rose-400 uppercase tracking-wider text-sm">About Us</span>
          <h1 className="mt-2 text-3xl md:text-4xl text-gray-900">Our Story & Philosophy</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            At GLOW, we believe in the power of nature to transform your skin. Our commitment to clean,
            effective, and sustainable skincare has been our guiding principle since day one.
          </p>
        </div>

        {/* Our Story */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">Born from Nature</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2020, GLOW emerged from a simple belief: that the most effective skincare
                comes from nature itself. Our founders, a team of dermatologists and botanists, spent
                years researching the purest, most potent natural ingredients from around the world.
              </p>
              <p className="text-gray-600 mb-4">
                We source our ingredients sustainably, ensuring that every product not only benefits
                your skin but also supports the environment. Our formulations are free from harmful
                chemicals, parabens, sulfates, and synthetic fragrances.
              </p>
              <p className="text-gray-600">
                Every product is rigorously tested and backed by science, delivering real results
                while maintaining the integrity of natural skincare.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1556228720-195a672e8a03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwaW5ncmVkaWVudHMlMjBza2luY2FyZXxlbnwxfHx8fDE3NjkwMTM0NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Natural ingredients"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl text-gray-900 text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-rose-400" />
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Natural First</h3>
              <p className="text-gray-600 text-sm">
                We prioritize natural, plant-based ingredients in all our formulations.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-rose-400" />
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Safety & Efficacy</h3>
              <p className="text-gray-600 text-sm">
                Every product is dermatologist-tested and clinically proven to work.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-rose-400" />
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Ethical Sourcing</h3>
              <p className="text-gray-600 text-sm">
                We source ingredients responsibly, supporting sustainable farming practices.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-rose-400" />
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Innovation</h3>
              <p className="text-gray-600 text-sm">
                We continuously research and develop new ways to harness nature's power.
              </p>
            </div>
          </div>
        </section>

        {/* Our Process */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl text-gray-900 text-center mb-12">Our Process</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-rose-400 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Research & Source</h3>
              <p className="text-gray-600 text-sm">
                We research the most effective natural ingredients and source them from trusted,
                sustainable suppliers worldwide.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-rose-400 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Formulate & Test</h3>
              <p className="text-gray-600 text-sm">
                Our expert team formulates products using cutting-edge science, then rigorously
                tests for safety and efficacy.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-rose-400 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg text-gray-900 mb-2">Deliver Results</h3>
              <p className="text-gray-600 text-sm">
                We deliver clean, effective products that transform your skin naturally,
                backed by our satisfaction guarantee.
              </p>
            </div>
          </div>
        </section>

        {/* Commitment */}
        <section className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl text-gray-900 mb-6">Our Commitment to You</h2>
            <p className="text-gray-600 mb-8 max-w-3xl mx-auto">
              We're not just selling skincare products; we're building a community of people who
              believe in the transformative power of natural beauty. Every purchase supports our
              mission to make clean, effective skincare accessible to everyone.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <h4 className="text-lg text-gray-900 mb-2">100% Natural</h4>
                <p className="text-gray-600 text-sm">
                  All ingredients are naturally derived, with no synthetic chemicals or artificial fragrances.
                </p>
              </div>
              <div>
                <h4 className="text-lg text-gray-900 mb-2">Cruelty-Free</h4>
                <p className="text-gray-600 text-sm">
                  We never test on animals and are certified cruelty-free by leading organizations.
                </p>
              </div>
              <div>
                <h4 className="text-lg text-gray-900 mb-2">Sustainable</h4>
                <p className="text-gray-600 text-sm">
                  Our packaging is recyclable, and we offset our carbon footprint through reforestation projects.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}