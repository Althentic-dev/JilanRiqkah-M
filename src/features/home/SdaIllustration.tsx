export function SdaIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 280"
      className={className}
      role="img"
      aria-label="Ilustrasi sumber daya alam: matahari, gunung, air, dan tumbuhan"
    >
      <defs>
        <linearGradient id="sda-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0F9FF" />
          <stop offset="1" stopColor="#FFF7ED" />
        </linearGradient>
        <linearGradient id="sda-water" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0284C7" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id="sda-mountain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EA580C" />
          <stop offset="1" stopColor="#C2410C" />
        </linearGradient>
      </defs>

      <rect width="400" height="280" rx="24" fill="url(#sda-sky)" />
      <circle cx="322" cy="66" r="30" fill="#F59E0B" opacity="0.95" />
      <circle cx="322" cy="66" r="42" fill="#F59E0B" opacity="0.15" />

      <path d="M0 190 L96 96 L188 190 Z" fill="#0C4A6E" opacity="0.9" />
      <path d="M96 96 L120 120 L96 128 L74 120 Z" fill="#F0F9FF" opacity="0.9" />
      <path d="M120 190 L236 66 L352 190 Z" fill="url(#sda-mountain)" />
      <path d="M236 66 L262 96 L236 104 L212 96 Z" fill="#FFF7ED" opacity="0.9" />
      <path d="M0 190 L400 190 L400 280 L0 280 Z" fill="#E0F2FE" />

      <path
        d="M0 210 Q50 196 100 210 T200 210 T300 210 T400 210 L400 280 L0 280 Z"
        fill="url(#sda-water)"
        opacity="0.85"
      />
      <path
        d="M0 236 Q50 222 100 236 T200 236 T300 236 T400 236 L400 280 L0 280 Z"
        fill="#0C4A6E"
        opacity="0.85"
      />

      <g transform="translate(44 168)">
        <rect x="6" y="34" width="9" height="30" rx="4" fill="#78350F" />
        <circle cx="10" cy="22" r="22" fill="#0D9488" />
        <circle cx="0" cy="30" r="14" fill="#14B8A6" />
        <circle cx="22" cy="30" r="13" fill="#0F766E" />
      </g>

      <g transform="translate(292 150)">
        <path
          d="M20 0 C20 0 0 26 0 42 a20 20 0 0 0 40 0 C40 26 20 0 20 0 Z"
          fill="#F0F9FF"
        />
        <path d="M20 16 C20 16 10 30 10 38 a10 10 0 0 0 20 0 C30 30 20 16 20 16 Z" fill="#0284C7" opacity="0.4" />
      </g>

      <g fill="#FFFFFF" opacity="0.7">
        <circle cx="72" cy="60" r="4" />
        <circle cx="96" cy="48" r="3" />
        <circle cx="124" cy="66" r="5" />
        <circle cx="170" cy="48" r="3" />
      </g>
    </svg>
  )
}
