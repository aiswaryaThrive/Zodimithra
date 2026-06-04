import { LogIn } from 'lucide-react';

interface PresenterCardProps {
    name: string;
    role: string;
    avatar: string;
}

export default function PresenterCard({ name, role, avatar }: PresenterCardProps) {
    return (
        <div className="bg-[#fcf7F3] border border-border-dark rounded-[16px] p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <img
                    src={avatar}
                    alt={name}
                    className="w-[52px] h-[52px] rounded-full object-cover border border-border-dark"
                />
                <div className="flex flex-col gap-0.5">
                    <p className="text-[16px] font-bold text-[#5C4B3E]">{name}</p>
                    <p className="text-[13px] text-[#938173]">{role}</p>
                </div>
            </div>
            <LogIn size={22} className="text-[#938173] mr-1" />
        </div>
    );
}
