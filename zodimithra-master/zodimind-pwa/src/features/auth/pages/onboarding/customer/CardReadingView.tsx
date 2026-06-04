// import React, { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import singleCard from "../../../../assets/onboarding/singlecardback.png";
// import cardfront from "../../../../assets/onboarding/singlecardfront.png";
// import starbg from "../../../../assets/onboarding/background.png";
// import {  useDispatch, useSelector } from "react-redux";
// import { useRegisterUserMutation } from "@/store/auth/api/auth-api";
// import type { RootState } from "@/store";
// import { useNavigate } from "react-router-dom";

// import { useGetZodiacSignsQuery } from "@/store/ai/api/ai-api";
// import { setUser } from "@/store/auth/slice/auth-slice";
// const CARD_COUNT = 30;
// const RADIUS = 320;


// const CardReadingView: React.FC = () => {
//   const cards = Array.from({ length: CARD_COUNT });
//   const [spinComplete, setSpinComplete] = useState(false);
//   const [cardDescription, setCardDescription] = useState<string | null>(null);
//   const dispatch = useDispatch();
//   const revealedCardIndex = 22;
//   const [flipped, setFlipped] = useState(false);

//   const user = useSelector((state: RootState) => state.auth.user);
//   const [registerUser, { isLoading }] = useRegisterUserMutation();
//   const navigate = useNavigate();

//   const { data: zodiac, isError } = useGetZodiacSignsQuery({ dob: user?.date_of_birth ?? "" });
//   const fallbackDescription = "Your zodiac information could not be retrieved at this moment. Please try again later.";


//    useEffect(() => {
//     if (zodiac) {
//       console.log("Zodiac sign:", zodiac.sign);
//       console.log("Description:", zodiac.description);
//     }
//   }, [zodiac]);



//   useEffect(() => {
//     if (spinComplete) {
//       handleCompleteOnboarding ();
//       const timer = setTimeout(() => {
//       }, 10000); 
//       return () => clearTimeout(timer);
//     }
//   }, [spinComplete, navigate]);


//   const cardContents = Array(CARD_COUNT).fill("").map((_, i) => {
//     if (i === revealedCardIndex  && zodiac) {
//       return `${zodiac?.description ?? fallbackDescription}`;
//     }
//     return "";
//   });


//   const handleCompleteOnboarding = async () => {
//   if (!user) return;

//   const formData = new FormData();

//   formData.append("name", user.name);
//   formData.append("gender", user.gender ?? "");
//   formData.append("marital_status", user.marital_status ?? "");
//   formData.append("date_of_birth", user.date_of_birth ?? "");
//   formData.append("birth_time", user.birth_time ?? "");
//   formData.append("birth_place", user.birth_place ?? "");
//   formData.append("role", user.role);
//   formData.append("phone", user.phone ?? "");
//   formData.append("onboarding_completed", "1");

//   const base64ToBlob = (base64: string) => {
//     const byteString = atob(base64.split(",")[1]);
//     const mimeString = base64.split(",")[0].split(":")[1].split(";")[0];
//     const ab = new ArrayBuffer(byteString.length);
//     const ia = new Uint8Array(ab);
//     for (let i = 0; i < byteString.length; i++) {
//       ia[i] = byteString.charCodeAt(i);
//     }
//     return new Blob([ab], { type: mimeString });
//   };

//   if ((user.palm_images ?? [])[0]) {
//     formData.append(
//       "palm_left",
//       new File([base64ToBlob(user.palm_images[0])], "palm_left.png", { type: "image/png" })
//     );
//   }
//   if ((user.palm_images ?? [])[1]) {
//     formData.append(
//       "palm_right",
//       new File([base64ToBlob(user.palm_images[1])], "palm_right.png", { type: "image/png" })
//     );
//   }

//   try {
//     const response = await registerUser(formData).unwrap();
//        const updatedUser = {
//       ...response.data,
//       token: user?.token ?? "", 
//       onboardingCompleted: true,
//     };
//         dispatch(setUser(updatedUser));
//     console.log("Registered:", response);
//     localStorage.setItem("onboardingCompleted", "true");
//     if (response.status === "success") {
//       navigate("/home");
//     }

//   } catch (err) {
//     console.error("Registration failed:", err);
//   }
// };



