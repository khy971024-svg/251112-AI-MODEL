
import React from 'react';
import { SpeakerIcon } from './IconComponents';

interface RegulationModalProps {
  title: string;
  content: string;
  reason?: string;
  translatedTitle?: string;
  translatedContent?: string;
  translatedReason?: string;
  onClose: () => void;
  onSpeak: (text: string) => void;
  lang: string;
}

export const RegulationModal: React.FC<RegulationModalProps> = ({
  title, content, reason,
  translatedTitle, translatedContent, translatedReason,
  onClose, onSpeak, lang
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fadeInUp" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="regulation-title">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <header className="flex items-center justify-between p-5 border-b border-slate-200 sticky top-0 bg-white rounded-t-2xl">
          <div className="flex-1">
            <h2 id="regulation-title" className="text-2xl font-bold text-slate-800">{title}</h2>
            {lang !== 'ko-KR' && translatedTitle && (
              <div className="flex items-center mt-1">
                <p className="text-xl text-sky-700 italic">{translatedTitle}</p>
                <button onClick={() => onSpeak(translatedTitle)} className="ml-2 text-sky-500 hover:text-sky-700 transition-colors" aria-label="Speak translated title">
                  <SpeakerIcon className="w-6 h-6" />
                </button>
              </div>
            )}
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800 transition-colors text-3xl font-light leading-none" aria-label="Close modal">
            &times;
          </button>
        </header>
        <div className="p-6 overflow-y-auto space-y-6">
          {reason && (
            <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400">
              <p className="font-semibold text-yellow-800">AI 추천 사유:</p>
              <p className="text-yellow-700 mt-1">{reason}</p>
              {lang !== 'ko-KR' && translatedReason && (
                <div className="flex items-center mt-2 pt-2 border-t border-yellow-200">
                  <p className="text-sky-700 italic">{translatedReason}</p>
                  <button onClick={() => onSpeak(translatedReason)} className="ml-2 text-sky-500 hover:text-sky-700 transition-colors" aria-label="Speak translated reason">
                    <SpeakerIcon className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}
          <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-lg">
            {content}
          </div>
          {lang !== 'ko-KR' && translatedContent && (
            <div className="mt-4 pt-4 border-t border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 mb-2">번역된 내용</h3>
              <div className="flex items-start">
                  <div className="whitespace-pre-wrap text-sky-800 italic flex-1">{translatedContent}</div>
                  <button onClick={() => onSpeak(translatedContent)} className="ml-2 text-sky-500 hover:text-sky-700 transition-colors" aria-label="Speak translated content">
                    <SpeakerIcon className="w-6 h-6" />
                  </button>
              </div>
            </div>
          )}
        </div>
        <footer className="p-4 bg-slate-50 border-t border-slate-200 text-right rounded-b-2xl">
           <button 
             onClick={onClose} 
             className="px-6 py-2 bg-slate-600 text-white font-semibold rounded-lg shadow-sm hover:bg-slate-700 transition-colors"
           >
             닫기
           </button>
        </footer>
      </div>
    </div>
  );
};
