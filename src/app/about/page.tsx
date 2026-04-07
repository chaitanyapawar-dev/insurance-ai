import Tag from "@/components/Tag";

export default function About() {
  return (
    <div className="bg-[#0b0d14] py-24 px-6 max-w-6xl mx-auto w-full min-h-screen">
      <div className="text-[10px] text-[#7c9dff] uppercase tracking-widest" style={{ fontFamily: 'var(--font-dm-mono)' }}>ABOUT</div>
      <h1 className="text-[52px] font-extrabold text-[#f0f4ff] mt-3 max-w-2xl leading-tight" style={{ fontFamily: 'var(--font-syne)' }}>
        Built for the India that global AI ignored.
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16 items-start">
        <div className="text-[16px] text-[#8899cc] leading-relaxed" style={{ fontFamily: 'var(--font-inter)' }}>
          <p>
            India is the 10th largest insurance market globally, but penetration sits at just 3.7% of GDP — less than half the global average of 7%.
          </p>
          <p className="mt-4">
            The volume of claims is already enormous. The market is growing fast. But the infrastructure to process those claims efficiently — especially outside metro cities — simply doesn&apos;t exist at scale.
          </p>
          <p className="mt-4">
            SurakshaBima is the infrastructure layer that makes IRDAI&apos;s 7-day mandate achievable for every insurer, not just the ones in Mumbai.
          </p>
        </div>

        <div className="bg-[#1c2138] border border-[#2a3154] rounded-2xl p-6">
           <div className="border-b border-[#2a3154] py-4 flex flex-col gap-1">
             <div className="text-[10px] text-[#6b7aaa] uppercase" style={{ fontFamily: 'var(--font-dm-mono)' }}>India&apos;s insurance market ranking</div>
             <div className="text-[20px] font-bold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-dm-mono)' }}>#10 Globally</div>
           </div>
           <div className="border-b border-[#2a3154] py-4 flex flex-col gap-1">
             <div className="text-[10px] text-[#6b7aaa] uppercase" style={{ fontFamily: 'var(--font-dm-mono)' }}>Health claims settled FY 2024–25</div>
             <div className="text-[20px] font-bold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-dm-mono)' }}>32.6 Million</div>
           </div>
           <div className="border-b border-[#2a3154] py-4 flex flex-col gap-1 border-none pb-0">
             <div className="text-[10px] text-[#6b7aaa] uppercase" style={{ fontFamily: 'var(--font-dm-mono)' }}>Life insurance growth 2025–2035</div>
             <div className="text-[20px] font-bold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-dm-mono)' }}>10.5% p.a.</div>
           </div>
        </div>
      </div>

      <div className="mt-16 bg-[#111420] border border-[#2a3154] rounded-2xl p-10 text-center w-full">
         <div className="text-[10px] text-[#7c9dff] tracking-widest uppercase" style={{ fontFamily: 'var(--font-dm-mono)' }}>OUR MISSION</div>
         <h2 className="text-[28px] font-bold text-[#f0f4ff] mt-4 max-w-2xl mx-auto leading-snug" style={{ fontFamily: 'var(--font-syne)' }}>
           &ldquo;Make AI-assisted claims settlement accessible to every licensed insurer in India — not just the top 10.&rdquo;
         </h2>
      </div>

      <div className="mt-20">
         <div className="text-[10px] text-[#7c9dff] uppercase tracking-widest text-center" style={{ fontFamily: 'var(--font-dm-mono)' }}>WHO WE SERVE</div>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            <div className="bg-[#1c2138] border border-[#2a3154] rounded-xl p-6 hover:border-[#3a4470] transition flex flex-col items-center text-center">
               <div className="text-3xl">🏢</div>
               <Tag variant="blue" className="mt-4 mb-3">300+ Regional Insurers</Tag>
               <div className="text-[15px] font-semibold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-syne)' }}>Small insurers who can&apos;t afford adjudicator teams</div>
            </div>
            
            <div className="bg-[#1c2138] border border-[#2a3154] rounded-xl p-6 hover:border-[#3a4470] transition flex flex-col items-center text-center">
               <div className="text-3xl">🌾</div>
               <Tag variant="teal" className="mt-4 mb-3">Microinsurance Providers</Tag>
               <div className="text-[15px] font-semibold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-syne)' }}>High claim volume, minimal processing infrastructure</div>
            </div>

            <div className="bg-[#1c2138] border border-[#2a3154] rounded-xl p-6 hover:border-[#3a4470] transition flex flex-col items-center text-center">
               <div className="text-3xl">🌱</div>
               <Tag variant="amber" className="mt-4 mb-3">Crop Insurance Companies</Tag>
               <div className="text-[15px] font-semibold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-syne)' }}>Regional language docs, rural claimants</div>
            </div>

            <div className="bg-[#1c2138] border border-[#2a3154] rounded-xl p-6 hover:border-[#3a4470] transition flex flex-col items-center text-center">
               <div className="text-3xl">🤝</div>
               <Tag variant="green" className="mt-4 mb-3">Third Party Administrators</Tag>
               <div className="text-[15px] font-semibold text-[#f0f4ff]" style={{ fontFamily: 'var(--font-syne)' }}>TPAs handling health and motor claims at scale</div>
            </div>
         </div>
      </div>
    </div>
  );
}
