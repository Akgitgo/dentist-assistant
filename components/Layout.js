import Navbar from "./Navbar";

export default function Layout({ children, wide = false, noPad = false }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--void)" }}>
      <Navbar />
      <main className={`flex-1 mx-auto w-full ${noPad ? "" : "px-4 sm:px-6 lg:px-8 py-10"} ${wide ? "max-w-7xl" : "max-w-5xl"}`}>
        {children}
      </main>
      <footer className="py-6 text-center text-xs border-t" style={{ borderColor:"var(--border)", color:"var(--text-muted)" }}>
        © {new Date().getFullYear()} DentAssist Pro · Crafted for modern dental practices
      </footer>
    </div>
  );
}
