import { ArrowLeft, SlidersHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface AppBarProps {
  title: string;
  showRightIcon?: boolean;
  onBack?: () => void;
  onRightIconClick?: () => void;
}

export function AppBar({
  title,
  showRightIcon = false,
  onBack,
  onRightIconClick,
}: AppBarProps) {

  const navigate = useNavigate()
  const onBackClick = () => {
    navigate(-1)
  }
  return (
    <header
      className="mb-5 flex items-center justify-between"
      aria-label="Top navigation"
    >
      <div
        onClick={onBack ?? onBackClick}
        className="inline-flex items-center justify-center p-3 rounded-full bg-[#FFFFFF33] text-background hover:bg-[#ffffff4d] transition"
        aria-label="Go back"
      >
        <ArrowLeft className="h-[24px] w-[24px]" />
      </div>

      <div className="text-[26px] text-background font-[400] truncate whitespace-nowrap " >{title}</div>

      {showRightIcon ? (
        <div
          onClick={onRightIconClick}
          className="inline-flex items-center justify-center p-3 rounded-full bg-[#FFFFFF33] text-background hover:bg-[#ffffff4d] transition"
          aria-label="Filter or settings"
        >
          <SlidersHorizontal className="h-[20px] w-[20px]" />
        </div>
      ) : (
        <div className="w-[48px]" />
      )}
    </header>
  );
}
