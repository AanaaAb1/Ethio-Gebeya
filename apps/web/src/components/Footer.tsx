'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-ethio-dark border-t border-white/10 text-slate-400 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ethio-emerald to-amber-500 flex items-center justify-center text-white font-extrabold text-sm">
              EG
            </div>
            <span className="font-extrabold text-white text-base">ETHIO GEBEYA</span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Enterprise multi-vendor e-commerce platform engineered specifically for Ethiopia's merchants, artisans, and consumers.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-white mb-3 text-sm">Marketplace</h4>
          <ul className="space-y-2">
            <li><a href="#catalog" className="hover:text-ethio-accent transition-colors">Habesha Attire</a></li>
            <li><a href="#catalog" className="hover:text-ethio-accent transition-colors">Ethiopian Coffee</a></li>
            <li><a href="#catalog" className="hover:text-ethio-accent transition-colors">Electronics & Appliances</a></li>
            <li><a href="#catalog" className="hover:text-ethio-accent transition-colors">Spices & Teff</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-3 text-sm">For Merchants</h4>
          <ul className="space-y-2">
            <li><a href="#seller-onboarding" className="hover:text-ethio-accent transition-colors">Open Storefront</a></li>
            <li><a href="#" className="hover:text-ethio-accent transition-colors">Seller Handbook</a></li>
            <li><a href="#" className="hover:text-ethio-accent transition-colors">Logistics & Warehousing</a></li>
            <li><a href="#" className="hover:text-ethio-accent transition-colors">Merchant Payout Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-3 text-sm">Legal & Support</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-ethio-accent transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-ethio-accent transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-ethio-accent transition-colors">Buyer Protection</a></li>
            <li><a href="#" className="hover:text-ethio-accent transition-colors">Contact Support</a></li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
        <div>© 2026 Ethio Gebeya Platform. All rights reserved. Addis Ababa, Ethiopia.</div>
        <div className="flex items-center gap-4">
          <span>Telebirr Integrated</span>
          <span>•</span>
          <span>Chapa Verified</span>
          <span>•</span>
          <span>OWASP Secure</span>
        </div>
      </div>
    </footer>
  );
}
