import type { AccidentData } from '../types';

export const getSimilarAccidents = async (processName: string): Promise<AccidentData[]> => {
    if (!processName) return [];

    // Dynamically import data to keep the main bundle small
    const [{ processKeywords }, { accidentData }] = await Promise.all([
        import('../data/processKeywords'),
        import('../data/accidentData')
    ]);
    
    const processNameWords = processName.replace(/작업$/, '').split(' ');
    
    const keywordsForProcess = processKeywords[processName] || processNameWords;
    const keywords = [...keywordsForProcess, ...processNameWords].map(k => k.toLowerCase());
    
    const uniqueKeywords = Array.from(new Set(keywords));

    return accidentData.filter(accident => {
        const searchableText = [
            accident.사고명, accident.사고경위, accident['공종(대분류)'], accident['공종(소분류)'],
            accident['사고객체(대분류)'], accident['사고객체(소분류)'], accident.작업프로세스, accident.구체적사고원인
        ].filter(Boolean).join(' ').toLowerCase();

        return uniqueKeywords.some(keyword => searchableText.includes(keyword));
    }).slice(0, 3);
};
