// components/OTPField.tsx
import { useRef } from "react";

interface OTPFieldProps {
  otp: string[];
  setOtp: React.Dispatch<React.SetStateAction<string[]>>;
}

const OTPField = ({ otp, setOtp }: OTPFieldProps) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);


  const handleChange = (index: number, value: string) => {
    // Allow only digits
    const digit = value.replace(/\D/g, "");

    if (!digit) {
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    if (index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };


  // const handleChange = (index: number, value: string) => {
  //   if (value.length > 1) return;

  //   const newOtp = [...otp];
  //   newOtp[index] = value;
  //   setOtp(newOtp);

  //   if (value && index < otp.length - 1) {
  //     inputRefs.current[index + 1]?.focus();
  //   }
  // };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex items-center gap-2 min-[360px]:gap-3 w-full">
      {otp.map((digit, index) => (
        <input
          key={index}
          type="tel"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "e" || e.key === "+" || e.key === "-") {
              e.preventDefault();
            }
            handleKeyDown(index, e);
          }}
          ref={(el) => { inputRefs.current[index] = el; }}
          placeholder="0"
          className="flex-1 min-w-0 aspect-square max-w-[80px] text-[6vw] min-[360px]:text-[28px] text-text-primary text-center rounded-2xl bg-card-bg outline-none border border-border-light shadow-sm"
        />
      ))}
    </div>
  );
};

export default OTPField;
