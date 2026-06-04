import type { WellnessItem } from "./wellness-card";


export function FeaturedCard({item,}: {item: WellnessItem}) {
  
  return (
    <article className="relative overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative h-40 w-full">
        <img
          src={item?.thumbnail_url || "/placeholder.svg"}
          alt={`${item?.title} cover`}
          className="object-cover w-full h-full "
          sizes="(max-width: 640px) 100vw, 640px"
        />
      </div>

      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <h3 className="text-xl font-semibold text-background drop-shadow-sm">{item?.title}</h3>
        <p className="mt-1 w-[60vw] text-sm leading-5 text-background line-clamp-2">{item?.description}</p>
      </div>
    </article>
  )
}
