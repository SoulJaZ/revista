import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
    const location = useLocation();

    const linkClass = (path) =>
        `transition hover:text-vino ${location.pathname === path ? "text-vino" : "text-gray-700"
        }`;

    return (
        <header className="border-b border-gray-300 bg-[#fdfaf3]/80 backdrop-blur sticky top-0 z-50">
            <div className="max-w-5xl mx-auto flex justify-between items-center py-5 px-4">

                {/* LOGO */}
                <Link
                    to="/"
                    className="text-2xl font-serif tracking-wide hover:opacity-80 transition"
                >
                    Revista
                </Link>

                {/* Navegación */}
                <nav className="relative group flex gap-8 text-xs uppercase tracking-[0.2em]">
                    <Link to="/" className={linkClass("/")}>
                        Inicio
                    </Link>

                    <Link to="/poesia" className={linkClass("/poesia")}>
                        Poesía
                    </Link>

                    <Link to="/ensayos" className={linkClass("/ensayos")}>
                        Ensayos
                    </Link>
                    <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-black transition-all group-hover:w-full"></span>
                </nav>
            </div>
        </header>
    );
}