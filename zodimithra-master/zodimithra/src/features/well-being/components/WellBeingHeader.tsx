import { useNativeApp } from "@/context/NativeAppContext";
import AppBar from "@/features/shared/components/AppBar";
import WellbeingBg from "@/assets/well-being/wellbeing-bg.png"
import { useTranslation } from "react-i18next";

export default function WellBeingHeader() {
    const { t } = useTranslation();
    return (
        <AppBar
            title={t('wellBeing.header.title')}
            image={WellbeingBg}
            subtitle={t('wellBeing.header.subtitle')}
        />
    );
}
