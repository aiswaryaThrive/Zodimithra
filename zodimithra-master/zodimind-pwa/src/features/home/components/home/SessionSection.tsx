import React from "react";
import sessionimg from "../../../../assets/demo/sessionimg.png";
import badgeIcon from "../../../../assets/home/offer.png";
import starImg from "../../../../assets/home/star.png";
import { ChevronRight, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGetAllLiveSessionsQuery } from "@/store/sessions/sessions-api";


const SessionCard: React.FC<{
  id: string;
  image: string;
  name: string;
  price: number;
  discount: number;
  rating: number;
  onClick: () => void;
}> = ({ image, name, price, discount, rating, onClick }) => {
  return (
    <div
      className="relative bg-white/20 backdrop-blur-md rounded-[20px] p-3 border border-white/50 flex-shrink-0 mr-4 cursor-pointer hover:bg-white/30 transition-colors"
      style={{ width: "80%", height: "10%" }}
      onClick={onClick}
    >
      <div className="flex items-center h-full">
        <div className="w-[96px] h-[96px] ">
          <img
            src={image}
            alt={name}
            className="w-full h-full rounded-lg object-contain"
            style={{ boxShadow: "2px 3px 6px 4px rgba(0, 0, 0, 0.1)" }}
          />
        </div>

        <div
          className="flex flex-col justify-between h-full py-1 flex-1"
          style={{ marginLeft: "18px" }}
        >
          {/* Name & Price */}
          <div>
            <h3 className="text-white text-sm font-medium text-[14px] font-albert">
              {name}
            </h3>

            {price === 0 ? (
              <span className="
    inline-flex items-center px-3 py-[2px]
    rounded-full text-[11px] font-semibold
    bg-emerald-500/50 text-white
    w-fit mt-1
  ">
                FREE
              </span>
            ) : (
              <p className="text-white text-lg font-extrabold mt-1 text-[12px]">
                ₹{price}
              </p>
            )}

          </div>

          {/* Rating */}
          <div className="flex mt-2">
            {[...Array(rating)].map((_, i) => (
              <img key={i} src={starImg} alt="star" className="w-4 h-4 mr-1" />
            ))}
          </div>

          {/* Join Button aligned right */}
          <div className="flex justify-end mt-2">
            <div className="w-[60px] h-[28px] bg-[#AD2B11] text-white text-[14px] font-albert rounded-full hover:bg-red-700 flex items-center justify-center">
              Join
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

const SessionSection: React.FC = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetAllLiveSessionsQuery({});

  // Filter for upcoming sessions only and limit to 10
  const upcomingSessions = data?.data
    ?.filter((s: any) => {
      // Check if date and time exist
      if (!s.date || !s.time) return false;

      // Parse date and time
      const [year, month, day] = s.date.split("-").map(Number);
      const [hour, minute] = s.time.split(":").map(Number);

      const sessionDate = new Date(year, month - 1, day, hour, minute);

      // Check if valid date
      if (isNaN(sessionDate.getTime())) return false;

      // Only show upcoming sessions
      return sessionDate > new Date();
    })
    .slice(0, 10)
    .map((s: any) => (
      {
        id: s.id,
        image: s.thumbnail || sessionimg,
        name: s.title,
        description: s.description,
        mentor: s.created_by,
        price: parseFloat(s.price || "0"),
        discount: 0,
        rating: Math.round(parseFloat(s.average_rating || "3")),
      }));

  return (
    <div className="mt-12 z-10">
      <div className="flex items-center justify-between mb-6" onClick={() => navigate("/sessions")}>
        <h2 className="text-white text-[20px] font-albert font-normal">
          Upcoming Sessions
        </h2>
        <ChevronRight
          className="text-white w-6 h-6 cursor-pointer"
          onClick={() => navigate("/sessions")}
        />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-10">
          <Loader2 className="w-6 h-6 text-white animate-spin" />
        </div>
      ) : upcomingSessions && upcomingSessions.length > 0 ? (
        <div
          className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide"
          style={{
            scrollbarWidth: "none",
          }}
        >
          {upcomingSessions.map((session: any) => (
            <SessionCard
              key={session.id}
              {...session}
              onClick={() => navigate(`/session/${session.id}`)}
            />
          ))}
        </div>
      ) : (
        <p className="text-white/60 text-center py-10">
          No upcoming sessions available
        </p>
      )}
    </div>
  );
};

export default SessionSection;
