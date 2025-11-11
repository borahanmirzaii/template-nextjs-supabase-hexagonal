export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-8">
          Meta-Integrated Next.js Application
        </h1>
        <p className="text-center text-lg mb-4">
          Built with Hexagonal Architecture, Supabase, and Meta SDK
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Clean Architecture</h2>
            <p className="text-sm text-gray-600">
              Hexagonal architecture with clear separation of concerns
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Type Safe</h2>
            <p className="text-sm text-gray-600">
              TypeScript strict mode with comprehensive type coverage
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-2">Test-Driven</h2>
            <p className="text-sm text-gray-600">
              TDD approach with Jest, RTL, and Playwright
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
