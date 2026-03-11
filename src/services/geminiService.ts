import { AIGenerationResponse } from "../types";

// Local AI simulation - no external API required
export const generateNewsContent = async (topic: string): Promise<AIGenerationResponse | null> => {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Predefined templates for local generation
  const templates: AIGenerationResponse[] = [
    {
      category: "خبر عاجل",
      headline: `${topic}: تطورات جديدة في الحدث`,
      body: `تشهد الساحة تطورات مهمة تتعلق بـ "${topic}"، حيث تتابع الجهات المختصة الموقف عن كثب وتعمل على تقييم التداعيات المحتملة.`,
      bulletPoints: [
        `تطورات جديدة حول ${topic}`,
        "تحليلات تشير إلى تأثيرات محتملة على المنطقة",
        "خبراء يدعون إلى متابعة التطورات بدقة"
      ]
    },
    {
      category: "تحليل",
      headline: `${topic}.. قراءة في الأبعاد والتداعيات`,
      body: `يطرح موضوع "${topic}" العديد من التساؤلات حول مستقبل هذا الملف، خاصة في ظل التحولات الإقليمية والدولية الراهنة.`,
      bulletPoints: [
        `قراءة شاملة لأبعاد ${topic}`,
        "تحليل للتداعيات المحتملة على المستوى الإقليمي",
        "سيناريوهات متعددة للمستقبل القريب"
      ]
    },
    {
      category: "تقرير خاص",
      headline: `ملف ${topic}: حقائق وأرقام`,
      body: `نستعرض في هذا التقرير أبرز الحقائق والأرقام المتعلقة بـ "${topic}"، في محاولة لإلقاء الضوء على مختلف جوانب هذا الموضوع المهم.`,
      bulletPoints: [
        `حقائق مهمة حول ${topic}`,
        "أرقام وإحصائيات ذات صلة بالموضوع",
        "آراء خبراء ومحللين متخصصين"
      ]
    },
    {
      category: "عاجل",
      headline: `${topic}: مستجدات اللحظة`,
      body: `تتوالى التطورات بشأن "${topic}"، حيث تُظهر المعطيات الجديدة تحولات مهمة تستدعي المتابعة والتحليل.`,
      bulletPoints: [
        `مستجدات جديدة في ملف ${topic}`,
        "تحركات على المستويين المحلي والدولي",
        "توقعات بمزيد من التطورات قريباً"
      ]
    }
  ];

  // Select a random template
  const randomIndex = Math.floor(Math.random() * templates.length);
  return templates[randomIndex];
};
