'use client'

import { useEffect, useState } from 'react'

export default function Portfolio() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const projects = [
    {
      title: 'Enterprise Oracle APEX Portal',
      category: 'Oracle APEX',
      desc: 'Built a comprehensive enterprise portal for a Fortune 500 company with custom workflows and reporting.',
      results: '40% efficiency improvement',
      icon: '📊',
    },
    {
      title: 'Cloud Migration Project',
      category: 'Cloud Consulting',
      desc: 'Migrated legacy monolithic application to Oracle Cloud with zero downtime.',
      results: '60% cost reduction',
      icon: '☁️',
    },
    {
      title: 'Autonomous Database Migration',
      category: 'Migration',
      desc: 'Seamless migration to Oracle Autonomous Database with performance optimization.',
      results: '50% query performance boost',
      icon: '🚀',
    },
    {
      title: 'E-Commerce Store Launch',
      category: 'Shopify',
      desc: 'Developed custom Shopify store with integrated payment processing and inventory management.',
      results: '$2M+ revenue first year',
      icon: '🛒',
    },
    {
      title: 'Mobile App Development',
      category: 'Mobile',
      desc: 'Created a cross-platform mobile application for a leading retail brand.',
      results: '100K+ downloads',
      icon: '📱',
    },
    {
      title: 'Real-Time Analytics Dashboard',
      category: 'Oracle APEX',
      desc: 'Developed real-time analytics dashboard for data-driven decision making.',
      results: '95% uptime achieved',
      icon: '📈',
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
                Our Portfolio
              </span>
            </h1>
            <p className="text-2xl text-dark-600 mb-8 max-w-3xl">
              Proven success across industries with transformative technology solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-dark-50 to-dark-100 border border-dark-200 hover:border-primary-400 hover:shadow-2xl transition-all duration-500 hover:-translate-y-4"
              >
                <div className="p-8">
                  <div className="text-5xl mb-4">{project.icon}</div>
                  <div className="inline-block px-3 py-1 mb-4 text-sm font-semibold text-primary-600 bg-primary-100 rounded-full">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-bold text-dark-900 mb-3">{project.title}</h3>
                  <p className="text-dark-600 mb-4">{project.desc}</p>
                  <div className="pt-4 border-t border-dark-200">
                    <p className="text-sm font-semibold text-accent-600">{project.results}</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600/0 to-accent-500/0 group-hover:from-primary-600/10 group-hover:to-accent-500/10 transition-all duration-500 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              Our Impact
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '50+', label: 'Projects Delivered' },
              { number: '100+', label: 'Clients Served' },
              { number: '95%', label: 'Client Satisfaction' },
              { number: '10+', label: 'Years Experience' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <p className="text-dark-600 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Build Something Great Together</h2>
          <p className="text-xl mb-8 opacity-90">
            Discover how our solutions can drive success for your organization.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-dark-50 transition-all duration-300"
          >
            Start Your Project
          </a>
        </div>
      </section>
    </div>
  )
}
