import { Facebook, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-[#1F1F1F] text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img 
                src="https://digitalcollege.com.br/wp-content/uploads/2022/05/logo-digital.png" 
                alt="Digital Store" 
                className="h-8 w-auto brightness-0 invert"
              />
              <span className="text-2xl font-bold">Digital Store</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#C92071] transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-[#C92071] transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="hover:text-[#C92071] transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-bold text-lg mb-6">Informação</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="#" className="hover:text-white transition-colors">Sobre Drip Store</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Segurança</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Wishlist</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Trabalhe conosco</Link></li>
              <li><Link to="/meus-pedidos" className="hover:text-white transition-colors">Meus Pedidos</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-lg mb-6">Categorias</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/produtos" className="hover:text-white transition-colors">Camisetas</Link></li>
              <li><Link to="/produtos" className="hover:text-white transition-colors">Calças</Link></li>
              <li><Link to="/produtos" className="hover:text-white transition-colors">Bonés</Link></li>
              <li><Link to="/produtos" className="hover:text-white transition-colors">Headphones</Link></li>
              <li><Link to="/produtos" className="hover:text-white transition-colors">Tênis</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6">Contato</h3>
            <div className="space-y-4 text-sm text-gray-400">
              <p>Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE, 60150-161</p>
              <p>(85) 3051-3411</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-400">© 2026 Digital College</p>
        </div>
      </div>
    </footer>
  );
}