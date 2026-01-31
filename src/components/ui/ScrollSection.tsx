import React from 'react';
import { ScrollSectionProps } from '@/types/components';
import { SlideUp } from './Motion';

export const ScrollSection: React.FC<ScrollSectionProps> = ({
  title,
  content,
  items,
  icon,
  id
}) => {
  return (
    <section id={id} className="min-h-[50vh] flex flex-col justify-center py-16 border-t border-zinc-900">
      <div className="container mx-auto px-4 max-w-4xl">
        <SlideUp className="flex flex-col md:flex-row gap-8 items-start">
          {icon && (
            <div className="p-4 rounded-full bg-[#0066FF]/10 text-[#0066FF] shrink-0">
              {icon}
            </div>
          )}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              {title}
            </h2>
            {content && (
              <p className="text-lg text-zinc-400 leading-relaxed">
                {content}
              </p>
            )}
            {items && items.length > 0 && (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {items.map((item, index) => (
                  <li key={index} className="flex items-center space-x-3 text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </SlideUp>
      </div>
    </section>
  );
};
