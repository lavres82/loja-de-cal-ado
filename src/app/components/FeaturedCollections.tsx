import { Link } from 'react-router';
import supremeImg from '../../assets/99d5fc7be3d077dc278851bc32e03236d2eba8b1.png';
import adidasImg from '../../assets/a4d03463de67bc76d71f5dd7d7e8d41444b17fa3.png';
import beatsImg from '../../assets/b62cfe704f38ef7573b9ec52d3bee432fc8a6da7.png';

export function FeaturedCollections() {
  const collections = [
    {
      title: "Novo drop\nSupreme",
      image: supremeImg
    },
    {
      title: "Coleção\nAdidas",
      image: adidasImg
    },
    {
      title: "Novo\nBeats Bass",
      image: beatsImg
    }
  ];

  const categories = [
    { name: "Camisetas", icon: "👕" },
    { name: "Calças", icon: "👖" },
    { name: "Bonés", icon: "🧢" },
    { name: "Headphones", icon: "🎧" },
    { name: "Tênis", icon: "👟" }
  ];

  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-2xl font-bold text-[#474747] mb-8">Coleções em destaque</h2>
        
        {/* Collection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          {collections.map((collection, index) => (
            <div
              key={index}
              className="bg-[#D8E3F2] rounded-lg p-6 lg:p-8 relative overflow-hidden min-h-[250px] cursor-pointer group hover:shadow-lg transition-all"
            >
              <span className="inline-block bg-[#E7FF86] text-[#474747] px-4 py-1.5 rounded-full text-xs font-bold mb-6">
                30% OFF
              </span>
              <h3 className="text-2xl lg:text-3xl font-bold text-[#1F1F1F] mb-6 whitespace-pre-line leading-tight">
                {collection.title}
              </h3>
              <Link to="/produtos" className="bg-white text-[#C92071] px-8 py-2.5 rounded-lg font-bold text-sm hover:bg-gray-50 transition-colors inline-block">
                Comprar
              </Link>
              <div className="absolute bottom-0 right-0 w-56 h-56 transform translate-x-12 translate-y-12 group-hover:translate-x-8 group-hover:translate-y-8 transition-transform">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Category Icons */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-[#474747]">Coleções em destaque</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 lg:gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              to="/categorias"
              className="flex flex-col items-center justify-center p-8 bg-white rounded-full aspect-square border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer group"
            >
              <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">{category.icon}</span>
              <span className="text-sm text-[#474747] font-medium">{category.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}