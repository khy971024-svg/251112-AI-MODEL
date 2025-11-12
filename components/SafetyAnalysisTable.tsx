import React from 'react';
import type { SafetyCategory, RegulationContent } from '../types';
import { BookOpenIcon, SpeakerIcon, HazardIcon, ImprovementIcon, LawIcon } from './IconComponents';
import { regulationData } from '../data/regulationData';

interface SafetyAnalysisTableProps {
  categories: SafetyCategory[];
  translatedCategories?: SafetyCategory[];
  translatedRegulations?: RegulationContent;
  onRegulationClick: (key: string) => void;
  onSpeak?: (text: string) => void;
  lang: string;
}

const sectionTitleTranslations: { [key: string]: { [key: string]: string } } = {
  hazard: { "ko-KR": "유해위험요인", "en-US": "Hazard Factors", "es-ES": "Factores de Peligro", "fr-FR": "Facteurs de Risque", "de-DE": "Gefahrenfaktoren", "ja-JP": "有害危険要因", "vi-VN": "Yếu tố nguy hiểm", "zh-CN": "危害因素", "ru-RU": "Факторы опасности", "uz-UZ": "Xavf omillari", "ne-NP": "खतराका कारकहरू", "id-ID": "Faktor Bahaya", "th-TH": "ปัจจัยเสี่ยง", "my-MM": "အန္တရာယ်အချက်များ", "km-KH": "កត្តាហានិភ័យ" },
  improvement: { "ko-KR": "개선대책", "en-US": "Improvement Measures", "es-ES": "Medidas de Mejora", "fr-FR": "Mesures d'Amélioration", "de-DE": "Verbesserungsmaßnahmen", "ja-JP": "改善対策", "vi-VN": "Biện pháp cải thiện", "zh-CN": "改进措施", "ru-RU": "Меры по улучшению", "uz-UZ": "Yaxshilash chora-tadbirlari", "ne-NP": "सुधारका उपायहरू", "id-ID": "Tindakan Perbaikan", "th-TH": "มาตรการปรับปรุง", "my-MM": "တိုးတက်ရေးဆောင်ရွက်ချက်များ", "km-KH": "វិធានការកែលម្អ" },
  regulation: { "ko-KR": "관련법규", "en-US": "Related Regulations", "es-ES": "Regulaciones Relacionadas", "fr-FR": "Réglementations Connexes", "de-DE": "Zugehörige Vorschriften", "ja-JP": "関連法規", "vi-VN": "Quy định liên quan", "zh-CN": "相关法规", "ru-RU": "Соответствующие нормативные акты", "uz-UZ": "Tegishli qoidalar", "ne-NP": "सम्बन्धित नियमहरू", "id-ID": "Peraturan Terkait", "th-TH": "ข้อบังคับที่เกี่ยวข้อง", "my-MM": "သက်ဆိုင်ရာစည်းမျဉ်းများ", "km-KH": "បទប្បញ្ញត្តិពាក់ព័ន្ធ" },
};

const fallbackTranslations: { [key: string]: string } = {
    "ko-KR": "이 단계에 대한 안전 분석 정보가 없습니다.",
    "en-US": "No safety analysis information is available for this step.",
    "es-ES": "No hay información de análisis de seguridad disponible para este paso.",
    "fr-FR": "Aucune information d'analyse de sécurité n'est disponible pour cette étape.",
    "de-DE": "Für diesen Schritt sind keine Sicherheitsanalyseinformationen verfügbar.",
    "ja-JP": "このステップに関する安全分析情報はありません。",
    "vi-VN": "Không có thông tin phân tích an toàn cho bước này.",
    "zh-CN": "此步骤没有可用的安全分析信息。",
    "ru-RU": "Информация по анализу безопасности для этого шага отсутствует.",
    "uz-UZ": "Ushbu bosqich uchun xavfsizlik tahlili ma'lumotlari mavjud emas.",
    "ne-NP": "यस चरणको लागि कुनै सुरक्षा विश्लेषण जानकारी उपलब्ध छैन।",
    "id-ID": "Tidak ada informasi analisis keselamatan yang tersedia untuk langkah ini.",
    "th-TH": "ไม่มีข้อมูลการวิเคราะห์ความปลอดภัยสำหรับขั้นตอนนี้",
    "my-MM": "ဤအဆင့်အတွက် ဘေးကင်းရေး ခွဲခြမ်းစိတ်ဖြာမှု အချက်အလက် မရှိပါ။",
    "km-KH": "គ្មានព័ត៌មានវិភាគសុវត្ថិភាពសម្រាប់ជំហាននេះទេ។"
};


