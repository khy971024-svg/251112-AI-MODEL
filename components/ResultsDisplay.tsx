import React, { useState } from 'react';
import type { AnalysisResult, TranslatedData } from '../types';
import { SafetyAnalysisTable } from './SafetyAnalysisTable';
import { AccidentCaseDisplay } from './AccidentCaseDisplay';
import { SpeakerIcon, ImageIcon } from './IconComponents';
import { RegulationModal } from './RegulationModal';
import { regulationData } from '../data/regulationData';
import { FlowchartDisplay } from './FlowchartDisplay';

interface ResultsDisplayProps {
  result: Partial<AnalysisResult> | null;
  processName: string;
  translatedData: TranslatedData | null;
  onSpeak: (text: string) => void;
  lang: string;
  isBusy: boolean;
  onImageExport: () => void;
}

const SafetyAnalysisPlaceholder: React.FC = () => (
    <div className="space-y-8">
        {[...Array(2)].map((_, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden animate-pulse">
                <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center">
                    <div className="w-10 h-10 rounded-full bg-slate-200 mr-4"></div>
                    <div className="h-6 bg-slate-200 rounded w-1/3"></div>
                </div>
                <div className="p-4 md:p-6 space-y-4">
                    <div className="h-5 bg-slate-200 rounded w-1/4 mb-4"></div>
                    <div className="bg-slate-50/50 border border-slate-200 rounded-lg p-5 space-y-3">
                        <div className="h-4 bg-slate-200 rounded w-1/3"></div>
                        <div className="h-4 bg-slate-200 rounded w-full"></div>
                        <div className="h-4 bg-slate-200 rounded w-full"></div>
                    </div>
                </div>
            </div>
        ))}
    </div>
);

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ 
    result, processName,
    translatedData, onSpeak, lang,
    isBusy, onImageExport
}) => {
  const [selectedClause, setSelectedClause] = useState<string | null>(null);
  const [showFlowchart, setShowFlowchart] = useState(true);

  if (!result) {
    return null;
  }
  
  const handleRegulationClick = (key: string) => {
    setSelectedClause(key);
  };

  const handleCloseModal = () => {
    setSelectedClause(null);
  };

  const selectedRegulation = selectedClause ? regulationData[selectedClause] : null;
  const translatedRegulation = selectedClause && translatedData ? translatedData.regulations?.[selectedClause] : null;
  
  const translations: { [key: string]: { [key: string]: string } } = {
    "en-US": { title: "Process Analysis Results", flowchartBtn: "View Work Process Flowchart", hideFlowchartBtn: "Hide Flowchart", jpgBtn: "Save as JPG", analysisTitle: "Core Safety Analysis", accidentsTitle: "Similar Accident Cases" },
    "es-ES": { title: "Resultados del Análisis del Proceso", flowchartBtn: "Ver Diagrama de Flujo", hideFlowchartBtn: "Ocultar Diagrama", jpgBtn: "Guardar como JPG", analysisTitle: "Análisis de Seguridad Central", accidentsTitle: "Casos de Accidentes Similares" },
    "fr-FR": { title: "Résultats de l'Analyse du Processus", flowchartBtn: "Voir l'Organigramme", hideFlowchartBtn: "Masquer l'Organigramme", jpgBtn: "Enregistrer en JPG", analysisTitle: "Analyse de Sécurité de Base", accidentsTitle: "Cas d'Accidents Similaires" },
    "de-DE": { title: "Ergebnisse der Prozessanalyse", flowchartBtn: "Flussdiagramm anzeigen", hideFlowchartBtn: "Flussdiagramm ausblenden", jpgBtn: "Als JPG speichern", analysisTitle: "Kern-Sicherheitsanalyse", accidentsTitle: "Ähnliche Unfallfälle" },
    "ja-JP": { title: "プロセス分析結果", flowchartBtn: "作業工程フローチャートを見る", hideFlowchartBtn: "フローチャートを隠す", jpgBtn: "JPGで保存", analysisTitle: "主要安全分析", accidentsTitle: "類似事故例" },
    "ko-KR": { title: "공정 분석 결과", flowchartBtn: "작업공정 흐름도 보기", hideFlowchartBtn: "흐름도 숨기기", jpgBtn: "JPG 저장", analysisTitle: "핵심 안전 분석", accidentsTitle: "유사사고사례" },
    "vi-VN": { title: "Kết quả Phân tích Quy trình", flowchartBtn: "Xem Sơ đồ Quy trình", hideFlowchartBtn: "Ẩn Sơ đồ", jpgBtn: "Lưu dưới dạng JPG", analysisTitle: "Phân tích An toàn Cốt lõi", accidentsTitle: "Các trường hợp tai nạn tương tự" },
    "zh-CN": { title: "过程分析结果", flowchartBtn: "查看工作流程图", hideFlowchartBtn: "隐藏流程图", jpgBtn: "另存为JPG", analysisTitle: "核心安全分析", accidentsTitle: "类似事故案例" },
    "ru-RU": { title: "Результаты анализа процесса", flowchartBtn: "Посмотреть блок-схему", hideFlowchartBtn: "Скрыть блок-схему", jpgBtn: "Сохранить как JPG", analysisTitle: "Основной анализ безопасности", accidentsTitle: "Похожие случаи аварий" },
    "uz-UZ": { title: "Jarayonni tahlil qilish natijalari", flowchartBtn: "Ish jarayoni sxemasini ko'rish", hideFlowchartBtn: "Sxemani yashirish", jpgBtn: "JPG sifatida saqlash", analysisTitle: "Asosiy xavfsizlik tahlili", accidentsTitle: "O'xshash avariya holatlari" },
    "ne-NP": { title: "प्रक्रिया विश्लेषण परिणामहरू", flowchartBtn: "कार्य प्रक्रिया प्रवाह चार्ट हेर्नुहोस्", hideFlowchartBtn: "प्रवाह चार्ट लुकाउनुहोस्", jpgBtn: "JPG को रूपमा बचत गर्नुहोस्", analysisTitle: "मुख्य सुरक्षा विश्लेषण", accidentsTitle: "समान दुर्घटनाका घटनाहरू" },
    "id-ID": { title: "Hasil Analisis Proses", flowchartBtn: "Lihat Diagram Alir", hideFlowchartBtn: "Sembunyikan Diagram Alir", jpgBtn: "Simpan sebagai JPG", analysisTitle: "Analisis Keselamatan Inti", accidentsTitle: "Kasus Kecelakaan Serupa" },
    "th-TH": { title: "ผลการวิเคราะห์กระบวนการ", flowchartBtn: "ดูผังกระบวนการทำงาน", hideFlowchartBtn: "ซ่อนผัง", jpgBtn: "บันทึกเป็น JPG", analysisTitle: "การวิเคราะห์ความปลอดภัยหลัก", accidentsTitle: "กรณีอุบัติเหตุที่คล้ายกัน" },
    "my-MM": { title: "လုပ်ငန်းစဉ်ဆန်းစစ်ချက်ရလဒ်များ", flowchartBtn: "လုပ်ငန်းစဉ်စီးဆင်းပုံကိုကြည့်ပါ", hideFlowchartBtn: "စီးဆင်းပုံကို ဝှက်ထားရန်", jpgBtn: "JPG အဖြစ် သိမ်းဆည်းရန်", analysisTitle: "အဓိကဘေးကင်းရေးဆန်းစစ်ချက်", accidentsTitle: "အလားတူမတော်တဆမှုများ" },
    "km-KH": { title: "លទ្ធផលនៃការវិភាគដំណើរការ", flowchartBtn: "មើលដ្យាក្រាមលំហូរការងារ", hideFlowchartBtn: "លាក់ដ្យាក្រាម", jpgBtn: "រក្សាទុកជា JPG", analysisTitle: "ការវិភាគសុវត្ថិភាពស្នូល", accidentsTitle: "ករណីគ្រោះថ្នាក់ស្រដៀងគ្នា" }
  };
  
  const currentTranslations = translations[lang] || translations['en-US'];
  const koreanTranslations = translations['ko-KR'];

  return (
    <>
      <div id="export-content" className="space-y-8 bg-white p-4 sm:p-6 md:p-8 rounded-2xl animate-fadeInUp border border-slate-200">
        <div className="text-center space-y-3">
          <div className="flex justify-center items-center gap-2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                  <span className="text-sky-600 font-extrabold">'{processName}'</span> {koreanTranslations.title}
                  {lang !== 'ko-KR' && <span className="text-sky-700 italic font-medium text-3xl ml-2">/ {currentTranslations.title}</span>}
              </h2>
              {lang !== 'ko-KR' && (
                  <button 
                      onClick={() => onSpeak(`'${processName}' ${currentTranslations.title}`)}
                      className="text-sky-500 hover:text-sky-700 transition-colors pdf-hide"
                      aria-label="Speak translated title"
                  >
                      <SpeakerIcon className="w-6 h-6" />
                  </button>
              )}
          </div>
          <div className="flex justify-center items-center gap-2 flex-wrap pdf-hide">
            <button
              onClick={() => setShowFlowchart(!showFlowchart)}
              disabled={isBusy || !result.flowchart || result.flowchart.length === 0}
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all shadow-sm transform hover:scale-105 disabled:bg-blue-300 disabled:cursor-not-allowed"
            >
              <ImageIcon className="w-5 h-5 mr-2" />
              {showFlowchart ? `${koreanTranslations.hideFlowchartBtn}${lang !== 'ko-KR' ? ` / ${currentTranslations.hideFlowchartBtn}`: ''}` : `${koreanTranslations.flowchartBtn}${lang !== 'ko-KR' ? ` / ${currentTranslations.flowchartBtn}`: ''}`}
            </button>
             <button
                onClick={onImageExport}
                disabled={isBusy}
                className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all shadow-sm transform hover:scale-105 disabled:bg-green-300 disabled:cursor-not-allowed"
              >
                <ImageIcon className="w-5 h-5 mr-2" />
                {koreanTranslations.jpgBtn}{lang !== 'ko-KR' ? ` / ${currentTranslations.jpgBtn}`: ''}
              </button>
          </div>
        </div>
        
        {showFlowchart && (
           <div className="pt-6 mt-8 border-t border-slate-300">
             <FlowchartDisplay
                isLoading={isBusy && !result.flowchart}
                steps={result.flowchart || []}
                processName={processName}
                translatedSteps={translatedData?.flowchart}
                onSpeak={onSpeak}
                lang={lang}
              />
           </div>
        )}

        <div className="space-y-8 pt-6 mt-8 border-t border-slate-300">
          <h3 className="text-2xl font-bold text-slate-800 pb-2 border-b-2 border-sky-500">
            {koreanTranslations.analysisTitle}
            {lang !== 'ko-KR' && <span className="text-xl text-sky-700 italic font-normal ml-2">/ {currentTranslations.analysisTitle}</span>}
          </h3>
          
          {isBusy && !result.processAnalysis ? (
            <SafetyAnalysisPlaceholder />
          ) : result.processAnalysis && result.processAnalysis.length > 0 ? (
            result.processAnalysis.map((step, index) => {
              const translatedStep = translatedData?.processAnalysis?.[index];

              return (
              <div key={index} className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5">
                 <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-start">
                    <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white font-bold text-lg mr-4 shadow-md mt-1">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                        <div className="flex items-center">
                          <h3 className="text-xl font-bold text-slate-800">
                            {step.stepTitle}
                            {lang !== 'ko-KR' && translatedStep?.stepTitle && (
                                <span className="text-lg text-sky-700 italic font-normal ml-2">/ {translatedStep.stepTitle}</span>
                            )}
                          </h3>
                          {lang !== 'ko-KR' && translatedStep?.stepTitle && (
                            <button 
                                onClick={() => onSpeak(translatedStep.stepTitle)} 
                                className="ml-2 text-sky-500 hover:text-sky-700 transition-colors pdf-hide" 
                                aria-label="Speak translated step title">
                                <SpeakerIcon className="w-5 h-5" />
                            </button>
                          )}
                        </div>
                    </div>
                </div>
                <div className="p-4 md:p-6">
                  <SafetyAnalysisTable 
                    categories={step.categories} 
                    onRegulationClick={handleRegulationClick}
                    translatedCategories={translatedStep?.categories}
                    translatedRegulations={translatedData?.regulations}
                    onSpeak={onSpeak}
                    lang={lang}
                  />
                </div>
              </div>
            )})
          ) : (
            <div className="p-6 bg-slate-50 rounded-lg border border-slate-200 text-center text-slate-500">
                <p>AI가 생성한 분석 내용이 없습니다.</p>
            </div>
          )}
        </div>
        
        <div className="space-y-6 pt-6 mt-8 border-t border-slate-300">
            <h3 className="text-2xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-sky-500">
                {koreanTranslations.accidentsTitle}
                {lang !== 'ko-KR' && <span className="text-xl text-sky-700 italic font-normal ml-2">/ {currentTranslations.accidentsTitle}</span>}
            </h3>
            <AccidentCaseDisplay 
                cases={result.accidents || []}
                translatedCases={translatedData?.accidents}
                onSpeak={onSpeak}
                lang={lang}
            />
        </div>
      </div>

      {selectedRegulation && (
        <RegulationModal 
          title={selectedRegulation.title}
          content={selectedRegulation.content}
          translatedTitle={translatedRegulation?.title}
          translatedContent={translatedRegulation?.content}
          onClose={handleCloseModal}
          onSpeak={onSpeak}
          lang={lang}
        />
      )}
    </>
  );
};
