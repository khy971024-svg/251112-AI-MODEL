import React from 'react';
import type { AccidentData } from '../types';
import { SpeakerIcon, UsersIcon, ClipboardListIcon, ShieldCheckIcon, ExclamationTriangleIcon } from './IconComponents';

interface AccidentCaseDisplayProps {
  cases: AccidentData[];
  translatedCases?: AccidentData[];
  onSpeak: (text: string) => void;
  lang: string;
}

const labels: { [key: string]: { [key: string]: string } } = {
  "en-US": {
    "section_human": "Human Accident Overview", "label_facility": "Facility Type", "label_accident_type": "Accident Type", "label_male": "Male", "label_female": "Female",
    "section_object": "Object & Damage Overview", "label_object": "Accident Object (Major)", "label_damage": "Damage Details",
    "section_measures": "Actions & Countermeasures", "label_prevention": "Recurrence Prevention Measures",
    "section_summary": "Accident Summary", "label_cause": "Accident Cause", "label_cost": "Total Construction Cost",
    "death": "Deaths", "injury": "Injuries",
    "fallback_title": "No similar accident cases found.",
    "fallback_desc": "There is no accident data matching the selected process."
  },
  "ko-KR": {
    "section_human": "인적사고 현황", "label_facility": "시설물 구분", "label_accident_type": "사고 종류", "label_male": "남성", "label_female": "여성",
    "section_object": "사고객체 및 피해현황", "label_object": "사고객체(대분류)", "label_damage": "피해 내용",
    "section_measures": "조치 및 대책", "label_prevention": "재발 방지 대책",
    "section_summary": "사고 개요", "label_cause": "사고 원인", "label_cost": "총 공사비",
    "death": "사망", "injury": "부상",
    "fallback_title": "관련 유사사고사례를 찾을 수 없습니다.",
    "fallback_desc": "선택하신 공정과 일치하는 사고 데이터가 없습니다."
  },
  "es-ES": { "section_human": "Resumen de Accidentes Humanos", "label_facility": "Tipo de Instalación", "label_accident_type": "Tipo de Accidente", "label_male": "Hombre", "label_female": "Mujer", "section_object": "Resumen de Objetos y Daños", "label_object": "Objeto del Accidente (Principal)", "label_damage": "Detalles del Daño", "section_measures": "Acciones y Contramedidas", "label_prevention": "Medidas de Prevención de Recurrencia", "section_summary": "Resumen del Accidente", "label_cause": "Causa del Accidente", "label_cost": "Costo Total de Construcción", "death": "Muertes", "injury": "Lesiones", "fallback_title": "No se encontraron casos de accidentes similares.", "fallback_desc": "No hay datos de accidentes que coincidan con el proceso seleccionado." },
  "fr-FR": { "section_human": "Aperçu des Accidents Humains", "label_facility": "Type d'Installation", "label_accident_type": "Type d'Accident", "label_male": "Homme", "label_female": "Femme", "section_object": "Aperçu des Objets et Dommages", "label_object": "Objet de l'Accident (Majeur)", "label_damage": "Détails des Dommages", "section_measures": "Actions et Contre-mesures", "label_prevention": "Mesures de Prévention de la Récidive", "section_summary": "Résumé de l'Accident", "label_cause": "Cause de l'Accident", "label_cost": "Coût Total de la Construction", "death": "Décès", "injury": "Blessures", "fallback_title": "Aucun cas d'accident similaire trouvé.", "fallback_desc": "Aucune donnée d'accident ne correspond au processus sélectionné." },
  "de-DE": { "section_human": "Überblick über Personenunfälle", "label_facility": "Anlagentyp", "label_accident_type": "Unfallart", "label_male": "Männlich", "label_female": "Weiblich", "section_object": "Überblick über Objekte & Schäden", "label_object": "Unfallobjekt (Haupt)", "label_damage": "Schadensdetails", "section_measures": "Maßnahmen & Gegenmaßnahmen", "label_prevention": "Maßnahmen zur Wiederholungsvorbeugung", "section_summary": "Unfallzusammenfassung", "label_cause": "Unfallursache", "label_cost": "Gesamtbaukosten", "death": "Todesfälle", "injury": "Verletzungen", "fallback_title": "Keine ähnlichen Unfallfälle gefunden.", "fallback_desc": "Es gibt keine Unfalldaten, die dem ausgewählten Prozess entsprechen." },
  "ja-JP": { "section_human": "人的事故の概要", "label_facility": "施設区分", "label_accident_type": "事故の種類", "label_male": "男性", "label_female": "女性", "section_object": "事故対象物および被害状況", "label_object": "事故対象物（大分類）", "label_damage": "被害内容", "section_measures": "措置および対策", "label_prevention": "再発防止対策", "section_summary": "事故概要", "label_cause": "事故原因", "label_cost": "総工事費", "death": "死亡", "injury": "負傷", "fallback_title": "類似の事故例は見つかりませんでした。", "fallback_desc": "選択された工程に一致する事故データはありません。" },
  "vi-VN": { "section_human": "Tổng quan về tai nạn con người", "label_facility": "Loại cơ sở", "label_accident_type": "Loại tai nạn", "label_male": "Nam", "label_female": "Nữ", "section_object": "Tổng quan về đối tượng và thiệt hại", "label_object": "Đối tượng tai nạn (Chính)", "label_damage": "Chi tiết thiệt hại", "section_measures": "Hành động và biện pháp đối phó", "label_prevention": "Biện pháp ngăn ngừa tái diễn", "section_summary": "Tóm tắt tai nạn", "label_cause": "Nguyên nhân tai nạn", "label_cost": "Tổng chi phí xây dựng", "death": "Tử vong", "injury": "Thương tích", "fallback_title": "Không tìm thấy trường hợp tai nạn tương tự.", "fallback_desc": "Không có dữ liệu tai nạn nào khớp với quy trình đã chọn." },
  "zh-CN": { "section_human": "人员事故概览", "label_facility": "设施类型", "label_accident_type": "事故类型", "label_male": "男性", "label_female": "女性", "section_object": "物体与损害概览", "label_object": "事故对象（主要）", "label_damage": "损害详情", "section_measures": "行动与对策", "label_prevention": "预防复发措施", "section_summary": "事故摘要", "label_cause": "事故原因", "label_cost": "总建设成本", "death": "死亡", "injury": "受伤", "fallback_title": "未找到类似的事故案例。", "fallback_desc": "没有与所选流程匹配的事故数据。" },
  "ru-RU": { "section_human": "Обзор несчастных случаев с людьми", "label_facility": "Тип объекта", "label_accident_type": "Тип несчастного случая", "label_male": "Мужчины", "label_female": "Женщины", "section_object": "Обзор объектов и ущерба", "label_object": "Объект происшествия (основной)", "label_damage": "Детали ущерба", "section_measures": "Действия и контрмеры", "label_prevention": "Меры по предотвращению повторения", "section_summary": "Краткое описание происшествия", "label_cause": "Причина происшествия", "label_cost": "Общая стоимость строительства", "death": "Смертей", "injury": "Травм", "fallback_title": "Похожих случаев не найдено.", "fallback_desc": "Нет данных о происшествиях, соответствующих выбранному процессу." },
  "uz-UZ": { "section_human": "Insoniy baxtsiz hodisalar haqida umumiy ma'lumot", "label_facility": "Inshoot turi", "label_accident_type": "Baxtsiz hodisa turi", "label_male": "Erkak", "label_female": "Ayol", "section_object": "Obyekt va zarar haqida umumiy ma'lumot", "label_object": "Baxtsiz hodisa obyekti (Asosiy)", "label_damage": "Zarar tafsilotlari", "section_measures": "Chora-tadbirlar", "label_prevention": "Qayta takrorlanishning oldini olish chora-tadbirlari", "section_summary": "Baxtsiz hodisa haqida qisqacha ma'lumot", "label_cause": "Baxtsiz hodisa sababi", "label_cost": "Umumiy qurilish qiymati", "death": "O'limlar", "injury": "Jarohatlar", "fallback_title": "O'xshash avariya holatlari topilmadi.", "fallback_desc": "Tanlangan jarayonga mos keladigan avariya ma'lumotlari yo'q." },
  "ne-NP": { "section_human": "मानवीय दुर्घटनाको अवलोकन", "label_facility": "सुविधाको प्रकार", "label_accident_type": "दुर्घटनाको प्रकार", "label_male": "पुरुष", "label_female": "महिला", "section_object": "वस्तु र क्षतिको अवलोकन", "label_object": "दुर्घटनाको वस्तु (मुख्य)", "label_damage": "क्षतिको विवरण", "section_measures": "कार्य र प्रतिकार्यहरू", "label_prevention": "पुनरावृत्ति रोकथाम उपायहरू", "section_summary": "दुर्घटना सारांश", "label_cause": "दुर्घटनाको कारण", "label_cost": "कुल निर्माण लागत", "death": "मृत्यु", "injury": "चोट", "fallback_title": "कुनै समान दुर्घटनाका घटनाहरू फेला परेनन्।", "fallback_desc": "चयन गरिएको प्रक्रियासँग मेल खाने कुनै दुर्घटना डाटा छैन।" },
  "id-ID": { "section_human": "Gambaran Umum Kecelakaan Manusia", "label_facility": "Jenis Fasilitas", "label_accident_type": "Jenis Kecelakaan", "label_male": "Pria", "label_female": "Wanita", "section_object": "Gambaran Umum Objek & Kerusakan", "label_object": "Objek Kecelakaan (Utama)", "label_damage": "Detail Kerusakan", "section_measures": "Tindakan & Penanggulangan", "label_prevention": "Tindakan Pencegahan Berulang", "section_summary": "Ringkasan Kecelakaan", "label_cause": "Penyebab Kecelakaan", "label_cost": "Total Biaya Konstruksi", "death": "Kematian", "injury": "Cedera", "fallback_title": "Tidak ditemukan kasus kecelakaan serupa.", "fallback_desc": "Tidak ada data kecelakaan yang cocok dengan proses yang dipilih." },
  "th-TH": { "section_human": "ภาพรวมอุบัติเหตุเกี่ยวกับบุคคล", "label_facility": "ประเภทของสิ่งอำนวยความสะดวก", "label_accident_type": "ประเภทของอุบัติเหตุ", "label_male": "ชาย", "label_female": "หญิง", "section_object": "ภาพรวมวัตถุและความเสียหาย", "label_object": "วัตถุที่เกิดอุบัติเหตุ (หลัก)", "label_damage": "รายละเอียดความเสียหาย", "section_measures": "การดำเนินการและมาตรการตอบโต้", "label_prevention": "มาตรการป้องกันการเกิดซ้ำ", "section_summary": "สรุปอุบัติเหตุ", "label_cause": "สาเหตุของอุบัติเหตุ", "label_cost": "ต้นทุนการก่อสร้างทั้งหมด", "death": "เสียชีวิต", "injury": "บาดเจ็บ", "fallback_title": "ไม่พบกรณีอุบัติเหตุที่คล้ายกัน", "fallback_desc": "ไม่มีข้อมูลอุบัติเหตุที่ตรงกับกระบวนการที่เลือก" },
  "my-MM": { "section_human": "လူ့မတော်တဆမှုခြုံငုံသုံးသပ်ချက်", "label_facility": "စက်ရုံအမျိုးအစား", "label_accident_type": "မတော်တဆမှုအမျိုးအစား", "label_male": "အမျိုးသား", "label_female": "အမျိုးသမီး", "section_object": "အရာဝတ္ထုနှင့် ပျက်စီးမှုခြုံငုံသုံးသပ်ချက်", "label_object": "မတော်တဆမှုအရာဝတ္ထု (အဓိက)", "label_damage": "ပျက်စီးမှုအသေးစိတ်", "section_measures": "လုပ်ဆောင်ချက်များနှင့် တန်ပြန်ဆောင်ရွက်မှုများ", "label_prevention": "ထပ်မံဖြစ်ပွားခြင်းမှ ကာကွယ်ရန် ဆောင်ရွက်ချက်များ", "section_summary": "မတော်တဆမှုအကျဉ်းချုပ်", "label_cause": "မတော်တဆမှုအကြောင်းရင်း", "label_cost": "စုစုပေါင်းတည်ဆောက်မှုကုန်ကျစရိတ်", "death": "သေဆုံးသူ", "injury": "ဒဏ်ရာရသူ", "fallback_title": "အလားတူ မတော်တဆမှု ဖြစ်ရပ်များ မတွေ့ရှိပါ။", "fallback_desc": "ရွေးချယ်ထားသော လုပ်ငန်းစဉ်နှင့် ကိုက်ညီသော မတော်တဆမှု ဒေတာ မရှိပါ။" },
  "km-KH": { "section_human": "ទិដ្ឋភាពទូទៅនៃគ្រោះថ្នាក់មនុស្ស", "label_facility": "ប្រភេទនៃទីកន្លែង", "label_accident_type": "ប្រភេទគ្រោះថ្នាក់", "label_male": "បុរស", "label_female": "ស្ត្រី", "section_object": "ទិដ្ឋភាពទូទៅនៃវត្ថុនិងការខូចខាត", "label_object": "វត្ថុគ្រោះថ្នាក់ (ចម្បង)", "label_damage": "ព័ត៌មានលម្អិតអំពីការខូចខាត", "section_measures": "សកម្មភាពនិងវិធានការណ៍ឆ្លើយតប", "label_prevention": "វិធានការណ៍បង្ការការកើតឡើងវិញ", "section_summary": "សេចក្តីសង្ខេបនៃគ្រោះថ្នាក់", "label_cause": "មូលហេតុនៃគ្រោះថ្នាក់", "label_cost": "ថ្លៃសាងសង់សរុប", "death": "ស្លាប់", "injury": "របួស", "fallback_title": "រកមិនឃើញករណីគ្រោះថ្នាក់ស្រដៀងគ្នាទេ។", "fallback_desc": "គ្មានទិន្នន័យគ្រោះថ្នាក់ដែលត្រូវគ្នានឹងដំណើរការដែលបានជ្រើសរើសទេ។" }
};


