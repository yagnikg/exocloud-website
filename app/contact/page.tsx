'use client'

import { useEffect, useState } from 'react'

export default function Contact() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Simulate form submission
    console.log('Form submitted:', formData)
    setSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        company: '',
        service: '',
        message: '',
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-br from-dark-50 via-white to-primary-50 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                Let's Connect
              </span>
            </h1>
            <p className="text-2xl text-dark-600 mb-8 max-w-3xl">
              Have a project in mind? We'd love to hear from you and discuss how we can help transform your business.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-dark-900 mb-8">Get In Touch</h2>
              <div className="space-y-8">
                {[
                  {
                    icon: '📧',
                    title: 'Email',
                    value: 'Yagnik@exocloud.in',
                    href: 'mailto:Yagnik@exocloud.in',
                  },
                  {
                    icon: '📱',
                    title: 'Phone',
                    value: '+91 9979 681 995',
                    href: 'tel:+919979681995',
                  },
                  {
                    icon: '💼',
                    title: 'LinkedIn',
                    value: 'Exocloud Technologies',
                    href: 'https://www.linkedin.com/company/exocloud-technologies/',
                  },
                ].map((contact, i) => (
                  <div key={i}>
                    <div className="text-3xl mb-3">{contact.icon}</div>
                    <h3 className="font-bold text-dark-900 mb-2">{contact.title}</h3>
                    <a
                      href={contact.href}
                      target={contact.href.startsWith('http') ? '_blank' : undefined}
                      rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
                    >
                      {contact.value}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-dark-900 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-dark-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark-900 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-dark-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-dark-900 mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-dark-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                      placeholder="Your company"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-dark-900 mb-2">Service Interested In</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-dark-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors bg-white"
                    >
                      <option value="">Select a service</option>
                      <option value="oracle-apex">Oracle APEX Development</option>
                      <option value="cloud-consulting">Cloud Consulting</option>
                      <option value="migration">Migration Services</option>
                      <option value="shopify">Shopify Development</option>
                      <option value="mobile">Mobile App Development</option>
                      <option value="custom">Custom Product Engineering</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-dark-900 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-dark-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                {submitted ? (
                  <div className="p-4 bg-green-100 border-2 border-green-500 rounded-lg">
                    <p className="text-green-700 font-semibold">✓ Thank you! We'll get back to you soon.</p>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold hover:shadow-lg hover:from-primary-700 hover:to-primary-800 transition-all duration-300"
                  >
                    Send Message
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Why Contact Exocloud?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '⚡',
                title: 'Quick Response',
                desc: 'We respond to inquiries within 24 hours with customized recommendations.',
              },
              {
                icon: '🎯',
                title: 'Expert Consultation',
                desc: 'Get free initial consultation with our technology experts.',
              },
              {
                icon: '🤝',
                title: 'Dedicated Support',
                desc: 'A dedicated account manager ensures your success throughout the project.',
              },
            ].map((item, i) => (
              <div key={i} className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-dark-900 mb-3">{item.title}</h3>
                <p className="text-dark-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
