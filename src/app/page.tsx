import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { ScrollSection } from '@/components/ui/ScrollSection';
import { pageContent } from '@/data/content';
import { Code2, Cpu, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection 
        headline={pageContent.hero.headline}
        subheadline={pageContent.hero.subheadline}
      />
      
      <ScrollSection
        id="quem-somos"
        title="Quem somos"
        content={pageContent.sections.whoWeAre}
        icon={<Code2 className="w-8 h-8" />}
      />
      
      <ScrollSection
        id="como-funciona"
        title="Como funciona"
        items={pageContent.sections.howItWorks}
        icon={<Cpu className="w-8 h-8" />}
      />
      
      <ScrollSection
        id="vantagens"
        title="Vantagens"
        items={pageContent.sections.advantages}
        icon={<ShieldCheck className="w-8 h-8" />}
      />
    </div>
  );
}
