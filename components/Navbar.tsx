import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-700 dark:from-blue-800 dark:to-purple-900 shadow-lg backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-white drop-shadow-md">My App</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition duration-300 ease-in-out transform hover:scale-105">
              Home
            </Link>
            <Link href="/about" className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition duration-300 ease-in-out transform hover:scale-105">
              About
            </Link>
            <Link href="/profile" className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition duration-300 ease-in-out transform hover:scale-105">
              Profile
            </Link>
            <Link href="/signup" className="rounded-full border border-white/20 px-3 py-2 text-sm font-medium text-white transition hover:bg-white/10 hover:text-white">
              Sign up
            </Link>
            <Link href="/login" className="rounded-full bg-white/10 px-3 py-2 text-sm font-medium text-white transition hover:bg-white/20">
              Admin Login
            </Link>
          </div>
          <div className="md:hidden flex items-center">
            <button className="text-white hover:text-gray-200 focus:outline-none focus:text-gray-200">
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}