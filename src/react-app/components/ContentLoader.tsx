import { Loader2 } from 'lucide-react';

export default function ContentLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-gray-600">
      <Loader2 className="w-10 h-10 animate-spin text-teal-600 mb-4" />
      <p className="text-lg font-medium">Loading content...</p>
    </div>
  );
}