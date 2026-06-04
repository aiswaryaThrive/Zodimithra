import React from "react";

/**
 * Total auth steps across the whole flow:
 *  1 = Login (phone)
 *  2 = OTP verify
 *  3 = Language
 *  4 = Name
 *  5 = Date of Birth
 *  6 = Time of Birth
 *  7 = Place of Birth
 *  8 = Gender
 *  9 = Relationship Status
 */
const TOTAL_STEPS = 9;

interface AuthStepIndicatorProps {
  /** 1-indexed current step number */
  currentStep: number;
}

const AuthStepIndicator: React.FC<AuthStepIndicatorProps> = ({ currentStep }) => {
  return (
    <div className="flex items-center gap-[5px]">
      {Array.from({ length: TOTAL_STEPS }).map((_, i) => {
        const stepNum = i + 1;
        const isCompleted = stepNum < currentStep;
        const isActive = stepNum === currentStep;

        if (isCompleted || isActive) {
          // Solid gold dash — wider for active
          return (
            <div
              key={i}
              className="h-[4px] rounded-full bg-[#D4A017] transition-all duration-300"
              style={{ width: isActive ? 20 : 16 }}
            />
          );
        }

        // Upcoming — small dotted circle
        return (
          <div
            key={i}
            className="w-[5px] h-[5px] rounded-full border border-[#CACACA] bg-transparent"
          />
        );
      })}
    </div>
  );
};

export default AuthStepIndicator;