const TableRow: React.FC<{
    label: string;
    originalValue: string | number | null;
    translatedValue?: string | number | null;
    onSpeak: (text: string) => void;
    lang: string;
}> = ({ label, originalValue, translatedValue, onSpeak, lang }) => {
    const displayOriginal = (originalValue === null || originalValue === '미입력' || originalValue === '' ? '-' : String(originalValue));
    const isKorean = lang === 'ko-KR';
    const displayTranslated = !isKorean && translatedValue && (translatedValue !== '미입력' && translatedValue !== '') ? String(translatedValue) : null;
    const speakable = typeof displayTranslated === 'string' && displayTranslated !== '-';

    return (
        <div className="p-3 sm:grid sm:grid-cols-3 sm:gap-4 sm:p-0">
            <div className="font-semibold text-slate-600 sm:bg-slate-50 sm:p-3 sm:col-span-1">{label}</div>
            <div className="sm:p-3 sm:col-span-2 text-slate-800 flex items-start">
                <div className='leading-relaxed flex-1'>
                    {isKorean || !displayTranslated ? (
                        <p className="whitespace-pre-wrap">{displayOriginal}</p>
                    ) : (
                        (() => {
                            const originalLines = displayOriginal.split('\n');
                            const translatedLines = (displayTranslated || '').split('\n');
                            const maxLines = Math.max(originalLines.length, translatedLines.length);
                            return Array.from({ length: maxLines }).map((_, i) => (
                                <p key={i}>
                                    {originalLines[i] || ''}
                                    <span className="text-sky-700 italic"> / {translatedLines[i] || ''}</span>
                                </p>
                            ));
                        })()
                    )}
                </div>
                {speakable && (
                    <button onClick={() => onSpeak(displayTranslated as string)} className="ml-2 text-sky-500 hover:text-sky-700 pdf-hide flex-shrink-0" aria-label="Speak translated text">
                        <SpeakerIcon className="w-4 h-4" />
                    </button>
                )}
            </div>
        </div>
    );
};