//   return (
//     <div
//       className="relative flex items-center justify-center min-h-screen w-screen overflow-hidden"
//       style={{
//         backgroundImage: `
//       radial-gradient(circle at top left, #6ca1a6 0%, #7f8c8d 25%, transparent 60%),
//       radial-gradient(circle at 10% 30%, rgba(255,255,255,0.5) 0%, transparent 40%),
//       radial-gradient(circle at 50% 140%, #ab331a 30%, transparent 50%),
//       radial-gradient(circle at bottom left, rgba(255,255,255,0.2) 20%, transparent 90%),
//       linear-gradient(to bottom, #da9d0b 90%)
//     `,
//         backgroundRepeat: "no-repeat",
//         backgroundSize: "cover",
//         perspective: "1500px",
//       }}
//     >

//       <motion.img
//         src={starbg}
//         alt="Stars"
//         className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-auto pointer-events-none"
//         style={{
//           zIndex: 1,
//           WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
//           WebkitMaskRepeat: "no-repeat",
//           WebkitMaskSize: "cover",
//           maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
//           maskRepeat: "no-repeat",
//           maskSize: "cover",
//         }}
//         animate={
//           spinComplete
//             ? {
//               scale: [1, 1.02, 1],
//               opacity: [1, 0.85, 1],
//             }
//             : {}
//         }
//         transition={{
//           duration: 4,
//           repeat: Infinity,
//           repeatType: "mirror",
//           ease: "easeInOut",
//           delay: 0.3,
//         }}
//       />

//       <img
//         src={starbg}
//         alt="Stars"
//         className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-auto mt-[700px] pointer-events-none"
//         style={{
//           zIndex: 1,
//           WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
//           WebkitMaskRepeat: "no-repeat",
//           WebkitMaskSize: "cover",
//           maskImage: "linear-gradient(to top, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
//           maskRepeat: "no-repeat",
//           maskSize: "cover",
//         }}
//       />





//       <motion.div
//         className="absolute bottom-[-500px] left-1/2 -translate-x-1/2 w-[800px] h-[800px]"
//         animate={{ rotate: -360 }}
//         transition={{ duration: 3, ease: "easeInOut" }}
//         onAnimationComplete={() => setSpinComplete(true)}
//         style={{ zIndex: 2 }} 
//       >
//         {cards.map((_, i) => {
//           const angle = (i / CARD_COUNT) * 368;
//           const isRevealed = spinComplete && i === revealedCardIndex;
//           const baseTransform = `rotate(${angle}deg) translate(${RADIUS}px) rotate(90deg)`;

//           return (
//             <motion.div
//               key={i}
//               className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[160px] rounded-[20px]"
//               style={{ transformStyle: "preserve-3d", zIndex: isRevealed ? 10 : 1 }}
//               initial={{ transform: baseTransform, boxShadow: "0px 0px 0px rgba(0,0,0,0)" }}
//               animate={
//                 isRevealed
//                   ? {
//                     transform: [
//                       baseTransform,
//                       `${baseTransform} translateY(-400px) scale(1.5) rotateY(0deg)`,
//                       `${baseTransform} translateY(-400px) scale(1.5) rotateY(180deg)`,
//                     ],
//                     boxShadow: [
//                       "0px 0px 0px rgba(0,0,0,0)",
//                       "5px 10px 20px rgba(0,0,0,0.2)",
//                       "10px 20px 40px rgba(0,0,0,0.5)",
//                     ],
//                   }
//                   : { transform: baseTransform, boxShadow: "0px 5px 15px rgba(0,0,0,0.5)" }
//               }
//               transition={{ duration: 2, ease: "easeOut", times: [0, 0.6, 1] }}
//               onClick={() => isRevealed && setFlipped(!flipped)}
//               onAnimationComplete={() => {
//                 console.log("Animation complete for card", i);

//                 if (isRevealed) setCardDescription(cardContents[i]);
//               }}
//             >
//               {/* Front side */}  
//               <motion.img
//                 src={singleCard}
//                 alt={`Card ${i}`}
//                 className="absolute w-full h-full backface-hidden"
//                 style={{ backfaceVisibility: "hidden" }}
//               />
//               {/* Back side */}
//               <motion.img
//                 src={cardfront}
//                 alt={`Card Back ${i}`}
//                 className="absolute backface-hidden "
//                 style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
//               />
//             </motion.div>
//           );
//         })}
//       </motion.div>

//       {cardDescription && (
//         <motion.div
//           className="absolute bottom-[320px] w-[98%] max-w-3xl p-3 rounded-[18px] text-white text-[14px] font-albert backdrop-blur-xs text-justify z-20"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 1 }}
//         >
//           {cardDescription}
//         </motion.div>

//       )}


//     </div>

//   );
// };

// export default CardReadingView;





