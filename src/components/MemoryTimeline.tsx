import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Edit3, ImagePlus, Plus, Save, Trash2, X } from 'lucide-react';
import type { MemoryEntryView } from '../types';

interface MemoryTimelineProps {
  memories: MemoryEntryView[];
  onSaveMemory: (
    id: string,
    updates: {
      title: string;
      description: string;
      date: string;
      photoFile?: File | null;
      removePhoto?: boolean;
    }
  ) => Promise<void>;
  onAddMemorySlot: () => Promise<void>;
}

export function MemoryTimeline({
  memories,
  onSaveMemory,
  onAddMemorySlot,
}: MemoryTimelineProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [titleDraft, setTitleDraft] = useState('');
  const [descDraft, setDescDraft] = useState('');
  const [dateDraft, setDateDraft] = useState('');
  const [photoDraft, setPhotoDraft] = useState<File | null>(null);
  const [removePhotoDraft, setRemovePhotoDraft] = useState(false);

  const startEditing = (memory: MemoryEntryView) => {
    setEditingId(memory.id);
    setTitleDraft(memory.title);
    setDescDraft(memory.description);
    setDateDraft(memory.date);
    setPhotoDraft(null);
    setRemovePhotoDraft(false);
  };

  const handleSave = async (id: string) => {
    await onSaveMemory(id, {
      title: titleDraft.trim() || 'Special Memory',
      description: descDraft.trim(),
      date: dateDraft.trim(),
      photoFile: photoDraft,
      removePhoto: removePhotoDraft,
    });
    setEditingId(null);
  };

  return (
    <div className="py-2 px-1 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h3 className="font-handwritten text-3xl sm:text-4xl font-bold text-[#514267]">
            Little Moments, Big Memories ✨
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#514267]/80">
            Editable scrapbook chapters ready for your real stories, dates, and photographs.
          </p>
        </div>

        <div className="relative space-y-8">
          {/* Vertical Scrapbook Line */}
          <div
            className="hidden sm:block absolute left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#C8B6E2] via-[#B69DDA] to-[#C8B6E2]"
            aria-hidden="true"
          />

          {memories.map((memory, idx) => {
            const isEditing = editingId === memory.id;

            return (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
                className="relative sm:pl-20"
              >
                {/* Timeline node */}
                <div
                  className="hidden sm:flex absolute left-4 top-6 w-9 h-9 rounded-full bg-white border-2 border-[#B69DDA] items-center justify-center text-sm font-bold text-[#514267] shadow-sm tabular-nums"
                  aria-hidden="true"
                >
                  {memory.slotNumber}
                </div>

                <div className="glass-lavender rounded-3xl p-5 sm:p-7">
                  {isEditing ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#514267]/75">
                          Editing Memory Slot #{memory.slotNumber}
                        </span>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="min-h-[40px] min-w-[40px] rounded-lg hover:bg-[#E9E1F5] flex items-center justify-center text-[#514267] cursor-pointer"
                          aria-label="Cancel editing memory"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className="block">
                          <span className="text-xs font-semibold text-[#514267]">
                            Memory Title
                          </span>
                          <input
                            type="text"
                            value={titleDraft}
                            onChange={(e) => setTitleDraft(e.target.value)}
                            className="mt-1 w-full min-h-[44px] rounded-xl border border-[#C8B6E2] bg-white px-3.5 py-2 text-sm text-[#514267] focus-visible:outline-2 focus-visible:outline-[#514267]"
                          />
                        </label>

                        <label className="block">
                          <span className="text-xs font-semibold text-[#514267]">
                            Date (Optional)
                          </span>
                          <input
                            type="text"
                            value={dateDraft}
                            onChange={(e) => setDateDraft(e.target.value)}
                            placeholder="e.g., 14 August 2024"
                            className="mt-1 w-full min-h-[44px] rounded-xl border border-[#C8B6E2] bg-white px-3.5 py-2 text-sm text-[#514267] focus-visible:outline-2 focus-visible:outline-[#514267]"
                          />
                        </label>
                      </div>

                      <label className="block">
                        <span className="text-xs font-semibold text-[#514267]">
                          Short Description
                        </span>
                        <textarea
                          rows={3}
                          value={descDraft}
                          onChange={(e) => setDescDraft(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-[#C8B6E2] bg-white px-3.5 py-2.5 text-sm text-[#514267] focus-visible:outline-2 focus-visible:outline-[#514267]"
                        />
                      </label>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="min-h-[44px] px-4 py-2 rounded-xl bg-[#E9E1F5] text-[#514267] text-xs font-semibold hover:bg-[#C8B6E2]/60 inline-flex items-center gap-2 cursor-pointer">
                            <ImagePlus className="w-4 h-4" />
                            <span>
                              {photoDraft
                                ? photoDraft.name
                                : memory.photoUrl
                                ? 'Change Photo'
                                : 'Add Photo'}
                            </span>
                            <input
                              type="file"
                              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0] || null;
                                setPhotoDraft(file);
                                if (file) setRemovePhotoDraft(false);
                              }}
                            />
                          </label>

                          {memory.photoUrl && !removePhotoDraft && (
                            <button
                              type="button"
                              onClick={() => {
                                setRemovePhotoDraft(true);
                                setPhotoDraft(null);
                              }}
                              className="min-h-[44px] px-3 py-2 rounded-xl text-rose-700 hover:bg-rose-50 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove Photo</span>
                            </button>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => void handleSave(memory.id)}
                          className="min-h-[44px] px-5 py-2 rounded-xl bg-[#514267] text-white text-sm font-semibold hover:bg-[#62517C] inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Save className="w-4 h-4" />
                          <span>Save Memory</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col md:flex-row gap-5 items-start">
                      {memory.photoUrl && (
                        <div className="w-full md:w-52 shrink-0 rounded-2xl bg-white p-2 border border-[#E9E1F5] polaroid-shadow">
                          <img
                            src={memory.photoUrl}
                            alt={memory.title}
                            className="w-full h-44 object-contain rounded-xl bg-[#FAF7FD]"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}

                      <div className="flex-1 w-full">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            {memory.date && (
                              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#514267]/70 mb-1">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>{memory.date}</span>
                              </p>
                            )}
                            <h3 className="font-handwritten text-2xl sm:text-3xl font-bold text-[#514267] leading-snug">
                              {memory.title}
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={() => startEditing(memory)}
                            aria-label={`Edit ${memory.title}`}
                            className="min-h-[44px] px-3 py-2 rounded-xl bg-white/80 border border-[#C8B6E2]/60 text-xs font-semibold text-[#514267] hover:bg-[#E9E1F5] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                        </div>

                        <p className="mt-2 text-sm sm:text-base text-[#514267]/85 leading-relaxed">
                          {memory.description}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => void onAddMemorySlot()}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white border border-[#C8B6E2] text-[#514267] text-sm font-semibold hover:bg-[#E9E1F5]/60 inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Another Memory Chapter</span>
          </button>
        </div>
      </div>
    </div>
  );
}
