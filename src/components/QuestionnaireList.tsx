"use client";

import { useState, useEffect } from "react";
import { Questionnaire } from "@/types";
import { StorageService } from "@/services/storage";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, FileText, CalendarDays, Download, Loader2 } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";

export default function QuestionnaireList() {
  const [list, setList] = useState<Questionnaire[]>([]);
  const [exportingId, setExportingId] = useState<string | null>(null);

  useEffect(() => {
    setList(StorageService.getQuestionnaires());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this questionnaire?")) {
      const updated = StorageService.deleteQuestionnaire(id);
      setList(updated);
    }
  };

  const handleExport = async (q: Questionnaire) => {
    try {
      setExportingId(q.id);
      
      const response = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionnaire: q }),
      });

      if (!response.ok) throw new Error("Export failed");

      // Create blob link to download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `survey_${q.title.replace(/\s+/g, "_").toLowerCase()}_export.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

    } catch (error) {
      console.error("Export error:", error);
      alert("Failed to export data. Please try again.");
    } finally {
      setExportingId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Link href="/create">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="h-full min-h-[220px] rounded-2xl border-2 border-dashed border-violet-300 flex flex-col items-center justify-center text-violet-500 bg-white/30 backdrop-blur-sm cursor-pointer hover:bg-violet-50 hover:border-violet-400 transition-all group"
        >
          <div className="p-4 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
            <Plus size={32} className="text-violet-600" />
          </div>
          <span className="font-semibold text-lg text-violet-700">Create New</span>
        </motion.div>
      </Link>

      <AnimatePresence mode="popLayout">
        {list.map((q) => (
          <motion.div
            key={q.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <Card hoverEffect className="h-full flex flex-col relative overflow-hidden group border-transparent">
              {/* Status Badge */}
              <div className={`absolute top-0 right-0 px-3 py-1.5 ${q.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'} rounded-bl-xl text-xs font-bold uppercase tracking-wide`}>
                {q.status}
              </div>

              {/* Icon & Title */}
              <div className="mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-violet-100 rounded-xl flex items-center justify-center text-indigo-600 mb-4 shadow-inner">
                  <FileText size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-1 group-hover:text-violet-700 transition-colors">
                  {q.title}
                </h3>
                <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
                  {q.description || "No description provided."}
                </p>
              </div>

              {/* Stats & Footer */}
              <div className="mt-auto pt-4 border-t border-slate-100/50 flex items-center justify-between">
                <div className="flex items-center text-slate-400 text-xs font-medium">
                  <CalendarDays size={14} className="mr-1.5" />
                  {new Date(q.createdAt).toLocaleDateString(undefined, {
                    month: 'short', day: 'numeric', year: 'numeric'
                  })}
                </div>
                
                <div className="flex items-center gap-1">
                  <div className="text-xs font-semibold bg-slate-100 text-slate-500 px-2 py-1.5 rounded-md mr-1">
                    {q.questions.length} Qs
                  </div>

                  {/* Export Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleExport(q);
                    }}
                    disabled={exportingId === q.id}
                    className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all disabled:opacity-50"
                    title="Export to Excel"
                  >
                    {exportingId === q.id ? (
                      <Loader2 size={18} className="animate-spin text-green-600" />
                    ) : (
                      <Download size={18} />
                    )}
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleDelete(q.id);
                    }}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              
              {/* Gradient Line */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
