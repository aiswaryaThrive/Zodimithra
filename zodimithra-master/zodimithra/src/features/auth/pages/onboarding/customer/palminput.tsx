import React, { useState, useEffect } from "react";
import uploadbox from "../../../../../assets/onboarding/uploadbox.png";
import { Upload } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setUserPalmImages } from "@/store/auth/slice/auth-slice";
import type { RootState } from "@/store";

const PalmInput: React.FC = () => {
  const dispatch = useDispatch();
  const storedImages = useSelector(
    (state: RootState) => state.auth.user?.palm_images || []
  );

  const [leftPalm, setLeftPalm] = useState<string | null>(storedImages[0] || null);
  const [rightPalm, setRightPalm] = useState<string | null>(storedImages[1] || null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, side: "left" | "right") => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (side === "left") setLeftPalm(reader.result as string);
      else setRightPalm(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // whenever left/right palm changes, push to redux
  useEffect(() => {
    if (leftPalm || rightPalm) {
      dispatch(setUserPalmImages([leftPalm || "", rightPalm || ""]));
    }
  }, [leftPalm, rightPalm, dispatch]);

  return (
    <>
      {/* Heading */}
      <h1 className="mt-[60px] text-[40px] md:text-[52px] font-bold leading-[100%] tracking-[-2px] w-full text-left text-text-primary">
        Palmistry
      </h1>

      <p className="text-[16px] md:text-[18px] font-normal w-full text-left mt-3 text-text-secondary">
        Upload your palm image for accurate palm reading.
      </p>

      <div className="flex flex-row gap-4 mt-8 w-full h-[200px]">
        {/* Left Palm */}
        <label className="flex-1 relative cursor-pointer">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleImageChange(e, "left")}
          />
          <img
            src={leftPalm || uploadbox}
            alt="Left Palm"
            className={`w-full h-full max-w-xs rounded-2xl hover:opacity-80 transition-opacity border-2 border-border-light bg-card-bg shadow-sm ${leftPalm ? "border-accent-primary" : ""}`}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <Upload className="w-8 h-8 text-text-secondary mb-2 opacity-60" />
            <span className="text-text-secondary text-[14px] font-medium font-albert text-center">
              Upload Your<br />Left Palm
            </span>
          </div>
        </label>

        {/* Right Palm */}
        <label className="flex-1 relative cursor-pointer">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleImageChange(e, "right")}
          />
          <img
            src={rightPalm || uploadbox}
            alt="Right Palm"
            className={`w-full h-full max-w-xs rounded-2xl hover:opacity-80 transition-opacity border-2 border-border-light bg-card-bg shadow-sm ${rightPalm ? "border-accent-primary" : ""}`}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <Upload className="w-8 h-8 text-text-secondary mb-2 opacity-60" />
            <span className="text-text-secondary text-[14px] font-medium font-albert text-center">
              Upload Your<br />Right Palm
            </span>
          </div>
        </label>
      </div>

      <div className="mt-12 text-text-tertiary text-[14px] font-normal space-y-2 w-full max-w-md">
        <p>• Upload under 5MB</p>
        <p>• Keep palm flat and open</p>
        <p>• Avoid shadows on palm lines</p>
      </div>
    </>
  );
};

export default PalmInput;
