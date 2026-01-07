const InstagramIcon = ({ className = "w-5 h-5", color = "currentColor" }) => (
  <svg className={className} fill="none" stroke={color} viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth="2" />
    <circle cx="12" cy="12" r="5" strokeWidth="2" />
    <circle cx="18" cy="6" r="1" fill={color} />
  </svg>
);

export default InstagramIcon;
