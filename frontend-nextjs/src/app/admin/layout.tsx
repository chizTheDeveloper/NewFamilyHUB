'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Skip auth check for login page
    if (pathname === '/admin/login') {
      setIsAuthenticated(true);
      return;
    }

    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [pathname, router]);

  if (pathname === '/admin/login') {
    return <>{children}</>; // Don't show layout on login page
  }

  if (!isAuthenticated) return null; // Or a loading spinner

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: 'fas fa-tachometer-alt' },
    { name: 'Manage Events', path: '/admin/events', icon: 'fas fa-calendar-alt' },
    { name: 'Resources', path: '/admin/resources', icon: 'fas fa-book' },
    { name: 'Careers', path: '/admin/resources/careers', icon: 'fas fa-briefcase' },
    { name: 'Gallery', path: '/admin/gallery', icon: 'fas fa-images' },
    { name: 'Focus Groups', path: '/admin/focus-groups', icon: 'fas fa-users' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b h-16 flex items-center justify-between px-4 z-20">
        <span className="font-bold text-lg text-gray-800">FamilyHUB Admin</span>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-gray-600 focus:outline-none"
        >
          <i className={`fas ${sidebarOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
        </button>
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-gray-900 text-white flex flex-col transition-transform duration-300 transform 
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 bg-familyhub-orange hidden lg:block">
          <h1 className="text-xl font-bold">FamilyHUB Admin</h1>
        </div>

        {/* Mobile Sidebar Header */}
        <div className="p-4 bg-familyhub-orange lg:hidden flex justify-between items-center">
          <h1 className="text-xl font-bold">Nav Menu</h1>
          <button onClick={() => setSidebarOpen(false)} className="text-white">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-16 lg:mt-0 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center px-4 py-3 rounded transition-colors ${pathname === item.path
                ? 'bg-familyhub-orange text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
            >
              <i className={`${item.icon} w-6`}></i>
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={() => {
              localStorage.removeItem('adminToken');
              router.push('/admin/login');
            }}
            className="flex items-center w-full px-4 py-2 text-gray-400 hover:text-white transition-colors"
          >
            <i className="fas fa-sign-out-alt w-6"></i>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto w-full pt-16 lg:pt-0">
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
