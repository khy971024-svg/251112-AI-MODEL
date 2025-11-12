
export interface SafetyAnalysisItem {
  hazard: string;
  improvement: string;
  regulation: string;
  regulationKey?: string;
}

export interface SafetyCategory {
  categoryTitle: string;
  safetyItems: SafetyAnalysisItem[];
}

export interface ProcessStepAnalysis {
  stepTitle: string;
  categories: SafetyCategory[];
}

export interface ProcessAnalysisData {
  [key: string]: {
    processAnalysis: ProcessStepAnalysis[];
  };
}

export interface AnalysisResult {
  processAnalysis?: ProcessStepAnalysis[];
  accidents?: AccidentData[];
  flowchart?: FlowchartStep[];
}

export interface TranslatedData {
    processAnalysis: ProcessStepAnalysis[];
    accidents: AccidentData[];
    regulations: { [key: string]: { title: string; content: string } };
    flowchart: FlowchartStep[];
}

export interface FlowchartStep {
  title: string;
  description: string;
  equipment: string;
  materials: string;
  imageUrl?: string;
}

// FIX: Add the missing AISuggestedRegulation interface to resolve import errors.
export interface AISuggestedRegulation {
  regulation: string;
  regulationKey: string;
  reason: string;
}

export interface RegulationContent {
  [key: string]: {
    title: string;
    content: string;
  };
}

export interface AccidentData {
  "10이상-20미만 부상자": number;
  "10이상-20미만 사망자": number;
  "20이상-30미만 부상자": number;
  "20이상-30미만 사망자": number;
  "30이상-40미만 부상자": number;
  "30이상-40미만 사망자": number;
  "40이상-50미만 부상자": number;
  "40이상-50미만 사망자": number;
  "50이상-60미만 부상자": number;
  "50이상-60미만 사망자": number;
  "60이상 부상자": number;
  "60이상 사망자": number;
  개인보호조치여부: string;
  공공_민간: string;
  공사비: string;
  공사시작일: string;
  공사종료일: string;
  공사종류: string;
  공정율: string;
  "공종(대분류)": string;
  "공종(소분류)": string;
  구체적사고원인: string;
  낙찰율: string;
  날씨: string;
  "남성 부상자": number;
  "남성 사망자": number;
  "내국인 부상자": number;
  "내국인 사망자": number;
  물적사고종류: string;
  부상자: number;
  "사고객체(대분류)": string;
  "사고객체(소분류)": string;
  사고경위: string | null;
  사고명: string;
  "사고발생후 조치사항": string | null;
  사고신고사유: string;
  "사고원인(보조원인1)": string;
  "사고원인(보조원인2)": string;
  "사고원인-대분류": string;
  "사고원인-소분류": string;
  "사고원인-중분류": string;
  "사고위치 부위": string;
  "사고위치 부위(직접입력)": string;
  "사고위치 장소": string;
  "사고위치 장소(직접입력)": string;
  사고일시: string;
  사고조사방법: string;
  사망자: number;
  설계안정성검토: string;
  습도: string;
  "시설물 대분류": string;
  "시설물 소분류": string;
  "시설물 중분류": string;
  안전관리계획: string;
  안전방호조치여부: string;
  "여성 부상자": number;
  "여성 사망자": number;
  연면적: string;
  온도: string;
  "외국인 부상자": number;
  "외국인 사망자": number;
  인적사고종류: string;
  "인적사고종류(대분류)": string;
  작업자수: string;
  작업프로세스: string;
  재발방지대책: string | null;
  지상층수: string;
  지하층수: string;
  피해금액: string;
  피해내용: string;
  "해당공종 공사비": string;
  "해당공종 공사시작일": string;
  "해당공종 공사종료일": string;
  향후조치계획: string | null;
}