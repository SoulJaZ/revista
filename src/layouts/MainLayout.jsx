export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f5f1e8] text-[#1a1a1a] flex flex-col">
      
      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-gray-300 text-center text-xs py-6 text-gray-500">
        © {new Date().getFullYear()} Revista · Literatura contemporánea
      </footer>
      
    </div>
  );
}