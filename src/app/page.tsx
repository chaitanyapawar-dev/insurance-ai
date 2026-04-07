import Link from "next/link";
import Tag from "@/components/Tag";
import StatCard from "@/components/StatCard";

export default function Home() {
  return (
    <div className="flex flex-col bg-[#0b0d14] w-full items-center">
      {/* SECTION A — HERO */}
      <section className="relative w-full border-b border-[#2a3154] flex flex-col items-center">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(79,110,247,0.08) 0%, transparent 70%), #0b0d14" }} />
        <div className="absolute inset-0 pointer-events-none opacity-40 mx-auto" style={{ backgroundImage: "radial-gradient(#2a3154 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        
        <div className="max-w-3xl mx-auto px-6 pt-32 pb-20 relative z-10 w-full flex flex-col items-center">
          <div className="flex gap-2 justify-center mb-6">
            <Tag variant="green"><span className="w-[6px] h-[6px] rounded-full bg-[#22d97a] block" style={{ animation: "pulse 2s infinite" }}></span>IRDAI-Compliant</Tag>
            <Tag variant="blue"><span className="w-[6px] h-[6px] rounded-full bg-[#4f6ef7] block" style={{ animation: "pulse 2s infinite" }}></span>Gemini 1.5 Flash Powered</Tag>
          </div>

          <h1 className="text-[40px] md:text-[64px] font-extrabold text-[#f0f4ff] text-center leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: 'var(--font-syne)' }}>
            India processes 3.2 crore<br />
            insurance claims a year.<br />
            We make every one <span className="text-[#4f6ef7]">count.</span>
          </h1>

          <p className="text-[18px] text-[#8899cc] text-center max-w-[560px] mx-auto mt-6 leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
            SurakshaBima is the AI claims adjudication layer built for regional insurers, microinsurance providers, and crop insurance companies in Tier 2 and Tier 3 India — where 80% of the country has no insurance agent.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10 w-full sm:w-auto">
            <Link
              href="/request-demo"
              className="bg-[#4f6ef7] hover:bg-[#3a5ce0] text-white text-[16px] font-semibold px-6 py-3 rounded-xl transition-all hover:scale-[1.02] shadow-[0_0_24px_rgba(79,110,247,0.3)] text-center flex items-center justify-center"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Request a Demo →
            </Link>
            <Link
              href="/how-it-works"
              className="bg-transparent border border-[#3a4470] hover:border-[#4f6ef7] text-[#7c9dff] hover:text-[#4f6ef7] text-[16px] font-semibold px-6 py-3 rounded-xl transition-all text-center flex items-center justify-center"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              See the Pipeline →
            </Link>
          </div>

          <div className="mt-16 bg-[#111420] border border-[#2a3154] rounded-2xl p-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#2a3154] w-full text-center">
             <div className="px-4 py-4 sm:py-0">
               <div className="text-[40px] font-bold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-dm-mono)' }}>
                 <StatCard value={3.2} decimals={1} suffix=" Cr+" />
               </div>
               <div className="text-[13px] text-[#6b7aaa] mt-1" style={{ fontFamily: 'var(--font-inter)' }}>Claims filed in India annually</div>
             </div>
             <div className="px-4 py-4 sm:py-0">
               <div className="text-[40px] font-bold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-dm-mono)' }}>
                 <StatCard value={7} suffix=" Days" />
               </div>
               <div className="text-[13px] text-[#6b7aaa] mt-1" style={{ fontFamily: 'var(--font-inter)' }}>IRDAI mandatory settlement window</div>
             </div>
             <div className="px-4 py-4 sm:py-0">
               <div className="text-[40px] font-bold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-dm-mono)' }}>
                 <div className="flex justify-center items-center">
                    <span className="text-[20px] text-[#8899cc] mr-1">₹</span>
                    <span>20–50</span>
                 </div>
               </div>
               <div className="text-[13px] text-[#6b7aaa] mt-1" style={{ fontFamily: 'var(--font-inter)' }}>Per-claim SaaS pricing</div>
             </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 justify-center">
            <span className="text-[10px] text-[#4a5580] uppercase" style={{ fontFamily: 'var(--font-dm-mono)' }}>BUILT FOR →</span>
            <Tag variant="blue">Regional Insurers</Tag>
            <Tag variant="blue">Microinsurance</Tag>
            <Tag variant="blue">Crop Insurance</Tag>
            <Tag variant="blue">TPA Firms</Tag>
          </div>
        </div>
      </section>

      {/* SECTION B — THE PROBLEM */}
      <section className="bg-[#0b0d14] py-28 max-w-6xl mx-auto px-6 w-full">
        <div className="text-[10px] text-[#7c9dff] uppercase tracking-widest" style={{ fontFamily: 'var(--font-dm-mono)' }}>
          THE GAP
        </div>
        <h2 className="text-[40px] font-bold text-[#f0f4ff] max-w-lg leading-tight mt-1" style={{ fontFamily: 'var(--font-syne)' }}>
          The infrastructure for claims doesn&apos;t exist where the people are.
        </h2>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-12 items-start">
            <div className="text-[16px] text-[#8899cc] leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
               <p>
                 Over 92% of insurance agents are concentrated in Tier 1 and Tier 2 cities. Less than 20% of Indian villages have access to any formal insurance channel — despite being home to nearly two-thirds of the population.
               </p>
               <p className="mt-6">
                 When a claim is filed from a semi-urban district, there is no local adjudicator. Documents arrive in Hindi, Marathi, Telugu — mixed with English. Photos are taken on low-resolution phones. Global AI solutions like Tractable and Sprout.ai are built for English-language, high-quality inputs. They don&apos;t solve this.
               </p>
            </div>

            <div className="bg-[#1c2138] border border-[#2a3154] rounded-2xl p-6 shadow-[inset_0_0_40px_rgba(0,0,0,0.3)]">
               <div className="grid grid-cols-3 text-[10px] uppercase tracking-wider mb-4" style={{ fontFamily: 'var(--font-dm-mono)' }}>
                  <div></div>
                  <div className="text-[#6b7aaa]">GLOBAL AI</div>
                  <div className="text-[#f5a623]">INDIA REALITY</div>
               </div>

               <div className="grid grid-cols-3 py-3 border-b border-[#2a3154] text-sm items-center">
                 <div className="text-[#6b7aaa] text-[13px]" style={{ fontFamily: 'var(--font-inter)' }}>Document language</div>
                 <div className="text-[#8899cc] text-[13px]" style={{ fontFamily: 'var(--font-inter)' }}>English only</div>
                 <div className="text-[#f5a623] text-[13px]" style={{ fontFamily: 'var(--font-inter)' }}>Hindi · Marathi · Telugu · Mixed</div>
               </div>
               
               <div className="grid grid-cols-3 py-3 border-b border-[#2a3154] text-sm items-center">
                 <div className="text-[#6b7aaa] text-[13px]" style={{ fontFamily: 'var(--font-inter)' }}>Photo quality</div>
                 <div className="text-[#8899cc] text-[13px]" style={{ fontFamily: 'var(--font-inter)' }}>DSLR / HD</div>
                 <div className="text-[#f5a623] text-[13px]" style={{ fontFamily: 'var(--font-inter)' }}>Low-res smartphone</div>
               </div>

               <div className="grid grid-cols-3 py-3 border-b border-[#2a3154] text-sm items-center">
                 <div className="text-[#6b7aaa] text-[13px]" style={{ fontFamily: 'var(--font-inter)' }}>Adjudicator access</div>
                 <div className="text-[#8899cc] text-[13px]" style={{ fontFamily: 'var(--font-inter)' }}>Metro branches</div>
                 <div className="text-[#f5a623] text-[13px]" style={{ fontFamily: 'var(--font-inter)' }}>No local agent</div>
               </div>

               <div className="mt-6 bg-[#0f3d23] border border-[#1a5e35] rounded-xl p-3 text-center text-[#22d97a] text-[11px] flex gap-2 justify-center items-center" style={{ fontFamily: 'var(--font-dm-mono)' }}>
                 ● SurakshaBima is built for the India column.
               </div>
            </div>
         </div>
      </section>

      {/* SECTION C — IRDAI REGULATORY TAILWIND */}
      <section className="bg-[#111420] border-y border-[#2a3154] py-20 px-6 w-full">
         <div className="max-w-3xl mx-auto text-center">
           <div className="text-[10px] text-[#7c9dff] tracking-widest uppercase" style={{ fontFamily: 'var(--font-dm-mono)' }}>
             THE REGULATORY MANDATE
           </div>
           
           <h2 className="text-[32px] font-bold text-[#f0f4ff] mt-4 leading-snug" style={{ fontFamily: 'var(--font-syne)' }}>
             IRDAI now mandates claim settlement within 7 days. Surveyors must submit reports within 15 days. &lsquo;Cashless Everywhere&rsquo; is replacing the reimbursement model.
           </h2>

           <p className="text-[16px] text-[#8899cc] mt-6 leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
             You&apos;re not pitching a nice-to-have. You&apos;re pitching <strong className="text-white font-medium">compliance infrastructure.</strong>
           </p>

           <div className="flex flex-wrap gap-2 justify-center mt-8">
             <Tag variant="amber">IRDAI FY 2024–25 Mandate</Tag>
             <Tag variant="blue">Cashless Everywhere Initiative</Tag>
           </div>
         </div>
      </section>

      {/* SECTION D — PIPELINE TEASER */}
      <section className="py-28 max-w-6xl mx-auto px-6 w-full">
         <div className="text-[10px] text-[#7c9dff] uppercase" style={{ fontFamily: 'var(--font-dm-mono)' }}>THE PIPELINE</div>
         <h2 className="text-[40px] font-bold text-[#f0f4ff] mt-2" style={{ fontFamily: 'var(--font-syne)' }}>
           5 layers. Fully automated. IRDAI-compliant.
         </h2>

         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mt-12 mb-8">
           {[
             { id: "L1", title: "Document Ingestion & OCR", desc: "Multilingual OCR. Hindi, Marathi, Telugu, English.", tag: "Multilingual", tagType: "teal", color: "#00d4b4" },
             { id: "L2", title: "AI Extraction & Vision", desc: "Gemini Vision damage analysis. Low-res image handling.", tag: "Multilingual", tagType: "teal", color: "#00d4b4" },
             { id: "L3", title: "Fraud Detection", desc: "8-module fraud scoring engine. 0–100 risk score.", tag: "Risk Scoring", tagType: "red", color: "#f04848" },
             { id: "L4", title: "AI Decision & Payout", desc: "Full adjudication. IDV depreciation. IRDAI compliance.", tag: "Core Decision", tagType: "blue", color: "#4f6ef7" },
             { id: "L5", title: "Settlement & Notification", desc: "NEFT/IMPS via Razorpay. PDF certificate. SMS/Email.", tag: "Output", tagType: "green", color: "#22d97a" }
           ].map((card) => (
             <Link key={card.id} href="/how-it-works" className="bg-[#1c2138] border border-[#2a3154] rounded-xl p-5 hover:border-[#3a4470] hover:bg-[#222844] hover:-translate-y-1 transition-all cursor-pointer flex flex-col border-l-4 group" style={{ borderLeftColor: card.color }}>
               <div className="text-[20px] font-bold" style={{ color: card.color, fontFamily: 'var(--font-dm-mono)' }}>{card.id}</div>
               <div className="text-[13px] font-semibold text-[#f0f4ff] mt-3 mb-2" style={{ fontFamily: 'var(--font-syne)' }}>{card.title}</div>
               <div className="text-[11px] text-[#6b7aaa] flex-1 leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>{card.desc}</div>
               <div className="mt-4"><Tag variant={card.tagType as any}>{card.tag}</Tag></div>
             </Link>
           ))}
         </div>

         <div className="text-center">
            <Link href="/how-it-works" className="text-[14px] text-[#7c9dff] hover:text-[#4f6ef7] underline underline-offset-4 transition-colors" style={{ fontFamily: 'var(--font-inter)' }}>
               See full technical pipeline →
            </Link>
         </div>
      </section>

      {/* SECTION E — MARKET STATS */}
      <section className="bg-[#0b0d14] py-24 max-w-6xl mx-auto px-6 w-full border-t border-[#2a3154]">
         <div className="text-[10px] text-[#7c9dff] uppercase" style={{ fontFamily: 'var(--font-dm-mono)' }}>MARKET CONTEXT</div>
         <h2 className="text-[40px] font-bold text-[#f0f4ff] mt-2 max-w-xl" style={{ fontFamily: 'var(--font-syne)' }}>
           The market is already there. The infrastructure wasn&apos;t.
         </h2>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 mb-12">
            {[
              { val: 41.84, pref: "", suff: " Cr", label: "Policies issued in FY 2024–25", dec: 2 },
              { val: 8.36, pref: "₹", suff: "L Cr", label: "Claims paid in FY 2024–25", dec: 2 },
              { val: 3.7, pref: "", suff: "%", label: "India's penetration vs 7% global avg", dec: 1 },
              { val: 8.7, pref: "", suff: "%", label: "General insurance growth FY26", dec: 1 },
            ].map((s, i) => (
              <div key={i} className="bg-[#1c2138] border border-[#2a3154] rounded-xl p-6">
                 <div className="text-[32px] font-bold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-dm-mono)' }}>
                    {s.pref}
                    <StatCard value={s.val} decimals={s.dec} />
                    {s.suff}
                 </div>
                 <div className="text-[12px] text-[#6b7aaa] mt-2" style={{ fontFamily: 'var(--font-inter)' }}>{s.label}</div>
              </div>
            ))}
         </div>

         <p className="text-[16px] text-[#8899cc] max-w-2xl" style={{ fontFamily: 'var(--font-inter)' }}>
           The adjudicator workforce cannot scale proportionally with this growth. AI-assisted claims processing isn&apos;t futuristic — <strong className="font-semibold text-white">it&apos;s urgent.</strong>
         </p>
      </section>

      {/* SECTION F — FINAL CTA BANNER */}
      <section className="py-24 px-6 max-w-6xl mx-auto w-full">
         <div className="bg-[#111420] border border-[#2a3154] rounded-2xl p-8 md:p-12 border-l-4 shadow-[0_0_60px_rgba(79,110,247,0.06)] grid grid-cols-1 md:grid-cols-2 items-center gap-12" style={{ borderLeftColor: '#4f6ef7' }}>
            <div>
               <h2 className="text-[28px] font-bold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-syne)' }}>
                 Ready to process claims faster than the mandate requires?
               </h2>
               <p className="text-[15px] text-[#8899cc] mt-4" style={{ fontFamily: 'var(--font-inter)' }}>
                 SaaS API. Per-claim pricing. No upfront cost for regional insurers.
               </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
               <Link href="/request-demo" className="bg-[#4f6ef7] text-[16px] font-semibold text-white py-3 px-6 rounded-xl transition-all shadow-[0_0_24px_rgba(79,110,247,0.3)] hover:scale-[1.02] flex items-center justify-center text-center" style={{ fontFamily: 'var(--font-syne)' }}>Request Demo</Link>
               <Link href="/pricing" className="bg-transparent text-[16px] font-semibold border border-[#3a4470] text-[#7c9dff] hover:border-[#4f6ef7] hover:text-[#4f6ef7] py-3 px-6 rounded-xl transition-colors flex items-center justify-center text-center" style={{ fontFamily: 'var(--font-syne)' }}>View Pricing</Link>
            </div>
         </div>
      </section>

    </div>
  );
}
