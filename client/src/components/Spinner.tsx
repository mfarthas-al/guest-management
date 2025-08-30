export default function Spinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 w-8 h-8 border-4 border-transparent border-t-indigo-300 rounded-full animate-spin" style={{ animationDelay: '0.3s', animationDuration: '1.5s' }}></div>
      </div>
    </div>
  );
}