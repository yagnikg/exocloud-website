import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent mb-4">
              Exocloud
            </h3>
            <p className="text-dark-300 text-sm leading-relaxed">
              Beyond Boundaries. Beyond Cloud Horizon.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-dark-300 text-sm">
              <li><Link href="/" className="hover:text-primary-400 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary-400 transition-colors">About</Link></li>
              <li><Link href="/services" className="hover:text-primary-400 transition-colors">Services</Link></li>
              <li><Link href="/portfolio" className="hover:text-primary-400 transition-colors">Portfolio</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-dark-300 text-sm">
              <li><span className="hover:text-primary-400 transition-colors">Oracle APEX</span></li>
              <li><span className="hover:text-primary-400 transition-colors">Cloud Consulting</span></li>
              <li><span className="hover:text-primary-400 transition-colors">Migration Services</span></li>
              <li><span className="hover:text-primary-400 transition-colors">Shopify Development</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-dark-300 text-sm">
              <li className="hover:text-primary-400 transition-colors">
                <a href="mailto:Yagnik@exocloud.in">Yagnik@exocloud.in</a>
              </li>
              <li className="hover:text-primary-400 transition-colors">
                <a href="tel:+919979681995">+91 9979 681 995</a>
              </li>
              <li className="hover:text-primary-400 transition-colors">
                <a href="https://www.linkedin.com/company/exocloud-technologies/" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-800"></div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-dark-400 text-sm">
          <p>&copy; 2024 Exocloud Technologies. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-primary-400 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-primary-400 transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
