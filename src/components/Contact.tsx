import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle, Send, Clock } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    bikeModel: '',
    serviceType: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to a server
    // For now, let's redirect to WhatsApp with the data
    const text = `Hi Raja Workshop, I'm interested in ${formData.serviceType} for my ${formData.bikeModel}. 
Name: ${formData.name}
Phone: ${formData.phone}
Message: ${formData.message}`;
    
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/9779825673104?text=${encodedText}`, '_blank');
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-md text-primary mb-2">Get In Touch</h2>
            <h3 className="heading-lg text-slate-900 mb-8">Ready to Give Your Bike the Royal Treatment?</h3>
            
            <p className="text-slate-600 mb-10 text-lg">
              Have questions about our services or want to book an appointment? 
              Reach out to us via the form or through our direct contact channels.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl">Call Us</h4>
                  <p className="text-slate-500">+977 98256 73104</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary shrink-0">
                  <MessageCircle size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl">WhatsApp</h4>
                  <p className="text-slate-500">Instant support available 7 AM - 6 PM</p>
                  <a 
                    href="https://wa.me/9779825673104" 
                    className="text-secondary font-bold hover:underline"
                  >
                    Chat Now
                  </a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 shrink-0">
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl">Email</h4>
                  <p className="text-slate-500">service@rajaworkshop.com</p>
                  <p className="text-slate-500">info@rajaworkshop.com</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-500 shrink-0">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xl">Business Hours</h4>
                  <p className="text-slate-500">Monday - Sunday</p>
                  <p className="text-slate-500">07:00 AM - 06:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100"
          >
            <h4 className="text-2xl font-bold text-slate-900 mb-8">Send a Message</h4>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    placeholder="+91 00000 00000"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  onChange={handleChange}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Bike Model</label>
                  <select 
                    name="bikeModel"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                    onChange={handleChange}
                  >
                    <option value="">Select Model</option>
                    <option value="Royal Enfield Classic 350">Royal Enfield Classic 350</option>
                    <option value="Royal Enfield Himalayan">Royal Enfield Himalayan</option>
                    <option value="Yamaha FZ-S">Yamaha FZ-S</option>
                    <option value="Bajaj RE Auto">Bajaj RE Auto</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Service Type</label>
                  <select 
                    name="serviceType"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                    onChange={handleChange}
                  >
                    <option value="">Select Service</option>
                    <option value="Full Servicing">Full Servicing</option>
                    <option value="Engine Repair">Engine Repair</option>
                    <option value="Customization">Customization</option>
                    <option value="Oil Change">Oil Change</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Special Message</label>
                <textarea 
                  name="message"
                  rows={4}
                  placeholder="Tell us about your bike's issues..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2 py-4">
                <Send size={20} />
                <span>Submit Inquiry</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
