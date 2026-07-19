import { Loader2 } from 'lucide-react';

const Loader = ({ title }: { title?: string }) => (
  <div className="w-full flex justify-center items-center flex-col h-32">
    <Loader2 className="w-12 h-12 text-green-500 animate-spin" />
    <h1 className="font-bold text-2xl text-gray-800 dark:text-white mt-4">
      {title || 'Loading...'}
    </h1>
  </div>
);

export default Loader;
