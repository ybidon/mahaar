import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: 'About - Mahaar',
};

export default function About() {
  return (
    <div className="min-h-screen bg-gray-100 py-20">
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Us</h1>
        </div>
        <div className="space-y-12">
          {/* Full Width Text */}
          <div className="prose max-w-none">
            <p className="text-gray-600 mb-8 leading-relaxed text-left">
              MAHAAR Treasury Solutions is a Middle East-based advisory firm driving Bitcoin adoption in the region. Established in 2025, we help enterprises integrate Bitcoin into their treasury operations securely, compliantly, and efficiently.
            </p>
            <p className="text-gray-600 leading-relaxed text-left">
              Our team brings expertise in Bitcoin, financial strategy, and risk management, with experience in crypto investment firms and family offices. Backed by a strong network across brokers, liquidity providers, and custodians, we provide the insight and infrastructure needed for seamless execution and institutional-grade solutions.
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200"></div>

          {/* Team Section */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
            <div className="flex-shrink-0">
              <Image
                src="/yassine.jpeg"
                alt="Yassine Bourouis"
                width={280}
                height={350}
                className="rounded-lg shadow-lg object-cover"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">Yassine Bourouis</h2>
              <p className="text-[#0f1240] font-semibold mb-4">Strategist</p>
              <p className="text-gray-600 leading-relaxed mb-4 text-left">
                Yassine has over a decade of experience across digital assets and traditional finance. He brings a risk-aware, research-driven approach to every client engagement, shaped by years of navigating crypto markets through full cycles.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6 text-left">
                Yassine holds an MSc in Risk Management & Financial Engineering from Imperial College London and a BSc in Mathematics from McGill University. He is based in Dubai International Financial Centre.
              </p>
              <a
                href="https://www.linkedin.com/in/yassine-bourouis-b4b666141/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#0f1240] hover:text-[#0a0b1e] font-medium transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 