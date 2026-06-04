import AstroBottomNav from "@/features/shared/components/AstroBottomNav";
import BottomNav from "@/features/shared/components/BottomNav";
import React from "react";
import { Outlet, useLocation } from "react-router-dom";

const FullScreenLayout: React.FC = () => {
  const location = useLocation();

  const showBottomNavRoutes = ["/wellness", "/astrologers", "/sessions"];

  const isAiChat = location.pathname === "/ai-chat";
  const isChat = location.pathname.startsWith("/chat/");
  const isChatList = location.pathname === "/chat";
  console.log("Current path:", isChatList);


  const showBottomNav = showBottomNavRoutes.some((p) =>
    location.pathname.startsWith(p)
  );

  const showAstroBottomNavRoutes = ["/astrologer-home", "/manage-wellness"];

  const showAstroBottomNav = showAstroBottomNavRoutes.some((p) =>
    location.pathname.startsWith(p)
  );



  return (
    <div
      className="relative flex flex-col items-start w-screen min-h-screen overflow-hidden"
      style={{ height: "100vh" }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at top left, #6EA9AF 0%, #6EA9AF 15%, transparent 15%),
            radial-gradient(circle at 3% 8%, #6EA9AF 0%, #6EA9AF 25%, transparent 15%),
            radial-gradient(circle at 102% 0%, #7D7D7D 10%, #7D7D7D 20%, transparent 0%),
            radial-gradient(circle at 25% 20%, #7D7D7D 10%, #7D7D7D 20%, transparent 0%),
            radial-gradient(circle at 20% 0%, #7D7D7D 10%, #7D7D7D 10%, transparent 0%),
            radial-gradient(circle at 30% 10%, #7D7D7D 10%, #7D7D7D 20%, transparent 0%),
            radial-gradient(circle at 130% 35%, #E2A300 20%, transparent 0%),
            radial-gradient(circle at 90% 50%, #E2A300 30%, transparent 0%),
            radial-gradient(circle at 10% 63%, #E2A300 8%, transparent 0%),
            radial-gradient(circle at 10% 65%, #E2A300 8%, transparent 0%),
            radial-gradient(circle at 15% 58%, #E2A300 8%, transparent 0%),
            radial-gradient(circle at 5% 3%, #E2A300 24%, transparent 0%),
            radial-gradient(circle at 62% 60%, #E2A300 30%, transparent 0%),
            radial-gradient(circle at 62% 62%, #E2A300 20%, transparent 0%),
            radial-gradient(circle at 50% 61%, #E2A300 20%, transparent 0%),
            radial-gradient(circle at 130% 60%, #E2A300 30%, transparent 0%),
            radial-gradient(circle at 10% 0%, #E2A300 30%, transparent 10%),
            radial-gradient(circle at top left, #7D7D7D 10%, #7D7D7D 45%, transparent 0%),
             radial-gradient(circle at bottom center, #AD2B11 23%, transparent 10%),
            radial-gradient(circle at bottom center, #AD2B11 20%, transparent 10%),
            radial-gradient(circle at 50% 85%, #AE391D 10%, transparent 12%),
            radial-gradient(circle at 40% 85%, #AE391D 10%, transparent 12%)
          `,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      />

      {/* 🔹 Soft blur overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "rgba(248, 247, 244, 0)",
          backdropFilter: "blur(100px)",
        }}
      />

      {/* 🔹 Page-specific content */}
      {/* <div className="relative w-full px-6 z-20 mt-8  "> */}
      <div
        className={`relative w-full px-5 z-20 ${!isAiChat && !isChat ? "mt-8" : ""
          }`}
      >
        <Outlet />
      </div>
      <div className="w-full  fixed bottom-0 z-50 ">
        {showBottomNav && <BottomNav />}
        {showAstroBottomNav && <AstroBottomNav />}
        {(isChatList) && <AstroBottomNav />}
      </div>
    </div>
  );
};

export default FullScreenLayout;
