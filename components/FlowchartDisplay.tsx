import React from 'react';
import type { FlowchartStep } from '../types';
import { SpeakerIcon } from './IconComponents';

interface FlowchartDisplayProps {
  steps: FlowchartStep[];
  processName: string;
  translatedSteps?: FlowchartStep[];
  onSpeak?: (text: string) => void;
  lang: string;
  isLoading?: boolean;
}

const SpeakButton: React.FC<{ text?: string, onSpeak?: (text: string) => void; isKorean: boolean; }> = ({ text, onSpeak, isKorean }) => {
    if (!onSpeak || !text || isKorean) return null;
    return (
        <button onClick={() => onSpeak(text)} className="ml-2 text-sky-500 hover:text-sky-700 pdf-hide flex-shrink-0" aria-label="Speak text">
            <SpeakerIcon className="w-4 h-4" />
        </button>
    );
};

const FlowchartPlaceholder: React.FC = () => (
    <div id="flowchart-section">
        <div className="h-8 w-1/3 bg-slate-200 rounded animate-pulse mb-2"></div>
         <div className="relative flex flex-col items-stretch justify-start space-y-4 mt-6">
            {[...Array(3)].map((_, i) => (
                <React.Fragment key={i}>
                    <div className="flex-1 bg-slate-50 p-5 rounded-xl border-2 border-slate-200 shadow-sm">
                        <div className="flex items-center mb-3">
                            <div className="w-8 h-8 rounded-full bg-slate-200 animate-pulse mr-3"></div>
                            <div className="h-6 bg-slate-200 rounded w-1/2 animate-pulse"></div>
                        </div>
                        <div className="space-y-2 pl-11">
                            <div className="h-4 bg-slate-200 rounded w-full animate-pulse"></div>
                            <div className="h-4 bg-slate-200 rounded w-3/4 animate-pulse"></div>
                        </div>
                    </div>
                    {i < 2 && (
                         <div className="self-center text-slate-300 transform rotate-90">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </div>
                    )}
                </React.Fragment>
            ))}
        </div>
    </div>
);


