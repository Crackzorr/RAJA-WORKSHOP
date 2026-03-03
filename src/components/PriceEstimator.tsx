import { motion } from 'motion/react';
import { Calculator, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const servicePrices: Record<string, number> = {
  'General Service': 1500,
  'Oil Change': 800,
  'Engine Overhaul': 12000,
  'Brake Repair': 1200,
  'Chain Cleaning': 400,
  'Electrical Work': 1000
};

const bikeMultipliers: Record<string, number> = {
  'Commuter (100-150cc)': 1,
  'Performance (150-250cc)': 1.2,
  'Premium (350cc+)': 1.5,
  'Bajaj Auto': 1.1
};

export default function PriceEstimator() {
  const [selectedService, setSelectedService] = useState('General Service');
  const [selectedBike, setSelectedBike] = useState('Commuter (100-150cc)');

  const estimate = Math.round(servicePrices[selectedService] * bikeMultipliers[selectedBike]);

  return (
    <section className="section-padding bg-primary text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="heading-md text-accent mb-2">Price Estimator</h2>
            <h3 className="heading-lg mb-6">Get a Quick Estimate for Your Service</h3>
            <p className="text-white/80 text-lg mb-8">
              Select your bike type and the service you need to get an instant budget estimate. 
              Final prices may vary based on actual condition and parts required.
            </p>
            
            <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/20">
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-slate-900">
                <Calculator size={24} />
              </div>
              <div>
                <p className="text-sm text-white/60">Estimated Cost</p>
                <p className="text-3xl font-bold text-accent">₹{estimate.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-10 text-slate-900 shadow-2xl">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Select Bike Category</label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.keys(bikeMultipliers).map(bike => (
                    <button
                      key={bike}
                      onClick={() => setSelectedBike(bike)}
                      className={`px-4 py-3 rounded-xl text-sm font-semibold border transition-all ${
                        selectedBike === bike 
                        ? 'bg-primary text-white border-primary' 
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-primary'
                      }`}
                    >
                      {bike}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Select Service Type</label>
                <select 
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary outline-none bg-slate-50"
                >
                  {Object.keys(servicePrices).map(service => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div className="pt-4">
                <a 
                  href="#contact" 
                  className="w-full bg-secondary hover:bg-orange-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all"
                >
                  <span>Book This Service</span>
                  <ArrowRight size={20} />
                </a>
              </div>
              
              <p className="text-center text-xs text-slate-400">
                *Prices are indicative and exclude GST and spare parts cost.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
