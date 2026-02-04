import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <Link href="/" className="text-2xl font-bold hover:text-blue-200 transition-colors">
              🐳 Next.js + Docker
            </Link>
            <p className="text-sm text-blue-200">Running on port 8092</p>
          </div>
          <div className="space-x-6">
            <Link 
              href="/" 
              className="hover:text-blue-200 transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className="hover:text-blue-200 transition-colors font-medium"
            >
              About
            </Link>
            <a 
              href="/api/hello" 
              className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              API Test
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}