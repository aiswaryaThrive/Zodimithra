import { Button } from "../ui/button";

interface CommonButtonProps {
  name: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

const CommonButton = ({ name, onClick, type = "button" }: CommonButtonProps) => {
  return (
    <Button
      className=" w-full h-[72px] bg-white font-semibold text-[20px] rounded-[18px] flex items-center justify-center font-albert cursor-pointer hover:bg-opacity-90 transition-all duration-200"
      onClick={onClick}
      type={type}
    >
      {name}
    </Button>




  );
};

export default CommonButton;
