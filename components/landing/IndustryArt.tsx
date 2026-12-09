import { iconFor, industryTheme } from "./nav-icons";

/** Alt text for the photos in public/assets/industries (see CREDITS.md). */
const photoAlt: Record<string, string> = {
  "healthcare-app-development":
    "Doctor reviewing patient information on a tablet",
  "fintech-app-development":
    "Woman paying online with a card and her smartphone",
  "banking-app-development":
    "Woman checking her accounts on a smartphone at her desk",
  "ecommerce-app-development": "Two shoppers browsing a store app on a phone",
  "education-app-development": "Student taking an online class on a laptop",
  "logistics-app-development":
    "Warehouse staff with a handheld scanner walking an aisle",
  "real-estate-app-development":
    "Modern house with floor-to-ceiling windows and a garden",
  "food-delivery-app-development":
    "Customer receiving a food delivery at her door",
  "travel-app-development":
    "Travelers with luggage walking through an airport terminal",
  "social-media-app-development": "Group of friends taking a selfie outdoors",
  "on-demand-app-development":
    "Home cleaning professional at work in a bright living room",
  "fitness-app-development":
    "Woman doing a core workout while wearing a fitness watch",
};

/**
 * Cover visual for an industry card. Shows the real photo when one exists
 * at public/assets/industries/<slug>.webp (passed in as `image`); otherwise
 * an on-brand illustration: industry gradient, a phone outline with app UI
 * shapes, and the industry icon. Pure markup, so it works in server and
 * client components and costs no network request.
 */
export function IndustryArt({
  slug,
  label,
  image,
  className = "",
  compact = false,
}: {
  slug: string;
  label: string;
  image?: string;
  className?: string;
  compact?: boolean;
}) {
  const Icon = iconFor(`/industries/${slug}`);
  const gradient = industryTheme[slug] ?? "from-ink via-pink-strong to-sun";

  if (image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={image}
          alt={photoAlt[slug] ?? `${label} mobile app`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <span className="absolute bottom-2.5 left-2.5 grid size-8 place-items-center rounded-xl bg-white/90 text-ink">
          <Icon aria-hidden="true" className="size-4" />
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-gradient-to-br ${gradient} ${className}`}
    >
      {/* soft light + dot texture */}
      <div className="absolute -top-1/3 -left-1/4 h-[120%] w-[80%] rounded-full bg-white/20 blur-2xl" />
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1.2px)",
          backgroundSize: "14px 14px",
        }}
      />
      {/* large background icon */}
      <Icon
        className={`absolute text-white/20 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 ${
          compact ? "-right-3 -bottom-4 size-20" : "-right-6 -bottom-8 size-40"
        }`}
        strokeWidth={1.25}
      />
      {/* phone outline with app UI */}
      <div
        className={`absolute rounded-[0.9rem] border-2 border-white/80 bg-white/15 backdrop-blur-[2px] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-1 ${
          compact
            ? "left-3 top-3 h-[78%] w-[34%]"
            : "left-[12%] top-[14%] h-[86%] w-[30%] rounded-[1.3rem]"
        }`}
      >
        <div className="mx-auto mt-1.5 h-1 w-1/3 rounded-full bg-white/70" />
        <div className="mx-[12%] mt-[18%] space-y-[8%]">
          <div className="h-1.5 w-3/4 rounded-full bg-white/85" />
          <div className="h-1 w-1/2 rounded-full bg-white/60" />
          <div className="mt-2 aspect-[4/3] w-full rounded-md bg-white/35" />
          <div className="h-1 w-2/3 rounded-full bg-white/60" />
        </div>
      </div>
      {/* foreground icon chip */}
      <span
        className={`absolute grid place-items-center rounded-2xl bg-white text-ink shadow-lg ${
          compact ? "right-3 top-3 size-9" : "right-[14%] top-[22%] size-14"
        }`}
      >
        <Icon className={compact ? "size-4" : "size-6"} strokeWidth={2} />
      </span>
    </div>
  );
}
