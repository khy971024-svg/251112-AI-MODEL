
import React from 'react';
import { HazardIcon, ImprovementIcon, LawIcon, AccidentIcon } from './IconComponents';

const Feature: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="flex items-start p-4 bg-slate-50 rounded-lg transition-transform transform hover:scale-105 hover:bg-white hover:shadow-md">
    <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-full bg-sky-100 text-sky-600">
      {icon}
    </div>
    <div className="ml-4">
      <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 text-slate-500">{description}</p>
    </div>
  </div>
);

export const Welcome: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto mt-8 p-8 bg-white rounded-2xl shadow-xl shadow-sky-500/10 border border-slate-200 text-center animate-fadeInUp">
      <h2 className="text-3xl font-bold text-slate-800">산업 안전, AI로 시작하세요</h2>
      <p className="mt-3 text-lg text-slate-600 max-w-2xl mx-auto">
        분석하고 싶은 공정을 선택하거나 작업 상황을 설명하고, AI 기반의 종합적인 안전 분석 리포트를 받아보세요.
      </p>
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
        <Feature 
          icon={<HazardIcon />} 
          title="유해위험요인 도출" 
          description="공정별 잠재적 위험 요소를 식별합니다." 
        />
        <Feature 
          icon={<ImprovementIcon />} 
          title="개선대책 제시" 
          description="식별된 위험에 대한 구체적인 해결책을 제안합니다." 
        />
        <Feature 
          icon={<LawIcon />} 
          title="관련법규 확인" 
          description="산업안전보건법 등 관련 규정을 안내합니다." 
        />
        <Feature 
          icon={<AccidentIcon />} 
          title="유사사고사례 분석" 
          description="비슷한 공정에서 발생한 사고 사례를 제공합니다." 
        />
      </div>
    </div>
  );
};
