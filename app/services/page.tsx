'use client'

import { useEffect, useState } from 'react'

export default function Services() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const services = [
    {
      title: 'Oracle APEX Development',
      icon: '⚙️',
      desc: 'Build powerful enterprise applications using Oracle APEX with custom features and integrations.',
      features: [
        'Custom APEX Application Development',
        'Database Design & Optimization',
        'API Integration & Web Services',
        'User Interface Design & UX',
      ],
    },
    {
      title: 'Cloud Consulting',
      icon: '☁️',
      desc: 'Strategic guidance to help your organization plan and execute cloud transformation.',
      features: [
        'Cloud Strategy & Planning',
        'Architecture Design',
        'Cost Optimization',
        'Cloud-Native Solutions',
      ],
    },
    {
      title: 'Database Migration to Autonomous Database',
      icon: '🚀',
      desc: 'Seamless migration from legacy systems to Oracle Autonomous Database with zero downtime.',
      features: [
        'Migration Assessment',
        'Data Migration Planning',
        'Minimal Downtime Migration',
        'Post-Migration Support',
      ],
    },
    {
      title: 'Shopify eCommerce Development',
      icon: '🛒',
      desc: 'Create engaging online stores that convert visitors into loyal customers.',
      features: [
        'Store Setup & Configuration',
        'Custom Theme Development',
        'App Integration',
        'Performance Optimization',
      ],
    },
    {
      title: 'Mobile App Development',
      icon: '📱',
      desc: 'Intuitive mobile applications that reach your customers wherever they are.',
      features: [
        'Native & Cross-Platform Apps',
        'iOS & Android Development',
        'Backend Integration',
        'App Store Deployment',
      ],
    },
    {
      title: 'Custom Product Engineering',
      icon: '🛠️',
      desc: 'Build specialized software solutions tailored to your business needs.',
      features: [
        'Requirements Gathering',
        'Full-Stack Development',
        'Testing & QA',
        'Maintenance & Support',
      ],
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-dark-50 via-white to-primary-50 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                Our Services
              </span>
            </h1>
            <p className="text-2xl text-dark-600 mb-8 max-w-3xl">
              Comprehensive technology solutions designed to transform your business and drive growth.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="group p-8 bg-gradient-to-br from-dark-50 to-dark-100 rounded-2xl border border-dark-200 hover:border-primary-400 hover:shadow-xl transition-all duration-500 hover:-translate-y-4"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                <h3 className="text-2xl font-bold text-dark-900 mb-2">{service.title}</h3>
                <p className="text-dark-600 mb-6">{service.desc}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-dark-600 text-sm">
                      <span className="text-primary-600 font-bold mt-1">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              Our Approach
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Understand', desc: 'We deeply understand your business goals and challenges' },
              { num: '02', title: 'Plan', desc: 'We develop a comprehensive strategy tailored to your needs' },
              { num: '03', title: 'Execute', desc: 'We implement solutions with precision and care' },
              { num: '04', title: 'Support', desc: 'We provide ongoing support and optimization' },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="p-6 bg-white rounded-2xl shadow-lg">
                  <div className="text-4xl font-bold text-primary-600 mb-4">{step.num}</div>
                  <h3 className="text-xl font-bold text-dark-900 mb-2">{step.title}</h3>
                  <p className="text-dark-600 text-sm">{step.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-12 -right-8 w-16 h-1 bg-gradient-to-r from-primary-600 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss how we can help transform your business with our expert solutions.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-dark-50 transition-all duration-300"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
    </div>
  )
}
