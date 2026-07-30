import { motion } from 'motion/react';

export default function PrivacyPolicy() {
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
            Privacy Policy
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight"
          >
            TOFU clearly follows a privacy policy regarding customer's personal information
          </motion.h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-blue-600 mx-auto"
          ></motion.div>
        </div>

        <div className="space-y-10 text-slate-600 text-[16px] md:text-lg font-light leading-relaxed">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-50 border border-[#E8EEF8] p-8 rounded-[24px] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.02)]"
          >
            <h3 className="text-xl font-extrabold text-slate-900 mb-4">How we collect information:</h3>
            <p className="text-justify">
              We collect your information using the forms on our website. For example, using the email address you provide, we can get information like your name, location, and address. You should also know that the information you submit to our services can be seen by anyone. We also hold your account information, as well as any communications, public content, and transaction information you send.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-50 border border-[#E8EEF8] p-8 rounded-[24px] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.02)]"
          >
            <h3 className="text-xl font-extrabold text-slate-900 mb-4">How we protect information:</h3>
            <p className="text-justify">
              We think the worst thing for any organization is a privacy breach. There is nothing more problematic for a business than data loss. Therefore, we try our best to protect and secure all your information. To protect our users' data, we have data management and security software. So, you can fully rely on us.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-50 border border-[#E8EEF8] p-8 rounded-[24px] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.02)]"
          >
            <h3 className="text-xl font-extrabold text-slate-900 mb-4">Use of personal information:</h3>
            <p className="text-justify">
              We do not use your personal information for malicious purposes. Rather, your personal information helps us improve our services. Your personal information may be used to improve our offerings.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-50 border border-[#E8EEF8] p-8 rounded-[24px] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.02)]"
          >
            <h3 className="text-xl font-extrabold text-slate-900 mb-4">Promotional messages:</h3>
            <p className="text-justify">
              Most of the time, we find that website users find it annoying to receive constant advertisements and promotional messages. If you have any problem receiving our promotional messages, you can email us. We will stop this for your convenience in the future.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-50 border border-[#E8EEF8] p-8 rounded-[24px] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.02)]"
          >
            <h3 className="text-xl font-extrabold text-slate-900 mb-4">Our policies are changeable:</h3>
            <p className="text-justify">
              We can change our privacy policies whenever we want, so no one has the right to question them. Although our customers and clients are the most important to us, we make sure that our policies are designed in their best interests.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
