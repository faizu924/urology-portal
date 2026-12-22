import React from 'react';

export default function Pagination({ currentPage, totalPages, totalItems, onPageChange }) {
  if (totalItems === 0) return null;

  return (
    <div className="pagination-bar">
      <span>
        Page {currentPage} of {Math.max(1, totalPages)} ({totalItems} records)
      </span>
      <div className="pagination-controls">
        <button
          type="button"
          className="page-btn"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            type="button"
            className={`page-btn ${page === currentPage ? 'page-btn--active' : ''}`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          className="page-btn"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
