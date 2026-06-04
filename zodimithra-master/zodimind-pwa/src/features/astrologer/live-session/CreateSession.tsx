import { useState } from "react";
import {
  Video,
  DollarSign,
} from "lucide-react";
import { AppBar } from "@/features/common/components/app-bar";
import { useCreateSessionMutation } from "@/store/astrologers/astrologers-api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export function CreateSession({ refetch }: { refetch: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sessionType, setSessionType] = useState<"yoga" | "zumba" | "wellness" | "webinar">("yoga");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState("60");
  const [price, setPrice] = useState("");
  const [isPaid, setIsPaid] = useState(false);

  const navigate = useNavigate();
  const [createSession, { isLoading }] = useCreateSessionMutation();

  const handleSubmit = async () => {
    // Validate required fields
    if (!title.trim() || !description.trim() || !date || !time) {
      alert("Please fill in all required fields");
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

      await createSession(sessionData).unwrap();

      toast.success("Session created successfully!");
      refetch();
      navigate("/manage-wellness");
    } catch (error) {
      console.error("Failed to create session:", error);
      toast.error("Failed to create session. Please try again.");
    }
  };

  const sessionTypes = [
    { id: "yoga", label: "Yoga Session", color: "bg-blue-500" },
    { id: "zumba", label: "Zumba Session", color: "bg-red-500" },
    { id: "wellness", label: "Wellness Session", color: "bg-green-500" },
    { id: "webinar", label: "Webinar", color: "bg-purple-500" },
  ];

  return (
    <div className="h-screen overflow-y-auto pb-32">
      {/* Header */}

      <AppBar title="Create Session" />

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
            onClick={handleSubmit}
            disabled={isLoading}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50"
          >
            <span>{isLoading ? "Creating..." : "Create Session"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}