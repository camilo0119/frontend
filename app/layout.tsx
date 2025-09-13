
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body suppressHydrationWarning={true}>
        <header className="bg-white shadow-sm border-b sticky top-0 z-10">
          <div className="container py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-gray-900">Million</h1>
              <nav className="hidden md:flex items-center space-x-6">
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Propiedades</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Servicios</a>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Contacto</a>
              </nav>
            </div>
          </div>
        </header>
        <main className="container py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
