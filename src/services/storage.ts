import { Questionnaire } from "@/types";

const STORAGE_KEY = "wenjuan_ai_data";

const MOCK_DATA: Questionnaire[] = [
  {
    id: "1",
    title: "Customer Satisfaction Survey",
    description: "Help us improve our services",
    createdAt: Date.now(),
    status: "published",
    questions: [
      { id: "q1", type: "choice", title: "How likely are you to recommend us?", options: ["Very Likely", "Likely", "Unlikely"] }
    ]
  },
  {
    id: "2",
    title: "Employee Wellness Check",
    description: "Weekly health status update",
    createdAt: Date.now() - 86400000,
    status: "draft",
    questions: [
      { id: "q1", type: "text", title: "How are you feeling today?" }
    ]
  }
];

export const StorageService = {
  getQuestionnaires: (): Questionnaire[] => {
    if (typeof window === "undefined") return [];
    
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_DATA));
      return MOCK_DATA;
    }
    return JSON.parse(data);
  },

  addQuestionnaire: (q: Questionnaire) => {
    const current = StorageService.getQuestionnaires();
    const updated = [q, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  },

  deleteQuestionnaire: (id: string) => {
    const current = StorageService.getQuestionnaires();
    const updated = current.filter(q => q.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  }
};
