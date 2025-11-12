
// FIX: Import 'GoogleGenAI' from '@google/genai' and initialize according to the latest guidelines.
// FIX: Add GenerateContentResponse for proper typing of API responses.
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import type { ProcessStepAnalysis, FlowchartStep, AnalysisResult, TranslatedData, RegulationContent } from '../types';

// FIX: Initialize the GenAI client using a named `apiKey` parameter from `process.env.API_KEY`.
// This resolves the original error and aligns with current best practices.
// The deprecated `getGenerativeModel` call has been removed.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper function for retrying API calls on rate limit errors
const withRetry = async <T>(fn: () => Promise<T>, retries = 2, delay = 1000): Promise<T> => {
  try {
    return await fn();
  } catch (error: any) {
    if (retries > 0) {
      let isRateLimitError = false;
      if (error && error.message) {
        try {
          const errorObj = JSON.parse(error.message);
          if (errorObj?.error?.status === 'RESOURCE_EXHAUSTED' || errorObj?.error?.code === 429) {
            isRateLimitError = true;
          }
        } catch (e) { /* not a JSON error message */ }
      }
      
      if (isRateLimitError) {
        console.warn(`Rate limit hit. Retrying in ${delay}ms... (${retries} retries left)`);
        await new Promise(res => setTimeout(res, delay));
        return withRetry(fn, retries - 1, delay * 2); // Exponential backoff
      }
    }
    // If not a rate limit error or no retries left, re-throw
    throw error;
  }
};

const handleGeminiError = (e: any, defaultMessage: string): never => {
    let userFacingMessage = defaultMessage;
    let consoleLogMessage = `Unknown Gemini API error: ${e}`; // Default for console
    
    if (e && e.message) {
        try {
            const errorObj = JSON.parse(e.message); // This might fail if e.message is not JSON
            consoleLogMessage = `Raw Gemini Error: ${JSON.stringify(errorObj)}`; // Log raw to console
            if (errorObj && errorObj.error && errorObj.error.code === 429) {
                const docLink = errorObj.error.message.split(' For more information on this error, head to: ')[1]?.split('. To monitor your current usage')[0];
                userFacingMessage = `API 할당량 초과: ${errorObj.error.message}. 자세한 정보는 ${docLink ? `<a href="${docLink}" target="_blank" rel="noopener noreferrer" class="underline text-blue-600 hover:text-blue-800">여기</a>` : '관련 문서'}에서 확인해주세요.`;
            } else {
                userFacingMessage = `AI 응답 오류: ${errorObj.error?.message || defaultMessage}`;
            }
        } catch (parseError) {
            consoleLogMessage = `Gemini API Error (non-JSON message or JS Error object): ${e.message}`;
            userFacingMessage = `AI 응답 오류: ${e.message || defaultMessage}`;
        }
    } else if (typeof e === 'string') { // Handle cases where 'e' itself is a string error (less common for API, but for custom throws)
        consoleLogMessage = `Gemini API Error (string): ${e}`;
        userFacingMessage = `AI 응답 오류: ${e || defaultMessage}`;
    }
    
    console.error(consoleLogMessage); // Log the raw details or cleaned message to console for debugging
    throw new Error(userFacingMessage); // Throw user-friendly message for App.tsx to display
};

const parseAndCheckGeminiResponse = (text: string, defaultMessage: string) => {
    let jsonText = text.replace(/```json\n|```/g, '').trim();
    let parsed: any;

    try {
        parsed = JSON.parse(jsonText);
    } catch (parseError) {
        // This catches malformed JSON from the AI's *intended* output
        console.error(`Failed to parse expected AI response JSON for ${defaultMessage}:`, jsonText, parseError);
        throw new Error(`AI 응답 형식 오류: ${defaultMessage} 결과를 파싱할 수 없습니다. 다시 시도해주세요.`);
    }

    // Check if the parsed content is actually an API error payload (e.g., Gemini sometimes returns 200 with error JSON in body)
    if (parsed && typeof parsed === 'object' && parsed.error && parsed.error.code) {
        // If it's an API error disguised as a 200 response text, re-throw it through the handler
        const error = new Error(JSON.stringify(parsed)); // Create an Error object with the raw error message
        throw error; // This will be caught by the outer catch and handled by handleGeminiError
    }

    return parsed;
};

