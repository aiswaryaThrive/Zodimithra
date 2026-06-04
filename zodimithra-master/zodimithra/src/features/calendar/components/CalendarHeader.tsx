import AppBar from "@/features/shared/components/AppBar";
import CalendarBg from "@/assets/common/calendar-bg.png"
import { useTranslation } from "react-i18next";


export default function CalendarHeader() {
    const { t } = useTranslation();
    return (
        <AppBar
            title={t('calendar.header.title')}
            image={CalendarBg}
            subtitle={t('calendar.header.subtitle')}
        />
    );
}
