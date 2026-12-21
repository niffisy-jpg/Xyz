import { useEffect } from 'react';
import { X, Filter } from 'lucide-react';
import type { ExcludedSubject } from '../types/study';

interface ExcludedModalProps {
  open: boolean;
  onClose: () => void;
  excludedSubjects: ExcludedSubject[];
}

export function ExcludedModal({ open, onClose, excludedSubjects }: ExcludedModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="excluded-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <Filter className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2 id="excluded-modal-title" className="text-base font-bold text-slate-900">
                วิชาที่ตัดทิ้งสำหรับ ม.6/603 ({excludedSubjects.length} วิชา)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                คัดกรองตามเอกสารรายละเอียดการสอบกลางภาค 2/2569 — ไม่นำมาปนในคลังข้อสอบหรือผลวิเคราะห์ของห้อง 603
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-4 divide-y divide-slate-100">
          {excludedSubjects.map((item) => (
            <div key={item.code} className="py-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  <span className="font-mono text-xs text-slate-500 mr-2">{item.code}</span>
                  {item.name}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">{item.reason}</p>
              </div>
              <span className="shrink-0 text-[11px] font-medium text-slate-500 tabular-nums">
                {item.rooms}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-6 py-3 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#16324f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0e2238]"
          >
            เข้าใจแล้ว
          </button>
        </div>
      </div>
    </div>
  );
}
