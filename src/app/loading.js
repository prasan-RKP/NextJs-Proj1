export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      {/* Spinner */}
      <div className="h-16 w-16 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>

      <p className="mt-6 text-lg font-medium text-gray-700">
        Loading...
      </p>
    </div>
  );
}