export const FlowchartDisplay: React.FC<FlowchartDisplayProps> = ({ steps, processName, translatedSteps, onSpeak, lang, isLoading = false }) => {
    const isKorean = lang === 'ko-KR';
    const titleTranslations: { [key: string]: string } = {
        "en-US": "Work Process Flowchart", "es-ES": "Diagrama de Flujo del Proceso de Trabajo", "fr-FR": "Organigramme du Processus de Travail",
        "de-DE": "Arbeitsprozess-Flussdiagramm", "ja-JP": "作業工程フローチャート", "ko-KR": "작업공정 흐름도", "vi-VN": "Sơ đồ Quy trình Công việc",
        "zh-CN": "工作流程图", "ru-RU": "Блок-схема рабочего процесса", "uz-UZ": "Ish jarayoni oqim sxemasi",
        "ne-NP": "कार्य प्रक्रिया प्रवाह चार्ट", "id-ID": "Diagram Alir Proses Kerja", "th-TH": "แผนภูมิกระบวนการทำงาน",
        "my-MM": "လုပ်ငန်းစဉ် စريဇယား", "km-KH": "ដ្យាក្រាមលំហូរការងារ"
    };
    const displayTitleText = titleTranslations[lang] || titleTranslations['en-US'];

    const fieldLabels: { [key: string]: { [key: string]: string } } = {
        description: { "ko-KR": "설명", "en-US": "Description", "es-ES": "Descripción", "fr-FR": "Description", "de-DE": "Beschreibung", "ja-JP": "説明", "vi-VN": "Mô tả", "zh-CN": "描述", "ru-RU": "Описание", "uz-UZ": "Tavsif", "ne-NP": "विवरण", "id-ID": "Deskripsi", "th-TH": "คำอธิบาย", "my-MM": "ဖော်ပြချက်", "km-KH": "ការពិពណ៌នា" },
        equipment: { "ko-KR": "장비", "en-US": "Equipment", "es-ES": "Equipo", "fr-FR": "Équipement", "de-DE": "Ausrüstung", "ja-JP": "装置", "vi-VN": "Thiết bị", "zh-CN": "设备", "ru-RU": "Оборудование", "uz-UZ": "Uskunalar", "ne-NP": "उपकरण", "id-ID": "Peralatan", "th-TH": "อุปกรณ์", "my-MM": "စက်ပစ္စည်း", "km-KH": "ឧបករណ៍" },
        materials: { "ko-KR": "자재", "en-US": "Materials", "es-ES": "Materiales", "fr-FR": "Matériaux", "de-DE": "Materialien", "ja-JP": "材料", "vi-VN": "Vật liệu", "zh-CN": "材料", "ru-RU": "Материалы", "uz-UZ": "Materiallar", "ne-NP": "सामग्री", "id-ID": "Bahan", "th-TH": "วัสดุ", "my-MM": "ပစ္စည်းများ", "km-KH": "សម្ភារៈ" },
    };

    const fallbackTranslations: { [key: string]: string } = {
        "ko-KR": "작업 흐름도 정보가 없습니다.",
        "en-US": "No work flowchart information available.",
        "es-ES": "No hay información disponible sobre el diagrama de flujo de trabajo.",
        "fr-FR": "Aucune information disponible sur l'organigramme de travail.",
        "de-DE": "Keine Informationen zum Arbeitsablaufdiagramm verfügbar.",
        "ja-JP": "作業フローチャート情報はありません。",
        "vi-VN": "Không có thông tin sơ đồ quy trình làm việc.",
        "zh-CN": "无工作流程图信息。",
        "ru-RU": "Нет информации о блок-схеме рабочего процесса.",
        "uz-UZ": "Ish jarayoni sxemasi haqida ma'lumot yo'q.",
        "ne-NP": "कार्य प्रवाह चार्ट जानकारी उपलब्ध छैन।",
        "id-ID": "Tidak ada informasi diagram alir kerja yang tersedia.",
        "th-TH": "ไม่มีข้อมูลแผนภูมิกระบวนการทำงาน",
        "my-MM": "လုပ်ငန်းစဉ် စီးဆင်းမှု အချက်အလက် မရှိပါ။",
        "km-KH": "គ្មានព័ត៌មានអំពីដ្យាក្រាមលំហូរការងារទេ។"
    };

    const getLabel = (key: string, language: string) => (fieldLabels[key] as { [key: string]: string })[language] || fieldLabels[key]['en-US'];

    const renderMultilineContent = (original: string, translated?: string) => {
        if (isKorean || !translated) {
            return <p className="whitespace-pre-wrap">{original}</p>;
        }
        const originalLines = original.split('\n');
        const translatedLines = translated.split('\n');
        const maxLines = Math.max(originalLines.length, translatedLines.length);

        return Array.from({ length: maxLines }).map((_, i) => (
            <p key={i}>
                {originalLines[i] || ''}
                <span className="text-sky-700 italic"> / {translatedLines[i] || ''}</span>
            </p>
        ));
    };

    if (isLoading) {
        return <FlowchartPlaceholder />;
    }
    
    if (!steps || steps.length === 0) {
        return (
            <div id="flowchart-section">
                <h3 className="text-2xl font-bold text-slate-800 pb-2 border-b-2 border-sky-500 mb-2">
                    {titleTranslations['ko-KR']}
                    {!isKorean && <span className="text-xl text-sky-700 italic font-normal ml-2">/ {displayTitleText}</span>}
                </h3>
                 <div className="p-6 bg-slate-50 rounded-lg border border-slate-200 text-center text-slate-500">
                    <p>{fallbackTranslations[lang] || fallbackTranslations['en-US']}</p>
                </div>
            </div>
        );
    }

    return (
        <div id="flowchart-section">
            <div className="pb-2 border-b-2 border-sky-500 mb-6">
                <div className="flex items-center">
                    <h3 className="text-2xl font-bold text-slate-800">
                        {titleTranslations['ko-KR']}
                        {!isKorean && (
                            <span className="text-xl text-sky-700 italic font-normal ml-2">/ {displayTitleText}</span>
                        )}
                    </h3>
                    <SpeakButton text={displayTitleText} onSpeak={onSpeak} isKorean={isKorean} />
                </div>
            </div>
            <div className="relative flex flex-col items-stretch justify-start space-y-4">
                {steps.map((step, index) => {
                    const translatedStep = translatedSteps?.[index];

                    return (
                        <React.Fragment key={index}>
                            <div className="flex-1 bg-slate-50 p-5 rounded-xl border-2 border-slate-200 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-sky-300 relative">
                                <div className="flex items-start mb-3">
                                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-sky-500 text-white font-bold text-md mr-3 shadow mt-1">
                                        {index + 1}
                                    </span>
                                    <div className="flex-1">
                                        <div className="flex items-center">
                                            <h4 className="font-bold text-lg text-slate-800">
                                                {step.title}
                                                {!isKorean && translatedStep?.title && (
                                                    <span className="text-md text-sky-700 italic font-medium"> / {translatedStep.title}</span>
                                                )}
                                            </h4>
                                            <SpeakButton text={translatedStep?.title} onSpeak={onSpeak} isKorean={isKorean} />
                                        </div>
                                    </div>
                                </div>
                                <div className="text-sm space-y-3 pl-11">
                                    <div>
                                        <div className="flex items-start">
                                            <strong className="font-semibold text-slate-600 w-28 flex-shrink-0">{`${getLabel('description', 'ko-KR')}${!isKorean ? ` / ${getLabel('description', lang)}` : ''}:`}</strong>
                                            <div className="flex-1 flex items-start">
                                                <div className="text-slate-700 flex-1">{renderMultilineContent(step.description, translatedStep?.description)}</div>
                                                <SpeakButton text={translatedStep?.description} onSpeak={onSpeak} isKorean={isKorean} />
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex items-start">
                                            <strong className="font-semibold text-slate-600 w-28 flex-shrink-0">{`${getLabel('equipment', 'ko-KR')}${!isKorean ? ` / ${getLabel('equipment', lang)}` : ''}:`}</strong>
                                            <div className="flex-1 flex items-start">
                                                <div className="text-slate-700 flex-1">{renderMultilineContent(step.equipment, translatedStep?.equipment)}</div>
                                                <SpeakButton text={translatedStep?.equipment} onSpeak={onSpeak} isKorean={isKorean} />
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex items-start">
                                            <strong className="font-semibold text-slate-600 w-28 flex-shrink-0">{`${getLabel('materials', 'ko-KR')}${!isKorean ? ` / ${getLabel('materials', lang)}` : ''}:`}</strong>
                                            <div className="flex-1 flex items-start">
                                                <div className="text-slate-700 flex-1">{renderMultilineContent(step.materials, translatedStep?.materials)}</div>
                                                <SpeakButton text={translatedStep?.materials} onSpeak={onSpeak} isKorean={isKorean} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {index < steps.length - 1 && (
                                <div className="self-center text-slate-300 transform rotate-90">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
};