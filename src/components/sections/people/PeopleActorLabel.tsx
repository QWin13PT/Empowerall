import Image from "next/image";
import { cn } from "@/lib/cn";

type PeopleActorLabelProps = React.ComponentProps<"div"> & {
  icon: string;
  label: string;
};

export function PeopleActorLabel({
  icon,
  label,
  className,
  ...props
}: PeopleActorLabelProps) {
  return (
    <div className={cn("flex items-center gap-5", className)} {...props}>
      <Image
        src={icon}
        alt=""
        width={99}
        height={99}
        unoptimized
        className="size-people-icon shrink-0"
      />
      <p className="text-display-md text-text font-sans font-semibold text-balance">
        {label}
      </p>
    </div>
  );
}
