'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen w-full">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-green-100 border-2 border-gray-400 py-16 lg:py-24 text-center w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-800">About Nexgen Energia CBG</h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            India&apos;s fastest-growing Bio-CNG franchise powering waste-to-wealth ecosystems
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Story</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Nexgen Energia Ltd. leads India&apos;s CBG bio-gas revolution with franchise-first business models
                that empower entrepreneurs to own Bio-CNG pumps and plants with complete turnkey backing.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We focus on converting organic residue into compressed biogas, deploying integrated networks of
                CBG manufacturing hubs, daughter stations, and branded retail outlets spanning Pan-India corridors.
              </p>
              <p className="text-gray-700 leading-relaxed">
                By pairing engineering depth with local farmer partnerships, we help communities monetize waste,
                decarbonize transport fleets, and expand access to reliable clean fuel.
              </p>
            </div>
            <div className="relative h-64 lg:h-96 rounded-2xl overflow-hidden border-2 border-gray-200 shadow-lg">
              <Image
                src="/hero-banner-new.jpg"
                alt="Nexgen Energia facilities"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white border-2 border-gray-400 py-16 w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="p-6 border-2 border-green-200 rounded-lg hover:border-green-500 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4 text-green-700">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                Build the most trusted CBG network in India where every district converts local organics into
                reliable Bio-CNG for mobility, agriculture, and industry.
              </p>
            </div>
            <div className="p-6 border-2 border-green-200 rounded-lg hover:border-green-500 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4 text-green-700">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                Provide turnkey CBG plants and Bio-CNG pump franchises that simplify permitting, engineering,
                offtake, and branding so partners can scale waste-to-wealth ventures faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: 'Sustainability',
                desc: 'Every CBG plant diverts organic waste from burning or landfills and turns it into low-carbon fuel.',
                icon: '🌱'
              },
              {
                title: 'Innovation',
                desc: 'Advanced digestion, bottling, and retail tech keep our Bio-CNG supply chain always-on.',
                icon: '💡'
              },
              {
                title: 'Excellence',
                desc: 'Franchise partners rely on our EPC rigor, compliance playbooks, and 24/7 support.',
                icon: '⭐'
              }
            ].map((value, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-gray-400 p-6 rounded-lg text-center hover:shadow-lg hover:border-green-500 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-green-50 border-2 border-gray-400 py-16 w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Why Choose Nexgen Energia?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Pan-India Network',
              'Proven Track Record',
              'Expert Team',
              'Sustainable Solutions',
              'Franchise Support',
              'Advanced Technology',
              'Environmental Impact',
              'Customer Focus'
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-300 p-4 rounded-lg text-center hover:bg-green-100 hover:border-green-500 transition-all duration-300 cursor-pointer"
              >
                <div className="font-semibold text-gray-800">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 w-full">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Build India&apos;s CBG Bio-Gas Future</h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Partner with Nexgen Energia to launch a Bio-CNG pump or CBG plant with proven feedstock programs,
            EPC support, and national branding.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact"
              className="border-2 border-green-600 px-8 py-3 text-sm rounded bg-white hover:bg-green-600 hover:text-white transition-all duration-300 cursor-pointer transform hover:scale-105 shadow-md hover:shadow-xl font-semibold"
            >
              Get in Touch
            </Link>
            <Link
              href="/products"
              className="border-2 border-green-600 px-8 py-3 text-sm rounded bg-green-600 text-white hover:bg-green-700 transition-all duration-300 cursor-pointer transform hover:scale-105 shadow-md hover:shadow-xl font-semibold"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

