interface ResourceCardProps {
  name: string;
  price?: number;
  selected?: boolean;
  onClick?: () => void;
}

export default function ResourceCard({ name, price, selected = false, onClick }: ResourceCardProps) {
  return (
    <div
      className={`border rounded-md p-3 flex items-center gap-4 cursor-pointer transition-colors select-none ${
        selected ? "border-primary bg-primary/10" : "hover:border-primary/60"
      }`}
      onClick={onClick}
      aria-pressed={selected}
      tabIndex={0}
      role="button"
    >
      <div className="flex-1">
        <div className="font-semibold text-base">{name}</div>
        {
          !price ? (
            <div className="text-sm text-muted-foreground">Use same price of service</div>
          ) : (
            <div className="text-sm text-muted-foreground">Price: ${price}</div>
          )
        }
      </div>
      {selected && (
        <span className="ml-2 text-primary font-bold">✓</span>
      )}
    </div>
  );
}