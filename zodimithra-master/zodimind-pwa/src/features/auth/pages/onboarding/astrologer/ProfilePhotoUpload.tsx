import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { setAstroProfileImage } from "@/store/auth/slice/auth-slice";
import type { RootState } from "@/store";

const AstroProfileUpload = () => {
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
    if (image) dispatch(setAstroProfileImage(image));
  }, [image, dispatch]);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* <h2 className="text-2xl font-semibold text-white text-center">Upload Profile Picture</h2> */}
          <h2 className="mt-[60px] text-white text-[48px] font-albert font-light leading-[100%] tracking-[-2px] w-full text-center ">Upload Profile</h2>
      <div className="relative w-32 h-32 rounded-full overflow-hidden bg-white/10 flex items-center justify-center">
        {image ? <img src={image} alt="Profile" className="object-cover w-full h-full" /> : <span className="text-white/60 text-sm">No image</span>}
      </div>
      <label className="text-white underline cursor-pointer hover:text-white/80">
        <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
        Choose Image
      </label>
    </div>
  );
};

export default AstroProfileUpload;