const AccidentTable: React.FC<{
    icon: React.ReactNode;
    title: string;
    translatedTitle?: string;
    isKorean: boolean;
    children: React.ReactNode;
}> = ({ icon, title, translatedTitle, isKorean, children }) => (
    <div className="overflow-hidden rounded-lg border border-slate-200">
        <div className="p-3 bg-slate-100 border-b border-slate-200">
          <h4 className="text-lg font-bold text-slate-700 flex items-center gap-2">
              {icon}
              <span>
                {title}
                {!isKorean && translatedTitle && <span className="text-md text-sky-700 italic font-normal">{` / ${translatedTitle}`}</span>}
              </span>
          </h4>
        </div>
        <div className="divide-y divide-slate-200">
            {children}
        </div>
    </div>
);


export const AccidentCaseDisplay: React.FC<AccidentCaseDisplayProps> = ({ cases, translatedCases, onSpeak, lang }) => {
    const isKorean = lang === 'ko-KR';
    const t = labels[lang] || labels['en-US'];
    const t_ko = labels['ko-KR'];

    if (!cases || cases.length === 0) {
         return (
            <div className="text-center py-10 px-6 bg-white rounded-lg shadow-md border border-slate-200">
                <h3 className="text-lg font-semibold text-slate-700">{t.fallback_title}</h3>
                <p className="text-slate-500 mt-2">{t.fallback_desc}</p>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {cases.map((accident, index) => {
                const translatedAccident = translatedCases?.[index];

                return (
                    <div key={index} className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                        <div className="p-5 bg-slate-100 border-b-2 border-slate-300">
                            <h3 className='text-slate-800 text-xl font-bold'>
                                {accident['사고명']}
                                {!isKorean && translatedAccident?.['사고명'] && (
                                  <span className="text-lg text-sky-700 italic font-normal"> / {translatedAccident['사고명']}</span>
                                )}
                            </h3>
                        </div>
                        
                        <div className="p-6 space-y-6">
                            <AccidentTable icon={<UsersIcon className="w-5 h-5 text-slate-500"/>} title={t_ko.section_human} translatedTitle={t.section_human} isKorean={isKorean}>
                                <TableRow label={`${t_ko.label_facility}${!isKorean ? ` / ${t.label_facility}` : ''}`} originalValue={accident['공공_민간']} translatedValue={translatedAccident?.['공공_민간']} onSpeak={onSpeak} lang={lang} />
                                <TableRow label={`${t_ko.label_accident_type}${!isKorean ? ` / ${t.label_accident_type}` : ''}`} originalValue={accident['인적사고종류']} translatedValue={translatedAccident?.['인적사고종류']} onSpeak={onSpeak} lang={lang} />
                                <TableRow label={`${t_ko.label_male}${!isKorean ? ` / ${t.label_male}` : ''}`} originalValue={`${t_ko.death} ${accident['남성 사망자']} / ${t_ko.injury} ${accident['남성 부상자']}`} translatedValue={!isKorean ? `${t.death} ${accident['남성 사망자']} / ${t.injury} ${accident['남성 부상자']}` : ''} onSpeak={onSpeak} lang={lang} />
                            </AccidentTable>

                            <AccidentTable icon={<ClipboardListIcon className="w-5 h-5 text-slate-500"/>} title={t_ko.section_object} translatedTitle={t.section_object} isKorean={isKorean}>
                                <TableRow label={`${t_ko.label_object}${!isKorean ? ` / ${t.label_object}` : ''}`} originalValue={accident['사고객체(대분류)']} translatedValue={translatedAccident?.['사고객체(대분류)']} onSpeak={onSpeak} lang={lang} />
                                <TableRow label={`${t_ko.label_damage}${!isKorean ? ` / ${t.label_damage}` : ''}`} originalValue={accident['피해내용']} translatedValue={translatedAccident?.['피해내용']} onSpeak={onSpeak} lang={lang} />
                            </AccidentTable>

                            <AccidentTable icon={<ShieldCheckIcon className="w-5 h-5 text-slate-500"/>} title={t_ko.section_measures} translatedTitle={t.section_measures} isKorean={isKorean}>
                                <TableRow label={`${t_ko.label_prevention}${!isKorean ? ` / ${t.label_prevention}` : ''}`} originalValue={accident['재발방지대책']} translatedValue={translatedAccident?.['재발방지대책']} onSpeak={onSpeak} lang={lang} />
                            </AccidentTable>

                             <AccidentTable icon={<ExclamationTriangleIcon className="w-5 h-5 text-slate-500"/>} title={t_ko.section_summary} translatedTitle={t.section_summary} isKorean={isKorean}>
                                 <TableRow label={`${t_ko.label_cause}${!isKorean ? ` / ${t.label_cause}` : ''}`} originalValue={`${accident['사고원인-대분류']} > ${accident['사고원인-중분류']}`} translatedValue={translatedAccident ? `${translatedAccident['사고원인-대분류']} > ${translatedAccident['사고원인-중분류']}` : ''} onSpeak={onSpeak} lang={lang} />
                                <TableRow label={`${t_ko.label_cost}${!isKorean ? ` / ${t.label_cost}` : ''}`} originalValue={accident['공사비']} translatedValue={translatedAccident?.['공사비']} onSpeak={onSpeak} lang={lang} />
                            </AccidentTable>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};