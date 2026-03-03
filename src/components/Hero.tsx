import { motion } from 'motion/react';
import { MessageCircle, Calendar, Send } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=2000")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-block bg-secondary px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest mb-6"
          >
            Trusted by 5000+ Riders
          </motion.span>
          
          <h1 className="heading-lg mb-6 leading-tight">
            Raja Workshop - Your Trusted <span className="text-secondary">Bike & Auto</span> Service Partner
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed">
            Where your bike gets royal treatment. Professional service for every ride — Royal Enfield, FZ Yamaha, Bajaj & more.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://wa.me/9779825673104?text=Hi%20Raja%20Workshop,%20I'm%20interested%20in%20servicing%20my%20bike.%20Please%20provide%20details." 
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              <span>WhatsApp Query</span>
            </a>
            <a href="#contact" className="btn-secondary flex items-center justify-center gap-2">
              <Send size={20} />
              <span>Contact Us</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </div>
    </section>
  );
}
