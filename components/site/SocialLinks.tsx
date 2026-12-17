import { Facebook, Instagram, Youtube } from "lucide-react";

const socialLinks = [
  { icon: Youtube, href: "https://youtube.com/@whoisfatima_org?si=ou2yq1VMVpkgkhA8", label: "YouTube" },
  { icon: Facebook, href: "https://www.facebook.com/share/1AFBAeJawu/", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/whoisfatima_org?igsh=YW03d2Y1dDM5anZu", label: "Instagram" },
];

const tones = {
  /** On white or blush. */
  dark: "border-line bg-paper text-ink hover:border-crimson hover:bg-crimson hover:text-white",
  /** On oxblood. */
  light: "border-white/30 text-white hover:border-white hover:bg-white hover:text-oxblood",
};

/** The foundation's social accounts as a row of round icon links. */
export function SocialLinks({ tone = "dark", className = "" }: { tone?: keyof typeof tones; className?: string }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {socialLinks.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.label} (opens in a new tab)`}
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${tones[tone]}`}
          >
            <social.icon className="h-5 w-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
