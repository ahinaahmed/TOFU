import { motion } from 'motion/react';
import { RefreshCcw } from 'lucide-react';

export default function RefundPolicy() {
  const policies = [
    "Refund requests will be accepted within a period of 30 (thirty) days from the start of the service after payment, keeping the client and other conditions of the service unchanged.",
    "Eligible clients for refund: After receiving a refund mail from any client, the problem of the service must be measured by examining all the issues.",
    "If it is not possible for TOFU to resolve the stated issues, then the client is eligible for a full or partial refund.",
    "Please note that if the customer has negligence, carelessness, or procrastination, they are not eligible for a refund.",
    "If eligible for a refund, they will get the amount which will be adjusted with the service cost.",
    "If any client wastes the valuable time of the authority without any reason, then a 40% or 60% charge of their money will be applied in addition to the service usage cost."
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white py-24"
    >
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-blue-600 font-extrabold uppercase tracking-widest mb-3 text-sm"
          >
            REFUND TERMS
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight"
          >
            Customer Refund Policy
          </motion.h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="space-y-10 text-slate-600 text-[16px] md:text-lg font-light leading-relaxed">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 border border-[#E8EEF8] p-8 rounded-[24px] flex gap-6 items-start"
          >
            <div className="w-12 h-12 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl flex items-center justify-center shrink-0">
              <RefreshCcw className="w-6 h-6 animate-spin-slow" />
            </div>
            <p className="font-light text-slate-600">
              At <strong className="font-extrabold text-slate-900">TOFU</strong>, we are fully committed to client satisfaction and building high-fidelity products. Our customer-centric refund guidelines protect both creative development resource time and user investments.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-[#E8EEF8] p-8 md:p-10 rounded-3xl shadow-[0_15px_40px_-20px_rgba(0,0,0,0.03)]"
          >
            <ul className="space-y-6">
              {policies.map((policy, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flex gap-4 items-start"
                >
                  <span className="w-6 h-6 bg-blue-50 text-blue-600 border border-blue-100 rounded-full flex items-center justify-center font-extrabold text-xs shrink-0 mt-1">
                    {idx + 1}
                  </span>
                  <p className="text-slate-600 font-light text-sm md:text-base leading-relaxed text-justify">
                    {policy}
                  </p>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
