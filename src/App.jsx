export default function App() {
  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative font-sans"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1574267433144-797674ff971d?q=80&w=2070')` }}
    >
      {/* Overlay Gelap Khas Netflix */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* Konten Utama */}
      <div className="relative z-10 w-full max-w-md px-4">
        
        <div className="text-center mb-6">
          <h1 className="text-red-600 text-4xl font-black tracking-tighter uppercase">
            Login <span class="text-white"></span>
          </h1>
        </div>

        {/* Box Form Login */}
        <form className="bg-black/75 backdrop-blur-md p-10 rounded-2xl border border-zinc-800 shadow-2xl w-full">
          <h2 className="text-3xl font-bold mb-8 text-white tracking-tight">
            Sign In
          </h2>

          {/* Input Email */}
          <div className="mb-6">
            <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wider">
              Email Address
            </label>
            <input
              type="email"
              placeholder="email@example.com"
              className="w-full px-4 py-3 bg-zinc-800/80 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition duration-300"
            />
          </div>

          {/* Input Password (Tambahan biar loginnya makin real) */}
          <div className="mb-8">
            <label className="block text-zinc-400 text-xs font-bold mb-2 uppercase tracking-wider">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-zinc-800/80 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition duration-300"
            />
          </div>

          {/* Tombol Masuk */}
          <button
            type="submit"
            className="w-full bg-red-600 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-red-700 active:scale-[0.98] transition duration-300 shadow-lg shadow-red-600/30 tracking-wide uppercase text-sm"
          >
            Masuk
          </button>

          {/* Footer Tambahan di dalam Form ala Netflix */}
          <div className="mt-8 pt-6 border-t border-zinc-800/60 flex items-center justify-between text-xs text-zinc-500">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-red-600 rounded" />
              Remember me
            </label>
            <a href="#" className="hover:underline text-zinc-400">Need help?</a>
          </div>

        </form>

        {/* Info Tambahan di Bawah Form */}
        <p className="text-center text-xs text-zinc-500 mt-6">
          © 2026 Login • UMY IT Project
        </p>

      </div>
    </div>
  );
}