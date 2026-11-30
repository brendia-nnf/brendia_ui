import { NextResponse } from "next/server";

// Google recenzije profila "Brendia Pro®" preko službenog Places API (New).
// Google vraća najviše 5 recenzija; odgovor se kešira 24 h (revalidate),
// pa je trošak API-ja zanemariv. Dok env varijable nisu postavljene
// (čeka se verifikacija Google Business profila), vraća prazno i sekcije
// na webu se ne prikazuju.
//   GOOGLE_PLACES_API_KEY — Google Cloud ključ s uključenim Places API (New)
//   GOOGLE_PLACE_ID      — Place ID profila (dostupan nakon verifikacije)

interface PlacesReview {
  rating?: number;
  text?: { text?: string };
  authorAttribution?: { displayName?: string };
  publishTime?: string;
  relativePublishTimeDescription?: string;
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return NextResponse.json({ rating: null, count: 0, items: [] });
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=hr`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
        next: { revalidate: 86400 },
      }
    );

    if (!response.ok) {
      console.error("google-reviews fetch failed:", response.status);
      return NextResponse.json({ rating: null, count: 0, items: [] });
    }

    const data = (await response.json()) as {
      rating?: number;
      userRatingCount?: number;
      reviews?: PlacesReview[];
    };

    const items = (data.reviews ?? [])
      .filter((review) => review.rating && review.text?.text)
      .map((review, index) => ({
        id: `${review.publishTime ?? index}`,
        author: review.authorAttribution?.displayName ?? "Google korisnik",
        rating: review.rating ?? 5,
        text: review.text?.text ?? "",
        relativeTime: review.relativePublishTimeDescription ?? "",
      }));

    return NextResponse.json({
      rating: data.rating ?? null,
      count: data.userRatingCount ?? items.length,
      items,
    });
  } catch (error) {
    console.error("google-reviews fetch failed:", error);
    return NextResponse.json({ rating: null, count: 0, items: [] });
  }
}
