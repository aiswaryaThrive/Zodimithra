import AppBar from "@/features/shared/components/AppBar";
import ExploreBg from "@/assets/common/explore_header.png"
import { useTranslation } from "react-i18next";

export default function ToolsHeader() {
    const { t } = useTranslation();

    return (
        <AppBar
            title={t('common.explore')}
            image={ExploreBg}
            subtitle={t('tools.toolsPage.subtitle')}
        />
    );
}
