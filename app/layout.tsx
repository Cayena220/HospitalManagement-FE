import "./globals.css";

export const metadata = {
  title: "MediCore HMS",
  description: "Hospital Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-50 text-zinc-800 dark:bg-black dark:text-white">
        {/* Navbar */}
        <header className="w-full border-b bg-white dark:bg-black">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
            <h1 className="text-xl font-bold text-blue-600">
              MediCore HMS
            </h1>

            <nav className="hidden md:flex gap-6 text-sm">
              <a href="#features" className="hover:text-blue-600">Features</a>
              <a href="#about" className="hover:text-blue-600">About</a>
              <a href="#contact" className="hover:text-blue-600">Contact</a>
            </nav>

            <div className="flex gap-3">
              <a
                href="/login"
                className="px-4 py-2 rounded-lg text-sm border hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                Login
              </a>
              <a
                href="/register"
                className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700"
              >
                Get Started
              </a>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="border-t mt-20 py-6 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} MediCore HMS. All rights reserved.
        </footer>
      </body>
    </html>
  );
}