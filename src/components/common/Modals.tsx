import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UploadCloud, FileText, CheckCircle, Tag, Shield } from 'lucide-react';

export const Modals: React.FC = () => {
  const {
    isUploadModalOpen,
    setIsUploadModalOpen,
    isCorrectionModalOpen,
    setIsCorrectionModalOpen,
    selectedMemoryForCorrection,
    addMemory,
    showToast,
  } = useAppState();

  // Upload modal form state
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState<'Values' | 'Career' | 'Relationships' | 'Heuristics' | 'Philosophies' | 'Tactical'>('Heuristics');
  const [docSummary, setDocSummary] = useState('');
  const [docTags, setDocTags] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Correction modal form state
  const [correctedTitle, setCorrectedTitle] = useState(selectedMemoryForCorrection?.title || '');
  const [correctedContent, setCorrectedContent] = useState(selectedMemoryForCorrection?.content || '');

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle.trim()) return;

    setIsUploading(true);
    setTimeout(() => {
      addMemory({
        title: docTitle,
        category: docCategory,
        summary: docSummary || 'Ingested document with zero-knowledge metadata vectorization.',
        content: docSummary || 'Full text ingested and processed into sovereign vector index.',
        tags: docTags.split(',').map((t) => t.trim()).filter(Boolean),
        source: 'Drag & Drop Ingestion',
      });
      setIsUploading(false);
      setIsUploadModalOpen(false);
      setDocTitle('');
      setDocSummary('');
      setDocTags('');
    }, 1000);
  };

  const handleCorrectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Memory Corrected', 'Cognitive model weights recalculated for higher precision.', 'success');
    setIsCorrectionModalOpen(false);
  };

  return (
    <AnimatePresence>
      {/* Upload Document Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1A17]/40 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="w-full max-w-lg bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl p-6 sm:p-8 shadow-floating"
          >
            <div className="flex justify-between items-center pb-4 border-b border-[#ECE8DD]">
              <div className="flex items-center space-x-2">
                <UploadCloud className="w-5 h-5 text-[#C8A468]" />
                <h3 className="font-editorial text-2xl italic text-[#1C1A17]">Ingest New Artifact</h3>
              </div>
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="text-[#A39C8C] hover:text-[#1C1A17] p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="mt-6 space-y-4">
              {/* Drag and Drop Zone */}
              <div className="border-2 border-dashed border-[#D5CFC0] hover:border-[#1C1A17] rounded-2xl p-6 text-center bg-[#F4F2EB]/50 transition-colors cursor-pointer group">
                <FileText className="w-10 h-10 mx-auto text-[#A39C8C] group-hover:text-[#1C1A17] transition-colors mb-2" />
                <p className="text-xs font-medium text-[#1C1A17]">Drag & Drop Document, PDF, or Audio Journal</p>
                <p className="text-[10px] font-mono text-[#A39C8C] mt-1">Supports PDF, DOCX, MP3, TXT (Max 500MB)</p>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Document Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2026 Strategic Heuristics & Investment Criteria"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-xs focus:outline-none focus:border-[#1C1A17]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Category</label>
                  <select
                    value={docCategory}
                    onChange={(e) => setDocCategory(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-xs focus:outline-none focus:border-[#1C1A17]"
                  >
                    <option value="Heuristics">Heuristics</option>
                    <option value="Values">Values</option>
                    <option value="Career">Career</option>
                    <option value="Relationships">Relationships</option>
                    <option value="Philosophies">Philosophies</option>
                    <option value="Tactical">Tactical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Tags (Comma separated)</label>
                  <input
                    type="text"
                    placeholder="Strategy, Venture, Governance"
                    value={docTags}
                    onChange={(e) => setDocTags(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-xs focus:outline-none focus:border-[#1C1A17]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Summary / Context</label>
                <textarea
                  rows={3}
                  placeholder="Key principles or notes contained in this document..."
                  value={docSummary}
                  onChange={(e) => setDocSummary(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-xs focus:outline-none focus:border-[#1C1A17]"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-1.5 text-[11px] font-mono text-sage-500">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Client-Side Encryption Active</span>
                </div>
                <button
                  type="submit"
                  disabled={isUploading}
                  className="px-6 py-2.5 rounded-full text-xs font-medium bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B] transition-all shadow-subtle flex items-center space-x-2"
                >
                  {isUploading ? <span>Vectorizing...</span> : <span>Ingest to Vault</span>}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Memory Correction Modal */}
      {isCorrectionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1A17]/40 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="w-full max-w-lg bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl p-6 sm:p-8 shadow-floating"
          >
            <div className="flex justify-between items-center pb-4 border-b border-[#ECE8DD]">
              <div>
                <h3 className="font-editorial text-2xl italic text-[#1C1A17]">Refine Memory Vector</h3>
                <p className="text-xs text-[#686052]">Adjust nuances or correct historical facts in memory twin.</p>
              </div>
              <button
                onClick={() => setIsCorrectionModalOpen(false)}
                className="text-[#A39C8C] hover:text-[#1C1A17] p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCorrectionSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Memory Title</label>
                <input
                  type="text"
                  defaultValue={selectedMemoryForCorrection?.title || ''}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-xs focus:outline-none focus:border-[#1C1A17]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-[#686052] mb-1">Nuanced Content / Correction</label>
                <textarea
                  rows={4}
                  defaultValue={selectedMemoryForCorrection?.content || ''}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-xs focus:outline-none focus:border-[#1C1A17]"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCorrectionModalOpen(false)}
                  className="px-4 py-2 rounded-full text-xs font-medium text-[#686052] hover:bg-[#E8E4D9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-full text-xs font-medium bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B]"
                >
                  Save & Re-Index
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
