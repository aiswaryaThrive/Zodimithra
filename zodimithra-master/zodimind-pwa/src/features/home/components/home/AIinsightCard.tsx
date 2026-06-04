import React, { useState } from "react";
import FrameBg from "../../../../assets/home/horoscopebg.png";
import StarIcon from "../../../../assets/home/horoscopeicon.png";
import { useGetAiInsightQuery } from "@/store/ai/api/ai-api";
import AnimatedWrapper from "@/components/common/AnimatedWrapper";
import { motion } from "framer-motion";

const AIinsightCard: React.FC = () => {
  const { data, isLoading, isError } = useGetAiInsightQuery();
  const [expanded, setExpanded] = useState(false);

  const insight =
    isLoading
      ? "Loading your insight..."
      : isError || !data?.success
      ? "Trust your instincts today boy!"
      : data.insight;

  const MAX_CHARS = 100;
  const isLong = insight.length > MAX_CHARS;
  const displayText = expanded ? insight : insight.slice(0, MAX_CHARS) + (isLong ? "..." : "");

  const textVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeIn",
        delay: 0.2,
      },
    },
  };

  return (
    <AnimatedWrapper>
      <motion.div
        layout
        transition={{ layout: { duration: 0.4, type: "spring" } }}
        className="relative mt-10 flex flex-col w-auto justify-center px-6 rounded-[24px] overflow-hidden cursor-default"
        style={{
          background:
            "linear-gradient(90deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 227, 156, 0.5) 99%)",
          minHeight: "18vh",
        }}
      >
        {/* White border */}
        <div className="absolute inset-0 rounded-[24px] pointer-events-none">
          <div
            className="absolute top-0 left-[24px] h-[1px]"
            style={{
              width: "calc(100% - 24px)",
              background:
                "linear-gradient(to right, rgba(255,255,255,1), rgba(255,255,255,0))",
            }}
          />
          <div
            className="absolute top-[24px] left-0 w-[1px]"
            style={{
              height: "calc(100% - 24px)",
              background:
                "linear-gradient(to bottom, rgba(255,255,255,1), rgba(255,255,255,0))",
            }}
          />
          <div
            className="absolute top-0 left-0 w-[48px] h-[48px] rounded-tl-[24px]"
            style={{
              borderTop: "1px solid white",
              borderLeft: "1px solid white",
              borderTopLeftRadius: "24px",
            }}
          />
        </div>

        {/* Background */}
        <img
          src={FrameBg}
          alt="Background pattern"
          className="absolute"
          style={{
            right: "10px",
            top: "30px",
            width: "127px",
            height: "127px",
            opacity: 0.5,
          }}
        />

        {/* Content */}
        <motion.div layout className="relative z-10 p-2">
          <div className="flex items-center gap-2 mb-2">
            <img src={StarIcon} alt="Horoscope icon" style={{ width: 32, height: 32 }} />
            <span className="text-[18px] font-normal tracking-wide font-albert text-white">
              Your Today’s Horoscope!
            </span>
          </div>

          {/* Animated Text */}
          <motion.p
            layout
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-[18px] mt-[4px] leading-5 font-normal font-albert text-white inline-block"
            style={{ letterSpacing: "-1px" }}
          >
            {displayText}

            {isLong && (
              <span
                onClick={() => setExpanded(!expanded)}
                className="ml-1 text-[16px] text-yellow-200 font-medium cursor-pointer underline underline-offset-2"
              >
                {expanded ? "Show Less" : "Read More"}
              </span>
            )}
          </motion.p>
        </motion.div>
      </motion.div>
    </AnimatedWrapper>
  );
};

export default AIinsightCard;
