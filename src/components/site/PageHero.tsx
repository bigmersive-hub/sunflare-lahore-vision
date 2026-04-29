import { Hero } from "./Hero";

interface Props { eyebrow?: string; title: string; subtitle?: string; image: string; }
export function PageHero(p: Props) {
  return <Hero height="short" eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} image={p.image} />;
}