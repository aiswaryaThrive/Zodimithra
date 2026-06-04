import AppBar from "@/features/shared/components/AppBar";
import { useTranslation } from "react-i18next";
import { Search } from "lucide-react";
import CalendarBg from "@/assets/profile/profilepage.png";

export default function ProfileHeader() {
    const { t } = useTranslation();

    return (
        <AppBar
            title={t('profile.title')}
            subtitle={t('profile.subtitle')}
            showBackButton={true}
            image={CalendarBg}
            backTo="/"
            rightChildren={
                <button className="bg-white/70 p-2.5 rounded-full shadow-sm flex items-center justify-center">
                    <Search size={18} className="text-[#301F17]" />
                </button>
            }
        />
    );
}
