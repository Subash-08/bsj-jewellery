import React from 'react';
import { ShieldCheck, Truck, CreditCard, RotateCcw } from 'lucide-react';
import { Section } from '@/components/layout/Section';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Product Details',
    description: 'Check listed material, purity, size and weight.'
  },
  {
    icon: Truck,
    title: 'Delivery Options',
    description: 'Available charges and estimates are shown at checkout.'
  },
  {
    icon: CreditCard,
    title: 'Secure Payment',
    description: 'Encrypted and safe checkout process.'
  },
  {
    icon: RotateCcw,
    title: 'Returns & Support',
    description: 'Review the Return and Refund Policy before ordering.'
  }
];

export default function WhyChooseUs() {
  return (
    <Section className="bg-[#FAF8F5]">
      <div className="flex justify-center items-center gap-3 md:gap-4 mb-12">
        <span className="text-[#230532] text-[23px] leading-none">✦</span>
        <h2 className="text-[#230532] text-[36px] font-playfair font-bold mt-[-1px]">Why Choose Us</h2>
        <span className="text-[#230532] text-[23px] leading-none">✦</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {FEATURES.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm border border-stone-100 group-hover:border-amber-200 transition-colors">
                <Icon className="w-8 h-8 text-stone-800 stroke-[1.2] group-hover:text-amber-600 transition-colors" />
              </div>
              <h3 className="text-lg font-serif text-stone-900 mb-2">{feature.title}</h3>
              <p className="text-sm font-sans text-stone-600 leading-relaxed max-w-xs">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
