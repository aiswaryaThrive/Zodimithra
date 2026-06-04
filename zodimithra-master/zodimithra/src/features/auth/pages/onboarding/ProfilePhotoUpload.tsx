import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { setUserProfileImage } from "@/store/auth/slice/auth-slice";
import type { RootState } from "@/store";
import { Image } from "lucide-react";

const ProfilePhotoUpload = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const [image, setImage] = useState(user?.profile_image ?? null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (image) dispatch(setUserProfileImage(image));
  }, [image, dispatch]);

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <h1 className="mt-[60px] text-[52px] font-albert font-bold leading-[100%] tracking-[-4px] w-full text-left text-text-primary">
        Upload Profile
      </h1>
      <p className="text-[18px] font-normal w-full font-albert text-left mt-[12px] text-text-secondary">
        Add a photo of yourself to help others identify you.
      </p>

      <div className="mt-8 relative w-40 h-40 rounded-full overflow-hidden bg-card-bg flex items-center justify-center border-2 border-border-light shadow-sm">
        {image ? (
          <img src={image} alt="Profile" className="object-cover w-full h-full" />
        ) : (
          <div className="flex flex-col items-center text-text-secondary opacity-60">
            <span className="text-sm">
              <Image className="w-8 h-8 text-text-secondary mb-2 opacity-60" />
            </span>
          </div>
        )}
      </div>

      <label className="text-accent-primary text-[18px] font-medium font-albert bg-card-bg border border-border-light shadow-sm px-8 py-4 rounded-[18px] cursor-pointer hover:bg-bg-primary transition-all flex items-center gap-2">
        <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
        {image ? "Change Photo" : "Select Photo"}
      </label>
    </div>
  );
};

export default ProfilePhotoUpload;
