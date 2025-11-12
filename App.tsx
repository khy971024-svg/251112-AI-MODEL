
import React, { useState, useCallback } from 'react';
import html2canvas from 'html2canvas';
import { Header } from './components/Header';
import { ProcessInput } from './components/ProcessInput';
import { ResultsDisplay } from './components/ResultsDisplay';
import { Welcome } from './components/Welcome';
import { LoadingSpinner } from './components/LoadingSpinner';
import { identifyProcess, translateData } from './services/geminiService';
import type { AnalysisResult, TranslatedData } from './types';
import { getSimilarAccidents } from './services/accidentService';
import { staticImageData } from './data/staticImageData';
import { safetyData } from './data/safetyData';
import { flowchartData } from './data/flowchartData';

const processOptions = [
  '기초파일 작업', '굴착작업', '발파작업', '흙막이 지보공 작업', '되메움 작업', 
  '거푸집 작업', '갱폼 작업', '철근 작업', '콘크리트 작업', '철골 작업', 
  '조적, 미장 및 견출 작업', '방수 작업', '석재 및 타일 붙임', '도장 작업', 
  '금속 및 잡철물 작업', '창호 및 유리 작업', '수장 작업', '판넬 등 외부마감 작업', 
  '전기설비 작업', '기계설비 작업', '엘리베이터 설치 작업', '맨홀 및 관 부설 작업', 
  '조경부지작업', '부대토목 작업', '가설도로작업', '지장물 조사 및 이설 작업', 
  '제작장 설치 작업', '슬립폼(슬라이딩폼)작업', '포장 작업', '포설 및 다짐 작업', 
  '수직구 작업', '갱구부 작업', '터널굴착 작업', '터널보강 작업', '터널방수 작업', 
  '터널 배수 작업', '특수터널 작업', '가체절(물막이)작업', '그라우팅 작업', 
  '작업환경', '안전가시설 작업', '가설전기 작업', '양중기 작업', '위험기계기구 작업'
];

const languages: { [key: string]: string } = {
  "en-US": "English (US)", "es-ES": "Spanish (Spain)", "fr-FR": "French (France)",
  "de-DE": "German", "ja-JP": "Japanese", "ko-KR": "Korean", "vi-VN": "Vietnamese",
  "zh-CN": "Chinese (Simplified)", "ru-RU": "Russian", "uz-UZ": "Uzbek",
  "ne-NP": "Nepali", "id-ID": "Indonesian", "th-TH": "Thai",
  "my-MM": "Burmese (Myanmar)", "km-KH": "Khmer (Cambodian)"
};

