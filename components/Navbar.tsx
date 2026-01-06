import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#FFF8F0]/80 backdrop-blur-md border-b border-[#FFE4E1]/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link 
            href="/" 
            className="text-xl font-display font-semibold text-[#4A4A4A] hover:text-[#FFB6C1] transition-colors duration-300"
          >
            A Gentle Journey
          </Link>
          
          <div className="flex items-center gap-6">
            <Link 
              href="/" 
              className="text-sm font-medium text-[#6B6B6B] hover:text-[#4A4A4A] transition-colors duration-300"
            >
              Home
            </Link>
            <Link 
              href="/journey" 
              className="text-sm font-medium text-[#6B6B6B] hover:text-[#4A4A4A] transition-colors duration-300"
            >
              Journey
            </Link>
            <Link 
              href="/about" 
              className="text-sm font-medium text-[#6B6B6B] hover:text-[#4A4A4A] transition-colors duration-300"
            >
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
