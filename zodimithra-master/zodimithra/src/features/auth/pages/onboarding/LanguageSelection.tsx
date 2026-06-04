import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useOutletContext } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import type { RootState } from "@/store";
import { setAppLanguage } from "@/store/auth/slice/auth-slice";

interface Language {
  id: string;
  name: string;
  nativeName: string;
  subtitle?: string;
  letter: string;
}

const languages: Language[] = [
  { id: "en", name: "English", nativeName: "Global · Universal", letter: "A" },
  { id: "hi", name: "हिन्दी", nativeName: "Hindi", letter: "अ" },
  { id: "bn", name: "বাংলা", nativeName: "Bengali", letter: "অ" },
  { id: "te", name: "తెలుగు", nativeName: "Telugu", letter: "అ" },
  { id: "ml", name: "മലയാളം", nativeName: "Malayalam", letter: "അ" },
  { id: "ta", name: "தமிழ்", nativeName: "Tamil", letter: "அ" },
  { id: "gu", name: "ગુજરાતી", nativeName: "Gujarati", letter: "અ" },
];

const LanguageSelection: React.FC = () => {
  const dispatch = useDispatch();
  const { setIsNextDisabled } = useOutletContext<{ setIsNextDisabled: (v: boolean) => void }>();
  const selectedLanguage = useSelector((state: RootState) => state.auth.user?.app_language);

  React.useEffect(() => {
    setIsNextDisabled(!selectedLanguage);
  }, [selectedLanguage, setIsNextDisabled]);

  const handleSelect = (id: string) => {
    dispatch(setAppLanguage(id));
  };

  return (
    <div className="flex flex-col w-full h-full pb-6">
      <p className="text-2xl font-bold text-text-secondary mt-4">
        Your Language
      </p>
      <p className="mt-2 text-sm font-light text-text-secondary leading-tight pr-4">
        Let's personalize your cosmic journey
      </p>

      <div className="mt-8 flex flex-col gap-4">
        {/* Featured English Card */}
        <div
          onClick={() => handleSelect(languages[0].id)}
          className={`w-full flex items-center p-4 rounded-[20px] border-2 transition-all duration-200 text-left ${selectedLanguage === languages[0].id
            ? "border-[#E1B135] bg-[#f9f4f0]"
            : "border-[##EBE0D5] bg-[#f9f4f0] hover:border-[#D1D5DB]"
            }`}
        >
          <div className="w-14 h-14 bg-white rounded-xl   font-extrabold flex items-center justify-center text-4xl font-serif text-[#3D1F0A]">
            {languages[0].letter}
          </div>
          <div className="ml-4 flex-1">
            <p className="text-xl font-medium tracking-wide mb-1 text-[#3D1F0A] font-serif">{languages[0].name}</p>
            <h2 className="text-sm text-text-primary font-light">{languages[0].nativeName}</h2>
          </div>
          {selectedLanguage === languages[0].id && (
            <CheckCircle2 size={24} className="text-[#E1B135] fill-[#E1B135] text-white" />
          )}
        </div>

        {/* Regional Languages Grid */}
        <div className="grid grid-cols-2 gap-4">
          {languages.slice(1).map((lang) => (
            <div
              key={lang.id}
              onClick={() => handleSelect(lang.id)}
              className={`flex flex-col items-center justify-center px-5 pb-3 rounded-[20px] border-2 transition-all duration-200 ${selectedLanguage === lang.id
                ? "border-[#E1B135] bg-[#f9f4f0]"
                : "border-[##EBE0D5] bg-[#f9f4f0] hover:border-[#D1D5DB]"
                }`}
            >
              <div className="text-[50px] font-semibold text-[#B0A095] font-serif">
                {lang.letter}
              </div>
              <p className="text-lg font-bold text-[#3D1F0A] font-serif">{lang.name}</p>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageSelection;
