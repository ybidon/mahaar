import Link from "next/link";
import Image from "next/image";
import BitcoinHoldersTable from '@/components/BitcoinHoldersTable';
import CountriesTable from '@/components/CountriesTable';

export default function Home() {
  return (
    <div className="bg-gray-100">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] bg-black">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/divers.jpg"
            alt="DIFC"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="text-center">
              <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-white tracking-tight">
                Bitcoin Treasury Advisory for GCC Institutions
              </h1>
              <p className="text-lg md:text-2xl mb-6 md:mb-8 text-white/90">
                Strategic Bitcoin allocation advisory for sovereign wealth funds, family offices, and corporates.
              </p>
              <Link
                href="/contact"
                className="bg-white text-[#0f1240] px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-base md:text-lg"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12 !text-gray-900">What We Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 !text-gray-900">Treasury Strategy</h3>
              <p className="!text-gray-600">
                A Bitcoin allocation framework designed around your treasury objectives, risk tolerance, and regulatory environment.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 !text-gray-900">Execution & Market Access</h3>
              <p className="!text-gray-600">
                Access to vetted brokers, OTC desks, and liquidity providers for efficient execution at institutional scale, with minimal market impact.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 !text-gray-900">Risk Management</h3>
              <p className="!text-gray-600">
                Tailored risk frameworks covering volatility exposure, portfolio correlation, drawdown scenarios, rebalancing triggers, and counterparty risk monitoring.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 !text-gray-900">Custody Solutions</h3>
              <p className="!text-gray-600">
                Guidance through the custody landscape to evaluate and select secure storage solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mb-6 md:mb-8 px-4 text-center">
        <h2 className="text-xl md:text-2xl font-bold !text-gray-900">Top Bitcoin Holders Amongst Public Companies</h2>
        <p className="text-sm !text-gray-500 mt-1">As of 12/2025</p>
      </div>
      <BitcoinHoldersTable />
      
      <div className="mt-12 md:mt-16 mb-6 md:mb-8 px-4 text-center">
        <h2 className="text-xl md:text-2xl font-bold !text-gray-900">Top Bitcoin Holders Amongst Countries</h2>
        <p className="text-sm !text-gray-500 mt-1">As of 12/2025</p>
      </div>
      <CountriesTable />

      <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12 px-4 mt-16 md:mt-24">
        <Link href="/about" className="group">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
            <h2 className="text-lg md:text-xl font-semibold mb-2">About Us</h2>
            <p className="!text-gray-600">Learn about our mission and values</p>
          </div>
        </Link>
        <Link href="/research" className="group">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
            <h2 className="text-lg md:text-xl font-semibold mb-2">Research</h2>
            <p className="!text-gray-600">Explore our latest insights and analysis</p>
          </div>
        </Link>
        <Link href="/contact" className="group">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
            <h2 className="text-lg md:text-xl font-semibold mb-2">Contact</h2>
            <p className="!text-gray-600">Get in touch with our team</p>
          </div>
        </Link>
      </div>

      {/* CTA Section */}
      <section className="bg-[#0a0b1e]/90 backdrop-blur-md p-8 md:p-12 text-center mt-12 md:mt-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Ready to Transform Your Treasury?
        </h2>
        <p className="text-lg md:text-xl text-white mb-6 md:mb-8">
          Join leading companies in the Bitcoin revolution
        </p>
        <Link
          href="/contact"
          className="inline-block bg-white text-[#0f1240] px-5 md:px-7 py-2.5 md:py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-base md:text-lg w-auto"
        >
          Contact Us
        </Link>
      </section>

      {/* Add space for footer navbar */}
      <div className="h-16 md:block hidden"></div>
    </div>
  );
}
