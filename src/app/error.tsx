"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="text-center py-20">

      <h1 className="text-4xl font-bold text-red-600">
        Something went wrong!
      </h1>

      <button
        onClick={() => reset()}
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded"
      >
        Try Again
      </button>

    </div>
  );
}