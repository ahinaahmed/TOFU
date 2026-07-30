import { motion } from 'motion/react';
import { Calendar, ShieldAlert } from 'lucide-react';

export default function DeliveryPolicy() {
  const deliveryData = [
    {
      category: "Digital Marketing",
      items: [
        { desc: "Content Marketing, Copywriting, Article Writing, Promotional Content", time: "1 day" },
        { desc: "SEO Service", time: "3 days" }
      ]
    },
    {
      category: "Social Media Marketing",
      items: [
        { desc: "Business Profile Setup, Social Media Optimization, Social Media Management, Facebook Marketing", time: "1 day" },
        { desc: "Instagram Marketing", time: "1 day" },
        { desc: "LinkedIn Marketing", time: "1 day" },
        { desc: "Google Ads Marketing, Youtube Marketing", time: "5 days" }
      ]
    },
    {
      category: "Graphics Design",
      items: [
        { desc: "Social Media Post Design, Social Media Cover Photo Design, Google Ads Design", time: "1 day" },
        { desc: "Photoshop Editing Service", time: "1 day" },
        { desc: "Product & Merchandise", time: "2 days" },
        { desc: "Logo & Identity Design", time: "3 days" },
        { desc: "Print Design, Outdoor and Signage", time: "3 days" }
      ]
    },
    {
      category: "Video Editing & Animation",
      items: [
        { desc: "Product Animation, Product Offer Animation", time: "2 days" },
        { desc: "Corporate Video Editing", time: "3 days" },
        { desc: "2D Animation, Explainer Video, Product Promo, Logo Stings/Animation", time: "2 days" },
        { desc: "Video Editing, Social Media Video, Corporate Video", time: "3 days" },
        { desc: "Youtube Intro Video", time: "4 days" }
      ]
    },
    {
      category: "Google Workspace",
      items: [
        { desc: "Google Workspace Email Service", time: "1 day" }
      ]
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-white py-24"
    >
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-blue-600 font-extrabold uppercase tracking-widest mb-3 text-sm"
          >
            Delivery Policy
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight"
          >
            Service Sales Information and Delivery Time
          </motion.h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="space-y-12">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-blue-50/50 border border-blue-100 p-8 rounded-[24px] flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0 border border-blue-200">
              <Calendar className="w-6 h-6" />
            </div>
            <p className="text-slate-600 font-light leading-relaxed text-[16px] md:text-lg">
              Almost every service offered by <strong className="font-extrabold text-slate-900">TOFU</strong> depends on creativity, rigorous planning, and comprehensive analysis. Consequently, the ultimate timeline adapts directly to your specific business requirements. Our minimum delivery metrics per package category are standardly outlined below:
            </p>
          </motion.div>

          {/* Styled Table Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border border-[#E8EEF8] rounded-3xl overflow-hidden bg-white shadow-[0_15px_45px_-20px_rgba(0,0,0,0.03)]"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-8 py-5 font-extrabold tracking-wider text-xs uppercase text-slate-200">Product / Service Class</th>
                    <th className="px-8 py-5 font-extrabold tracking-wider text-xs uppercase text-slate-200">Detailed Scope</th>
                    <th className="px-8 py-5 font-extrabold tracking-wider text-xs uppercase text-slate-200 text-center">Min. Lead Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EEF8]">
                  {deliveryData.map((category, catIdx) => (
                    category.items.map((item, itemIdx) => (
                      <tr 
                        key={`${catIdx}-${itemIdx}`} 
                        className="hover:bg-slate-50/50 transition duration-150"
                      >
                        {itemIdx === 0 && (
                          <td 
                            className="px-8 py-5 font-extrabold text-slate-900 border-r border-[#E8EEF8] bg-slate-50/30 text-sm"
                            rowSpan={category.items.length}
                          >
                            {category.category}
                          </td>
                        )}
                        <td className="px-8 py-5 text-sm text-slate-600 font-light leading-relaxed">
                          {item.desc}
                        </td>
                        <td className="px-8 py-5 text-sm text-center font-bold text-blue-600">
                          <span className="bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 text-xs tracking-wide">
                            {item.time}
                          </span>
                        </td>
                      </tr>
                    ))
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
