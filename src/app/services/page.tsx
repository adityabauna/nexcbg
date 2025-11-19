'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { useState } from 'react';

export default function ServicesPage() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const turnkeySteps = [
    'Feedstock survey & business case',
    'Design, approvals, and financial closure',
    'EPC execution with equipment sourcing',
    'Dry & wet commissioning with QA',
    'Operations biology and franchise onboarding',
  ];

  const services = [
    {
      title: 'Feedstock & Aggregation',
      desc: 'Cluster-level biomass audits, farmer onboarding, and logistics planning to secure consistent organic input.',
      icon: '🌾',
      features: ['Residue Mapping', 'MoUs with FPOs', 'Logistics Routing', 'Moisture Management']
    },
    {
      title: 'Engineering & Permitting',
      desc: 'Detailed engineering, DPRs, and regulatory filings to keep CBG plants approval-ready.',
      icon: '📐',
      features: ['Process Design', 'Civil & MEP', 'Statutory Clearances', 'Financial Models']
    },
    {
      title: 'Process Biology & QA',
      desc: 'Lab-backed inoculum, digester health checks, and gas quality benchmarking for peak yields.',
      icon: '🧪',
      features: ['Substrate Testing', 'Microbial Cultures', 'Gas Analysis', 'Performance Audits']
    },
    {
      title: 'Procurement & Construction',
      desc: 'Centralized sourcing plus on-site construction management aligned to Nexgen specifications.',
      icon: '🏗️',
      features: ['OEM Partnerships', 'Supply Chain Tracking', 'Site Execution', 'HSE Compliance']
    },
    {
      title: 'Commissioning & Training',
      desc: 'Structured SAT/FAT, SOP documentation, and crew training to hand over ready-to-run assets.',
      icon: '⚙️',
      features: ['Dry/Wet Runs', 'O&M Manuals', 'Control Room Setup', 'Skill Development']
    },
    {
      title: 'Distribution Logistics',
      desc: 'Mother-daughter cascades, trucking, and dispatch management for urban and industrial demand.',
      icon: '🚚',
      features: ['Route Optimization', 'Cylinder Banks', 'Fleet Contracts', 'Inventory Visibility']
    },
    {
      title: 'Branding & Demand',
      desc: 'Marketing playbooks, digital campaigns, and local activations for Bio-CNG adoption.',
      icon: '📢',
      features: ['Brand Assets', 'Retail Promotions', 'Digital Presence', 'Lead Funnels']
    },
    {
      title: 'Retail Operations Support',
      desc: 'DODO-model guidance, CRM systems, and uptime monitoring for every Nexgen Bio-CNG pump.',
      icon: '🛠️',
      features: ['Retail SOPs', 'Staff Training', 'Payment Systems', 'Service SLAs']
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen w-full">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-green-100 border-2 border-gray-400 py-16 lg:py-24 text-center w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-800">CBG Bio-Gas Services</h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Turnkey solutions covering every link in the Compressed Biogas value chain
          </p>
        </div>
      </section>

      {/* Turn-key Approach */}
      <section className="relative border-2 border-gray-400 py-16 lg:py-20 w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/CBG-Plant.jpg')" }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-emerald-900/90 via-emerald-700/70 to-white/20" />
        <div className="relative container mx-auto px-4 lg:px-8 flex flex-col lg:flex-row gap-10 items-stretch">
          <div className="text-white lg:w-1/2 space-y-6">
            <p className="uppercase tracking-[0.3em] text-sm text-emerald-200">Nexgen Energia Advantage</p>
            <h2 className="text-4xl font-bold">Turn-key Approach</h2>
            <p className="text-lg text-emerald-100">
              Customers receive every service from a single source. We simplify the CBG plant journey
              from ideation to operations with transparent processes and expert teams.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-emerald-700 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-emerald-50 transition-colors duration-300 w-fit"
            >
              More Details
            </Link>
          </div>
          <div className="bg-white/85 text-gray-900 rounded-3xl shadow-2xl p-8 lg:w-1/2 backdrop-blur">
            <ul className="space-y-5">
              {turnkeySteps.map((step, idx) => (
                <li key={step} className="flex gap-4 items-start">
                  <span className="text-3xl font-extrabold text-emerald-500">{idx + 1}.</span>
                  <span className="text-lg font-medium leading-snug">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredService(idx)}
                onMouseLeave={() => setHoveredService(null)}
                className={`border-2 border-gray-400 p-6 rounded-lg transition-all duration-300 cursor-pointer ${
                  hoveredService === idx
                    ? 'bg-green-50 border-green-500 transform scale-105 shadow-xl'
                    : 'bg-white hover:shadow-lg hover:border-green-300'
                }`}
              >
                <div className="text-5xl mb-4 text-center">{service.icon}</div>
                <h3 className="text-lg font-bold mb-3 text-gray-800 text-center">{service.title}</h3>
                <p className="text-sm text-gray-600 mb-4 text-center">{service.desc}</p>
                <div className="border-t border-gray-300 pt-4">
                  <div className="text-xs font-semibold mb-2 text-gray-700">Key Features:</div>
                  <ul className="space-y-1">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="text-xs text-gray-600 flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="bg-white border-2 border-gray-400 py-16 w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Service Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'CBG Plant Delivery',
                desc: 'Design-to-commissioning ownership for 25–100 TPD CBG facilities with assured gas specs.',
                services: ['DPR & Approvals', 'EPC & QA', 'Commissioning', 'O&M Transition']
              },
              {
                title: 'Bio-CNG Retail Enablement',
                desc: 'DODO model support for Nexgen-branded pumps, daughter stations, and cascade distribution.',
                services: ['Retail Layout', 'Licensing', 'Brand Toolkits', 'CRM & Billing']
              },
              {
                title: 'Waste Collection Alliances',
                desc: 'Village-level biomass aggregation programs matched with digital tracking and incentives.',
                services: ['Feedstock Incentives', 'Farmer Programs', 'Transport Planning', 'Sustainability Audits']
              }
            ].map((category, idx) => (
              <div
                key={idx}
                className="bg-gray-50 border-2 border-gray-300 p-6 rounded-lg hover:border-green-500 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-3 text-gray-800">{category.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{category.desc}</p>
                <ul className="space-y-2">
                  {category.services.map((service, sIdx) => (
                    <li key={sIdx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-green-600 mr-2">→</span>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-16 w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Our Service Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { step: '1', title: 'Feedstock Audit', desc: 'Identify agri/MSW streams & logistics' },
              { step: '2', title: 'DPR & Financing', desc: 'Techno-commercial modeling & approvals' },
              { step: '3', title: 'EPC Execution', desc: 'Civil, mechanical, and utilities build-out' },
              { step: '4', title: 'Commissioning & QA', desc: 'Dry/wet runs plus gas quality validation' },
              { step: '5', title: 'Retail & Logistics', desc: 'Pump onboarding and cascade dispatch' }
            ].map((process, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-gray-400 p-4 rounded-lg text-center hover:border-green-500 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-3">
                  {process.step}
                </div>
                <h4 className="font-bold mb-2 text-gray-800">{process.title}</h4>
                <p className="text-xs text-gray-600">{process.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-50 border-2 border-gray-400 py-16 text-center w-full">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Ready to Launch a CBG Project?</h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Share your land, feedstock belt, or retail ambition. The Nexgen team will map out an end-to-end Bio-CNG plan tailored to your region.
          </p>
          <a
            href="/contact"
            className="border-2 border-green-600 px-8 py-3 text-sm rounded bg-white hover:bg-green-600 hover:text-white transition-all duration-300 cursor-pointer transform hover:scale-110 shadow-md hover:shadow-xl font-semibold inline-block"
          >
            Contact Us
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

