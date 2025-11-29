'use client'

import { useEffect, useState } from 'react'

export default function Blog() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Cloud Technology: Autonomous Databases',
      excerpt: 'Explore how autonomous databases are revolutionizing data management and why your organization should consider migrating.',
      category: 'Cloud Technology',
      date: 'Nov 25, 2024',
      readTime: '5 min read',
      image: '☁️',
    },
    {
      id: 2,
      title: 'Oracle APEX: Building Enterprise Applications Faster',
      excerpt: 'Learn how Oracle APEX accelerates development cycles and reduces time-to-market for enterprise applications.',
      category: 'Oracle APEX',
      date: 'Nov 22, 2024',
      readTime: '7 min read',
      image: '⚙️',
    },
    {
      id: 3,
      title: 'E-Commerce Success: Shopify Store Optimization Tips',
      excerpt: 'Discover proven strategies to increase conversion rates and boost revenue for your Shopify store.',
      category: 'E-Commerce',
      date: 'Nov 20, 2024',
      readTime: '6 min read',
      image: '🛒',
    },
    {
      id: 4,
      title: 'Zero-Downtime Migration: A Complete Guide',
      excerpt: 'Master the techniques and best practices for migrating your systems without disrupting your business operations.',
      category: 'Migration',
      date: 'Nov 18, 2024',
      readTime: '8 min read',
      image: '🚀',
    },
    {
      id: 5,
      title: 'Cloud Security Best Practices for 2024',
      excerpt: 'Essential security considerations when moving your applications and data to the cloud.',
      category: 'Security',
      date: 'Nov 15, 2024',
      readTime: '6 min read',
      image: '🔒',
    },
    {
      id: 6,
      title: 'Mobile-First Design: Building Apps for Today',
      excerpt: 'How to create mobile applications that users love and that drive business results.',
      category: 'Mobile',
      date: 'Nov 12, 2024',
      readTime: '5 min read',
      image: '📱',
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
                Blog & Insights
              </span>
            </h1>
            <p className="text-2xl text-dark-600 mb-8 max-w-3xl">
              Stay updated with the latest trends, best practices, and insights in cloud technology.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl p-8 h-80 flex items-center justify-center mb-6">
                <div className="text-6xl">{blogPosts[0].image}</div>
              </div>
              <div className="inline-block px-4 py-1 mb-4 text-sm font-semibold text-primary-600 bg-primary-100 rounded-full">
                Featured
              </div>
              <h2 className="text-4xl font-bold text-dark-900 mb-4">{blogPosts[0].title}</h2>
              <div className="flex items-center gap-4 mb-6 text-dark-600 text-sm">
                <span>{blogPosts[0].date}</span>
                <span>•</span>
                <span>{blogPosts[0].readTime}</span>
              </div>
              <p className="text-lg text-dark-600 mb-6 leading-relaxed">{blogPosts[0].excerpt}</p>
              <button className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300">
                Read Article
              </button>
            </div>
            <div className="bg-dark-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-dark-900 mb-6">Latest Posts</h3>
              <div className="space-y-4">
                {blogPosts.slice(1, 4).map((post) => (
                  <div key={post.id} className="pb-4 border-b border-dark-200 last:border-0">
                    <p className="text-sm text-primary-600 font-semibold mb-1">{post.category}</p>
                    <h4 className="text-sm font-bold text-dark-900 mb-2 line-clamp-2">{post.title}</h4>
                    <p className="text-xs text-dark-500">{post.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-20 bg-dark-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12">All Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(0, 6).map((post) => (
              <article
                key={post.id}
                className="group bg-white rounded-2xl overflow-hidden border border-dark-200 hover:border-primary-400 hover:shadow-xl transition-all duration-500 hover:-translate-y-4"
              >
                <div className="h-48 bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center overflow-hidden">
                  <div className="text-6xl group-hover:scale-110 transition-transform duration-500">{post.image}</div>
                </div>
                <div className="p-6">
                  <div className="inline-block px-3 py-1 mb-3 text-xs font-semibold text-primary-600 bg-primary-100 rounded-full">
                    {post.category}
                  </div>
                  <h3 className="text-xl font-bold text-dark-900 mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-dark-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-dark-500 text-xs">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Subscribe to Our Newsletter</h2>
          <p className="text-lg mb-8 opacity-90">
            Get the latest insights and updates delivered directly to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg text-dark-900 placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-accent-500"
            />
            <button className="px-8 py-4 bg-accent-500 text-white rounded-lg font-semibold hover:bg-accent-600 transition-all duration-300 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
