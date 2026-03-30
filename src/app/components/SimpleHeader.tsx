import { Link } from 'react-router';

export function SimpleHeader() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between py-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#C92071] to-[#EE4266] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            <span className="text-2xl lg:text-3xl font-bold text-[#C92071]">Digital Store</span>
          </Link>
        </div>
      </div>
    </header>
  );
}