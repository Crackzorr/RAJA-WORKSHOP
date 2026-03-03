import { motion, useScroll, useTransform } from 'motion/react';
import { Users, Bike, Star, Calendar, Clock, Heart } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';

const stats = [
  { label: 'Bikes Serviced', value: 5400, suffix: '+', icon: Bike, color: 'text-blue-500' },
  { label: 'Happy Customers', value: 4800, suffix: '+', icon: Users, color: 'text-orange-500' },
  { label: 'Satisfaction Rate', value: 4.9, suffix: '/5', icon: Star, color: 'text-yellow-500' },
  { label: 'Years Experience', value: 15, suffix: '+', icon: Calendar, color: 'text-green-500' },
];

function Counter({ value, suffix, duration = 2 }: { value: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHasStarted(true);
      },
      { threshold: 0.1 }
    );
    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const end = value;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [hasStarted, value, duration]);

  return (
    <span ref={countRef}>
      {value % 1 === 0 ? Math.floor(count) : count.toFixed(1)}
      {suffix}
    </span>
  );
}

export default function Dashboard() {
  return (
    <section id="dashboard" className="section-padding bg-slate-900 text-white overflow-hidden relative">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="heading-md text-secondary mb-2">Workshop Dashboard</h2>
          <h3 className="heading-lg mb-4">Real-Time Performance Stats</h3>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Transparency is our core value. See how we've grown and the impact we've made on the riding community.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl text-center hover:bg-white/10 transition-colors"
            >
              <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/5 flex items-center justify-center ${stat.color}`}>
                <stat.icon size={32} />
              </div>
              <div className="text-4xl md:text-5xl font-display font-bold mb-2">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-slate-400 font-medium uppercase tracking-wider text-xs">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Stats Grid */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-6 p-6 bg-primary/20 rounded-2xl border border-primary/30"
          >
            <Clock className="text-primary" size={40} />
            <div>
              <h4 className="font-bold text-xl">Fast Turnaround</h4>
              <p className="text-slate-400 text-sm">Most services completed within 24 hours.</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-6 p-6 bg-secondary/20 rounded-2xl border border-secondary/30"
          >
            <Heart className="text-secondary" size={40} />
            <div>
              <h4 className="font-bold text-xl">Genuine Parts</h4>
              <p className="text-slate-400 text-sm">100% original spares from authorized brands.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-6 p-6 bg-green-500/20 rounded-2xl border border-green-500/30"
          >
            <ShieldCheck className="text-green-500" size={40} />
            <div>
              <h4 className="font-bold text-xl">Warranty Support</h4>
              <p className="text-slate-400 text-sm">Service warranty on all major repairs.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ShieldCheck({ className, size }: { className?: string; size?: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
