import { Skeleton } from "@/components/ui/skeleton";

export default function CalendarPageSkeleton() {
    return (
        <div className="mx-5 mt-5 border border-border-light rounded-2xl p-4 bg-card-bg">
            {/* Section Header */}
            <div className="flex justify-between items-center mb-4">
                <p className="text-md  font-semibold text-text-primary">Day Details</p>
                <Skeleton className="h-4 w-24" />
            </div>

            {/* Nakshatra, Tithi & Festival — single card */}
            <div className="border border-[#DCC6A0]/60 bg-[#DCC6A0]/5 rounded-2xl p-4 mb-4">
                <div className="flex flex-col gap-4 mb-5">
                    <div className="flex items-center gap-3">
                        <Skeleton className="h-6 w-6 rounded-full" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-3 w-24" />
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-6 w-6 rounded-full" />
                        <Skeleton className="h-4 w-48" />
                    </div>
                </div>
            </div>

            {/* Rahu Kaal & Shubh Muhurat */}
            <div className="flex gap-3 mb-4">
                <div className="flex-1 border  border-[#DCC6A0]/60 rounded-xl p-2 text-center flex flex-col items-center justify-center gap-2">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-4 w-28" />
                </div>
                <div className="flex-1 border  border-[#DCC6A0]/60 rounded-xl p-2 text-center flex flex-col items-center justify-center gap-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-4 w-28" />
                </div>
            </div>

            {/* Your Events */}
            <div className="border  border-[#DCC6A0]/60 bg-[#DCC6A0]/5 rounded-2xl p-4 mb-4">
                <div className="flex items-center gap-3">
                    <Skeleton className="h-6 w-6 rounded-md" />
                    <div className="space-y-2 w-full">
                        <Skeleton className="h-3 w-20" />
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                </div>
            </div>

            {/* Add Events Button */}
            <Skeleton className="w-full h-12 rounded-lg" />
        </div>
    )
}