import { Link } from 'react-router';

export function CategoriesPage() {
  const categories = [
    {
      name: "Camisetas",
      slug: "camisetas",
      icon: "👕",
      count: 234,
      image: "https://images.unsplash.com/photo-1607968120405-211cb0518a38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXByZW1lJTIwcmVkJTIwYm94JTIwbG9nbyUyMHRzaGlydHxlbnwxfHx8fDE3Njk2NDc2NjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Calças",
      slug: "calcas",
      icon: "👖",
      count: 189,
      image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600"
    },
    {
      name: "Bonés",
      slug: "bones",
      icon: "🧢",
      count: 156,
      image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600"
    },
    {
      name: "Headphones",
      slug: "headphones",
      icon: "🎧",
      count: 98,
      image: "https://images.unsplash.com/photo-1648924416550-12c90c8ba3f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGhlYWRwaG9uZXMlMjBzdHVkaW98ZW58MXx8fHwxNzY5NjE1ODA5fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Tênis",
      slug: "tenis",
      icon: "👟",
      count: 456,
      image: "https://images.unsplash.com/photo-1686443215920-505f3921d1fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrLXN3aXNzJTIwY29sb3JmdWwlMjBzbmVha2Vyc3xlbnwxfHx8fDE3Njk2NDc2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <main className="container mx-auto px-4 lg:px-8 py-12">
        <div className="mb-12">
          <p className="text-sm text-gray-500 mb-2">Home / Categorias</p>
          <h1 className="text-4xl font-bold text-[#474747] mb-4">Todas as Categorias</h1>
          <p className="text-gray-600">Navegue por nossas categorias e encontre o que procura</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/produtos/${category.slug}`}
              className="group relative bg-[#F9F9F9] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl">{category.icon}</span>
                  <div>
                    <h3 className="text-2xl font-bold">{category.name}</h3>
                    <p className="text-sm text-gray-200">{category.count} produtos</p>
                  </div>
                </div>
              </div>

              <div className="absolute top-4 right-4 bg-[#C92071] text-white px-4 py-2 rounded-full text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Ver produtos
              </div>
            </Link>
          ))}
        </div>

        {/* Popular Subcategories */}
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-[#474747] mb-8">Subcategorias Populares</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {[
              "Esporte e lazer",
              "Casual",
              "Utilitário",
              "Corrida",
              "Basquete",
              "Skateboarding",
              "Caminhada",
              "Academia",
              "Lifestyle",
              "Performance"
            ].map((subcategory, index) => (
              <Link
                key={index}
                to="/produtos"
                className="bg-white border border-gray-200 rounded-lg p-4 text-center hover:bg-[#C92071] hover:text-white hover:border-[#C92071] transition-all cursor-pointer"
              >
                <span className="text-sm font-medium">{subcategory}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
  );
}