import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import singleCard from "../../../../../assets/onboarding/singlecardback.png";
import cardfront from "../../../../../assets/onboarding/singlecardfront.png";
import starbg from "../../../../../assets/onboarding/background.png";
import { useDispatch, useSelector } from "react-redux";
import { useRegisterUserMutation } from "@/store/auth/api/auth-api";
import type { RootState } from "@/store";
import { useNavigate } from "react-router-dom";
import { useGetZodiacSignsQuery } from "@/store/ai/api/ai-api";
import { setUser } from "@/store/auth/slice/auth-slice";

const CARD_COUNT = 30;
const RADIUS = 320;

const CardReadingView: React.FC = () => {
  const cards = Array.from({ length: CARD_COUNT });
  const [spinComplete, setSpinComplete] = useState(false);
  const [cardRevealComplete, setCardRevealComplete] = useState(false);
  const [cardDescription, setCardDescription] = useState<string | null>(null);
  const dispatch = useDispatch();
  const revealedCardIndex = 22;
  const [flipped, setFlipped] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);


  const user = useSelector((state: RootState) => state.auth.user);
  const [registerUser, { isLoading }] = useRegisterUserMutation();
  const navigate = useNavigate();

  const { data: zodiac, isError } = useGetZodiacSignsQuery({ dob: user?.date_of_birth ?? "" });
  const fallbackDescription = "Your zodiac information could not be retrieved at this moment. Please try again later.";

  useEffect(() => {
    if (zodiac) {
      console.log("Zodiac sign:", zodiac.sign);
      console.log("Description:", zodiac.description);
    }
  }, [zodiac]);

  // Wait for BOTH spin completion AND card reveal completion
  useEffect(() => {
    if (spinComplete && cardRevealComplete) {
      // Add an additional delay to let user read the description
      const timer = setTimeout(() => {
        handleCompleteOnboarding();
      }, 5000); // Wait 5 seconds after card reveal to show the description

      return () => clearTimeout(timer);
    }
  }, [spinComplete, cardRevealComplete, navigate]);

  const cardContents = Array(CARD_COUNT).fill("").map((_, i) => {
    if (i === revealedCardIndex && zodiac) {
      return `${zodiac?.description ?? fallbackDescription}`;
    }
    return "";
  });

  const handleCompleteOnboarding = async () => {
    if (!user) return;

    const formData = new FormData();

    formData.append("name", user.name);
    formData.append("gender", user.gender ?? "");
    formData.append("marital_status", user.marital_status ?? "");
    formData.append("date_of_birth", user.date_of_birth ?? "");
    formData.append("birth_time", user.birth_time ?? "");
    formData.append("birth_place", user.birth_place ?? "");
    formData.append("role", user.role);
    formData.append("phone", user.phone ?? "");
    formData.append("onboarding_completed", "1");

    const base64ToBlob = (base64: string) => {
      const byteString = atob(base64.split(",")[1]);
      const mimeString = base64.split(",")[0].split(":")[1].split(";")[0];
      const ab = new ArrayBuffer(byteString.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i);
      }
      return new Blob([ab], { type: mimeString });
    };

    if ((user.palm_images ?? [])[0]) {
      formData.append(
        "palm_left",
        new File([base64ToBlob(user.palm_images[0])], "palm_left.png", { type: "image/png" })
      );
    }
    if ((user.palm_images ?? [])[1]) {
      formData.append(
        "palm_right",
        new File([base64ToBlob(user.palm_images[1])], "palm_right.png", { type: "image/png" })
      );
    }

    try {
      const response = await registerUser(formData).unwrap();
      const updatedUser = {
        ...response.data,
        token: user?.token ?? "",
        onboardingCompleted: true,
      };
      dispatch(setUser(updatedUser));
      console.log("Registered:", response);
      localStorage.setItem("onboardingCompleted", "true");
      if (response.status === "success") {
        navigate("/home");
      }
    } catch (err) {
      console.error("Registration failed:", err);

      if (err?.data?.errors) {
        const messages = Object.values(err.data.errors).flat() as string[];
        console.log("Error messages:", messages);

        setErrorMessages(messages);
        setShowErrorModal(true);
      } else {
        setErrorMessages(["Registration failed. Please try again."]);
        setShowErrorModal(true);
      }
    }
  };

  const handleCardRevealComplete = (i: number) => {
    console.log("Animation complete for card", i);

    if (i === revealedCardIndex) {
      setCardDescription(cardContents[i]);
      // Set card reveal complete after a short delay to ensure animation is fully done
      setTimeout(() => {
        setCardRevealComplete(true);
      }, 500);
    }
  };

  return (
    <div
      className="relative flex items-center justify-center min-h-screen w-screen overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(circle at top left, #6ca1a6 0%, #7f8c8d 25%, transparent 60%),
          radial-gradient(circle at 10% 30%, rgba(255,255,255,0.5) 0%, transparent 40%),
          radial-gradient(circle at 50% 140%, #ab331a 30%, transparent 50%),
          radial-gradient(circle at bottom left, rgba(255,255,255,0.2) 20%, transparent 90%),
          linear-gradient(to bottom, #da9d0b 90%)
        `,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        perspective: "1500px",
      }}
    >

      <motion.img
        src={starbg}
        alt="Stars"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-auto pointer-events-none"
        style={{
          zIndex: 1,
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskSize: "cover",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
          maskRepeat: "no-repeat",
          maskSize: "cover",
        }}
        animate={
          spinComplete
            ? {
              scale: [1, 1.02, 1],
              opacity: [1, 0.85, 1],
            }
            : {}
        }
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
          delay: 0.3,
        }}
      />

      <img
        src={starbg}
        alt="Stars"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-auto mt-[700px] pointer-events-none"
        style={{
          zIndex: 1,
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskSize: "cover",
          maskImage: "linear-gradient(to top, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
          maskRepeat: "no-repeat",
          maskSize: "cover",
        }}
      />

      <motion.div
        className="absolute bottom-[-500px] left-1/2 -translate-x-1/2 w-[800px] h-[800px]"
        animate={{ rotate: -360 }}
        transition={{ duration: 3, ease: "easeInOut" }}
        onAnimationComplete={() => setSpinComplete(true)}
        style={{ zIndex: 2 }}
      >
        {cards.map((_, i) => {
          const angle = (i / CARD_COUNT) * 368;
          const isRevealed = spinComplete && i === revealedCardIndex;
          const baseTransform = `rotate(${angle}deg) translate(${RADIUS}px) rotate(90deg)`;

          return (
            <motion.div
              key={i}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[160px] rounded-[20px]"
              style={{ transformStyle: "preserve-3d", zIndex: isRevealed ? 10 : 1 }}
              initial={{ transform: baseTransform, boxShadow: "0px 0px 0px rgba(0,0,0,0)" }}
              animate={
                isRevealed
                  ? {
                    transform: [
                      baseTransform,
                      `${baseTransform} translateY(-400px) scale(1.5) rotateY(0deg)`,
                      `${baseTransform} translateY(-400px) scale(1.5) rotateY(180deg)`,
                    ],
                    boxShadow: [
                      "0px 0px 0px rgba(0,0,0,0)",
                      "5px 10px 20px rgba(0,0,0,0.2)",
                      "10px 20px 40px rgba(0,0,0,0.5)",
                    ],
                  }
                  : { transform: baseTransform, boxShadow: "0px 5px 15px rgba(0,0,0,0.5)" }
              }
              transition={{ duration: 2, ease: "easeOut", times: [0, 0.6, 1] }}
              onClick={() => isRevealed && setFlipped(!flipped)}
              onAnimationComplete={() => handleCardRevealComplete(i)}
            >
              {/* Front side */}
              <motion.img
                src={singleCard}
                alt={`Card ${i}`}
                className="absolute w-full h-full backface-hidden"
                style={{ backfaceVisibility: "hidden" }}
              />
              {/* Back side */}
              <motion.img
                src={cardfront}
                alt={`Card Back ${i}`}
                className="absolute backface-hidden"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              />
            </motion.div>
          );
        })}
      </motion.div>


      {showErrorModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm">
          <div className="bg-white/90 rounded-[16px] p-6 max-w-xs w-full text-center">
            <h2 className="text-lg font-semibold mb-4">Fill Required Details</h2>
            <ul className="text-left mb-6 list-disc list-inside text-sm text-gray-700">
              {errorMessages.map((msg, idx) => (
                <li key={idx}>{msg.replace(/ when role is customer\./i, "")}</li>
              ))}
            </ul>

            <div
              onClick={() => {
                setShowErrorModal(false);
                navigate("/onboarding/1");
              }}
              className="bg-yellow-500 text-white px-6 py-3 rounded-[12px] font-semibold hover:bg-yellow-400"
            >
              Fill Missing Info
            </div>
          </div>
        </div>

      )}


      {cardDescription && (
        <motion.div
          className="absolute bottom-[320px] w-[98%] max-w-3xl p-3 rounded-[18px] text-white text-[14px] font-albert backdrop-blur-xs text-justify z-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {cardDescription}
        </motion.div>
      )}
    </div>
  );
};

export default CardReadingView;