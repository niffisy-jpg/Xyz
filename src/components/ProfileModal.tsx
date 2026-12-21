import { useState, useEffect, useRef } from 'react';
import { X, UserPlus, Download, Upload, Trash2, RotateCcw, Sparkles, Check } from 'lucide-react';
import type { StudentProfile } from '../types/study';
import { formatSavedTime } from '../utils/storage';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  profiles: StudentProfile[];
  activeProfile: StudentProfile;
  lastSavedAt?: number;
  onSwitchProfile: (profileId: string) => void;
  onCreateProfile: (name: string, seatNumber: string) => void;
  onRenameProfile: (profileId: string, name: string, seatNumber: string) => void;
  onUpdateTarget: (profileId: string, targetPct: number) => void;
  onDeleteProfile: (profileId: string) => void;
  onResetProfile: (profileId: string) => void;
  onLoadDemo: () => void;
  onExportJson: () => void;
  onImportJson: (raw: string) => boolean;
}

export function ProfileModal({
  open,
  onClose,
  profiles,
  activeProfile,
  lastSavedAt,
  onSwitchProfile,
  onCreateProfile,
  onRenameProfile,
  onUpdateTarget,
  onDeleteProfile,
  onResetProfile,
  onLoadDemo,
  onExportJson,
  onImportJson,
}: ProfileModalProps) {
  const [newName, setNewName] = useState('');
  const [newSeat, setNewSeat] = useState('');
  const [editName, setEditName] = useState(activeProfile.name);
  const [editSeat, setEditSeat] = useState(activeProfile.seatNumber ?? '');
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setEditName(activeProfile.name);
    setEditSeat(activeProfile.seatNumber ?? '');
    setConfirmReset(false);
  }, [activeProfile.id, activeProfile.name, activeProfile.seatNumber]);

  useEffect(() => {
    if (!open) return;
    setFeedback(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      setFeedback({ kind: 'err', text: 'กรุณากรอกชื่อนักเรียนก่อนสร้างโปรไฟล์' });
      return;
    }
    onCreateProfile(newName.trim(), newSeat.trim());
    setNewName('');
    setNewSeat('');
    setFeedback({ kind: 'ok', text: 'สร้างโปรไฟล์ใหม่เรียบร้อยแล้ว' });
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result ?? ''));
      setFeedback(
        ok
          ? { kind: 'ok', text: 'นำเข้าข้อมูลสำรองสำเร็จแล้ว' }
          : { kind: 'err', text: 'ไฟล์ JSON ไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง' },
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="profile-modal-title" className="text-base font-bold text-slate-900">
              จัดการโปรไฟล์นักเรียน ม.6/603
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              แยกสถิติ กราฟพัฒนาการ และคลังข้อที่ทำผิดของแต่ละคนไว้ในเครื่องนี้
            </p>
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

        <div className="overflow-y-auto px-6 py-5 space-y-6">
          {feedback && (
            <div
              className={`rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                feedback.kind === 'ok'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-rose-200 bg-rose-50 text-rose-800'
              }`}
              role="status"
            >
              {feedback.text}
            </div>
          )}

          {/* Switch profiles */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold text-slate-700">สลับโปรไฟล์ที่ใช้งาน ({profiles.length})</h3>
            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {profiles.map((p) => {
                const isActive = p.id === activeProfile.id;
                const correct = p.attempts.filter((a) => a.isCorrect).length;
                const acc = p.attempts.length ? Math.round((correct / p.attempts.length) * 100) : 0;
                return (
                  <div key={p.id} className="flex items-center justify-between gap-3 px-4 py-3">
                    <button
                      type="button"
                      onClick={() => onSwitchProfile(p.id)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isActive ? 'bg-[#16324f] text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {isActive ? <Check className="h-4 w-4" aria-hidden="true" /> : p.name.slice(0, 1)}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-slate-900">
                          {p.name}
                          {p.seatNumber ? ` (เลขที่ ${p.seatNumber})` : ''}
                        </span>
                        <span className="block text-[11px] text-slate-500 tabular-nums">
                          ทำแล้ว {p.attempts.length} ข้อ · แม่นยำ {p.attempts.length ? `${acc}%` : '-'} · เป้า {p.targetScorePct}%
                        </span>
                      </span>
                    </button>

                    {profiles.length > 1 && (
                      confirmDeleteId === p.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteProfile(p.id);
                              setConfirmDeleteId(null);
                              setFeedback({ kind: 'ok', text: 'ลบโปรไฟล์เรียบร้อยแล้ว' });
                            }}
                            className="rounded bg-rose-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-rose-700"
                          >
                            ยืนยันลบ
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded border border-slate-300 px-2 py-1 text-[11px] text-slate-600"
                          >
                            ยกเลิก
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          aria-label={`ลบโปรไฟล์ ${p.name}`}
                          onClick={() => setConfirmDeleteId(p.id)}
                          className="rounded p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active profile settings */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-4">
            <h3 className="text-xs font-bold text-slate-700">ตั้งค่าโปรไฟล์ปัจจุบัน</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label htmlFor="edit-profile-name" className="block text-[11px] text-slate-600 mb-1">ชื่อโปรไฟล์</label>
                <input
                  id="edit-profile-name"
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="edit-profile-seat" className="block text-[11px] text-slate-600 mb-1">เลขที่ (ถ้ามี)</label>
                <input
                  id="edit-profile-seat"
                  type="text"
                  value={editSeat}
                  onChange={(e) => setEditSeat(e.target.value)}
                  placeholder="เช่น 14"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex-1 min-w-[200px]">
                <label htmlFor="target-score-range" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>เป้าหมายคะแนน</span>
                  <span className="font-mono font-bold tabular-nums text-[#16324f]">{activeProfile.targetScorePct}%</span>
                </label>
                <input
                  id="target-score-range"
                  type="range"
                  min={50}
                  max={100}
                  step={5}
                  value={activeProfile.targetScorePct}
                  onChange={(e) => onUpdateTarget(activeProfile.id, Number(e.target.value))}
                  className="w-full accent-[#16324f]"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  onRenameProfile(activeProfile.id, editName.trim() || activeProfile.name, editSeat.trim());
                  setFeedback({ kind: 'ok', text: 'บันทึกชื่อโปรไฟล์แล้ว' });
                }}
                className="rounded-lg bg-[#16324f] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0e2238]"
              >
                บันทึกชื่อ
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => {
                  onLoadDemo();
                  setFeedback({ kind: 'ok', text: 'โหลดประวัติตัวอย่างเพื่อให้เห็นกราฟพัฒนาการแล้ว' });
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#be185d]" aria-hidden="true" />
                โหลดประวัติตัวอย่าง
              </button>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  ล้างสถิติโปรไฟล์นี้
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onResetProfile(activeProfile.id);
                      setConfirmReset(false);
                      setFeedback({ kind: 'ok', text: 'ล้างประวัติของโปรไฟล์นี้เรียบร้อยแล้ว' });
                    }}
                    className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                  >
                    ยืนยันล้างทั้งหมด
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-600"
                  >
                    ยกเลิก
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Create new profile */}
          <form onSubmit={handleCreate} className="space-y-2.5">
            <h3 className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
              เพิ่มโปรไฟล์เพื่อนร่วมห้องใหม่
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
              <input
                type="text"
                placeholder="ชื่อเล่นหรือชื่อ–นามสกุล"
                aria-label="ชื่อโปรไฟล์ใหม่"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="sm:col-span-6 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="เลขที่"
                aria-label="เลขที่โปรไฟล์ใหม่"
                value={newSeat}
                onChange={(e) => setNewSeat(e.target.value)}
                className="sm:col-span-3 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="sm:col-span-3 rounded-lg bg-[#16324f] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0e2238]"
              >
                เพิ่มโปรไฟล์
              </button>
            </div>
          </form>

          {/* Backup JSON */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <div>
              <p className="text-xs font-medium text-slate-700">สำรองหรือโหลดไฟล์เซฟ (.json)</p>
              <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                รวมสถิติ โน้ต และแบบทดสอบที่ทำค้างอยู่
                {formatSavedTime(lastSavedAt ?? activeProfile.lastSavedAt)
                  ? ` · บันทึกล่าสุด ${formatSavedTime(lastSavedAt ?? activeProfile.lastSavedAt)}`
                  : ''}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  onExportJson();
                  setFeedback({ kind: 'ok', text: 'ดาวน์โหลดไฟล์เซฟ (.json) เรียบร้อยแล้ว' });
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                บันทึกเป็นไฟล์เซฟ (.json)
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                โหลดไฟล์เซฟ (.json)
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
