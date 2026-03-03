import { Facebook, Instagram, Youtube, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                R
              </div>
              <span className="font-display font-bold text-2xl">Raja Workshop</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Professional motorcycle and auto service center providing royal treatment for every ride since 2009.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-secondary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Our Services</a></li>
              <li><a href="#dashboard" className="hover:text-secondary transition-colors">Workshop Stats</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#services" className="hover:text-secondary transition-colors">Royal Enfield Specialist</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Yamaha Performance Tuning</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Bajaj Auto Servicing</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Engine Rebuilds</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Custom Modifications</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex gap-3">
                <MapPin className="text-primary shrink-0" size={20} />
                <span>Near M25W+Q7F Kisan-Coop Mart Bauniyan, Mahendra Hwy, Dododhara 10900</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-primary shrink-0" size={20} />
                <span>+977 98256 73104</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-primary shrink-0" size={20} />
                <span>info@rajaworkshop.com</span>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="text-primary shrink-0" size={20} />
                <span>WhatsApp: +977 98256 73104</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p>© 2024 Raja Workshop. All rights reserved.</p>
          <p>Developed with ❤️ for Raja Workshop</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
