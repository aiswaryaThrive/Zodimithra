import { useGetSpecializationsQuery } from "@/store/astrologers/astrologers-api";
import { setAstroQualifications, setAstroSpecializations } from "@/store/auth/slice/auth-slice";
import { useState } from "react";
import { useDispatch } from "react-redux";


const AstroCertifications = () => {
  const dispatch = useDispatch();

  const { data: specializations } = useGetSpecializationsQuery();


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
      <h2 className="mt-[60px] text-[52px] font-albert font-bold leading-[100%] tracking-[-2px] w-full text-left text-text-primary">Accreditations</h2>

      {/* Qualification */}
      <input
        type="text"
        placeholder="Qualification (e.g., B.A. in Astrology)"
        value={qualification}
        onChange={(e) => handleQualificationChange(e.target.value)}
        className="w-full h-[72px] rounded-[18px] px-6 bg-card-bg shadow-sm border border-border-light text-[20px] text-text-primary placeholder-text-secondary/60 focus:outline-none focus:border-accent-primary transition-all font-albert"
      />

      {/* Certificate Upload */}
      <div>
        <label className="block text-text-primary font-albert mb-2">Upload Certificates (optional)</label>
        <input
          type="file"
          multiple
          accept=".png,.jpg,.jpeg,.pdf"
          onChange={handleCertificateUpload}
          className="w-full h-[72px] rounded-[18px] px-6 py-5 bg-card-bg shadow-sm border border-border-light text-[18px] text-text-primary focus:outline-none focus:border-accent-primary transition-all font-albert file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent-light file:text-accent-primary hover:file:bg-accent-light/80 cursor-pointer"
        />
      </div>

      {/* Specializations */}
      <div>
        <h3 className="text-[20px] font-albert font-medium text-text-primary mb-3">Select Your Specializations</h3>
        <div className="grid grid-cols-2 gap-4">
          {specializations?.map((spec: any) => (
            <div
              key={spec.id}
              onClick={() => toggleSpecialization(spec.id)}
              className={`p-3 rounded-xl border-2 transition-all cursor-pointer text-center flex justify-center font-albert ${selectedSpecs.includes(spec.id)
                ? "bg-accent-light text-accent-primary border-accent-primary shadow-sm"
                : "bg-card-bg text-text-secondary border-border-light hover:border-accent-light"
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
