import { Hero } from '../components/Hero';
import { FeaturedCollections } from '../components/FeaturedCollections';
import { TrendingProducts } from '../components/TrendingProducts';
import { SpecialOffer } from '../components/SpecialOffer';

export function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedCollections />
      <TrendingProducts />
      <SpecialOffer />
    </main>
  );
}
