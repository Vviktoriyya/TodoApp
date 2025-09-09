import logo from "@/assets/GDDemon.webp";
import { Link } from "react-router";

const Header = () => {
    return (
        <header className="flex items-center gap-4 p-4
                           bg-gradient-to-r from-[#FF416C] via-[#FF4B2B] to-[#FFB347]
                           text-white shadow-2xl rounded-b-3xl
                           font-[Luckiest Guy] tracking-wider">

            {/* Логотип */}
            <img src={logo} alt="Logo" className="w-14 h-14 drop-shadow-lg" />

            {/* Назва */}
            <h1 className="text-3xl font-bold text-white drop-shadow-md">
                My Todo Project
            </h1>

            {/* Навігація */}
            <nav className="ml-auto flex gap-6 text-lg">
                <Link
                    to="/"
                    className="relative px-2 py-1 rounded-lg transition-all duration-300
                               hover:text-[#FFD700] hover:drop-shadow-[0_0_10px_#FFD700]"
                >
                    Main
                </Link>
                <Link
                    to="/api-config"
                    className="relative px-2 py-1 rounded-lg transition-all duration-300
                               hover:text-[#FFD700] hover:drop-shadow-[0_0_10px_#FFD700]"
                >
                    API Docs
                </Link>
            </nav>
        </header>
    );
};

export default Header;
