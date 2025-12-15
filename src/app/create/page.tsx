"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { StorageService } from "@/services/storage";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, X, AlignLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Questionnaire, Question } from "@/types";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export default function CreatePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [error, setError] = useState("");

  const addQuestion = (type: 'text' | 'choice') => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      type,
      title: "",
      options: type === 'choice' ? ["Option 1", "Option 2"] : undefined
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, ...updates } : q));
  };

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const updateOption = (qId: string, optIndex: number, value: string) => {
    setQuestions(questions.map(q => {
      if (q.id !== qId || !q.options) return q;
      const newOptions = [...q.options];
      newOptions[optIndex] = value;
      return { ...q, options: newOptions };
    }));
  };

  const addOption = (qId: string) => {
    setQuestions(questions.map(q => {
      if (q.id !== qId || !q.options) return q;
      return { ...q, options: [...q.options, `Option ${q.options.length + 1}`] };
    }));
  };

  const removeOption = (qId: string, optIndex: number) => {
    setQuestions(questions.map(q => {
      if (q.id !== qId || !q.options) return q;
      return { ...q, options: q.options.filter((_, i) => i !== optIndex) };
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Please enter a questionnaire title.");
      return;
    }

    if (questions.length === 0) {
      setError("Please add at least one question.");
      return;
    }

    const invalidQuestions = questions.some(q => !q.title.trim());
    if (invalidQuestions) {
      setError("All questions must have a title.");
      return;
    }

    const newQ: Questionnaire = {
      id: Date.now().toString(),
      title,
      description,
      createdAt: Date.now(),
      status: "published",
      questions
    };

    StorageService.addQuestionnaire(newQ);
    router.push("/success");
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center text-slate-500 hover:text-violet-600 transition-colors">
            <ArrowLeft size={20} className="mr-2" /> Back to Dashboard
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Main Info Card */}
          <Card className="border-t-4 border-t-violet-500">
            <div className="space-y-4">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-3xl font-bold bg-transparent border-b-2 border-transparent focus:border-violet-200 focus:outline-none placeholder:text-slate-300 transition-colors"
                placeholder="Questionnaire Title"
                autoFocus
              />
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full text-slate-600 bg-transparent resize-none focus:outline-none placeholder:text-slate-300"
                placeholder="Form description (optional)"
                rows={2}
              />
            </div>
          </Card>

          {/* Question List */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {questions.map((q, index) => (
                <motion.div
                  key={q.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <Card className="relative group hover:border-violet-200 transition-colors">
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        type="button"
                        onClick={() => removeQuestion(q.id)}
                        className="p-2 text-slate-400 hover:text-red-500 rounded-full hover:bg-red-50 transition-colors"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="flex gap-4">
                      <div className="pt-3 text-slate-400 font-medium text-sm w-6">
                        {index + 1}.
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "text-xs font-bold px-2 py-1 rounded",
                            q.type === 'text' ? "bg-blue-100 text-blue-700" : "bg-pink-100 text-pink-700"
                          )}>
                            {q.type === 'text' ? 'TEXT ANSWER' : 'SINGLE CHOICE'}
                          </span>
                        </div>
                        
                        <input
                          type="text"
                          value={q.title}
                          onChange={(e) => updateQuestion(q.id, { title: e.target.value })}
                          className="w-full text-lg font-medium bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:bg-white focus:ring-2 focus:ring-violet-100 focus:border-violet-300 outline-none transition-all placeholder:text-slate-300"
                          placeholder="What is your question?"
                        />

                        {q.type === 'choice' && q.options && (
                          <div className="space-y-2 pl-1">
                            {q.options.map((opt, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                                <input
                                  type="text"
                                  value={opt}
                                  onChange={(e) => updateOption(q.id, i, e.target.value)}
                                  className="flex-1 text-sm text-slate-600 bg-transparent border-b border-transparent focus:border-slate-300 focus:outline-none px-1 py-0.5"
                                  placeholder={`Option ${i + 1}`}
                                />
                                {q.options.length > 2 && (
                                  <button
                                    type="button"
                                    onClick={() => removeOption(q.id, i)}
                                    className="text-slate-300 hover:text-red-400"
                                  >
                                    <X size={14} />
                                  </button>
                                )}
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => addOption(q.id)}
                              className="text-xs text-violet-600 font-medium hover:underline pl-6"
                            >
                              + Add Option
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Add Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => addQuestion('choice')}
              className="h-24 flex-col gap-2 border-dashed border-2 hover:border-pink-300 hover:bg-pink-50/50 group"
            >
              <div className="p-2 bg-pink-100 text-pink-600 rounded-full group-hover:scale-110 transition-transform">
                <CheckCircle2 size={24} />
              </div>
              <span className="text-slate-600 font-medium">Add Choice Question</span>
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => addQuestion('text')}
              className="h-24 flex-col gap-2 border-dashed border-2 hover:border-blue-300 hover:bg-blue-50/50 group"
            >
              <div className="p-2 bg-blue-100 text-blue-600 rounded-full group-hover:scale-110 transition-transform">
                <AlignLeft size={24} />
              </div>
              <span className="text-slate-600 font-medium">Add Text Question</span>
            </Button>
          </div>

          {/* Footer Actions */}
          <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md border-t border-slate-200 p-4 z-50">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <div className="text-red-500 text-sm font-medium">{error}</div>
              <div className="flex gap-4">
                <Link href="/">
                  <Button type="button" variant="ghost">Cancel</Button>
                </Link>
                <Button type="submit" size="lg" className="px-8 shadow-violet-500/20">
                  Save & Publish
                </Button>
              </div>
            </div>
          </div>
          <div className="h-20" /> {/* Spacer for fixed footer */}
        </form>
      </motion.div>
    </div>
  );
}
