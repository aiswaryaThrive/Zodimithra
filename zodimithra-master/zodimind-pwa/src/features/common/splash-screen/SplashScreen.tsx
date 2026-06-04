import React, { useEffect } from "react";
import { motion } from "framer-motion";
import splash from "../../../assets/splashscreen/splash.png";
import { useNavigate } from "react-router-dom";

const SplashScreen: React.FC = () => {

   const navigate = useNavigate()

    useEffect(() => {
        setTimeout(() => {
            navigate("/login")
        }, 2000)
    }, [navigate])
  return (
    <div className="relative h-screen w-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Image */}
      <motion.img
        src={splash}
        alt="Splash"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 3, ease: "easeInOut" }}
      />

      {/* Fixed Title */}
      <p className="relative z-10 font-paytone font-normal text-[32px] leading-[28px] text-[#AD2B11] text-center">
        ZODI
        <br />
        MITHRA
      </p>
    </div>
  );
};

export default SplashScreen;