export const SafetyAnalysisTable: React.FC<SafetyAnalysisTableProps> = ({ 
    categories, translatedCategories, translatedRegulations, onRegulationClick, onSpeak, lang
}) => {
  if (!categories || categories.length === 0) {
    return <p className="text-slate-500 p-4 text-center">{fallbackTranslations[lang] || fallbackTranslations['en-US']}</p>;
  }
  
  const isKorean = lang === 'ko-KR';
  const getTitle = (key: 'hazard' | 'improvement' | 'regulation') => (sectionTitleTranslations[key][lang] || sectionTitleTranslations[key]['en-US']);

  const SpeakButton: React.FC<{ text?: string }> = ({ text }) => {
    if (!onSpeak || !text || isKorean) return null;
    return (
        <button onClick={() => onSpeak(text)} className="ml-2 text-sky-600 hover:text-sky-800 transition-colors pdf-hide flex-shrink-0" aria-label="Speak text">
            <SpeakerIcon className="w-5 h-5" />
        </button>
    );
  };

  const renderMultilineContent = (original: string, translated?: string, className: string = "text-sky-700 italic") => {
      if (isKorean || !translated) {
          return <p className="whitespace-pre-wrap">{original}</p>;
      }
      const originalLines = original.split('\n');
      const translatedLines = translated.split('\n');
      const maxLines = Math.max(originalLines.length, translatedLines.length);

      return Array.from({ length: maxLines }).map((_, i) => (
          <p key={i}>
              {originalLines[i] || ''}
              <span className={className}> / {translatedLines[i] || ''}</span>
          </p>
      ));
  };


  return (
    <div className="space-y-6">
      {categories.map((category, catIndex) => {
        const translatedCategory = translatedCategories?.[catIndex];
        
        return (
          <div key={catIndex}>
            <div className="mb-4">
              <div className="flex items-center">
                <h4 className='text-slate-700 font-semibold text-xl'>
                  ● {category.categoryTitle}
                  {!isKorean && translatedCategory?.categoryTitle && (
                    <span className="text-lg text-sky-700 italic font-normal ml-2">/ {translatedCategory.categoryTitle}</span>
                  )}
                </h4>
                {!isKorean && translatedCategory?.categoryTitle && (
                  <SpeakButton text={translatedCategory.categoryTitle} />
                )}
              </div>
            </div>
            
            <div className="space-y-6">
              {category.safetyItems.map((item, itemIndex) => {
                const translatedItem = translatedCategory?.safetyItems?.[itemIndex];

                const regulationTitle = item.regulationKey && regulationData[item.regulationKey]
                  ? regulationData[item.regulationKey].title
                  : item.regulation;

                const translatedRegulationTitle = item.regulationKey && translatedRegulations && translatedRegulations[item.regulationKey]
                  ? translatedRegulations[item.regulationKey].title
                  : translatedItem?.regulation;
                
                return (
                  <div key={itemIndex} className="bg-slate-50/50 border border-slate-200 rounded-lg p-5 space-y-5 shadow-sm">
                    {/* Hazard Section */}
                    <div>
                      <h5 className="flex items-center gap-2 text-red-600 font-bold text-lg mb-2">
                        <HazardIcon className="w-6 h-6" />
                        <span>
                          {sectionTitleTranslations.hazard['ko-KR']}
                          {!isKorean && <span className="font-normal italic"> / {getTitle('hazard')}</span>}
                        </span>
                      </h5>
                      <div className='text-slate-800 pl-8 text-lg'>
                         <div className="flex items-start">
                            <div className="flex-1">
                              {renderMultilineContent(item.hazard, translatedItem?.hazard)}
                            </div>
                            <SpeakButton text={translatedItem?.hazard} />
                          </div>
                      </div>
                    </div>

                    {/* Improvement Section */}
                    <div>
                      <h5 className="flex items-center gap-2 text-blue-600 font-bold text-lg mb-2">
                        <ImprovementIcon className="w-6 h-6" />
                        <span>
                           {sectionTitleTranslations.improvement['ko-KR']}
                          {!isKorean && <span className="font-normal italic"> / {getTitle('improvement')}</span>}
                        </span>
                      </h5>
                       <div className='text-slate-800 pl-8 text-lg'>
                         <div className="flex items-start">
                           <div className="flex-1">
                            {renderMultilineContent(item.improvement, translatedItem?.improvement)}
                           </div>
                           <SpeakButton text={translatedItem?.improvement} />
                         </div>
                       </div>
                    </div>

                    {/* Regulation Section */}
                    <div>
                      <h5 className="flex items-center gap-2 text-purple-600 font-bold text-lg mb-2">
                        <LawIcon className="w-6 h-6" />
                         <span>
                           {sectionTitleTranslations.regulation['ko-KR']}
                          {!isKorean && <span className="font-normal italic"> / {getTitle('regulation')}</span>}
                        </span>
                      </h5>
                      <div className='text-slate-800 pl-8 text-lg'>
                          {item.regulationKey ? (
                            <button 
                              onClick={() => onRegulationClick(item.regulationKey!)}
                              className="inline-flex items-start text-purple-700 hover:text-purple-900 hover:underline font-medium transition-colors text-left"
                            >
                              <BookOpenIcon className="h-5 w-5 mr-1.5 flex-shrink-0 mt-1" />
                              <div className="text-left">
                                {renderMultilineContent(regulationTitle, translatedRegulationTitle, "text-purple-700 italic font-medium")}
                              </div>
                            </button>
                          ) : (
                             <div className="flex items-start">
                                <div className="flex-1">
                                  {renderMultilineContent(regulationTitle || '-', translatedItem?.regulation)}
                                </div>
                                <SpeakButton text={translatedItem?.regulation} />
                             </div>
                          )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  );
};