export default function PromoCard({
  title,
  description,
  insight,
  iconSrc,
}: {
  title: string;
  description: string;
  insight: string;
  iconSrc: string;
}) {
  return (
    <article className="relative overflow-hidden rounded-2xl bg-[#FFFFFF33] p-4 ring-1 ring-border backdrop-blur-md">
      <div className="flex items-start gap-3">
        <div className=" w-[120px] h-[120px] overflow-hidden rounded-xl border border-border/20">
          <img
            src={iconSrc || "/placeholder.svg"}
            alt="Promo"
            className="object-cover w-full h-full"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-background font-semibold leading-tight">
            {title}
          </h3>
          <p className="mt-1 text-sm leading-4 text-background">
            {description}
          </p>
        </div>
      </div>
      <div className="mt-3">
        <span className="inline-flex items-center rounded-full bg-[#FFFFFF33] px-8 py-2 text-xs text-background ring-1 ring-border">
          {insight}
        </span>
      </div>
    </article>
  );
}
