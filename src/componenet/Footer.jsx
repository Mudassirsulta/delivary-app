import React from "react";

export default function Footer() {
  return (
    <footer className="bg-amber-100 text-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Left: Delivery */}
          <div className="md:w-2/6">
            <h3 className="text-lg font-semibold mb-3">Delivery</h3>
            <p className="text-sm leading-relaxed">Order Products Faster<br />Easier</p>
          </div>

          {/* Middle: columns */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Our Services</h4>
              <ul className="text-sm space-y-2">
                <li>Pricing</li>
                <li>Discounts</li>
                <li>Report a Bug</li>
                <li>Terms of Service</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Our Company</h4>
              <ul className="text-sm space-y-2">
                <li>Blog</li>
                <li>Our Mission</li>
                <li>Get in Touch</li>
              </ul>
            </div>

            <div className="sm:col-start-3">
              <h4 className="font-semibold mb-3">Community</h4>
              <ul className="text-sm space-y-2">
                <li>Support</li>
                <li>Questions</li>
                <li>Customer Help</li>
              </ul>
            </div>

            <div className="flex items-start justify-end sm:justify-start">
              {/* Social icons */}
              <div className="flex gap-4">
                <a href="#" aria-label="facebook" className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-white/80 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current text-gray-800">
                    <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.99 3.66 9.13 8.44 9.92v-7.02H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.87 3.77-3.87 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22C18.34 21.2 22 17.06 22 12.07z" />
                  </svg>
                </a>

                <a href="#" aria-label="twitter" className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-white/80 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current text-gray-800">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.3 3.9A12.15 12.15 0 0 1 3.16 4.9a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.44 4.19c-.47.13-.96.2-1.47.2-.36 0-.7-.03-1.04-.1a4.29 4.29 0 0 0 4 2.98A8.59 8.59 0 0 1 2 19.54 12.11 12.11 0 0 0 8.29 21c7.55 0 11.68-6.26 11.68-11.68l-.01-.53A8.36 8.36 0 0 0 22.46 6z"/>
                  </svg>
                </a>

                <a href="#" aria-label="instagram" className="w-8 h-8 inline-flex items-center justify-center rounded-full bg-white/80 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4 fill-current text-gray-800">
                    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zm6.5-.75a1.125 1.125 0 1 1-1.125 1.125A1.125 1.125 0 0 1 18.5 7.75z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom small text (optional) */}
        <div className="mt-8 text-xs text-gray-600 text-center md:text-left">
          © {new Date().getFullYear()} Your Company. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

