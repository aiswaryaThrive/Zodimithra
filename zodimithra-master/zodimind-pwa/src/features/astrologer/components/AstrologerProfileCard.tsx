import { useSelector } from "react-redux";
import type { RootState } from "@/store";

export function AstrologerProfileCard() {
  const user = useSelector((state: RootState) => state.auth.user);
console.log("AstrologerProfileCard user data:", user?.name);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative p-1 rounded-2xl ring-1 ring-border shadow-sm">
        <img
          src={user?.image_url || "user.png"}
          alt={user?.name || "User"}
          className="h-28 w-28 rounded-2xl object-cover"
        />
      </div>

      <div className="text-center">
        <p className="text-base font-semibold text-background">
          {user?.name ? user.name.charAt(0).toUpperCase() + user.name.slice(1) : "Astrologer"}
        </p>
        <p className="text-xs text-background">{user?.phone}</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
        {user?.experience && (
          <span className="inline-flex items-center rounded-full px-3 py-1 text-xs text-background bg-[#FFFFFF33]">
            {user.experience} years exp
          </span>
        )}
        
        {user?.price_per_minute && (
          <span className="inline-flex items-center rounded-full px-3 py-1 text-xs text-background bg-[#FFFFFF33]">
            ₹{user.price_per_minute}/min
          </span>
        )}
        
        {user?.specialties && (
          <span className="inline-flex items-center rounded-full px-3 py-1 text-xs text-background bg-[#FFFFFF33]">
            {user.specialties}
          </span>
        )}
      </div>
      
      {user?.bio && (
        <div className="mt-4 rounded-2xl border border-border/70 bg-[#FFFFFF33] p-4 w-full">
          <h3 className="text-background font-semibold">Bio</h3>
          <p className="mt-2 text-sm leading-4 text-background">
            {user.bio}
          </p>
        </div>
      )}
    </div>
  );
}