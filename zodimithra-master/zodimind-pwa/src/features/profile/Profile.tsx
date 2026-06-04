import { ProfileAvatarCard } from "./components/profile-avatar-card"
import { AppBar } from "../common/components/app-bar"
import { ProfileMenu } from "./components/profile-menu"
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import { AstrologerProfileCard } from "../astrologer/components/AstrologerProfileCard";


const Profile = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <div className="pb-32 h-screen overflow-y-auto">
      <AppBar title="Profile" />

      <section className="mt-6 flex flex-col items-center">
        {user?.role?.toLowerCase() === "astrologer" ? <AstrologerProfileCard /> : <ProfileAvatarCard />}
      </section>

      <section className="mt-8">
        <ProfileMenu />
      </section>
    </div>
  )
}

export default Profile