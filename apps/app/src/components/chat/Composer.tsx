import { Icon } from "@/components/ui/Icon";

/** Message box. Attach on the left, send on the right, one line that grows later with real input handling. */
export function Composer({ placeholder }: { placeholder: string }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label="Attach a file" className="tz-focusable grid size-11 flex-none place-items-center rounded-full text-[var(--ink-muted)]">
        <Icon name="clip" size={20} />
      </button>
      <label className="min-w-0 flex-1">
        <span className="sr-only">{placeholder}</span>
        <input type="text" placeholder={placeholder} className="tz-input h-11 rounded-full px-4" />
      </label>
      <button type="button" aria-label="Send" className="tz-focusable grid size-11 flex-none place-items-center rounded-full bg-[var(--ink)] text-[var(--surface-0)]">
        <Icon name="send" size={18} />
      </button>
    </div>
  );
}
