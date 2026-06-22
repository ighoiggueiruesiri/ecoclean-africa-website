import React, { useState } from 'react';
import { Phone, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import about2 from "/about2.webp";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    service: 'Corporate Office Cleaning', // Defaulting to the first option
  });
  const [status, setStatus] = useState(null); // 'loading' | 'success' | 'error' | null

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
          // Combining names for Web3Forms standard email formatting
          name: `${formData.firstName} ${formData.lastName}`,
          phone: formData.phone,
          service_requested: formData.service,
          subject: `New Quote Request: ${formData.service}`, // Helpful subject line for your inbox
        }),
      });
      const data = await res.json();
      
      if (data.success) {
        setStatus('success');
        setFormData({
          firstName: '',
          lastName: '',
          phone: '',
          service: 'Corporate Office Cleaning',
        });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact-us" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="bg-[#0A0A0A] rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          <div className="lg:w-5/12 p-12 md:p-16 relative overflow-hidden flex flex-col justify-between text-white">
             <div className="absolute inset-0 opacity-20">
                <img src={about2} alt="Bg" className="w-full h-full object-cover" />
             </div>
             <div className="relative z-10">
                <h3 className="text-4xl font-black mb-4">Let's Talk Spaces.</h3>
                <p className="text-gray-400 mb-12 font-light text-lg">Book your complimentary on-site inspection today.</p>

                <div className="space-y-8">
                   <div className="flex items-center gap-6">
                      <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md"><Phone className="w-6 h-6 text-ecoGreen" /></div>
                      <div>
                         <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-1">Direct Line</p>
                         <p className="text-2xl font-bold">0701 036 8968</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-6">
                      <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md"><Mail className="w-6 h-6 text-ecoGreen" /></div>
                      <div className="w-full">
                         <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-1">Email</p>
                         <p className="text-lg md:text-xl font-bold break-all sm:break-normal">ecocleanafrican@outlook.com</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>

          <div className="lg:w-7/12 bg-[#F8F9FA] p-12 md:p-16">
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-500">First Name</label>
                  <input 
                    type="text" 
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-ecoGreen transition-colors text-lg" 
                    placeholder="John" 
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-500">Last Name</label>
                  <input 
                    type="text" 
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-ecoGreen transition-colors text-lg" 
                    placeholder="Doe" 
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-ecoGreen transition-colors text-lg" 
                  placeholder="+234 ..." 
                />
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-gray-500">Service Required</label>
                <select 
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-ecoGreen transition-colors text-lg cursor-pointer appearance-none"
                >
                  <option value="Corporate Office Cleaning">Corporate Office Cleaning</option>
                  <option value="Luxury Home Cleaning">Luxury Home Cleaning</option>
                  <option value="Post Construction Detail">Post Construction Detail</option>
                  <option value="Complete Facility Management">Complete Facility Management</option>
                </select>
              </div>

              {/* Status Messages */}
              {status === 'success' && (
                <div className="bg-green-50 text-green-700 border border-green-200 p-4 rounded-xl flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium">Request sent successfully! We'll get back to you soon.</p>
                </div>
              )}
              
              {status === 'error' && (
                <div className="bg-red-50 text-red-700 border border-red-200 p-4 rounded-xl flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm font-medium">Something went wrong. Please try again or call us directly.</p>
                </div>
              )}

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full bg-[#00386B] disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-ecoGreen text-white font-black text-xl py-5 rounded-2xl transition-all shadow-[0_20px_40px_rgba(0,56,107,0.2)] hover:shadow-[0_20px_40px_rgba(62,160,69,0.3)] hover:-translate-y-1 mt-8 uppercase tracking-widest"
              >
                {status === 'loading' ? 'Sending...' : 'Request Free Quote'}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}