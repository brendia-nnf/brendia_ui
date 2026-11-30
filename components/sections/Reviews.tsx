"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Container, Button } from "@/components/ui";

// Google recenzije profila Brendia Pro® (dohvat kroz /api/google-reviews,
// službeni Places API, max 5 recenzija) + gumb "Ostavite recenziju" koji
// vodi ravno na Google (NEXT_PUBLIC_GOOGLE_REVIEW_URL, službeni g.page
// review link — postavlja se kad Google Business profil prođe
// verifikaciju). Sekcija se ne renderira dok nema ni recenzija ni linka.

interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  text: string;
  relativeTime: string;
}

const REVIEW_URL = process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL;

function Stars({ rating, size = "h-4 w-4" }: { rating: number; size?: string }) {
  return (
    <div className="flex gap-0.5 text-secondary" aria-label={`${rating}/5`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <svg
          key={value}
          viewBox="0 0 24 24"
          className={size}
          fill={value <= Math.round(rating) ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={value <= Math.round(rating) ? 0 : 1.5}
        >
          <path d="M12 2l2.9 6.26 6.6.7-4.95 4.55 1.35 6.49L12 16.77 6.1 20l1.35-6.49L2.5 8.96l6.6-.7L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export function GoogleReviews() {
  const t = useTranslations("reviews");
  const [reviews, setReviews] = useState<GoogleReview[]>([]);
  const [rating, setRating] = useState<number | null>(null);
  const [count, setCount] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/google-reviews")
      .then((r) => r.json())
      .then((d) => {
        setReviews(d.items ?? []);
        setRating(d.rating ?? null);
        setCount(d.count ?? 0);
      })
      .catch(() => setReviews([]))
      .finally(() => setLoaded(true));
  }, []);

  // Ništa za pokazati: nema recenzija, a ni review link još nije postavljen
  if (!loaded || (reviews.length === 0 && !REVIEW_URL)) return null;

  return (
    <section className="py-20 md:py-32 bg-cream">
      <Container>
        <div className="text-center mb-12">
          <p className="text-secondary text-sm font-medium tracking-widest uppercase mb-4">
            {t("tagline")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading text-primary">
            {t("title")}
          </h2>
          {rating !== null && count > 0 && (
            <div className="flex items-center justify-center gap-3 mt-6">
              <span className="text-3xl font-heading text-primary">
                {rating.toFixed(1).replace(".", ",")}
              </span>
              <div>
                <Stars rating={rating} size="h-5 w-5" />
                <p className="text-sm text-primary/50 mt-1">
                  {t("basedOn", { count })}
                </p>
              </div>
            </div>
          )}
        </div>

        {reviews.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white p-8 flex flex-col gap-4">
                <Stars rating={review.rating} />
                <p className="text-primary/80 leading-relaxed flex-1 whitespace-pre-line">
                  {review.text}
                </p>
                <div>
                  <p className="font-medium text-primary">{review.author}</p>
                  <p className="text-sm text-primary/50">
                    {review.relativeTime}
                    {review.relativeTime ? " · " : ""}Google
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {REVIEW_URL && (
          <div className="text-center">
            <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="lg">
                {t("leaveReview")}
              </Button>
            </a>
          </div>
        )}
      </Container>
    </section>
  );
}
