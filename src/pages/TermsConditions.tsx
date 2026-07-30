import { motion } from 'motion/react';
import { ShieldCheck, Info } from 'lucide-react';

export default function TermsConditions() {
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
            Agreement
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight"
          >
            Terms & Conditions
          </motion.h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-blue-600 mx-auto rounded-full"
          ></motion.div>
        </div>

        <div className="space-y-12 text-slate-600 text-[16px] md:text-lg font-light leading-relaxed">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50 border border-[#E8EEF8] p-8 rounded-[24px] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.02)]"
          >
            <p className="text-justify font-light text-slate-600">
              Welcome to our website (<strong className="font-extrabold text-slate-900">tofu.com</strong>) and thank you for considering our consulting and software development services. Before utilizing our services, please read and understand these Terms and Conditions ("Terms") carefully as they govern your interactions and agreements with us. By accessing or using our services, you agree to these Terms. If you do not agree to any part of these Terms, please refrain from using our services.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-xl font-extrabold text-slate-900">General Policies & Terms</h3>
            <ul className="list-decimal pl-6 space-y-3 font-light text-slate-600">
              <li>If any damage is caused to us or any other client, the service will be terminated without any notice to the client for whom the damage is caused.</li>
              <li>If an individual or his company causes any harm to the country, that individual or company shall be solely or jointly liable, in this case, <strong className="font-extrabold text-slate-900">TOFU</strong> authority shall not be liable in any way.</li>
              <li>Services will be delivered and continued according to the payment schedule.</li>
              <li>Prices may change at any time as per <strong className="font-extrabold text-slate-900">TOFU's</strong> policy and it will be accepted by its clients/users/recipients.</li>
              <li><strong className="font-extrabold text-slate-900">TOFU</strong> will comply with the NBR or any relevant law, rule, regulation of Bangladesh, and it will be applicable to the client without notice.</li>
              <li><strong className="font-extrabold text-slate-900">TOFU</strong> will prioritize written or SLA, which also supports various emails, messengers, and hard copies.</li>
              <li><strong className="font-extrabold text-slate-900">TOFU</strong> does not store or keep backup of any client's data.</li>
              <li>In case of any damage/threat/system disruption caused by any client, the authority can terminate the client's service without any notice. May take legal action if necessary.</li>
              <li>After signing the contract or mail confirmation, the client will be legally considered to be aware of or know all the terms and conditions.</li>
              <li>All rights reserved to <strong className="font-extrabold text-slate-900">TOFU</strong>.</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-xl font-extrabold text-slate-900">Payment Policies & Terms</h3>
            <ul className="list-decimal pl-6 space-y-3 font-light text-slate-600">
              <li>Fees: The customer agrees to pay the total amount to the service provider.</li>
              <li>Payment/Schedule: Full advance payment, or payable as per SLA.</li>
              <li>Service Recurrence: Service will be provided according to the payment on a prepaid basis.</li>
              <li>Service Rate: Payment rate will be mentioned/written according to mail, conversation/deed or SLA.</li>
              <li>Service will be provided according to payment on prepaid basis or postpaid or as per SLA.</li>
              <li>Complies with VAT and Tax laws.</li>
              <li>Payment Method: Payment will be made via [Bank Transfer/Credit Card/Other Payment Methods].</li>
              <li>Service Delay Fees: Service delay fees will be applicable if required or as per SLA.</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 border-t border-[#E8EEF8] pt-8"
          >
            <h3 className="text-xl font-extrabold text-slate-900">Terms of Service Provision</h3>
            <p className="text-justify font-light text-slate-600">
              We will provide services to you in accordance with these Terms and any applicable agreements or specifications agreed upon separately. We reserve the right to change, suspend, or discontinue the Service (or any part thereof) at any time, with or without prior notice.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 border-t border-[#E8EEF8] pt-8"
          >
            <h3 className="text-xl font-extrabold text-slate-900">User Obligations</h3>
            <p className="text-justify font-light text-slate-600">
              You agree to use the Services only for lawful purposes and in accordance with these Terms and any applicable laws and regulations. You are responsible for ensuring the confidentiality and security of any account credentials or access codes provided to you for the use of the Service. You may not engage in any activity that may disrupt or interfere with the proper functioning of the Service or infringe the rights of others.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 border-t border-[#E8EEF8] pt-8"
          >
            <h3 className="text-xl font-extrabold text-slate-900">Limitation of Liability</h3>
            <p className="text-justify font-light text-slate-600">
              To the maximum extent permitted by law, we disclaim all liability for any direct, indirect, incidental, consequential, or punitive damages resulting from or related to the use of our services. We shall not be liable for any loss, damage, or delay arising from any event beyond our reasonable control, including natural disasters, acts of war, or governmental actions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 border-t border-[#E8EEF8] pt-8"
          >
            <h3 className="text-xl font-extrabold text-slate-900">Google Workspace Service Policies</h3>
            <div className="bg-amber-50/50 border border-amber-100 p-6 rounded-[24px] flex gap-4 items-start mb-6">
              <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800 font-medium">
                Please read the following terms carefully before starting to use the service. By using these services, you agree to the following terms.
              </p>
            </div>
            
            <div className="space-y-8 pl-4 border-l-2 border-slate-200">
              <div>
                <h5 className="font-extrabold text-slate-900 mb-2">1. Identity Verification & Domain Approval</h5>
                <p className="mb-2 text-sm text-slate-600 font-light">To use the Google Workspace Fundamental E1 service, the customer must verify a valid domain email address or domain name.</p>
                <ul className="list-disc pl-6 space-y-1 text-sm text-slate-500 font-light">
                  <li>If the customer does not have valid rights or control over the domain, Google has no obligation to provide the service.</li>
                  <li>In this situation, Google may disable or delete the account without prior notice.</li>
                  <li><strong className="font-extrabold text-slate-900">TOFU</strong> will not be responsible for any inconvenience caused by this.</li>
                </ul>
              </div>

              <div>
                <h5 className="font-extrabold text-slate-900 mb-2">2. Single Super Admin Panel Control</h5>
                <p className="mb-2 text-sm text-slate-600 font-light">The Google Workspace Fundamental E1 package is managed by a multi-tenant Super Admin panel, which includes domain emails of multiple customers.</p>
                <ul className="list-disc pl-6 space-y-1 text-sm text-slate-500 font-light">
                  <li>If any single user violates Google's Acceptable Use Policy (AUP), Google may suspend all accounts under the entire Super Admin without prior notice.</li>
                  <li>In such situations, other customer accounts may also be affected and <strong className="font-extrabold text-slate-900">TOFU</strong> is not responsible for this in any way. However, a refund request for the remaining paid amount is acceptable.</li>
                </ul>
              </div>

              <div>
                <h5 className="font-extrabold text-slate-900 mb-2">3. Permanent Ban Terms</h5>
                <p className="mb-2 text-sm text-slate-600 font-light">If Google permanently bans a domain for any reason:</p>
                <ul className="list-disc pl-6 space-y-1 text-sm text-slate-500 font-light">
                  <li>That domain will no longer be usable for Google Workspace services.</li>
                  <li>All accounts associated with that domain may be permanently closed.</li>
                  <li>This decision is part of Google's own policies, which are beyond <strong className="font-extrabold text-slate-900">TOFU's</strong> control.</li>
                </ul>
              </div>

              <div>
                <h5 className="font-extrabold text-slate-900 mb-2">4. Data Security & Backup Policy</h5>
                <ul className="list-disc pl-6 space-y-1 text-sm text-slate-500 font-light">
                  <li><strong className="font-extrabold text-slate-900">TOFU</strong> does not provide any kind of backup service.</li>
                  <li>The complete responsibility of saving and backing up their own data lies with the customer.</li>
                  <li>If the Google Workspace service suddenly stops or access is limited, <strong className="font-extrabold text-slate-900">TOFU</strong> will not be responsible for any data loss.</li>
                </ul>
              </div>

              <div>
                <h5 className="font-extrabold text-slate-900 mb-2">5. Service Transfer & Access Limitations</h5>
                <ul className="list-disc pl-6 space-y-1 text-sm text-slate-500 font-light">
                  <li>Customers can transfer the Google Workspace service to another provider at any time.</li>
                  <li>However, for security reasons, super admin privileges are not provided to the customer.</li>
                </ul>
              </div>

              <div>
                <h5 className="font-extrabold text-slate-900 mb-2">Final Remarks</h5>
                <p className="mb-2 text-sm text-slate-600 font-light">By using this service, you will be deemed to have agreed to all the terms above. <strong className="font-extrabold text-slate-900">TOFU</strong> acts merely as an intermediary and is not responsible for any changes, bans, or limitations on behalf of Google.</p>
                <p className="text-sm text-slate-800 font-extrabold">Your safe and responsible use is the main foundation of our cooperation.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 border-t border-[#E8EEF8] pt-8"
          >
            <h3 className="text-xl font-extrabold text-slate-900">Company Policies</h3>
            <p className="text-justify font-light text-slate-600">
              We create policies that are useful not only to us but also to our customers. So we have the freedom to change our policies whenever we want and according to our standards. No one can question the change in our policy.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
