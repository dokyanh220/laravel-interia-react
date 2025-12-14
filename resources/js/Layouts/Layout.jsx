import { Link } from '@inertiajs/react'

export default function Layout({ children }) {
    return (
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="w-[200px] bg-gray-100 border-r border-gray-200 p-4 shrink-0">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">
            Menu
          </h3>

          <ul className="flex flex-col gap-1 text-sm">
            <li>
              <Link
                href="/"
                className="block px-3 py-2 rounded-md hover:bg-gray-200 transition"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/about"
                className="block px-3 py-2 rounded-md hover:bg-gray-200 transition"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className="block px-3 py-2 rounded-md hover:bg-gray-200 transition"
              >
                Contact
              </Link>
            </li>

            <li>
              <Link
                href="/users"
                className="block px-3 py-2 rounded-md hover:bg-gray-200 transition font-medium"
              >
                Users
              </Link>
            </li>
          </ul>
        </aside>

        {/* Content */}
        <main className="flex-1 p-6 bg-white">
          {children}
        </main>
      </div>
    )
}