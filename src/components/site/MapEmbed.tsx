import { ExternalLink, Navigation } from "lucide-react";
import { clinic } from "@/data/clinic";

const { latitude, longitude, zoom } = clinic.maps;

/**
 * Real, interactive map of the clinic location.
 *
 * By default this uses the OpenStreetMap embed, which needs no API key.
 * If VITE_GOOGLE_MAPS_EMBED_API_KEY is configured, the Google Maps Embed API
 * is used instead. Keys are read from the environment — never hardcoded.
 */
function buildMapSrc(): string {
  const googleKey = import.meta.env["VITE_GOOGLE_MAPS_EMBED_API_KEY"] as string | undefined;
  if (googleKey) {
    return `https://www.google.com/maps/embed/v1/place?key=${googleKey}&q=${latitude},${longitude}&zoom=${zoom}`;
  }
  const d = 0.004;
  const bbox = [longitude - d, latitude - d / 2, longitude + d, latitude + d / 2].join("%2C");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude}%2C${longitude}`;
}

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={`space-y-3 ${className}`}>
      <div className="overflow-hidden rounded-[20px] border border-border shadow-soft">
        <iframe
          title={`Map showing the location of ${clinic.name}`}
          src={buildMapSrc()}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block h-[300px] w-full border-0 sm:h-[340px]"
        />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <a
          href={clinic.maps.directionsUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary-dark"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" /> Get Directions
        </a>
        <a
          href={clinic.maps.googleMapsUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
        >
          <ExternalLink className="h-4 w-4 text-primary" aria-hidden="true" /> View on Google Maps
        </a>
      </div>
    </div>
  );
}
