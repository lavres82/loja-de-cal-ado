import { Link } from 'react-router';

export function SpecialOffer() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative flex items-center justify-center order-2 lg:order-1">
            {/* Purple Circle Background */}
            <div className="absolute w-96 h-96 bg-gradient-to-br from-[#E2D1F5] via-[#D4C5E8] to-[#C5B6DC] rounded-full blur-2xl opacity-60"></div>
            
            {/* Sneaker */}
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1631312788472-e90ae179756a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBqb3JkYW4lMjB5ZWxsb3clMjBibGFjayUyMHNuZWFrZXJzfGVufDF8fHx8MTc2OTY0NzY2Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Air Jordan"
                className="w-full max-w-lg drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <span className="inline-block text-[#C92071] font-bold text-sm">
              Oferta especial
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-[#474747] leading-tight">
              Air Jordan edição de colecionador
            </h2>
            <p className="text-[#474747] text-base lg:text-lg leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
            </p>
            <Link to="/produto/1" className="inline-block bg-[#C92071] text-white px-12 py-3.5 rounded-lg font-bold text-sm hover:bg-[#a01759] transition-colors">
              Ver Oferta
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}