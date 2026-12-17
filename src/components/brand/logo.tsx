export function Logo({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" className={className} role="img" aria-label="আমার দোকান লোগো">
      <defs>
        <linearGradient id="amar-dokan-logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0E7A5F" />
          <stop offset="1" stopColor="#0B6350" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="112" fill="url(#amar-dokan-logo-bg)" />
      <path
        d="M116 196 L148 116 Q152 104 166 104 H346 Q360 104 364 116 L396 196 Q396 224 368 224 Q340 224 340 196 Q340 224 312 224 Q284 224 284 196 Q284 224 256 224 Q228 224 228 196 Q228 224 200 224 Q172 224 172 196 Q172 224 144 224 Q116 224 116 196 Z"
        fill="#FAF6EE"
      />
      <path
        d="M196 104 L186 200 Q200 212 214 200 L216 104 Z M296 104 L298 200 Q312 212 326 200 L316 104 Z"
        fill="#F6D34A"
      />
      <path
        d="M256 268 C224 244 176 238 136 250 V392 C176 380 224 386 256 410 C288 386 336 380 376 392 V250 C336 238 288 244 256 268 Z"
        fill="#FFFFFF"
      />
      <path d="M256 268 V410" stroke="#D8E6DF" strokeWidth="8" />
      <path
        d="M162 292 C190 284 218 288 238 300 M162 330 C190 322 218 326 238 338 M274 300 C294 288 322 284 350 292"
        stroke="#B9D2C7"
        strokeWidth="13"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="368" cy="372" r="52" fill="#F6D34A" stroke="#0B6350" strokeWidth="10" />
      <path
        d="M342 372 L360 390 L396 350"
        stroke="#0B6350"
        strokeWidth="17"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
