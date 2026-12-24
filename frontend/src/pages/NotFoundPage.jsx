import { Link } from 'react-router-dom';
import { ArrowLeft, CakeSlice } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
      <div className="w-16 h-16 rounded-full bg-[#FDE8F0] text-[#4A2C2A] flex items-center justify-center mx-auto">
        <CakeSlice className="w-8 h-8" />
      </div>
      <h1 className="font-serif text-4xl font-bold text-[#4A2C2A]">
        Page Not Found
      </h1>
      <p className="text-[#4A2C2A]/75">
        Sorry, we couldn&apos;t find the page you were looking for. Let&apos;s
        head back to our fresh bakery menu.
      </p>
      <div className="pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#4A2C2A] text-[#FFF8F0] text-sm font-semibold hover:bg-[#331C1B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
