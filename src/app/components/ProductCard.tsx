import { Link } from 'react-router';

interface ProductCardProps {
  id?: number;
  image: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  discount?: number;
}

export function ProductCard({ id = 1, image, name, category, price, oldPrice, discount }: ProductCardProps) {
  return (
    <Link to={`/produto/${id}`} className="bg-white rounded-lg overflow-hidden group cursor-pointer hover:shadow-lg transition-all">
      <div className="relative bg-white w-full h-64 flex items-center justify-center overflow-hidden">
        {discount && (
          <span className="absolute top-4 left-4 bg-[#E7FF86] text-[#474747] px-3 py-1 rounded-full text-xs font-bold z-10">
            {discount}% OFF
          </span>
        )}
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
      </div>
      <div className="p-4">
        <p className="text-xs text-gray-500 mb-1 font-medium">{category}</p>
        <h3 className="font-semibold text-[#1F1F1F] mb-3 text-sm">{name}</h3>
        <div className="flex items-center gap-2">
          {oldPrice && (
            <span className="text-gray-400 line-through text-sm">${oldPrice}</span>
          )}
          <span className="text-[#1F1F1F] font-bold text-lg">${price}</span>
        </div>
      </div>
    </Link>
  );
}