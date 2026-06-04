// import AnimatedWrapper from "@/components/common/AnimatedWrapper"
// import { cn } from "@/lib/utils"
// import { ChevronRight } from "lucide-react"
// import { useNavigate } from "react-router-dom"

// const items: Array<{
//     label: string,
//     route?: string
//     destructive?: boolean
//   }> = [
//     { label: "My Task", route: "/tasks" },
//     { label: "Library", route: "/library" },
//     { label: "Subscription" },
//   { label: "Settings", route: "/settings" }, 
//     { label: "Privacy Policy" },
//     { label: "Delete Account", destructive: true },
//     { label: "Logout" },
//   ]

//   export function ProfileMenu() {
//     const navigate=useNavigate()
//     return (
//       <div aria-label="Profile options" className="px-2">
//         <ul className="  overflow-hidden">

//           <AnimatedWrapper>
//           {items.map((item, idx) => (
//             <li key={item.label} >
//               <div
//                 className={cn(
//                   "w-full flex items-center justify-between px-5 py-4 text-left",
//                   "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
//                   idx !== items.length - 1 && "border-b border-border/60",
//                   "text-background",
//                 )}
//                 aria-label={item.label}
//                 onClick={() => navigate(item.route!)}
//               >
//                 <span className={cn("text-base", item.destructive && "font-medium")}>{item.label}</span>
//                 <ChevronRight className="h-5 w-5 text-background" />
//               </div>
//             </li>
//           ))}
//           </AnimatedWrapper>
//         </ul>
//       </div>
//     )
//   }
import AnimatedWrapper from "@/components/common/AnimatedWrapper";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logOut } from "@/store/auth/slice/auth-slice";
import ConfirmModal from "@/components/common/ConfirmModal";
import { toast } from "react-toastify";
import { AstrologerProfileMenu } from "@/features/astrologer/components/AstrologerProfileMenu";
import { persistor, type RootState } from "@/store";
import { baseApi } from "@/config/base-api";

const items: Array<{ label: string; route?: string; destructive?: boolean }> = [
  { label: "My Task", route: "/tasks" },
  { label: "Library", route: "/library" },
  { label: "Subscription", route: "/plans" },
  { label: "Settings", route: "/settings" },
  { label: "Privacy Policy" },
  { label: "Delete Account", destructive: true },
  { label: "Logout" },
];

export function ProfileMenu() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);


  if (user?.role?.toLowerCase() === "astrologer") {
    return <AstrologerProfileMenu />;
  }





  const handleClick = (item: typeof items[0]) => {
    if (item.label === "Logout") {
      setShowLogoutModal(true);
    } else if (item.label === "Delete Account") {
      toast.info("This feature is coming soon!");
    } else if (item.label === "Settings") {
      toast.info("This feature is coming soon!");
    } else if (item.route) {
      navigate(item.route);
    } else {
      toast.info("Feature coming soon!");
    }
  };

  const handleConfirmLogout = async () => {
    dispatch(logOut());
    dispatch(baseApi.util.resetApiState());
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("onboardingCompleted");
    await persistor.purge();
    navigate("/login");
    toast.success("Logged out successfully!");
  };

  return (
    <div aria-label="Profile options" className="px-2">
      <ul className="overflow-hidden">
        <AnimatedWrapper>
          {items.map((item, idx) => (
            <li key={item.label}>
              <div
                className={cn(
                  "w-full flex items-center justify-between px-5 py-4 text-left",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  idx !== items.length - 1 && "border-b border-border/60",
                  "text-background"
                )}
                aria-label={item.label}
                onClick={() => handleClick(item)}
              >
                <span className={cn("text-base", item.destructive && "font-medium")}>
                  {item.label}
                </span>
                <ChevronRight className="h-5 w-5 text-background" />
              </div>
            </li>
          ))}
        </AnimatedWrapper>
      </ul>

      {/* Logout confirmation modal */}
      <ConfirmModal
        isOpen={showLogoutModal}
        message="Are you sure you want to logout?"
        onConfirm={handleConfirmLogout}
        onCancel={() => setShowLogoutModal(false)}
      />
    </div>
  );
}
