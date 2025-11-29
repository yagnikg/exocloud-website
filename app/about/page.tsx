'use client'

import { useEffect, useState } from 'react'

export default function About() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-dark-50 via-white to-primary-50 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                About Exocloud
              </span>
            </h1>
            <p className="text-2xl text-dark-600 mb-8 max-w-3xl">
              We believe technology should empower people. Our mission is to deliver secure, scalable, and intelligent solutions that make a real difference in everyday business life.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-dark-900">Our Story</h2>
              <div className="space-y-4 text-dark-600 leading-relaxed">
                <p>
                  Exocloud Technologies is a growing technology partner dedicated to helping businesses unlock the full power of Oracle. Founded with a vision to bridge the gap between legacy systems and modern cloud solutions, we've built a team of experts who are passionate about digital transformation.
                </p>
                <p>
                  With deep expertise in Oracle APEX, cloud consulting, and migration services, we've helped dozens of organizations modernize their infrastructure, boost performance, and confidently move into the cloud-first world.
                </p>
                <p>
                  Beyond our strong Oracle expertise, we create engaging Shopify eCommerce stores and build intuitive mobile applications that help brands reach more people, deliver better experiences, and grow in today's digital marketplace.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <svg className="w-24 h-24 mx-auto mb-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                <p className="text-dark-700 font-semibold">Innovation & Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              Our Mission & Values
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Mission',
                desc: 'To deliver secure, scalable, and intelligent solutions that empower organizations to work smarter, serve customers better, and move forward with agility and innovation.',
              },
              {
                title: 'Vision',
                desc: 'To be the trusted technology partner that transforms how businesses leverage cloud and modern technologies for competitive advantage.',
              },
              {
                title: 'Values',
                desc: 'Excellence in execution, transparency in communication, commitment to customer success, and continuous learning and innovation.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                <h3 className="text-2xl font-bold text-primary-600 mb-4">{item.title}</h3>
                <p className="text-dark-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Exocloud?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: '🎯', title: 'Expertise', desc: 'Deep knowledge in Oracle, cloud technologies, and digital solutions' },
              { icon: '🤝', title: 'Partnership', desc: 'We treat your success as our success and commit fully to your goals' },
              { icon: '⚡', title: 'Performance', desc: 'Fast implementation, optimized solutions, and measurable results' },
              { icon: '🔒', title: 'Security', desc: 'Enterprise-grade security and compliance across all solutions' },
              { icon: '🌱', title: 'Growth', desc: 'Scalable solutions that grow with your business needs' },
              { icon: '💡', title: 'Innovation', desc: 'Cutting-edge technology and forward-thinking approach' },
            ].map((item, i) => (
              <div key={i} className="p-6 border-l-4 border-primary-600 bg-dark-50 rounded-lg hover:bg-dark-100 transition-colors">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-xl font-bold text-dark-900 mb-2">{item.title}</h3>
                <p className="text-dark-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