export const identifyProcess = async ({ text, processList }: { text: string, processList: string[] }): Promise<string> => {
    const prompt = `다음은 건설 공정 목록이야: [${processList.join(', ')}]. 사용자가 입력한 작업 내용에 가장 적합한 공정 이름을 위 목록에서 하나만 골라줘. 다른 말은 하지 말고 정확한 공정 이름만 대답해줘. 작업 내용: "${text}"`;
    // FIX: Updated API call to use `ai.models.generateContent` with a valid model and correct text extraction.
    try {
        // FIX: Explicitly type the response to resolve 'unknown' type issue and ensure access to '.text' property.
        const result: GenerateContentResponse = await withRetry(() => ai.models.generateContent({
            model: 'gemini-flash-latest',
            contents: prompt,
        }));
        const identifiedProcess = result.text.trim();
        // Even if it's text, check for API error JSON in text response (unlikely for pure text, but safer)
        if (identifiedProcess.startsWith('{') && identifiedProcess.endsWith('}')) {
            try {
                const parsed = JSON.parse(identifiedProcess);
                if (parsed.error && parsed.error.code) {
                    throw new Error(JSON.stringify(parsed)); // Re-throw as an Error object for handleGeminiError
                }
            } catch (parseError) {
                // Not a valid JSON error, proceed
            }
        }

        if (processList.includes(identifiedProcess)) {
            return identifiedProcess;
        }
        throw new Error("적합한 공정을 찾지 못했습니다.");
    } catch (e) {
        handleGeminiError(e, "공정 식별에 실패했습니다.");
    }
};

export const translateData = async (dataToTranslate: Partial<TranslatedData>, language: string): Promise<TranslatedData> => {
    const prompt = `
        다음 한국어 JSON 데이터를 '${language}' 언어로 번역해줘.
        JSON 구조는 그대로 유지하고, 문자열 값만 번역해줘.
        번역할 데이터:
        ${JSON.stringify(dataToTranslate, null, 2)}

        번역된 JSON 객체만 반환해줘. 다른 설명은 필요 없어.
    `;
    try {
        // FIX: Updated API call to use `ai.models.generateContent` with a valid model and correct text extraction.
        // FIX: Explicitly type the response to resolve 'unknown' type issue and ensure access to '.text' property.
        const response: GenerateContentResponse = await withRetry(() => ai.models.generateContent({
            model: 'gemini-flash-latest',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
            },
        }));
        const text = response.text;
        
        const parsed = parseAndCheckGeminiResponse(text, "번역");

        return parsed;
    } catch (e) {
        handleGeminiError(e, "데이터 번역에 실패했습니다.");
    }
};

export const getAIRecommendation = async (input: string) => {
    try {
        const prompt = `너는 안전보건 관련 법령 전문가야. 사용자 입력에서 산업안전보건기준에 관한 규칙의 조항 번호(예: 제605조)를 찾아내고, 정확한 법령 제목과 함께 JSON 형식으로 반환해. 예시: {"lawId": "산업안전보건기준에 관한 규칙 제605조", "summary": "소음 작업장 등의 관리"}`;
        // FIX: Updated API call to use `ai.models.generateContent` with a valid model and correct text extraction.
        // FIX: Explicitly type the response to resolve 'unknown' type issue and ensure access to '.text' property.
        const response: GenerateContentResponse = await withRetry(() => ai.models.generateContent({
            model: 'gemini-flash-latest',
            contents: `${prompt}\n\n사용자 입력: ${input}`,
            config: {
                responseMimeType: "application/json",
            },
        }));
        const text = response.text;
        try {
            const parsed = JSON.parse(text);
            // Check if this parsed JSON is an API error payload
            if (parsed && typeof parsed === 'object' && parsed.error && parsed.error.code) {
                throw new Error(JSON.stringify(parsed)); // Re-throw as an Error object for handleGeminiError
            }
            return parsed;
        } catch (parseOrReThrowError) {
            // If JSON.parse fails or if an API error was re-thrown, handle it.
            if (parseOrReThrowError instanceof Error && parseOrReThrowError.message.startsWith('{')) { // It's a re-thrown API error
                throw parseOrReThrowError; // Let outer catch handle it via handleGeminiError
            }
            console.warn("Failed to parse AI recommendation JSON, returning default:", text, parseOrReThrowError);
            return { lawId: null, summary: '법령을 식별할 수 없습니다.' };
        }
    } catch (e) { // Changed `err` to `e` for consistency
        handleGeminiError(e, "AI 추천 법령을 가져오는 데 실패했습니다.");
    }
};
