import { SOCIAL_LINKS } from "@/src/data/contact";
import { SOCIAL_ICONS } from "@/src/component/contact/socialIcons";

export default function SocialLinks() {
  return (
    <ul className="flex items-center gap-3">
      {SOCIAL_LINKS.map(({ network, label, href }) => {
        const Icon = SOCIAL_ICONS[network];
        return (
          <li key={network}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-8 w-8 md:w-12 md:h-12  gap-4 items-center justify-center rounded-full text-white/90 transition duration-300 hover:scale-110 hover:bg-blue-500/20 hover:text-white hover:shadow-[0_0_18px_rgba(59,130,246,0.6)]"
            >
              <Icon className=" h-8 w-8 md:h-10 md:w-10" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}