// line icons copied from the Samvasa design, where lucide has no exact match
const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const PoolIcon = () => (
  <Icon>
    <path d="M2 17c1.7 0 1.7 1.2 3.3 1.2S7 17 8.7 17s1.6 1.2 3.3 1.2S13.6 17 15.3 17s1.7 1.2 3.4 1.2S20.3 17 22 17" />
    <path d="M2 21c1.7 0 1.7 1.2 3.3 1.2S7 21 8.7 21s1.6 1.2 3.3 1.2S13.6 21 15.3 21s1.7 1.2 3.4 1.2S20.3 21 22 21" />
    <path d="M8 14V5a2 2 0 0 1 4 0M14 14V5a2 2 0 0 1 4 0M8 8h6M8 11h6" />
  </Icon>
);

export const LeafIcon = () => (
  <Icon>
    <path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z" />
    <path d="M5 19l8-8" />
  </Icon>
);

export const ParkingIcon = () => (
  <Icon>
    <rect x="4" y="3" width="16" height="18" rx="4" />
    <path d="M10 17V8h3a2.5 2.5 0 0 1 0 5h-3" />
  </Icon>
);

export const SnowIcon = () => (
  <Icon>
    <path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17" />
    <path d="M9.5 4L12 6l2.5-2M9.5 20l2.5-2 2.5 2" />
  </Icon>
);

export const CupIcon = () => (
  <Icon>
    <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
    <path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" />
    <path d="M8 3v3M12 3v3" />
  </Icon>
);

export const ChefIcon = () => (
  <Icon>
    <path d="M6 14a4 4 0 0 1 1.3-7.8 5 5 0 0 1 9.4 0A4 4 0 0 1 18 14v6H6z" />
    <path d="M6 17h12" />
  </Icon>
);

export const BoltIcon = () => (
  <Icon>
    <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
  </Icon>
);

export const WifiIcon = () => (
  <Icon>
    <path d="M2 8.8a15 15 0 0 1 20 0M5 12.4a10 10 0 0 1 14 0M8.5 15.9a5 5 0 0 1 7 0" />
    <path d="M12 19.5h.01" />
  </Icon>
);

export const FamilyIcon = () => (
  <Icon>
    <path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20" />
    <circle cx="10" cy="8" r="3.5" />
    <path d="M20 20v-1.5a3.5 3.5 0 0 0-2.5-3.4M15.5 4.6a3.5 3.5 0 0 1 0 6.8" />
  </Icon>
);

export const HospitalIcon = () => (
  <Icon>
    <rect x="4" y="4" width="16" height="16" rx="4" />
    <path d="M12 8v8M8 12h8" />
  </Icon>
);

export const InterviewIcon = () => (
  <Icon>
    <circle cx="10" cy="8" r="4" />
    <path d="M3 21a7 7 0 0 1 14 0M16 11l2 2 4-4" />
  </Icon>
);

export const BagIcon = () => (
  <Icon>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
  </Icon>
);

export const LaundryIcon = () => (
  <Icon>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <circle cx="12" cy="13" r="4" />
    <path d="M8 6.5h.01M11 6.5h.01" />
  </Icon>
);

export const ElevatorIcon = () => (
  <Icon>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M9.5 9.5L12 7l2.5 2.5M9.5 14.5L12 17l2.5-2.5" />
  </Icon>
);

export const NoSmokingIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="9" />
    <path d="M5.6 5.6l12.8 12.8M7 13h6M16 13h1" />
  </Icon>
);

export const CardIcon = () => (
  <Icon>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 10h18M7 15h3" />
  </Icon>
);
