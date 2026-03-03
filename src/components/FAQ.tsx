import { motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: "How long does a full service take?",
    answer: "A standard full service typically takes 4-6 hours. However, we recommend leaving your bike with us for 24 hours to ensure a thorough quality check and test ride. Our workshop is open from 7 AM to 6 PM daily."
  },
  {
    question: "Do you use genuine spare parts?",
    answer: "Yes, we exclusively use 100% genuine spare parts from authorized distributors of Royal Enfield, Yamaha, and Bajaj. We provide bills for all parts replaced."
  },
  {
    question: "Do you provide emergency roadside assistance?",
    answer: "We offer pickup and drop services within a 10km radius of our workshop. For emergencies, you can call our hotline for immediate guidance."
  },
  {
    question: "Is there a warranty on engine repairs?",
    answer: "Yes, we provide a 6-month or 5,000 km (whichever is earlier) warranty on all major engine overhaul work performed at our workshop."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding bg-slate-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="heading-md text-primary mb-2">Common Questions</h2>
          <h3 className="heading-lg text-slate-900">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-slate-900 text-lg">{faq.question}</span>
                {openIndex === index ? <ChevronUp className="text-primary" /> : <ChevronDown className="text-slate-400" />}
              </button>
              
              {openIndex === index && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="px-8 pb-6 text-slate-600 leading-relaxed"
                >
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
