"use client";

// Cancelling is final, so ask once before submitting the surrounding form
export default function CancelButton() {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!window.confirm("Cancel this booking? This cannot be undone.")) e.preventDefault();
      }}
      className="h-10 rounded-lg border border-red-300 px-4 text-sm font-medium text-red-800 hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
    >
      Cancel booking
    </button>
  );
}
