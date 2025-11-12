import React, { useState, useEffect } from 'react';

const loadingMessages = [
  'AI가 유해위험요인을 도출하고 있습니다...',
  '안전 개선 대책을 생성 중입니다...',
  '관련 법규 및 규정을 검토하고 있습니다...',
  'AI가 추가 관련 법규를 분석하고 있습니다...',
  '유사 사고사례를 분석하여 비교합니다...',
  '최종 보고서를 종합하고 있습니다. 잠시만 기다려주세요.'
];

export const LoadingSpinner: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 2500); // Change message every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-10 text-center space-y-4 animate-fadeInUp">
        <svg className="animate-spin h-16 w-16 text-sky-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <div className="h-12 flex items-center">
            <p className="text-lg font-semibold text-slate-700 transition-opacity duration-500">
                {loadingMessages[messageIndex]}
            </p>
        </div>
        <p className="text-slate-500">결과 생성에 다소 시간이 걸릴 수 있습니다.</p>
    </div>
  );
};
