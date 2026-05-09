import { ExternalLink, Star } from "lucide-react";
import { ReviewCard } from "@/components/site/ReviewCard";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/lib/contact";

const REVIEWS = [
  {
    name: "Muhammad Amjad",
    initial: "M",
    date: "a month ago",
    text: "I had a great experience with Big Tech Solar Energy. Everything was installed exactly as committed. The installation was completed on time, and the material used was the same as agreed upon. I obtained quotations from three other vendors, and their rates were almost 15% higher than Big Tech Solar. I am very satisfied with both the installation and the after-installation services.",
    color: "#1A73E8",
  },
  {
    name: "Farrukh Khurshed",
    initial: "F",
    date: "3 months ago",
    text: "Highly recommended. Customer support is on next level and Awais is a very nice person to deal and discuss your solar project.",
    color: "#E8710A",
  },
  {
    name: "Muhammad Adnan",
    initial: "M",
    date: "3 months ago",
    text: "I recently had my solar system installed by Big Tech Solar Company, and I am truly impressed with their work. Their team was highly professional, punctual, and very cooperative throughout the entire process. The installation was done neatly and efficiently, and they guided me properly at every step. I highly appreciate their quality of work and excellent customer service.",
    color: "#137333",
  },
  {
    name: "Syed Tahir",
    initial: "S",
    date: "3 months ago",
    text: "I am residing in Saudia and my biggest challenge was to find a reliable company who can install solar system in my absence without compromising the quality. I was lucky enough to find Big Tech Solar (Awais Sb) and they recently installed it perfectly.",
    color: "#9334E8",
  },
  {
    name: "Ali Rizam",
    initial: "A",
    date: "8 months ago",
    text: "From the initial consultation to the final setup, every step was handled with professionalism, transparency, and technical expertise. The system is performing exceptionally well, and I'm already seeing the benefits in terms of energy efficiency and cost savings. Your commitment to quality and customer satisfaction truly sets you apart.",
    color: "#D93025",
  },
  {
    name: "Tanzeel Zulfiqar",
    initial: "T",
    date: "7 months ago",
    text: "Very happy with their work! They installed a hybrid solar setup at my home and the system is working perfectly. Good service, good team, and honest people to deal with.",
    color: "#1A73E8",
  },
];

export function GoogleReviews() {
  return (
    <section className="section-pad bg-background">
      <div className="container-bts">
        <div className="text-center max-w-2xl mx-auto reveal">
          <p className="label-caps text-solar-orange mb-3">Google Reviews</p>
          <h2 className="font-display text-3xl md:text-4xl text-balance">What Lahore Says About Us</h2>
          <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-solar-gray border border-border px-5 py-2.5">
            <span className="text-solar-yellow flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span className="font-bold text-solar-text">{CONTACT.googleRating}</span>
            <span className="text-solar-text-muted text-sm">· {CONTACT.googleReviewCount} reviews on Google</span>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <div key={r.name} className="reveal h-full">
              <ReviewCard {...r} />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center reveal">
          <Button asChild className="h-12 px-7 rounded-full bg-solar-navy hover:bg-solar-navy/90 text-white">
            <a href={CONTACT.googleBusinessUrl} target="_blank" rel="noreferrer">
              See All Reviews on Google <ExternalLink className="h-4 w-4 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}