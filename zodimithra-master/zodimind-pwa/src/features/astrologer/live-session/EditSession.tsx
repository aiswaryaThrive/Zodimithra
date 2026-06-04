import { useState, useEffect } from "react";
import {
  Video,
  DollarSign,
} from "lucide-react";
import { AppBar } from "@/features/common/components/app-bar";
import { useUpdateSessionMutation } from "@/store/astrologers/astrologers-api";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useGetSessionQuery } from "@/store/astrologers/astrologers-api";

interface ApiSession {
  id: number;
  title: string;
  thumbnail: string | null;
  description: string;
  type: string;
  price: string;
  scheduled_at: string;
  duration: number;
  created_by: number;
  zoom_meeting_id: string | null;
  zoom_join_url: string | null;
  zoom_start_url: string | null;
  room_name: string;
  password: string;
  is_paid: number;
  created_at: string;
  updated_at: string;
}

export function EditSession() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: sessionData, isLoading: isSessionLoading } = useGetSessionQuery({});
  const [updateSession, { isLoading }] = useUpdateSessionMutation();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sessionType, setSessionType] = useState<"yoga" | "zumba" | "wellness" | "webinar">("yoga");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState("60");
  const [price, setPrice] = useState("");
  const [isPaid, setIsPaid] = useState(false);

  // Load existing session data
  useEffect(() => {
    if (sessionData && id) {
      // Find the session with matching ID
      let apiSessions: ApiSession[] = [];

      if (Array.isArray(sessionData)) {
        apiSessions = sessionData;
      } else if (sessionData.data && Array.isArray(sessionData.data)) {
        apiSessions = sessionData.data;
      }

      const sessionToEdit = apiSessions.find(session => session.id.toString() === id);

      if (sessionToEdit) {
        // Check if session is in the past
        const scheduledDate = new Date(sessionToEdit.scheduled_at);
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Reset time for comparison

        if (scheduledDate < today) {
          // Redirect to manage sessions page if trying to edit a past session
          toast.error("Cannot edit past sessions");
          navigate("/manage-wellness");
          return;
        }

        setTitle(sessionToEdit.title);
        setDescription(sessionToEdit.description);

        // Convert scheduled_at to date and time
        setDate(scheduledDate.toISOString().split('T')[0]);
        setTime(scheduledDate.toTimeString().substring(0, 5));

        setDuration(sessionToEdit.duration.toString());
        setPrice(sessionToEdit.price);
        setIsPaid(sessionToEdit.is_paid === 1);

        // Set session type based on API data
        const validTypes = ["yoga", "zumba", "wellness", "webinar"];
        if (validTypes.includes(sessionToEdit.type)) {
          setSessionType(sessionToEdit.type as "yoga" | "zumba" | "wellness" | "webinar");
        } else {
          setSessionType("yoga"); // Default fallback
        }
      }
    }
  }, [sessionData, id, navigate]);

  const handleSubmit = async () => {
    // Validate required fields
    if (!title.trim() || !description.trim() || !date || !time || !id) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      // Combine date and time for scheduled_at
      const scheduledAt = new Date(`${date}T${time}`).toISOString();

      const sessionData = {
        title,
        description,
        type: sessionType,
        scheduled_at: scheduledAt,
        duration: parseInt(duration),
        price: isPaid ? price : "0",
        is_paid: isPaid ? 1 : 0,
      };

      await updateSession({ id, data: sessionData }).unwrap();

      toast.success("Session updated successfully!");
      navigate("/manage-wellness");
    } catch (error) {
      console.error("Failed to update session:", error);
      toast.error("Failed to update session. Please try again.");
    }
  };

  const sessionTypes = [
    { id: "yoga", label: "Yoga Session", color: "bg-blue-500" },
    { id: "zumba", label: "Zumba Session", color: "bg-red-500" },
    { id: "wellness", label: "Wellness Session", color: "bg-green-500" },
    { id: "webinar", label: "Webinar", color: "bg-purple-500" },
  ];

  if (isSessionLoading) {
    return (
      <div className="h-screen overflow-y-auto pb-32">
        <AppBar title="Edit Session" />
        <div className="flex items-center justify-center h-full">
          <div className="text-gray-500">Loading session...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-y-auto pb-32">
      {/* Header */}
      <AppBar title="Edit Session" />

      <div className=" py-6 space-y-4">
        {/* Session Title */}
        <div className="bg-white/20 rounded-2xl p-6 shadow-md ">
          <label className="block text-gray-700 mb-3">
            Session Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Morning Yoga Flow"
            className="w-full px-4 py-3 border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Description */}
        <div className="bg-white/20 rounded-2xl p-6 shadow-md ">
          <label className="block text-gray-700 mb-3">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your session..."
            rows={4}
            className="w-full px-4 py-3 border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          />
        </div>

        {/* Session Type Selection */}
        <div className="bg-white/20 rounded-2xl p-6 shadow-md ">
          <label className="block text-gray-700 mb-3">
            Choose Session Type
          </label>
          <div className="space-y-3">
            {sessionTypes.map((type) => (
              <div
                key={type.id}
                onClick={() => setSessionType(type.id as "yoga" | "zumba" | "wellness" | "webinar")}
                className={`w-full p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${sessionType === type.id
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-gray-200 hover:border-indigo-300"
                  }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${type.color}`}
                >
                  <Video className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-gray-900">{type.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-white/20 rounded-2xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <label className="block text-gray-700 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-indigo-600" />
              Pricing
            </label>
            <div className="flex items-center space-x-3">
              <span className={`text-sm ${!isPaid ? 'text-indigo-600 font-medium' : 'text-gray-500'}`}>
                Free
              </span>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={isPaid}
                  onChange={(e) => setIsPaid(e.target.checked)}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>

              <span className={`text-sm ${isPaid ? 'text-indigo-600 font-medium' : 'text-gray-500'}`}>
                Paid
              </span>
            </div>
          </div>

          {isPaid && (
            <div className="mt-3">
              <label className="block text-gray-600 text-sm mb-2">
                Price (₹)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter price"
                className="w-full px-4 py-3 border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          )}
        </div>

        {/* Date & Time */}
        <div className="bg-white/20 rounded-2xl p-6 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-3">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-3">
                Time
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-3 border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div className="mt-3">
            <label className="block text-gray-600 text-sm mb-2">
              Duration (minutes)
            </label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="60"
              className="w-full px-4 py-3 border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <div
            onClick={() => navigate(-1)}
            className="flex-1 px-6 py-4 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition-all"
          >
            Cancel
          </div>
          <div
            onClick={handleSubmit}
            disabled={isLoading}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50"
          >
            <span>{isLoading ? "Updating..." : "Update Session"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}