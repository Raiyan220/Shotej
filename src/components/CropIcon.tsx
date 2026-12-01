const DRAWN = ["tomato", "banana", "guava", "mango"];

/**
 * Flat produce icons, used instead of emoji so the look stays consistent on every phone.
 * Crops without a drawn icon get a simple round fruit in their own colour.
 */
export function CropIcon({
  crop,
  color = "#8DB33F",
  className = "h-8 w-8",
}: {
  crop: string;
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {!DRAWN.includes(crop) && (
        <>
          <circle cx="12" cy="13.5" r="8" fill={color} />
          <ellipse cx="9.3" cy="11" rx="2.2" ry="1.5" fill="#fff" opacity=".28" />
          <path d="M12.2 5.6c1.4-1.5 3.4-1.7 4.6-1.2-1 1.5-3 2.1-4.6 1.2z" fill="#2F6A3E" />
        </>
      )}
      {crop === "tomato" && (
        <>
          <circle cx="12" cy="13.5" r="8" fill="#D64532" />
          <ellipse cx="9" cy="11" rx="2" ry="1.3" fill="#F08A78" opacity=".7" />
          <path
            d="M12 5.2c-1 .9-2.7 1.3-4.2.8 1 .9 1.5 2 1.4 3.1.9-.7 1.9-1.1 2.8-1.1s1.9.4 2.8 1.1c-.1-1.1.4-2.2 1.4-3.1-1.5.5-3.2.1-4.2-.8z"
            fill="#2F6A3E"
          />
        </>
      )}
      {crop === "banana" && (
        <>
          <path
            d="M4.5 5.5c.8 7.4 6.2 12.4 14.5 11.6-1.4 2.3-3.8 3.4-6.6 3.4C7.3 20.5 3.6 15.4 3.6 9.3c0-1.5.3-2.8.9-3.8z"
            fill="#E8B52E"
          />
          <path d="M4.5 5.5c.8 7.4 6.2 12.4 14.5 11.6" stroke="#C4911A" strokeWidth=".9" fill="none" />
          <rect x="3.6" y="3.4" width="1.8" height="2.6" rx=".6" fill="#6B5A2E" />
        </>
      )}
      {crop === "guava" && (
        <>
          <circle cx="12" cy="13.5" r="8" fill="#8DB33F" />
          <circle cx="9.3" cy="10.8" r="2.2" fill="#BCD670" opacity=".8" />
          <path d="M12 5.6V3.4" stroke="#5B4632" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M12.2 4.6c1.4-1.5 3.4-1.7 4.6-1.2-1 1.5-3 2.1-4.6 1.2z" fill="#2F6A3E" />
        </>
      )}
      {crop === "mango" && (
        <>
          <path
            d="M6.6 15.2c-1-5.1 2.1-10.1 7.1-10.1 3.1 0 5.1 3 4.6 7-.6 5.1-5 8.1-8.6 7.1-1.6-.4-2.8-2-3.1-4z"
            fill="#EDA23A"
          />
          <path d="M13.5 5.2c.6-1.6 2.2-2.5 3.9-2.2-.6 1.6-2.2 2.5-3.9 2.2z" fill="#2F6A3E" />
        </>
      )}
    </svg>
  );
}
