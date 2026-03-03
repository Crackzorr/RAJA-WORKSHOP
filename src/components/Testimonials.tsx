import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sushil Deuba",
    role: "Royal Enfield Rider",
    content: "Raja Workshop is the only place I trust with my Himalayan. Their attention to detail and genuine parts make all the difference.",
    rating: 5
  },
  {
    name: "Santosh Chaudhary",
    role: "Yamaha FZ Owner",
    content: "Fast service and very professional. They explained everything that needed repair and the pricing was very transparent.",
    rating: 5
  },
  {
    name: "Suresh Kumar",
    role: "Bajaj Auto Driver",
    content: "The best engine repair work for Bajaj autos in the city. My vehicle runs like new after every service here.",
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="heading-md text-primary mb-2">Testimonials</h2>
          <h3 className="heading-lg text-slate-900">What Our Customers Say</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-50 p-8 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-8 text-primary/10" size={60} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, starI) => (
                  <Star 
                    key={starI} 
                    size={18} 
                    className={starI < t.rating ? "text-yellow-500 fill-yellow-500" : "text-slate-300"} 
                  />
                ))}
              </div>

              <p className="text-slate-600 mb-8 relative z-10 italic">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="font-bold text-lg">{t.name.charAt(0)}</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-slate-500 text-sm">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
