import { useLocation } from "react-router-dom";
import type { WellnessItem } from "./wellness-card";
import { AppBar } from "@/features/common/components/app-bar";

export default function ContentView() {
  const location = useLocation();
  const state = location.state as { item?: WellnessItem } | undefined;
  const item = state?.item;
  

  if (!item) return <div>Content not found</div>;

  return (
    <div className="p-4">
      <AppBar title={item.title} />
      <p className="text-sm text-muted">{item.description}</p>

      {item.type === "video" ? (
        <video
          src={item.file_full_url} 
          controls
          className="w-full mt-4 rounded-lg"
        />
      ) : (
        <iframe
          src={item.file_full_url}
          className="w-full h-[600px] mt-4 rounded-lg"
          title={item.title}
        />
      )}
    </div>
  );
}
