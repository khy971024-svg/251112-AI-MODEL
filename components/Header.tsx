
import React from 'react';
import { SafetyIcon } from './IconComponents';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-center">
        <SafetyIcon className="w-10 h-10 text-sky-600 mr-4" />
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
          AI 공정 유해위험 분석기
        </h1>
      </div>
    </header>
  );
};
