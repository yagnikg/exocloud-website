'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-dark-50 via-white to-primary-50 flex items-center justify-center pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                  Beyond Boundaries.
                </span>
                <br />
                <span className="text-dark-900">Beyond Cloud Horizon.</span>
              </h1>
              <p className="text-lg text-dark-600 mb-8 leading-relaxed">
                Exocloud Technologies is your trusted technology partner for cloud transformation. We specialize in Oracle APEX development, intelligent cloud consulting, and seamless migrations that empower your business to thrive in the digital age.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold hover:shadow-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-300 text-center"
                >
                  Get Started
                </Link>
                <Link
                  href="/services"
                  className="px-8 py-4 border-2 border-primary-600 text-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-all duration-300 text-center"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            {/* Right Content - Animated SVG */}
            <div className={`flex justify-center transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="w-full max-w-md h-96 bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl shadow-2xl flex items-center justify-center animate-bounce-soft">
                <div className="text-center">
                  <svg className="w-32 h-32 mx-auto mb-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <p className="text-dark-700 font-semibold">Cloud Technology Solutions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              Our Expertise
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '⚙️', title: 'Oracle APEX', desc: 'Enterprise-grade development' },
              { icon: '☁️', title: 'Cloud Consulting', desc: 'Strategic guidance & planning' },
              { icon: '🚀', title: 'Migration Services', desc: 'Seamless transformation' },
              { icon: '🛒', title: 'Shopify Development', desc: 'E-commerce excellence' },
            ].map((service, i) => (
              <div
                key={i}
                className="p-6 bg-gradient-to-br from-dark-50 to-dark-100 rounded-2xl hover:shadow-lg transition-all duration-500 hover:-translate-y-2"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-dark-900 mb-2">{service.title}</h3>
                <p className="text-dark-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let's work together to unlock your cloud potential and drive innovation forward.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-dark-50 transition-all duration-300"
          >
            Start Your Journey
          </Link>
        </div>
      </section>
    </div>
  )
}
