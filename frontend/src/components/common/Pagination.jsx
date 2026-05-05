import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const showEllipsis = totalPages > 7;

  let visiblePages = pages;
  if (showEllipsis) {
    if (currentPage <= 4) {
      visiblePages = [...pages.slice(0, 5), '...', totalPages];
    } else if (currentPage >= totalPages - 3) {
      visiblePages = [1, '...', ...pages.slice(totalPages - 5)];
    } else {
      visiblePages = [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
    }
  }

  return (
    <div className="flex items-center justify-center gap-1 py-4">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#1A3A8F] transition-colors hover:bg-[#E8EEF9] disabled:opacity-40"
      >
        <ChevronLeft size={16} />
      </button>

      {visiblePages.map((p, i) =>
        p === '...' ? (
          <span key={`ellipsis-${i}`} className="px-1 text-sm text-[#64748B]">...</span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={[
              'flex h-8 min-w-[32px] items-center justify-center rounded-lg px-2 text-sm font-medium transition-colors',
              currentPage === p
                ? 'bg-[#1A3A8F] text-white'
                : 'text-[#1A3A8F] hover:bg-[#E8EEF9]',
            ].join(' ')}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#1A3A8F] transition-colors hover:bg-[#E8EEF9] disabled:opacity-40"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
