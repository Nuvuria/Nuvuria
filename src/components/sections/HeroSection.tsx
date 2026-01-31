import React from 'react';
import { HeroSectionProps } from '@/types/components';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import { SlideUp, FadeIn } from '@/components/ui/Motion';

export const HeroSection: React.FC<HeroSectionProps> = ({
  headline,
  subheadline
}) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900 to-black z-0" />
      <FadeIn duration={1.5} className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[#0066FF]/20 blur-[120px] rounded-full opacity-50 z-0" >
        <div className="w-full h-full" />
      </FadeIn>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <SlideUp delay={0.2}>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
              {headline}
            </h1>
          </SlideUp>
          <SlideUp delay={0.4}>
            <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              {subheadline}
            </p>
          </SlideUp>
          <SlideUp delay={0.6}>
            <div className="flex justify-center pt-8">
              <Button href="/produtos" size="lg" className="group">
                <span className="mr-2">Ver Produtos</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </SlideUp>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <FadeIn delay={1} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-zinc-600 rounded-full flex justify-center p-1">
            <div className="w-1 h-3 bg-zinc-600 rounded-full" />
          </div>
        </div>
      </FadeIn>
    </section>
  );
};
