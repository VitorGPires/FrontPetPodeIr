function OutlinePaw({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      style={style}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Main pad */}
      <path d="M21 44c0-7 5-12 11-12s11 5 11 12c0 4.5-3.2 7-6.5 7-2.1 0-3.2-.9-4.5-.9s-2.4.9-4.5.9C24.2 51 21 48.5 21 44z" />
      {/* Four toes */}
      <ellipse cx="17.5" cy="29.5" rx="4.2" ry="5.8" transform="rotate(-22 17.5 29.5)" />
      <ellipse cx="27" cy="21.5" rx="4.3" ry="6.2" transform="rotate(-7 27 21.5)" />
      <ellipse cx="37.5" cy="21.5" rx="4.3" ry="6.2" transform="rotate(7 37.5 21.5)" />
      <ellipse cx="46.5" cy="29.5" rx="4.2" ry="5.8" transform="rotate(22 46.5 29.5)" />
    </svg>
  );
}

export default function SiteBackground() {
  return (
    <div
      className="site-bg-layer fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {/* Top-Right Organic Blob & Contour Line */}
      <svg
        viewBox="0 0 420 340"
        className="absolute -top-6 -right-8 w-[320px] md:w-[440px] h-auto"
        fill="none"
      >
        <path
          d="M118 0C125 46 156 76 196 92C242 110 278 144 294 198C310 250 356 278 420 274V0H118Z"
          className="site-bg-blob"
        />
        <path
          d="M90 -4C98 54 134 90 182 108C234 128 270 164 288 222C306 278 358 308 424 302"
          className="site-bg-line"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>

      {/* Bottom-Left Organic Blob & Contour Line */}
      <svg
        viewBox="0 0 420 320"
        className="absolute -bottom-8 -left-10 w-[300px] md:w-[420px] h-auto"
        fill="none"
      >
        <path
          d="M0 98C56 96 94 128 112 178C130 228 172 254 226 266C262 274 288 294 300 320H0V98Z"
          className="site-bg-blob"
        />
        <path
          d="M-6 68C62 66 108 102 128 160C148 216 194 244 252 258C294 268 324 292 336 324"
          className="site-bg-line"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>

      {/* Delicate Sparse Outline Paws in Open Margins */}
      <OutlinePaw className="site-bg-paw absolute top-[11%] left-[12%] w-11 h-11 -rotate-[18deg]" />
      <OutlinePaw className="site-bg-paw absolute top-[24%] right-[11%] w-11 h-11 rotate-[14deg]" />
      <OutlinePaw className="site-bg-paw absolute bottom-[22%] left-[9%] w-12 h-12 -rotate-[24deg]" />
      <OutlinePaw className="site-bg-paw absolute bottom-[12%] right-[12%] w-11 h-11 rotate-[18deg]" />
    </div>
  );
}
