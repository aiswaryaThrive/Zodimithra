import { useGetSpecializationsQuery } from "@/store/astrologers/astrologers-api";
import { setAstroQualifications, setAstroSpecializations } from "@/store/auth/slice/auth-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";


const AstroCertifications = () => {
  const dispatch = useDispatch();

  const { data: specializations } = useGetSpecializationsQuery({})


  const [qualification, setQualification] = useState("");
  const [certificates, setCertificates] = useState<File[]>([]);
  const [selectedSpecs, setSelectedSpecs] = useState<number[]>([]);

  const handleCertificateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setCertificates(filesArray);
      dispatch(setAstroQualifications({ qualification, certificates: filesArray }));
    }
  };

  const toggleSpecialization = (id: number) => {
    setSelectedSpecs((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((spec) => spec !== id)
        : [...prev, id];
      dispatch(setAstroSpecializations(updated));
      return updated;
    });
  };

  const handleQualificationChange = (value: string) => {
    setQualification(value);
    dispatch(setAstroQualifications({ qualification: value, certificates }));
  };

  return (
    <div className="flex flex-col gap-6 ">
      <h2 className="mt-[60px] text-white text-[52px] font-albert font-light leading-[100%] tracking-[-2px] w-full text-left ">Accreditations</h2>

      {/* Qualification */}
      <input
        type="text"
        placeholder="Qualification (e.g., B.A. in Astrology)"
        value={qualification}
        onChange={(e) => handleQualificationChange(e.target.value)}
        className="w-full rounded-xl p-4 bg-white/10 text-white placeholder-white/60"
      />

      {/* Certificate Upload */}
      <div>
        <label className="block text-white mb-2">Upload Certificates (optional)</label>
        <input
          type="file"
          multiple
          accept=".png,.jpg,.jpeg,.pdf"
          onChange={handleCertificateUpload}
          className="w-full rounded-xl p-4 bg-white/20 text-white"
        />
      </div>

      {/* Specializations */}
      <div>
        <h3 className="text-xl font-medium text-white mb-3">Select Your Specializations</h3>
        <div className="grid grid-cols-2 gap-4">
          {specializations?.map((spec) => (
            <div
              key={spec.id}
              onClick={() => toggleSpecialization(spec.id)}
              className={`p-3 rounded-xl border transition text-center flex justify-center ${selectedSpecs.includes(spec.id)
                ? "bg-[#ffffffa1] text-black focus:outline-none "
                : "bg-white/10 text-white/60 border-white/30"
                }`}
            >
              {spec.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AstroCertifications;
