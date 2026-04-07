"use client";

import React, { useState } from "react";

export default function DemoForm() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    role: "",
    email: "",
    phone: "",
    volume: "500–5,000",
    type: "Motor",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClass = "w-full bg-[#171b2e] border border-[#2a3154] rounded-lg px-4 py-3 text-[#f0f4ff] placeholder-[#4a5580] focus:outline-none focus:border-[#4f6ef7] focus:ring-1 focus:ring-[#4f6ef7]/30 transition";
  const labelClass = "text-[#4a5580] text-[10px] uppercase tracking-wider mb-2 block";
  const labelStyle = { fontFamily: 'var(--font-dm-mono)' };
  const inputStyle = { fontFamily: 'var(--font-inter)', fontSize: '14px' };

  if (isSuccess) {
    return (
      <div className="bg-[#1c2138] border border-[#2a3154] rounded-2xl p-8 flex flex-col items-center justify-center text-center w-full min-h-[500px]">
         <div className="w-16 h-16 rounded-full bg-[#22d97a]/20 flex items-center justify-center mb-6 border border-[#22d97a]/50">
           <span className="text-[#22d97a] text-3xl">✓</span>
         </div>
         <h3 className="text-2xl font-bold text-[#f0f4ff] mb-2" style={{ fontFamily: 'var(--font-syne)' }}>Request submitted!</h3>
         <p className="text-[#8899cc] mb-8" style={{ fontFamily: 'var(--font-inter)' }}>
           We&apos;ll get back to you within 24 hours.
         </p>
         <button 
           onClick={() => setIsSuccess(false)}
           className="bg-[#171b2e] border border-[#3a4470] text-[#c8d0f0] hover:text-white px-6 py-2 rounded-lg font-medium transition-colors"
           style={{ fontFamily: 'var(--font-inter)' }}
         >
           Submit another request
         </button>
      </div>
    );
  }

  return (
    <div className="bg-[#1c2138] border border-[#2a3154] rounded-2xl p-8 w-full">
      <div 
        className="text-[10px] text-[#7c9dff] uppercase mb-6 tracking-wide" 
        style={{ fontFamily: 'var(--font-dm-mono)' }}
      >
        DEMO REQUEST FORM
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass} style={labelStyle}>Full Name</label>
            <input required name="name" value={formData.name} onChange={handleInput} className={inputClass} style={inputStyle} placeholder="Rahul Sharma" />
          </div>
          <div>
            <label className={labelClass} style={labelStyle}>Organization</label>
            <input required name="organization" value={formData.organization} onChange={handleInput} className={inputClass} style={inputStyle} placeholder="National Insurance Co." />
          </div>
          <div>
             <label className={labelClass} style={labelStyle}>Role / Designation</label>
             <input required name="role" value={formData.role} onChange={handleInput} className={inputClass} style={inputStyle} placeholder="VP Claims" />
          </div>
          <div>
             <label className={labelClass} style={labelStyle}>Work Email</label>
             <input required type="email" name="email" value={formData.email} onChange={handleInput} className={inputClass} style={inputStyle} placeholder="rahul@nic.in" />
          </div>
          <div>
             <label className={labelClass} style={labelStyle}>Phone Number</label>
             <input required type="tel" name="phone" value={formData.phone} onChange={handleInput} className={inputClass} style={inputStyle} placeholder="+91..." />
          </div>
          <div>
             <label className={labelClass} style={labelStyle}>Claim Vol / Month</label>
             <select name="volume" value={formData.volume} onChange={handleInput} className={`${inputClass} appearance-none`} style={inputStyle}>
               <option value="500–5,000">500–5,000 claims</option>
               <option value="5,000–50,000">5,000–50,000 claims</option>
               <option value="50,000+">50,000+ claims</option>
             </select>
          </div>
        </div>

        <div>
          <label className={labelClass} style={labelStyle}>Primary Claim Type</label>
          <select name="type" value={formData.type} onChange={handleInput} className={`${inputClass} appearance-none`} style={inputStyle}>
             <option value="Motor">Motor</option>
             <option value="Health">Health</option>
             <option value="Crop">Crop</option>
             <option value="Life">Life</option>
             <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className={labelClass} style={labelStyle}>Additional Notes</label>
          <textarea name="notes" value={formData.notes} onChange={handleInput} rows={4} className={`${inputClass} resize-none`} style={inputStyle} placeholder="Tell us about your current adjudication pipeline..." />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 w-full bg-[#4f6ef7] hover:bg-[#3a5ce0] text-white py-4 rounded-xl hover:scale-[1.01] transition-all relative shadow-[0_0_24px_rgba(79,110,247,0.25)] flex items-center justify-center font-semibold text-[16px]"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              Submitting...
            </span>
          ) : (
            "Submit Demo Request →"
          )}
        </button>

        <p className="text-[10px] text-[#4a5580] text-center mt-4" style={{ fontFamily: 'var(--font-dm-mono)' }}>
          No spam. Response within 24 hours. Your data is not shared with third parties.
        </p>
      </form>
    </div>
  );
}
