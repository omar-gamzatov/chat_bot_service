export default function Home() {
  const port = process.env.NEXT_PUBLIC_PORT || '8092'
  const containerPort = '3000'
  
  return (
    <div className="text-center max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-blue-600">
        Next.js + Docker + Port {port}
      </h1>
      
      <div className="bg-gray-50 p-6 rounded-lg mb-8">
        <h2 className="text-2xl font-semibold mb-4">Docker Configuration</h2>
        <div className="grid grid-cols-2 gap-4 text-left">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold text-gray-700">Container</h3>
            <p>Port: <span className="font-mono">{containerPort}</span></p>
            <p>Service: <span className="font-mono">nextjs-app</span></p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold text-gray-700">Host Machine</h3>
            <p>Port: <span className="font-mono">{port}</span></p>
            <p>URL: <span className="font-mono">http://localhost:{port}</span></p>
          </div>
        </div>
      </div>
      
      <p className="text-lg mb-8">
        This application is running inside a Docker container and is exposed on port <strong>{port}</strong>
      </p>
      
      <div className="space-x-4">
        <a 
          href="/about" 
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
        >
          About Page
        </a>
        <a 
          href="/api/hello" 
          className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
        >
          API Example
        </a>
        <a 
          href="http://localhost:8092" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition-colors"
        >
          Open Port {port}
        </a>
      </div>
      
      <div className="mt-10 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
        <h3 className="font-bold text-yellow-800 mb-2">Debug Info</h3>
        <p className="text-sm text-yellow-700">
          Process env port: {process.env.PORT || 'not set'} | 
          NODE_ENV: {process.env.NODE_ENV || 'not set'}
        </p>
      </div>
    </div>
  )
}