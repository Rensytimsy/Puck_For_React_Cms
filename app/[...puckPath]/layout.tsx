import "../styles.css";
import { SquareArrowRightExit } from "lucide-react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Header */}
        {/* <header className="bg-[#F582A7] border-b border-gray-200 sticky top-0 p-4 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-xl font-bold text-gray-900">
                <img 
                src="/assets/cd-logo-transparent.png"
                className="h-58"
                />
              </h1>
              <nav className="hidden md:flex space-x-2 text-sm">
                <a href="/carolthedigitalcoach.com" className="text-black text-xl hover:text-gray-900">DigitalCoach</a>
                <SquareArrowRightExit size={24} className="mt-1"/>
              </nav>
            </div>
          </div>
        </header> */}

        {/* Main Layout */}
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4">
            
            {/* Left Sidebar - Blog List */}
            <aside className="w-full md:w-54 lg:w-52 flex-shrink-0">
              <div className="md:sticky md:top-24">
                <div className="bg-white rounded-lg p-4">
                  <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Blogs and Topics
                  </h2>
                  <nav className="space-y-1">
                    <a 
                      href="/blog/post-1" 
                      className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      Getting Started with Next.js
                    </a>
                    <a 
                      href="/blog/post-2" 
                      className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      Understanding React Hooks
                    </a>
                    <a 
                      href="/blog/post-3" 
                      className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      CSS Tips and Tricks
                    </a>
                    <a 
                      href="/blog/post-4" 
                      className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      TypeScript Best Practices
                    </a>
                    <div className="border-t border-gray-200 my-2"></div>
                    <a 
                      href="/blog" 
                      className="block px-3 py-2 rounded-md text-sm font-medium text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      View All Posts →
                    </a>
                  </nav>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0">
              <div className="bg-white p-6">
                {children}
              </div>
            </main>

            {/* Right Sidebar - Categories */}
            <aside className="w-full md:w-52 lg:w-52 flex-shrink-0">
              <div className="md:sticky md:top-24">
                <div className="bg-white  p-4">
                  <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Categories
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    <a 
                      href="/category/technology" 
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-blue-700 hover:bg-blue-100 transition-colors"
                    >
                      Technology
                      <span className="ml-1 text-blue-700">(12)</span>
                    </a>
                    <a 
                      href="/category/javascript" 
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium  text-blue-700 hover:bg-yellow-100 transition-colors"
                    >
                      JavaScript
                      <span className="ml-1 text-blue-700">(8)</span>
                    </a>
                    <a 
                      href="/category/react" 
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium  text-blue-700 hover:bg-cyan-100 transition-colors"
                    >
                      React
                      <span className="ml-1 text-blue-700">(6)</span>
                    </a>
                    <a 
                      href="/category/css" 
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium  text-blue-700 hover:bg-purple-100 transition-colors"
                    >
                      CSS
                      <span className="ml-1 text-blue-700">(4)</span>
                    </a>
                    <a 
                      href="/category/nodejs" 
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium  text-blue-700 hover:bg-green-100 transition-colors"
                    >
                      Node.js
                      <span className="ml-1 text-blue-700">(3)</span>
                    </a>
                    {/* <a 
                      href="/categories" 
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium  text-blue-600 hover:bg-gray-200 transition-colors"
                    >
                      View All
                    </a> */}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 border-t bg-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
              <p>© 2026 CarolTheDigitalCoach. All rights reserved.</p>
              <p><a href="www.rtstudio.tech" className="hover:text-gray-900 transition-colors">Powered By RtStudio</a></p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}