import { Outlet } from 'react-router-dom'
import Navigation from './Navigation'

export default function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-16">
        <Outlet />
      </main>
      <footer className="border-t border-zinc-200 bg-zinc-50 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-zinc-900 mb-4">StackWiz</h3>
              <p className="text-sm text-zinc-600">Curated app stacks for elite builders.</p>
              <p className="text-xs text-zinc-400 mt-2">A GlobalWiz Product</p>
            </div>
            <div>
              <h4 className="font-semibold text-zinc-900 mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li>
                  <a href="/" className="hover:text-zinc-900 transition-colors">
                    Stacks
                  </a>
                </li>
                <li>
                  <a href="/tools" className="hover:text-zinc-900 transition-colors">
                    Tools
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-zinc-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li>
                  <a href="https://globalwiz.pro" className="hover:text-zinc-900 transition-colors">
                    GlobalWiz
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-zinc-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li>
                  <a href="#" className="hover:text-zinc-900 transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-zinc-900 transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-200 pt-8 text-center text-sm text-zinc-500">
            <p>&copy; 2026 StackWiz. All rights reserved. Built with &hearts; by GlobalWiz.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
