import { PencilLine } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDispatch, useSelector } from "react-redux";
import { useState, useRef, useEffect } from "react";
import { useGetUserDetailsQuery, useUpdateProfileMutation } from "@/store/auth/api/auth-api";
import { setUser } from "@/store/auth/slice/auth-slice";


function Field({
  id,
  label,
  value,
  type = "text",
  onChange,
}: {
  id: string;
  label: string;
  value?: string;
  type?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm text-background">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={type}
          value={value || ""}
          onChange={onChange}
          className={cn(
            "h-12 rounded-xl pr-10 w-full pl-5",
            "bg-[#FFFFFF33] text-background placeholder:text-background"
          )}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-background"
        >
          <PencilLine className="h-4 w-4" />
        </span>
      </div>
    </div>
  );
}
export function EditProfileForm() {
  const dispatch = useDispatch();
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  const { data } = useGetUserDetailsQuery({});

  // const user=data?.data;
  const user = useSelector((state: any) => state.auth.user);


  const [formData, setFormData] = useState({
    name: user?.name || "",
    gender: user?.gender || "",
    date_of_birth: user?.date_of_birth || "",
    birth_time: user?.birth_time || "",
    birth_place: user?.birth_place || "",
    phone: user?.phone || "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        gender: user.gender || "",
        date_of_birth: user.date_of_birth || "",
        birth_time: user.birth_time || "",
        birth_place: user.birth_place || "",
        phone: user.phone || "",
      });
    }
  }, [user]);


  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [palmImages, setPalmImages] = useState<File[]>([]);
  const profileImageRef = useRef<HTMLInputElement>(null);
  const rightPalmRef = useRef<HTMLInputElement>(null);
  const leftPalmRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImage(file);
    }
  };

  const handlePalmImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const newPalmImages = [...palmImages];
      newPalmImages[index] = file;
      setPalmImages(newPalmImages);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const submitData = new FormData();



    // Append form fields - only if they have values
    Object.entries(formData).forEach(([key, value]) => {
      if (value && value !== user?.[key]) {
        submitData.append(key, value);
      }
    });

    // Append profile image
    if (profileImage) {
      submitData.append("image", profileImage);
    }

    // Append palm images
    palmImages.forEach((file, index) => {
      if (file) {
        submitData.append("palm_images[]", file);
      }
    });

    for (let [key, value] of submitData.entries()) {
      console.log(key, value);
    }

    try {
      const result = await updateProfile(submitData).unwrap();
      // refetch();

      dispatch(setUser({
        ...result.data,
        token: result.token
      }));
      setProfileImage(null);
      setPalmImages([]);

      // const updatedUser = await refetch().unwrap();
      // if (updatedUser?.data) {

      //   console.log("Updated User:", updatedUser.data);

      //   dispatch(setUser(updatedUser.data));
      // }
      // Show success message
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Failed to update profile:", error);
      alert("Failed to update profile. Please try again.");
    }
  };

  const getImageUrl = (file: File | null, fallbackUrl: string) => {
    if (file) return URL.createObjectURL(file);
    return fallbackUrl || "user.png";
  };

  // Check if user data is loaded
  if (!user) {
    return <div>Loading user data...</div>;
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      {/* Profile Image */}
      <div className="mx-auto">
        <input
          type="file"
          ref={profileImageRef}
          onChange={handleProfileImageChange}
          accept="image/*"
          className="hidden"
        />
        <div
          className="relative p-1 rounded-2xl bg-[#FFFFFF33] shadow-sm cursor-pointer"
          onClick={() => profileImageRef.current?.click()}
        >

          <img
            src={getImageUrl(profileImage, user?.image_url)}
            alt="Profile photo"
            className="h-24 w-24 rounded-2xl object-cover"
          />
          <div
            aria-hidden
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-7 w-7 rounded-full bg-[#FFFFFF33] ring-1 ring-border flex items-center justify-center shadow"
          >
            <PencilLine className="h-4 w-4 text-background" />
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <Field
        id="name"
        label="Full Name"
        value={formData.name}
        onChange={handleInputChange}
      />
      <Field
        id="gender"
        label="Gender"
        value={formData.gender}
        onChange={handleInputChange}
      />
      <Field
        id="date_of_birth"
        label="Date of Birth"
        type="date"
        value={formData.date_of_birth}
        onChange={handleInputChange}
      />
      <Field
        id="birth_time"
        label="Time of Birth"
        type="time"
        value={formData.birth_time}
        onChange={handleInputChange}
      />
      <Field
        id="birth_place"
        label="Place of Birth"
        value={formData.birth_place}
        onChange={handleInputChange}
      />
      <Field
        id="phone"
        label="Phone Number"
        value={formData.phone}
        onChange={handleInputChange}
      />

      {/* Palm Images */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-background">Palm Images</p>
        <div className="grid grid-cols-2 gap-4">
          {[
            {
              label: "Right Palm",
              img: user?.palm_image_urls?.left,
              ref: rightPalmRef,
              index: 0,
            },
            {
              label: "Left Palm",
              img: user?.palm_images?.[1],
              ref: leftPalmRef,
              index: 1,
            },
          ].map((palm) => (
            <div key={palm.label} className="p-1">
              <input
                type="file"
                ref={palm.ref}
                onChange={(e) => handlePalmImageChange(e, palm.index)}
                accept="image/*"
                className="hidden"
              />
              <figure
                className="rounded-xl bg-[#FFFFFF33] p-1 shadow-sm overflow-hidden cursor-pointer"
                onClick={() => palm.ref.current?.click()}
              >
                <div className="aspect-[4/3] w-full">
                  {palm.img || palmImages[palm.index] ? (
                    <img
                      src={getImageUrl(palmImages[palm.index], palm.img)}
                      alt={palm.label}
                      className="h-full w-full object-cover rounded-xl"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-sm text-gray-400">
                      No image
                    </div>
                  )}
                </div>
              </figure>
              <figcaption className="px-3 py-2 text-center text-sm text-background">
                {palm.label}
              </figcaption>
            </div>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <div
          type="submit"
          disabled={isLoading}
          className={cn(
            "w-full h-12 text-foreground rounded-xl bg-background flex items-center justify-center",
            "disabled:opacity-50 disabled:cursor-not-allowed"
          )}
        >
          {isLoading ? "Saving..." : "Save Changes"}
        </div>
      </div>
    </form>
  );
}
