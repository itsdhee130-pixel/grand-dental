import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Sparkles, Microscope, ArrowRight, X, Check, Calendar, Smile, Stethoscope } from 'lucide-react';
import AnimatedButton from './AnimatedButton';

interface ServicesProps {
    onBookAppointment?: () => void;
}

const services = [
  {
    id: 'general',
    title: 'General Dentistry',
    description: 'Routine check-ups, tooth extractions, and comprehensive oral care.',
    longDescription: 'Prevention is better than cure. Our general dentistry services cover routine check-ups, safe tooth extractions, and personalized oral hygiene plans. We ensure your teeth and gums stay healthy year-round.',
    icon: <Stethoscope size={32} />,
    color: 'from-emerald-500 to-teal-400',
    features: ['Routine Check-ups', 'Tooth Extractions', 'Gum Care', 'Preventive Hygiene']
  },
  {
    id: 'restorative',
    title: 'Restorative & Cleaning',
    description: 'Scaling, polishing, durable fillings, crowns, and bridges.',
    longDescription: 'Restore the function and aesthetics of your smile. We offer professional scaling and cleaning to remove plaque, alongside durable fillings, crowns, and bridges to repair damaged or missing teeth effectively.',
    icon: <Sparkles size={32} />,
    color: 'from-blue-500 to-cyan-400',
    features: ['Scaling & Cleaning', 'Crowns & Bridges', 'Composite Fillings', 'Polishing']
  },
  {
    id: 'rct',
    title: 'Root Canal Treatment',
    description: 'Advanced therapy to save infected teeth and relieve pain.',
    longDescription: 'Our Root Canal Treatment is designed to save your natural tooth by removing infection from the pulp. Using modern techniques, we ensure the procedure is as comfortable and efficient as possible, relieving you from tooth pain.',
    icon: <Microscope size={32} />,
    color: 'from-orange-400 to-pink-500',
    features: ['Pain Relief', 'Infection Removal', 'Tooth Preservation', 'Modern Techniques']
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics',
    description: 'Braces and alignment treatments for a perfect smile.',
    longDescription: 'Correct misaligned teeth and bite issues with our orthodontic solutions. We offer traditional braces and modern alignment treatments to help you achieve a straight, confident, and healthy smile.',
    icon: <Smile size={32} />,
    color: 'from-purple-500 to-indigo-500',
    features: ['Metal Braces', 'Teeth Alignment', 'Bite Correction', 'Gap Closure']
  }
];

const Services: React.FC<ServicesProps> = ({ onBookAppointment }) => {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="services">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-medical-light font-bold tracking-wider uppercase text-sm"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl md:text-5xl font-display font-bold text-medical-dark"
          >
            Complete Oral Care
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-gray-500 text-lg"
          >
            From routine cleaning to advanced restoration, we provide quality care for your entire family.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              layoutId={`service-card-${service.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedService(service)}
              className="group relative bg-[#F8FAFB] rounded-2xl p-8 border border-gray-100 hover:border-transparent transition-colors duration-300 cursor-pointer"
            >
              <div className="absolute inset-0 bg-white rounded-2xl shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-6 shadow-lg transform group-hover:rotate-12 transition-transform duration-500`}>
                  {service.icon}
                </div>
                
                <h3 className="text-xl font-title font-bold text-medical-dark mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-medical-dark group-hover:to-medical-light transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-500 mb-6 leading-relaxed text-sm">
                  {service.description}
                </p>

                <div className="flex items-center gap-2 text-medical-dark font-semibold text-sm opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                  <span>Learn More</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedService(null)}
                    className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                />
                
                <motion.div 
                    layoutId={`service-card-${selectedService.id}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
                >
                    {/* Modal Header */}
                    <div className={`h-32 bg-gradient-to-r ${selectedService.color} relative flex items-center px-8`}>
                         <button 
                            onClick={() => setSelectedService(null)}
                            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
                        >
                            <X size={20} />
                        </button>
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white shadow-inner border border-white/30">
                            {selectedService.icon}
                        </div>
                        <div className="ml-6 text-white">
                            <h3 className="text-3xl font-display font-bold">{selectedService.title}</h3>
                            <p className="text-white/80">Premium Treatment</p>
                        </div>
                    </div>

                    {/* Modal Content */}
                    <div className="p-8">
                        <div className="prose prose-lg text-gray-600 mb-8">
                            <p className="text-lg leading-relaxed">{selectedService.longDescription}</p>
                        </div>

                        <div className="mb-8">
                            <h4 className="font-bold text-medical-dark mb-4 text-sm uppercase tracking-wider">Key Benefits</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {selectedService.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                        <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                                            <Check size={14} strokeWidth={3} />
                                        </div>
                                        <span className="font-medium text-gray-700">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4 border-t border-gray-100">
                             <AnimatedButton 
                                variant="primary" 
                                className="flex-1 justify-center" 
                                icon={<Calendar size={18} />}
                                onClick={() => {
                                    setSelectedService(null);
                                    if(onBookAppointment) onBookAppointment();
                                }}
                             >
                                Book This Treatment
                             </AnimatedButton>
                             <button 
                                onClick={() => setSelectedService(null)}
                                className="px-6 py-4 rounded-full font-bold text-gray-500 hover:bg-gray-100 transition-colors"
                             >
                                Close
                             </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;