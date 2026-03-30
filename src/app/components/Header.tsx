import { Search, ShoppingCart, User, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { getTotalItems } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  
  const isHome = location.pathname === '/';
  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white fixed top-0 left-0 right-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between py-4 md:py-5 border-b border-gray-100">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#C92071] to-[#EE4266] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            <span className="text-2xl lg:text-3xl font-bold text-[#C92071]">Digital Store</span>
          </Link>

          <div className="flex-1 min-w-0 mx-0 md:mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Pesquisar produto..."
                className="w-full bg-[#F9F9F9] rounded-full px-4 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            {isAuthenticated ? (
              <>
                <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg">
                  <User className="w-5 h-5 text-[#C92071]" />
                  <div className="text-sm">
                    <p className="font-semibold text-gray-800">Olá, {user?.firstname}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#C92071] transition-colors"
                  title="Sair"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="hidden lg:inline">Sair</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/cadastre-se" className="hidden lg:inline text-sm text-gray-700 underline hover:text-[#C92071] transition-colors">
                  Cadastre-se
                </Link>
                <Link to="/login" className="bg-[#C92071] text-white px-6 lg:px-10 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#a01759] transition-colors">
                  Entrar
                </Link>
              </>
            )}
            <Link to="/carrinho" className="relative cursor-pointer">
              <ShoppingCart className="w-6 h-6 text-[#C92071]" strokeWidth={2} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#EE4266] text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </div>
        </div>

        {!isHome && (
          <nav className="flex flex-wrap justify-center gap-4 py-4">
            <Link
              to="/"
              className={`text-sm font-semibold pb-1 ${
                isActive('/')
                  ? 'text-[#C92071] border-b-2 border-[#C92071]'
                  : 'text-gray-600 hover:text-[#C92071]'
              } transition-colors`}
            >
              Home
            </Link>
            <Link
              to="/produtos"
              className={`text-sm font-semibold pb-1 ${
                isActive('/produtos')
                  ? 'text-[#C92071] border-b-2 border-[#C92071]'
                  : 'text-gray-600 hover:text-[#C92071]'
              } transition-colors`}
            >
              Produtos
            </Link>
            <Link
              to="/categorias"
              className={`text-sm font-semibold pb-1 ${
                isActive('/categorias')
                  ? 'text-[#C92071] border-b-2 border-[#C92071]'
                  : 'text-gray-600 hover:text-[#C92071]'
              } transition-colors`}
            >
              Categorias
            </Link>
            <Link
              to="/meus-pedidos"
              className={`text-sm font-semibold pb-1 ${
                isActive('/meus-pedidos')
                  ? 'text-[#C92071] border-b-2 border-[#C92071]'
                  : 'text-gray-600 hover:text-[#C92071]'
              } transition-colors`}
            >
              Meus Pedidos
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}