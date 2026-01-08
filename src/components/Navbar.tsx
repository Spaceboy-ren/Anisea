export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-3
      backdrop-blur-lg bg-white/70 dark:bg-black/40
      border-b border-black/5">
      
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="font-extrabold text-2xl tracking-tight">
          ANISEA
        </h1>

        <button className="px-4 py-2 rounded-full text-sm font-medium
          bg-black text-white hover:bg-black/90 transition hover: cursor-pointer" 
          onClick={() => window.open("https://github.com/Spaceboy-ren")}
        >
          Star on GitHub
        </button>
      </div>
    </nav>
  );
}
