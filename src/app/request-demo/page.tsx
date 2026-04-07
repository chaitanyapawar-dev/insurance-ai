import DemoForm from "@/components/DemoForm";

export default function RequestDemo() {
  return (
    <div className="bg-[#0b0d14] py-24 px-6 max-w-6xl mx-auto min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-16 items-start">
        
        {/* LEFT COLUMN */}
        <div>
           <div className="text-[10px] text-[#7c9dff] uppercase tracking-widest" style={{ fontFamily: 'var(--font-dm-mono)' }}>
             REQUEST A DEMO
           </div>
           <h1 className="text-[44px] font-extrabold text-[#f0f4ff] mt-3 leading-tight" style={{ fontFamily: 'var(--font-syne)' }}>
             See the pipeline process a live claim in under 60 seconds.
           </h1>
           <p className="text-[16px] text-[#8899cc] mt-6 leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
             We&apos;ll walk you through the full L1→L5 pipeline using a real insurance claim document. See the OCR, the fraud scoring, and the AI adjudication output live.
           </p>

           <div className="mt-10 flex flex-col gap-3">
              {[
                { n: "01", t: "15-minute technical walkthrough" },
                { n: "02", t: "Live demo with your claim type (motor / health / crop)" },
                { n: "03", t: "Pricing discussion tailored to your claim volume" }
              ].map((step, i) => (
                <div key={i} className="bg-[#1c2138] border border-[#2a3154] rounded-xl p-4 flex items-center gap-4">
                  <div className="w-7 h-7 bg-[#111420] border border-[#2a3154] rounded-lg flex items-center justify-center font-bold text-[#7c9dff] text-[12px] shrink-0" style={{ fontFamily: 'var(--font-dm-mono)' }}>
                    {step.n}
                  </div>
                  <div className="text-[13px] text-[#c8d0f0]" style={{ fontFamily: 'var(--font-inter)' }}>{step.t}</div>
                </div>
              ))}
           </div>

           <div className="mt-10 bg-[#0f3d23] border border-[#1a5e35] rounded-xl p-4 flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#22d97a] shrink-0 mt-[4px]" style={{ animation: "pulse 2s infinite" }} />
              <div className="text-[13px] text-[#22d97a] leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
                Platform is built per IRDAI FY 2024–25 guidelines on claim settlement timelines.
              </div>
           </div>
        </div>

        {/* RIGHT COLUMN */}
        <div>
          <DemoForm />
        </div>
      </div>
    </div>
  );
}
