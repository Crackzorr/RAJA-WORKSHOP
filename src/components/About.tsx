import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Mail, User, Award, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Location & Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-md text-primary mb-2">About Our Workshop</h2>
            <h3 className="heading-lg text-slate-900 mb-8">Serving the Heart of the City</h3>
            
            <p className="text-slate-600 mb-10 text-lg leading-relaxed">
              Raja Workshop has been a cornerstone of the local motorcycling community for over 15 years. 
              We pride ourselves on technical excellence and customer-first service. Whether it's a routine 
              oil change or a complete engine rebuild, we treat every vehicle with royal care.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Location</h4>
                  <p className="text-slate-500 text-sm">Near M25W+Q7F Kisan-Coop Mart Bauniyan, Mahendra Hwy, Dododhara 10900</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Working Hours</h4>
                  <p className="text-slate-500 text-sm">Mon - Sun: 7:00 AM - 6:00 PM</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Contact</h4>
                  <p className="text-slate-500 text-sm">+977 98256 73104</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Email</h4>
                  <p className="text-slate-500 text-sm">info@rajaworkshop.com</p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-2xl overflow-hidden shadow-xl h-64 border-4 border-white">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1000!2d81.045785!3d28.659392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1709400000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right: Owner Profile */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-10 -mt-10" />
            
            <div className="flex flex-col items-center text-center mb-10">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <User size={40} />
              </div>
              <h4 className="text-2xl font-bold text-slate-900">Malla Raja Naresh</h4>
              <p className="text-secondary font-semibold">Founder & Master Mechanic</p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <Award className="text-primary shrink-0" size={24} />
                <div>
                  <h5 className="font-bold text-slate-900">15+ Years Experience</h5>
                  <p className="text-slate-500 text-sm">Specialized in Royal Enfield and high-performance tuning.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <ShieldCheck className="text-primary shrink-0" size={24} />
                <div>
                  <h5 className="font-bold text-slate-900">Certified Expertise</h5>
                  <p className="text-slate-500 text-sm">Authorized service expert for Bajaj and Yamaha systems.</p>
                </div>
              </div>
              
              <div className="bg-slate-50 p-6 rounded-2xl italic text-slate-600 relative">
                <span className="absolute -top-4 left-4 text-6xl text-primary/10 font-serif">"</span>
                Welcome to Raja Workshop! Our team is dedicated to providing top-quality service for your beloved bikes and vehicles. We specialize in Royal Enfield, FZ Yamaha, and Bajaj Auto, treating every vehicle as if it were our own.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
