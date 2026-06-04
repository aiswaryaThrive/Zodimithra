
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


export function ProfileAvatarCard() {

  const user = useSelector((state: any) => state.auth.user);

  

  
  const navigate = useNavigate();

  return (
    
    <div className="flex flex-col items-center gap-3">
      <div className="relative p-1 rounded-2xl ring-1 ring-border shadow-sm">
        <img
          src={user?.image_url || "user.png"}
          alt={user?.name}
          className="h-28 w-28 rounded-2xl object-cover"

        />
      </div>

      <div className="text-center">
        <p className="text-base font-semibold text-background">{user?.name?.charAt(0)?.toUpperCase() + user?.name?.slice(1)}</p>
        <p className="text-xs text-background">{user?.phone}</p>
      </div>

      <div className="mt-1 border rounded-full h-9 px-10 text-sm bg-[#FFFFFF33] pt-2 text-background justify-center font-medium text-center" onClick={() => navigate("/edit-profile")}>
        Edit Profile
      </div>
    </div>
  )
}
