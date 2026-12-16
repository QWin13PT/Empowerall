import { cn } from "@/lib/cn";

type InputProps = React.ComponentProps<"input">;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "min-h-hit rounded-pill bg-surface text-body text-text placeholder:text-text-muted duration-fast w-full min-w-0 px-5 font-body shadow-sm transition-[box-shadow] ease-out hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50 user-invalid:ring-2 user-invalid:ring-accent",
        className,
      )}
      {...props}
    />
  );
}