const App: React.FC = () => {
  const [processName, setProcessName] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<Partial<AnalysisResult> | null>(null);
  const [translatedData, setTranslatedData] = useState<TranslatedData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isIdentifying, setIsIdentifying] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<string>('ko-KR');

  const resetState = () => {
    setError(null);
    setTranslatedData(null);
  };

  const handleJpgExport = async () => {
    const analysisElement = document.getElementById('export-content');
    if (!analysisElement) {
        setError("JPG를 생성할 콘텐츠를 찾을 수 없습니다.");
        return;
    }

    analysisElement.classList.add('pdf-export-enhancement', 'pdf-mode');

    try {
        const canvas = await html2canvas(analysisElement, {
            scale: 3, 
            useCORS: true,
            backgroundColor: '#ffffff',
        });
        
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/jpeg', 1.0);
        link.download = `${processName}_안전분석_보고서.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

    } catch (error) {
        console.error("JPG 생성 오류:", error);
        setError("JPG 생성 중 오류가 발생했습니다.");
    } finally {
        analysisElement.classList.remove('pdf-export-enhancement', 'pdf-mode');
    }
  };

  const handleAnalysis = useCallback(async () => {
    if (!processName.trim()) {
      setError('공정을 선택해주세요.');
      return;
    }
    setAnalysisResult(null);
    resetState();
    setIsLoading(true);

    try {
      // 1. Prepare and display static data immediately.
      const staticProcessAnalysis = safetyData[processName]?.processAnalysis;
      const staticFlowchartSteps = flowchartData[processName];
      
      const analysisData: Partial<AnalysisResult> = {};

      if (staticProcessAnalysis) {
        analysisData.processAnalysis = JSON.parse(JSON.stringify(staticProcessAnalysis)); // Deep copy
      }
      if (staticFlowchartSteps) {
        const images = staticImageData[processName] || [];
        analysisData.flowchart = staticFlowchartSteps.map((step, i) => ({ ...step, imageUrl: images[i] || undefined }));
      }

      setAnalysisResult(analysisData);

      // 2. Fetch supplementary data.
      const similarAccidents = await getSimilarAccidents(processName);
      
      // 3. Merge supplementary data into the final result object.
      const finalAnalysisData: Partial<AnalysisResult> = {
          ...analysisData,
          accidents: similarAccidents
      };
      
      // Update state with the complete data (static + supplementary).
      setAnalysisResult(JSON.parse(JSON.stringify(finalAnalysisData))); 

      // 4. Automatically translate if a foreign language is selected.
      if (language !== 'ko-KR') {
          const { regulationData } = await import('./data/regulationData');
          
          const regulationsToTranslate: { [key: string]: { title: string; content: string } } = {};
          if (finalAnalysisData.processAnalysis) {
              for (const step of finalAnalysisData.processAnalysis) {
                  for (const category of step.categories) {
                      for (const item of category.safetyItems) {
                          if (item.regulationKey) {
                              const keys = item.regulationKey.split('\n').filter(k => k.trim() !== '');
                              for (const key of keys) {
                                  if (regulationData[key] && !regulationsToTranslate[key]) {
                                      regulationsToTranslate[key] = regulationData[key];
                                  }
                              }
                          }
                      }
                  }
              }
          }
          
          const dataForTranslation: Partial<TranslatedData> = {
            processAnalysis: finalAnalysisData.processAnalysis,
            accidents: finalAnalysisData.accidents,
            flowchart: finalAnalysisData.flowchart,
            regulations: regulationsToTranslate,
          };

          const translation = await translateData(dataForTranslation, language);
          setTranslatedData(translation);
      }

    } catch (err: any) {
      setError(err.message || '분석 중 오류가 발생했습니다.');
      setAnalysisResult(null);
    } finally {
      setIsLoading(false);
    }
  }, [processName, language]);

  const handleProcessSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setProcessName(e.target.value);
  };

  const handleIdentifyByText = async (text: string) => {
    setIsIdentifying(true);
    setError(null);
    try {
      const identifiedProcess = await identifyProcess({ text, processList: processOptions });
      setProcessName(identifiedProcess);
    } catch (err: any) {
      setError(err.message || '적합한 공정을 찾지 못했습니다. 직접 선택해주세요.');
    } finally {
      setIsIdentifying(false);
    }
  };

  const handleSpeak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      utterance.rate = 0.9;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } else {
      alert('음성 출력을 지원하지 않는 브라우저입니다.');
    }
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    // 이전 번역이 오래된 데이터로 표시되지 않도록 지웁니다.
    // 사용자는 새 번역을 얻기 위해 '분석'을 다시 클릭해야 합니다.
    setTranslatedData(null);
  };


  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto p-4 md:p-8 flex-grow">
        <div className="bg-white p-6 md:p-10 rounded-2xl shadow-lg border border-slate-200">
          <div className="mb-6 pb-6 border-b border-slate-200">
            <div className="grid grid-cols-1 gap-4">
              <div>
                  <label htmlFor="language-select" className="block text-lg font-semibold text-slate-700 mb-2">언어 선택 / Language Selection:</label>
                  <select
                      id="language-select"
                      value={language}
                      onChange={handleLanguageChange}
                      disabled={isLoading}
                      className="w-full p-3 border-2 border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                  >
                      {Object.entries(languages).map(([code, name]) => (
                          <option key={code} value={code}>{name}</option>
                      ))}
                  </select>
              </div>
            </div>
          </div>
          <ProcessInput 
            selectedValue={processName}
            options={processOptions}
            onChange={handleProcessSelect}
            onSubmit={handleAnalysis}
            onIdentifyByText={handleIdentifyByText}
            isLoading={isLoading}
            isIdentifying={isIdentifying}
          />
          {error && <div className="mt-4 p-4 bg-red-100 text-red-700 border border-red-200 rounded-lg" dangerouslySetInnerHTML={{ __html: error }}></div>}
        </div>
        
        <div className="mt-8">
            {isLoading && !analysisResult ? (
                <LoadingSpinner />
            ) : analysisResult ? (
                <ResultsDisplay 
                  result={analysisResult} 
                  processName={processName} 
                  translatedData={translatedData}
                  onSpeak={handleSpeak}
                  lang={language}
                  isBusy={isLoading}
                  onImageExport={handleJpgExport}
                />
            ) : (
                <Welcome />
            )}
        </div>
      </main>
      <footer className="text-center py-4 bg-slate-200 text-slate-600 text-sm">
        <p>&copy; {new Date().getFullYear()} AI Safety Analyzer. All rights reserved.</p>
        <p className="mt-1">이 분석은 AI에 의해 생성되었으며, 최종 안전 책임은 사용자에게 있습니다.</p>
      </footer>
    </div>
  );
};

export default App;
