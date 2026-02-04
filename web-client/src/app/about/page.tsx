export default function AboutPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">About This Project</h1>
      <p className="mb-4">
        This is a Next.js application with TypeScript and Docker support.
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Next.js 14 with App Router</li>
        <li>TypeScript for type safety</li>
        <li>Tailwind CSS for styling</li>
        <li>Docker for containerization</li>
        <li>Docker Compose for development</li>
      </ul>
    </div>
  )
}