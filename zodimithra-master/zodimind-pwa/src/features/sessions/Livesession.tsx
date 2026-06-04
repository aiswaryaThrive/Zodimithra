
import { useState, useEffect, useRef } from "react";
import { ZoomMtg } from "@zoom/meetingsdk";
import { useLocation, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useGetZoomSignatureMutation } from "@/store/sessions/sessions-api";
import { useSelector } from "react-redux";
import type { RootState } from "@reduxjs/toolkit/query";

const SpinnerComponent = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
    <Loader2 className="text-primary animate-spin" />
  </div>
);

const SessionRoom = () => {
  const location = useLocation();
  const session = location?.state?.session;
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [zoomError, setZoomError] = useState<string | null>(null);
  const [getSignature] = useGetZoomSignatureMutation();
  const meetingContainerRef = useRef<HTMLDivElement | null>(null);
  const user = useSelector((state: RootState) => state.auth.user.name);
  const userName = user || "Guest User";
  const { roomName, password, title } = session || {};



  console.log(title, roomName, password, userName);
    

  useEffect(() => {
    // if (!session) {
    //   navigate("/");
    //   return;
    // }

    const joinZoom = async () => {
      try {
        // 1️⃣ Fetch Zoom signature via RTK Query
        const sigRes = await getSignature({ meetingNumber: roomName || "", role: 0 }).unwrap();
        const { signature, sdkKey } = sigRes;

        ZoomMtg.preLoadWasm();
        ZoomMtg.prepareWebSDK();
        ZoomMtg.init({
          leaveUrl: window.location.origin,
          patchJsMedia: true,
          enableWaitingRoomPreview: false,
          disablePreview: false,
          disableInvite: true,
          success: () => {
            ZoomMtg.join({
              sdkKey,
              signature,
              meetingNumber: roomName || "",
              userName,
              userEmail: "user@gmail.com",  
              passWord: password || "Esei2G",
              success: () => setLoading(false),
              error: (err) => {
                console.error("Zoom join error:", err);
                setZoomError("Failed to join Zoom meeting");
                setLoading(false);
              },
            });
          },
          error: (err) => {
            console.error("Zoom init error:", err);
            setZoomError("Failed to initialize Zoom");
            setLoading(false);
          },
        });
      } catch (err) {
        console.error("Signature fetch error:", err);
        setZoomError("Could not fetch meeting signature");
        setLoading(false);
      }
    };

    joinZoom();

    return () => {
      try {
        ZoomMtg.leaveMeeting({});
      } catch (e) {
        console.log("Zoom cleanup error:", e);
      }
    };
  }, [session, getSignature, navigate]);

  return (
    <div className="relative bg-zinc-50 dark:bg-zinc-900 h-screen w-screen">
      <div className="fixed top-0 z-90 p-2 flex items-center justify-between w-full">
        <div className="border rounded-2xl bg-input p-3 text-xl cursor-pointer" />
        <h1 className="text-xl font-semibold text-center flex-grow">Meeting</h1>
      </div>

      <div className="w-full h-full pt-20">
        {loading && <SpinnerComponent />}
        {zoomError && (
          <div className="flex items-center justify-center h-full">
            <div className="text-red-500">{zoomError}</div>
          </div>
        )}
        <div id="zoom-meeting-container" ref={meetingContainerRef} className="w-full h-full" />
      </div>
    </div>
  );
};

export default SessionRoom;
