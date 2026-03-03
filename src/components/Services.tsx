import { motion } from 'motion/react';
import { Bike, Settings, Zap, Truck, CheckCircle2 } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 're',
    name: 'Royal Enfield Bikes',
    description: 'Complete servicing, engine repair, and authentic customization for all Bullet, Classic, and Himalayan models.',
    icon: 'Bike',
    priceRange: 'Premium',
    brands: ['Royal Enfield']
  },
  {
    id: 'fz',
    name: 'FZ Yamaha Bikes',
    description: 'Performance tuning, regular maintenance, and specialized fuel injection system repair for Yamaha FZ series.',
    icon: 'Zap',
    priceRange: 'Standard',
    brands: ['Yamaha']
  },
  {
    id: 'bajaj',
    name: 'Bajaj Auto',
    description: 'Comprehensive 3-wheeler servicing, engine repair, and maintenance packages for Bajaj RE and Maxima.',
    icon: 'Truck',
    priceRange: 'Budget',
    brands: ['Bajaj']
  },
  {
    id: 'others',
    name: 'Other Motorcycles',
    description: 'All brands servicing, general repair, and genuine spare parts replacement for Honda, Suzuki, TVS, etc.',
    icon: 'Settings',
    priceRange: 'Standard',
    brands: ['Honda', 'Suzuki', 'TVS', 'KTM']
  }
];

const IconMap: Record<string, any> = {
  Bike: Bike,
  Settings: Settings,
  Zap: Zap,
  Truck: Truck
};

export default function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="heading-md text-primary mb-2"
          >
            Our Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading-lg text-slate-900"
          >
            Specialized Services for Your Ride
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = IconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-primary hover:border-primary transition-all duration-500 shadow-lg hover:shadow-primary/30"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-500">
                  <Icon size={32} />
                </div>
                
                <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-white transition-colors">
                  {service.name}
                </h4>
                
                <p className="text-slate-500 mb-6 group-hover:text-white/80 transition-colors text-sm leading-relaxed">
                  {service.description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    service.priceRange === 'Premium' ? 'bg-orange-100 text-orange-600' : 
                    service.priceRange === 'Standard' ? 'bg-blue-100 text-blue-600' : 
                    'bg-green-100 text-green-600'
                  }`}>
                    {service.priceRange}
                  </span>
                  
                  <div className="flex gap-1">
                    {[1, 2, 3].map((i) => (
                      <div 
                        key={i} 
                        className={`w-1.5 h-1.5 rounded-full ${
                          i <= (service.priceRange === 'Premium' ? 3 : service.priceRange === 'Standard' ? 2 : 1)
                          ? 'bg-secondary' : 'bg-slate-300'
                        }`} 
                      />
                    ))}
                  </div>
                </div>

                <ul className="mt-6 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {service.brands.slice(0, 3).map(brand => (
                    <li key={brand} className="flex items-center gap-2 text-xs text-white/90">
                      <CheckCircle2 size={12} />
                      {brand} Specialist
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
