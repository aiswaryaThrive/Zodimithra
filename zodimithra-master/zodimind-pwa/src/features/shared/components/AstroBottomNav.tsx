import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import HomeIcon from "../icons/home-icon";
import SessionIcon from "../icons/video-icon";
import ChatIcon from "../icons/message-icon";
import ProfileIcon from "../icons/profile-icon";

const AstroBottomNav = () => {
  const [active, setActive] = useState("Home");
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: HomeIcon, label: "Home", value: "home", path: "/astrologer-home" },
    { icon: ChatIcon, label: "Chats", value: "chat", path: "/chat" },
    { icon: SessionIcon, label: "Sessions", value: "sessions", path: "/manage-wellness" },
    { icon: ProfileIcon, label: "Profile", value: "profile", path: "/profile" },
  ];

  useEffect(() => {
    const currentPath = location.pathname;
    const currentNavItem = navItems.find((item) => item.path === currentPath);
    if (currentNavItem) setActive(currentNavItem.value);
    else if (currentPath === "/") setActive("home");
  }, [location.pathname]);

  const handleNavigation = (value: string, path: string) => {
    setActive(value);
    navigate(path);
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 w-full backdrop-blur-md bg-gradient-to-t from-[#250000]/90 to-transparent px-6 py-6 z-50">
      <div className="flex justify-evenly items-center gap-x-10">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.value;

          return (
            <motion.div
              key={item.value}
              onClick={() => handleNavigation(item.value, item.path)}
              className="flex flex-col items-center justify-center text-center text-white"
              whileTap={{ scale: 0.9 }}
              animate={isActive ? { scale: 1.15 } : { scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <div
                className={`transition-all ${
                  isActive
                    ? "drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]"
                    : "drop-shadow-none"
                }`}
              >
                <Icon className="w-[24px] h-[24px]" isActive={isActive} />
              </div>

              <span
                className={`text-[11px] mt-2 font-medium transition-all ${
                  isActive ? "opacity-100" : "opacity-70"
                }`}
              >
                {item.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AstroBottomNav;
