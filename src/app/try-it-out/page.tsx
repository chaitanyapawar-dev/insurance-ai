"use client";

import React, { useState, useRef } from "react";
import Tag from "@/components/Tag";
import { jsPDF } from "jspdf";

export default function TryItOutPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  // Real Extracted Schema State
  const [extractedData, setExtractedData] = useState({
    claimant_name: "",
    vehicle_or_policy_number: "",
    incident_date: "",
    total_estimate_amount: 0,
    extracted_damages: [] as string[],
    fraud_risk_score: 0,
    reasoning: ""
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      
      // Auto move to step 2 (Processing)
      setStep(2);
      await processAndExtract(selectedFile);
    }
  };

  const processAndExtract = async (fileObj: File) => {
    try {
      const formData = new FormData();
      formData.append("file", fileObj);

      const response = await fetch("/api/process-claim", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const err = await response.json();
        alert(`Verification Failed: ${err.error}`);
        setStep(1);
        return;
      }

      const data = await response.json();
      setExtractedData({
        ...data,
        // Fallback for safety
        claimant_name: data.claimant_name || "Unknown",
        vehicle_or_policy_number: data.vehicle_or_policy_number || "Unknown",
        incident_date: data.incident_date || "Unknown",
        total_estimate_amount: data.total_estimate_amount || 0,
        fraud_risk_score: data.fraud_risk_score || 0,
        extracted_damages: data.extracted_damages || [],
        reasoning: data.reasoning || "Pending reasoning."
      });

      setStep(3); // Move to Review Form

    } catch (error) {
      alert("System failed to communicate with AI Backend. Ensure Gemini API key is active.");
      setStep(1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setExtractedData(prev => ({
      ...prev,
      [name]: name === "total_estimate_amount" ? parseFloat(value) || 0 : value
    }));
  };

  const generateSettlementAgreement = () => {
    try {
      const doc = new jsPDF();

      // Heading
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.text("SURAKSHABIMA SETTLEMENT AGREEMENT", 105, 20, { align: "center" });

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(`Generated Date: ${new Date().toISOString().split('T')[0]}`, 105, 28, { align: "center" });

      // Body 
      doc.setFontSize(12);
      doc.text(`Claimant Name: ${extractedData.claimant_name}`, 20, 50);
      doc.text(`Vehicle / Policy No: ${extractedData.vehicle_or_policy_number}`, 20, 60);
      doc.text(`Incident Date: ${extractedData.incident_date}`, 20, 70);

      doc.setFont("helvetica", "bold");
      doc.text(`Estimated Damages Amount: INR ₹${extractedData.total_estimate_amount.toLocaleString()}`, 20, 85);
      
      doc.setFont("helvetica", "normal");
      doc.text("Extracted Damages Identified:", 20, 100);
      
      let yShift = 110;
      extractedData.extracted_damages.forEach(d => {
        doc.text(`• ${d}`, 25, yShift);
        yShift += 8;
      });

      // AI Risk Analysis Block
      yShift += 10;
      doc.setFont("helvetica", "italic");
      doc.text(`AI Fraud Risk Score: ${extractedData.fraud_risk_score}/100`, 20, yShift);
      yShift += 8;
      
      const splitReasoning = doc.splitTextToSize(`Adjudicator Notes: ${extractedData.reasoning}`, 170);
      doc.text(splitReasoning, 20, yShift);
      yShift += (splitReasoning.length * 7) + 15;

      // Settlement Footer
      doc.setFont("helvetica", "bold");
      doc.text("VERIFIED & APPROVED FOR FUNDS TRANSFER", 20, yShift);
      doc.setFont("helvetica", "normal");
      doc.text("Signature: ___________________________", 20, yShift + 20);
      doc.text("SurakshaBima Automated Claims Division", 20, yShift + 30);

      doc.save(`Settlement_${extractedData.claimant_name.replace(/\s+/g, '_')}.pdf`);
      setStep(4);
    } catch(err) {
      alert("Failed to generate PDF. Make sure jspdf is installed via 'npm install jspdf'");
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d14] flex flex-col">
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 md:py-20 flex flex-col">
        <div className="mb-8 md:mb-12 border-b border-[#2a3154] pb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
           <div>
              <Tag variant="blue" className="mb-4 inline-flex">REAL-TIME PRODUCTION</Tag>
              <h1 className="text-3xl md:text-5xl font-bold text-[#f0f4ff] tracking-tight mb-4" style={{ fontFamily: 'var(--font-syne)' }}>
                Intelligent Underwriting
              </h1>
              <p className="text-[#8899cc] text-lg max-w-2xl" style={{ fontFamily: 'var(--font-inter)' }}>
                Experience the live pipeline. Upload a mock incident invoice or vehicle damage image. Our backend will use Gemini 1.5 to natively extract details, evaluate risk, let you edit the structure, and finally produce a signed Settlement Agreement PDF.
              </p>
           </div>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Content Pane */}
          <div className="col-span-1 lg:col-span-8 space-y-8 flex flex-col h-full">

            {/* STEP 1: UPLOAD */}
            {step === 1 && (
              <div 
                className="flex-1 border-2 border-dashed border-[#3a4470] hover:border-[#4f6ef7] bg-[#111420] rounded-2xl flex flex-col items-center justify-center p-12 transition-all cursor-pointer min-h-[400px]"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="w-20 h-20 rounded-full bg-[#1c2138] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(79,110,247,0.1)]">
                  <span className="text-[28px]">📄</span>
                </div>
                <h3 className="text-xl font-bold text-[#f0f4ff] mb-2" style={{ fontFamily: 'var(--font-syne)' }}>Upload Claim Evidence</h3>
                <p className="text-[#8899cc] text-center max-w-md" style={{ fontFamily: 'var(--font-inter)' }}>
                  Drag & drop your vehicle damage photos or scanned PDF estimates here. Gemini 1.5 Flash supports dense text and direct visual OCR.
                </p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/png, image/jpeg, application/pdf"
                  onChange={handleFileChange} 
                />
                
                <button className="mt-8 bg-[#2a3154] hover:bg-[#3a4470] text-[#f0f4ff] px-6 py-2 rounded-lg font-medium transition-colors">
                  Browse Local Files
                </button>
              </div>
            )}

            {/* STEP 2: PROCESSING */}
            {step === 2 && (
              <div className="flex-1 border border-[#2a3154] bg-[#111420] rounded-2xl flex flex-col items-center justify-center p-12 min-h-[400px]">
                <div className="w-16 h-16 border-4 border-[#1c2138] border-t-[#4f6ef7] rounded-full animate-spin mb-8" />
                <h3 className="text-xl font-bold text-[#f0f4ff] mb-2" style={{ fontFamily: 'var(--font-syne)' }}>AI Adjudication in Progress</h3>
                <p className="text-[#8899cc] text-center" style={{ fontFamily: 'var(--font-inter)' }}>
                  Piping secure buffer to Gemini 1.5 Flash API endpoint...
                </p>
                
                {previewUrl && (
                  <div className="mt-8 max-w-[200px] h-32 rounded-lg overflow-hidden border border-[#2a3154] opacity-50 relative">
                     {/* Preview snippet (useful for images) */}
                     {file && file.type.startsWith("image/") ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover grayscale" />
                     ) : (
                        <div className="w-full h-full bg-[#1c2138] flex items-center justify-center text-[#8899cc] text-xs font-mono">PDF Preview</div>
                     )}
                  </div>
                )}
              </div>
            )}

            {/* STEP 3: INFORMATION FILL & REVIEW */}
            {step === 3 && (
              <div className="border border-[#2a3154] bg-[#111420] rounded-2xl p-8 flex flex-col items-start w-full transform transition-all translate-y-0 opacity-100">
                <div className="mb-6 w-full flex justify-between items-center pb-4 border-b border-[#2a3154]">
                  <div>
                    <h3 className="text-xl font-bold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-syne)' }}>Review & Confirm Information</h3>
                    <p className="text-[#6b7aaa] text-sm mt-1">Extracted intelligently by Gemini AI. Edit fields below if necessary.</p>
                  </div>
                  <Tag variant={extractedData.fraud_risk_score > 60 ? "red" : (extractedData.fraud_risk_score > 30 ? "amber" : "green")}>
                    Risk Score: {extractedData.fraud_risk_score}%
                  </Tag>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                  <div className="space-y-4">
                    <label className="block text-sm font-medium text-[#8899cc]">Claimant Name</label>
                    <input 
                      type="text" 
                      name="claimant_name"
                      value={extractedData.claimant_name}
                      onChange={handleInputChange}
                      className="w-full bg-[#171b2e] border border-[#2a3154] text-[#f0f4ff] rounded-lg px-4 py-2 focus:outline-none focus:border-[#4f6ef7]" 
                    />

                    <label className="block text-sm font-medium text-[#8899cc] mt-4">Vehicle / Policy Number</label>
                    <input 
                      type="text" 
                      name="vehicle_or_policy_number"
                      value={extractedData.vehicle_or_policy_number}
                      onChange={handleInputChange}
                      className="w-full bg-[#171b2e] border border-[#2a3154] text-[#f0f4ff] rounded-lg px-4 py-2 focus:outline-none focus:border-[#4f6ef7]" 
                    />
                    
                    <label className="block text-sm font-medium text-[#8899cc] mt-4">Incident Date</label>
                    <input 
                      type="text" 
                      name="incident_date"
                      value={extractedData.incident_date}
                      onChange={handleInputChange}
                      className="w-full bg-[#171b2e] border border-[#2a3154] text-[#f0f4ff] rounded-lg px-4 py-2 focus:outline-none focus:border-[#4f6ef7]" 
                    />
                  </div>

                  <div className="space-y-4 bg-[#1c2138] p-5 rounded-xl border border-[#2a3154]">
                    <div className="mb-2">
                       <span className="text-xs uppercase text-[#4f6ef7] font-bold tracking-wider">AI Estimate Calculus</span>
                    </div>
                    <label className="block text-sm font-medium text-[#8899cc]">Total Approved Amount (₹)</label>
                    <input 
                      type="number" 
                      name="total_estimate_amount"
                      value={extractedData.total_estimate_amount}
                      onChange={handleInputChange}
                      className="w-full bg-[#111420] border border-[#3a4470] text-[#22d97a] font-bold text-lg rounded-lg px-4 py-2 focus:outline-none focus:border-[#4f6ef7]" 
                    />

                    <label className="block text-sm font-medium text-[#8899cc] mt-4">Adjudicator Notes</label>
                    <textarea 
                      name="reasoning"
                      value={extractedData.reasoning}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full bg-[#111420] border border-[#3a4470] text-[#f0f4ff] text-sm rounded-lg px-4 py-2 focus:outline-none focus:border-[#4f6ef7]" 
                    />
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#2a3154] w-full flex gap-4 justify-end">
                   <button 
                     onClick={() => setStep(1)}
                     className="px-6 py-2 rounded-lg text-[#8899cc] hover:text-white transition-colors"
                   >
                     Discard
                   </button>
                   <button 
                     onClick={generateSettlementAgreement}
                     className="px-6 py-2 bg-[#22d97a] hover:bg-[#1bb865] text-[#0f3d23] font-bold rounded-lg shadow-[0_0_20px_rgba(34,217,122,0.3)] transition-all flex items-center gap-2"
                   >
                     <span>Generate PDF Settlement</span>
                     <span>↓</span>
                   </button>
                </div>
              </div>
            )}

            {/* STEP 4: CELEBRATION */}
            {step === 4 && (
              <div className="flex-1 border border-[#22d97a]/30 bg-[#0f3d23]/20 rounded-2xl flex flex-col items-center justify-center p-12 min-h-[400px]">
                <div className="w-20 h-20 rounded-full bg-[#22d97a] flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(34,217,122,0.4)]">
                   <svg className="w-10 h-10 text-[#0f3d23]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                     <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                   </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-syne)' }}>Payout Scheduled Successfully</h3>
                <p className="text-[#8899cc] text-center max-w-md" style={{ fontFamily: 'var(--font-inter)' }}>
                  The verified PDF settlement agreement was sent to your browser for download. The simulated Razorpay token has been cleared for immediate NEFT dispatch.
                </p>
                <div className="mt-8 flex gap-4">
                  <button onClick={() => setStep(1)} className="border border-[#2a3154] hover:bg-[#1c2138] text-white px-6 py-2 rounded-lg transition-colors">
                    Start Another Claim
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Right Sidebar Status (Progress Tracker) */}
          <div className="col-span-1 lg:col-span-4 sticky top-[100px]">
            <div className="bg-[#111420] border border-[#2a3154] rounded-xl overflow-hidden p-6 shadow-2xl">
               <h4 className="text-[#f0f4ff] font-bold mb-6 text-lg" style={{ fontFamily: 'var(--font-syne)' }}>Live Adjudication Status</h4>
               
               <div className="space-y-6 relative before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#2a3154]">
                  
                  {[
                    { title: "Secure Upload Tunnel", desc: "Awaiting local document buffer.", activeStep: 1 },
                    { title: "Gemini Vision Parsing", desc: "Base64 multimodal extraction of identity and damage signatures.", activeStep: 2 },
                    { title: "Human Review", desc: "Awaiting underwriter adjustment & approval.", activeStep: 3 },
                    { title: "Contract Signing Pipeline", desc: "Dynamic PDF instantiation and Payment transfer.", activeStep: 4 }
                  ].map((s, idx) => (
                     <div key={idx} className={`relative flex gap-4 items-start ${step >= s.activeStep ? 'opacity-100' : 'opacity-40'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 shrink-0 ${step > s.activeStep ? 'bg-[#22d97a]' : (step === s.activeStep ? 'bg-[#4f6ef7] shadow-[0_0_10px_#4f6ef7]' : 'bg-[#1c2138] border-2 border-[#3a4470]')}`}>
                           {step > s.activeStep ? (
                              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                           ) : (
                              <div className={`w-2 h-2 rounded-full ${step === s.activeStep ? 'bg-white' : 'hidden'}`} />
                           )}
                        </div>
                        <div>
                           <h5 className={`font-semibold text-sm ${step >= s.activeStep ? 'text-[#f0f4ff]' : 'text-[#6b7aaa]'}`}>{s.title}</h5>
                           <p className="text-[#6b7aaa] text-xs mt-1 leading-snug">{s.desc}</p>
                        </div>
                     </div>
                  ))}

               </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
