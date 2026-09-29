import { Check, Clock } from "lucide-react";

export default function ExamTag({ done, label }: { done: boolean; label: string }) {
  return done ? (
    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-sky-50 text-sky-700 border border-sky-100">
      <Check size={8} />
      {label}
    </span>
  ) : (
    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-400 border border-slate-200">
      <Clock size={8} />
      {label}
    </span>
  );
}
