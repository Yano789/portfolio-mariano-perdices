"use client";

export function PrintButton() {
  return (
    <button type="button" className="btn primary rs-print" onClick={() => window.print()}>
      Print or save as PDF
    </button>
  );
}
