import { useState } from 'react';
import { Calendar, Check, Clock, Download, FileText, Loader2 } from 'lucide-react';
import { COORG_2_DAY_SUMMARY } from '../blog/coorg2DaySummaryData';

export default function Coorg2DaySummaryBlock() {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    setErrorMessage(null);
    try {
      const { downloadCoorg2DayItineraryPdf } = await import('../blog/coorg2DayItineraryPdf');
      await downloadCoorg2DayItineraryPdf();
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 4000);
    } catch {
      setErrorMessage('Could not generate the PDF right now. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id="coorg-2-day-summary"
      aria-labelledby="coorg-2-day-summary-heading"
      className="bg-[#FCFBF7] border border-[#C8D4C5] rounded-2xl overflow-hidden shadow-sm"
    >
      {/* Header Band */}
      <div className="bg-[#EEF2EC] border-b border-[#D3DDD0] px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] uppercase text-[#2E4A36]">
            <Calendar className="w-3.5 h-3.5 text-[#1A3C2B] shrink-0" aria-hidden="true" />
            2-Day Quick Overview
          </span>
          <h2
            id="coorg-2-day-summary-heading"
            className="text-lg sm:text-xl font-display font-medium text-[#1D231F]"
          >
            2-Day Coorg Itinerary Summary
          </h2>
        </div>
        <span className="text-xs text-[#5A655D]">
          Eastern Coorg on Day 1 · Madikeri Highlands on Day 2
        </span>
      </div>

      {/* Two-Column Day Summary (Side by side on desktop, stacked on mobile) */}
      <div className="p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {COORG_2_DAY_SUMMARY.map((day, dayIndex) => (
            <div
              key={day.dayHeading}
              className="rounded-xl bg-[#F7F5EE] border border-[#D8E1D5] overflow-hidden flex flex-col"
            >
              <div className="px-4 py-3 bg-[#E6ECE4] border-b border-[#D3DDD0] flex items-center justify-between gap-2">
                <h3 className="text-sm sm:text-[15px] font-semibold text-[#1A3C2B] tracking-[0.01em]">
                  {day.dayHeading}
                </h3>
                <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#2E4A36] shrink-0">
                  {dayIndex === 0 ? 'Kushalnagar' : 'Madikeri'}
                </span>
              </div>

              <ol className="divide-y divide-[#DFE6DC] px-4 py-1.5 flex-1">
                {day.items.map((item) => (
                  <li
                    key={`${day.dayHeading}-${item.time}-${item.title}`}
                    className="py-2.5 flex items-baseline gap-3"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1A3C2B] bg-[#FCFBF7] border border-[#C8D4C5] rounded-md px-2 py-0.5 tabular-nums shrink-0 min-w-[76px] justify-center">
                      <Clock className="w-3 h-3 text-[#2E4A36] shrink-0" aria-hidden="true" />
                      {item.time}
                    </span>
                    <span className="text-sm sm:text-[15px] font-medium text-[#1D231F] leading-snug">
                      {item.title}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        {/* Prominent Download PDF Bar */}
        <div className="rounded-xl bg-[#EEF2EC] border border-[#C8D4C5] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#1A3C2B] text-[#FAF8F3] flex items-center justify-center shrink-0 mt-0.5">
              <FileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-0.5 min-w-0">
              <p className="text-sm sm:text-[15px] font-semibold text-[#1D231F]">
                Save This 2-Day Plan Offline for Your Trip
              </p>
              <p className="text-xs sm:text-sm text-[#5A655D] leading-relaxed">
                Includes a 3-page printable itinerary with timings, approximate fees where available, practical route tips, and Kushalnagar stay details.
              </p>
            </div>
          </div>

          <button
            type="button"
            id="btn-download-2-day-coorg-pdf"
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="w-full sm:w-auto min-h-[48px] px-5 sm:px-6 py-3 rounded-xl bg-[#1A3C2B] hover:bg-[#132E21] disabled:opacity-70 text-[#FAF8F3] text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A3C2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EEF2EC]"
          >
            {downloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                <span>Preparing PDF…</span>
              </>
            ) : downloaded ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Itinerary PDF Downloaded</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download 2-Day Coorg Itinerary (PDF)</span>
              </>
            )}
          </button>
        </div>

        {errorMessage && (
          <p role="alert" className="text-xs sm:text-sm text-red-700 px-1">
            {errorMessage}
          </p>
        )}
      </div>
    </section>
  );
}
