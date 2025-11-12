import React, { useState } from 'react';
import { TypeIcon } from './IconComponents';

interface ProcessInputProps {
  selectedValue: string;
  options: string[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onSubmit: () => void;
  onIdentifyByText: (text: string) => void;
  isLoading: boolean;
  isIdentifying: boolean;
}

export const ProcessInput: React.FC<ProcessInputProps> = ({ 
    selectedValue, options, onChange, onSubmit, 
    onIdentifyByText,
    isLoading, isIdentifying 
}) => {
  const [textInput, setTextInput] = useState('');

  const handleTextIdentify = () => {
    if (textInput.trim()) {
      onIdentifyByText(textInput.trim());
    }
  };
  
  const isSubmitDisabled = isLoading || isIdentifying || !selectedValue;

  return (
    <div className="space-y-8">
      <div>
        <label htmlFor="process-select" className="block text-xl font-bold text-slate-800 mb-3">
          분석할 공정 선택
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="relative pdf-hide">
              <select
                id="process-select"
                value={selectedValue}
                onChange={onChange}
                className="appearance-none w-full bg-slate-50 p-4 border-2 border-slate-200 rounded-xl text-slate-800 text-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-300"
                disabled={isLoading || isIdentifying}
              >
                <option value="" disabled>-- 44개 공정 중 선택해주세요 --</option>
                {options.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                <svg className="fill-current h-6 w-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </div>
            </div>
            <div className="pdf-show p-4 bg-slate-100 rounded-lg">
                <p className="text-slate-800 text-lg">{selectedValue || '선택되지 않음'}</p>
            </div>
          </div>
          <div className="pdf-hide">
            <textarea
              id="text-input"
              rows={1}
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              className="w-full p-3 text-base text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
              placeholder="작업 내용으로 공정 찾기 (AI)"
              aria-label="작업 내용으로 공정 찾기 (AI)"
              disabled={isLoading || isIdentifying}
            />
            <button 
                onClick={handleTextIdentify} 
                disabled={isLoading || isIdentifying || !textInput.trim()} 
                className="mt-2 w-full px-4 py-2 bg-slate-600 text-white font-semibold rounded-lg shadow-sm hover:bg-slate-700 disabled:bg-slate-400 flex items-center justify-center gap-2 transition-all duration-200 transform hover:scale-105"
            >
              <TypeIcon className="w-5 h-5" /> AI로 찾기
            </button>
          </div>
        </div>
      </div>
      
      <div className="pt-6 border-t border-slate-200 pdf-hide">
         <button
          onClick={onSubmit}
          disabled={isSubmitDisabled}
          className="w-full px-6 py-4 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl disabled:from-slate-400 disabled:to-slate-400 disabled:shadow-md disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center gap-2"
        >
          {isIdentifying ? 'AI가 공정 식별 중...' : isLoading ? 'AI 분석 중...' : '분석 시작'}
        </button>
      </div>
    </div>
  );
};