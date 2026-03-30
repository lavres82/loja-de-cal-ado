import { ProductCard } from './ProductCard';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import sneaker1 from '../../assets/ffbfad0c90c25e26507109c5d2de62f85b624625.png';
import sneaker2 from '../../assets/a37f34eecba72517337374cd4909cd1d113fb739.png';
import sneaker3 from '../../assets/bee88b9dc325404f3225ed413ce6bc0b76178a5c.png';
import sneaker4 from '../../assets/85d59253d9c221f2f399a7593c2bc51fe28d4c78.png';
import sneaker5 from '../../assets/50c0a00014ba1767c26258bafcfa5431acd57fea.png';

export function TrendingProducts() {
  const products = [
    {
      id: 1,
      image: sneaker1,
      name: "K-Swiss V8 - Masculino",
      category: "Tênis",
      price: 100,
      oldPrice: 200,
      discount: 30
    },
    {
      id: 2,
      image: sneaker2,
      name: "K-Swiss V8 - Masculino",
      category: "Tênis",
      price: 100,
      oldPrice: 200,
      discount: 30
    },
    {
      id: 3,
      image: sneaker3,
      name: "K-Swiss V8 - Masculino",
      category: "Tênis",
      price: 100,
      oldPrice: 200
    },
    {
      id: 4,
      image: sneaker4,
      name: "K-Swiss V8 - Masculino",
      category: "Tênis",
      price: 100,
      oldPrice: 200
    },
    {
      id: 5,
      image: sneaker5,
      name: "K-Swiss V8 - Masculino",
      category: "Tênis",
      price: 100,
      oldPrice: 200
    }
  ];

  return (
    <section className="py-16 lg:py-20 bg-[#F9F9F9]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-[#474747]">Produtos em alta</h2>
          <Link to="/produtos" className="flex items-center gap-2 text-[#C92071] font-medium hover:underline group">
            <span className="text-sm">Ver todos</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}