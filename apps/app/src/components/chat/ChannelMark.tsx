import { Icon } from "@/components/ui/Icon";
import type { Channel } from "@/lib/example-threads";

const logo: Partial<Record<Channel, string>> = { WhatsApp: "/brands/whatsapp.svg", Instagram: "/brands/instagram.svg" };

/** Where a message came from: the channel's own mark, or a plain icon for e-mail and the app chat. */
export function ChannelMark({ channel, size = 16 }: { channel: Channel; size?: number }) {
  const src = logo[channel];
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={channel} width={size} height={size} className="flex-none object-contain" style={{ width: size, height: size }} />;
  }
  return <Icon name={channel === "Email" ? "mail" : "chat"} size={size} className="flex-none text-[var(--ink-muted)]" aria-label={channel} aria-hidden={false} role="img" />;
}
