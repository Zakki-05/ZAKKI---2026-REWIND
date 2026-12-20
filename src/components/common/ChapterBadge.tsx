import React from 'react';

interface ChapterBadgeProps {
  chapter: string;
  title: string;
}

export const ChapterBadge: React.FC<ChapterBadgeProps> = ({ chapter, title }) => (
  <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-[#A7A29A]">
    <span className="h-px w-6 bg-[#C6A77B]" />
    <span className="text-[#C6A77B] font-medium">{chapter}</span>
    <span className="text-[#A7A29A]/40">·</span>
    <span>{title}</span>
  </div>
);
