import React from 'react';
import { RevealText } from '../animations/RevealText';

interface DocumentaryInterludeProps {
  statement: string;
}

export const DocumentaryInterlude: React.FC<DocumentaryInterludeProps> = ({ statement }) => (
  <div className="w-full bg-[#0B0B0B] px-6 py-16 sm:py-24 flex items-center justify-center border-y border-[#F5F1EA]/[0.05]">
    <RevealText>
      <p className="font-editorial italic text-center text-xl sm:text-2xl md:text-3xl text-[#A7A29A] max-w-2xl leading-relaxed">
        “{statement}”
      </p>
    </RevealText>
  </div>
);
