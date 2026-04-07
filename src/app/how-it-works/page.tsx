import PipelineStage from "@/components/PipelineStage";

export default function HowItWorks() {
  return (
    <div className="bg-[#0b0d14] py-24 px-6 max-w-4xl mx-auto w-full min-h-screen items-center">
      {/* Page Header */}
      <div className="text-center mb-20">
        <div className="text-[10px] text-[#7c9dff] uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-dm-mono)' }}>
          TECHNICAL PIPELINE
        </div>
        <h1 className="text-[52px] font-extrabold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-syne)' }}>
          End-to-end AI claims adjudication
        </h1>
        <p className="text-[18px] text-[#8899cc] mt-4 max-w-xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
          From document upload to NEFT settlement — all within the IRDAI 7-day window.
        </p>
      </div>

      {/* Pipeline Container */}
      <div className="mx-auto w-full">
        <PipelineStage
          index={0}
          stage="L1"
          color="#00d4b4"
          title="Document Ingestion & OCR"
          subtitle="pdfplumber · Tesseract · LangDetect"
          tagText="Multilingual OCR"
          tagVariant="teal"
          nodes={[
            "PDF/image upload → S3 staging bucket",
            "pdfplumber text extraction",
            "Tesseract OCR (hi, mr, te, en)",
            "LangDetect → language tag",
            "Structured JSON → PostgreSQL"
          ]}
        />

        <PipelineStage
          index={1}
          stage="L2"
          color="#00d4b4"
          title="AI Extraction & Vision"
          subtitle="Gemini 1.5 Flash · Google Vision · Pillow"
          tagText="Gemini Vision"
          tagVariant="teal"
          nodes={[]}
          subPanels={[
            {
              label: "TEXT PIPELINE",
              nodes: [
                "Structured prompt to Gemini",
                "Field extraction (claimant, vehicle, date, amount)",
                "Fallback parsing logic"
              ]
            },
            {
              label: "VISION PIPELINE",
              nodes: [
                "Image → base64 encoding",
                "EXIF metadata extraction",
                "Gemini Vision damage analysis"
              ]
            }
          ]}
        />

        <PipelineStage
          index={2}
          stage="L3"
          color="#f04848"
          title="Fraud Detection Layer"
          subtitle="Multi-module scoring · Python + OpenCV"
          tagText="Risk Scoring"
          tagVariant="red"
          nodes={[
            "Reverse image search (Google Vision API)",
            "Photo manipulation detection (OpenCV)",
            "EXIF GPS + timestamp validation",
            "Document date consistency check",
            "Claim history DB lookup",
            "Workshop empanelment verification",
            "Blacklist cross-check",
            "Repair estimate benchmark (market avg)"
          ]}
        />

        <PipelineStage
          index={3}
          stage="L4"
          color="#7c9dff"
          title="AI Decision & Payout Layer"
          subtitle="Gemini adjudication · FastAPI + PostgreSQL"
          tagText="Core Decision"
          tagVariant="blue"
          nodes={[
            "Structured prompt construction",
            "Gemini adjudication call (JSON mode)",
            "Validity decision + reason generation",
            "IDV depreciation calculation",
            "Confidence score evaluation",
            "IRDAI threshold check (₹1L rule)",
            "Human escalation routing (if needed)"
          ]}
        />

        <PipelineStage
          index={4}
          stage="L5"
          color="#22d97a"
          title="Settlement & Notification Layer"
          subtitle="Payment gateway + communication"
          tagText="Output"
          tagVariant="green"
          showArrow={false}
          nodes={[
            "NEFT/IMPS initiation (Razorpay API)",
            "Settlement certificate generation (PDF)",
            "Email + SMS notification (claimant)",
            "Claim record archived → PostgreSQL",
            "Analytics event logged → dashboard"
          ]}
        />
      </div>

      {/* Tech Stack Summary */}
      <div className="bg-[#111420] border border-[#2a3154] rounded-xl p-6 mt-12 w-full mx-auto">
        <div className="text-[10px] text-[#00d4b4] uppercase tracking-widest mb-4" style={{ fontFamily: 'var(--font-dm-mono)' }}>
          TECH STACK SUMMARY
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {[
            { cat: "FRONTEND", items: ["React + Tailwind", "Vite", "Axios"] },
            { cat: "BACKEND", items: ["FastAPI (Python)", "pdfplumber", "Pillow + OpenCV"] },
            { cat: "AI LAYER", items: ["Gemini 1.5 Flash", "Google AI Studio", "JSON mode output"] },
            { cat: "INFRA + DATA", items: ["PostgreSQL", "Render.com", "Razorpay API"] },
          ].map((col, idx) => (
            <div key={idx} className="bg-[#171b2e] border border-[#2a3154] rounded-lg p-4">
               <div className="text-[9px] text-[#00d4b4] uppercase tracking-wider mb-2" style={{ fontFamily: 'var(--font-dm-mono)' }}>{col.cat}</div>
               <ul className="text-[12px] text-[#8899cc] leading-[1.8]" style={{ fontFamily: 'var(--font-inter)' }}>
                 {col.items.map((item, idxi) => (
                   <li key={idxi}>{item}</li>
                 ))}
               </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
