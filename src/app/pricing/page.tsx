import PricingCard from "@/components/PricingCard";

export default function Pricing() {
  return (
    <div className="bg-[#0b0d14] py-24 px-6 max-w-6xl mx-auto min-h-screen">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="text-[10px] text-[#7c9dff] uppercase tracking-widest mb-3" style={{ fontFamily: 'var(--font-dm-mono)' }}>PRICING</div>
        <h1 className="text-[52px] font-extrabold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-syne)' }}>
          Per-claim. No subscriptions.
        </h1>
        <p className="text-[17px] text-[#8899cc] mt-4 max-w-2xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
          Designed for regional insurers who can&apos;t afford adjudicator teams.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <PricingCard
          tier="STARTER"
          tagColor="teal"
          tagText="For pilots"
          price="₹50"
          volume="Up to 500 claims/month"
          ctaText="Start Pilot"
          features={[
            { name: "Document OCR (Hindi, Marathi, Telugu, English)", included: true },
            { name: "Gemini AI extraction", included: true },
            { name: "Fraud score output", included: true },
            { name: "Basic dashboard access", included: true },
            { name: "Human escalation routing", included: false },
            { name: "Razorpay settlement integration", included: false },
            { name: "Custom policy rules", included: false },
          ]}
        />

        <PricingCard
          tier="GROWTH"
          tagColor="blue"
          tagText="Most Popular"
          price="₹35"
          volume="500–10,000 claims/month"
          popular={true}
          ctaText="Request Demo"
          ctaAction="/request-demo"
          features={[
            { name: "Everything in Starter", included: true },
            { name: "Human escalation routing", included: true },
            { name: "Razorpay NEFT/IMPS integration", included: true },
            { name: "Settlement certificate PDF generation", included: true },
            { name: "Email + SMS notifications", included: true },
            { name: "Analytics dashboard", included: true },
            { name: "Custom policy rule engine", included: false },
          ]}
        />

        <PricingCard
          tier="ENTERPRISE"
          tagColor="amber"
          tagText="Custom"
          price="₹20"
          volume="10,000+ claims/month"
          ctaText="Contact Us"
          ctaAction="/request-demo"
          features={[
            { name: "Everything in Growth", included: true },
            { name: "Custom policy rule engine", included: true },
            { name: "On-premise deployment option", included: true },
            { name: "Dedicated support & SLA", included: true },
            { name: "Regulatory compliance reports", included: true },
            { name: "API white-labeling", included: true },
          ]}
        />
      </div>

      {/* Unit Economics Section */}
      <div className="mt-16 bg-[#111420] border-l-4 border-l-[#22d97a] border-t border-r border-b border-[#2a3154] rounded-2xl p-8 max-w-6xl mx-auto w-full">
         <div className="text-[10px] text-[#22d97a] tracking-widest uppercase" style={{ fontFamily: 'var(--font-dm-mono)' }}>UNIT ECONOMICS</div>
         <p className="text-[16px] text-[#8899cc] mt-4 leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
           India settled 3.2 crore health claims in FY 2024–25. At 1% market capture, that&apos;s 3.2 lakh claims/year. At ₹35/claim — ₹1.12 Cr annual revenue from a single insurer segment.
         </p>
      </div>
    </div>
  );
}
