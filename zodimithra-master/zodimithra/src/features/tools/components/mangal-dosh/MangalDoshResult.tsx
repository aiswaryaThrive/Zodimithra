import { useTranslation } from 'react-i18next';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

const HOUSE_KEY_MAP = [
    'lagna',
    'dhana',
    'sahaja',
    'sukha',
    'putra',
    'ari',
    'kalatra',
    'mrityu',
    'dharma',
    'karma',
    'labha',
    'vyaya',
] as const;

const ORDINAL_KEYS = [
    'first',
    'second',
    'third',
    'fourth',
    'fifth',
    'sixth',
    'seventh',
    'eighth',
    'ninth',
    'tenth',
    'eleventh',
    'twelfth',
] as const;

const REMEDY_LABEL_KEYS: Record<string, string> = {
    'health & genes': 'tools.mangalDoshResult.remedies.healthAndGenes',
    'recite hanuman chalisa daily': 'tools.mangalDoshResult.remedies.reciteHanumanChalisaDaily',
    'observe fast on tuesdays': 'tools.mangalDoshResult.remedies.observeFastOnTuesdays',
    'donate red items (lentils, cloth) on tuesdays': 'tools.mangalDoshResult.remedies.donateRedItemsOnTuesdays',
    'worship lord hanuman or kartikeya': 'tools.mangalDoshResult.remedies.worshipLordHanumanOrKartikeya',
    'wear coral gemstone (after consulting astrologer)': 'tools.mangalDoshResult.remedies.wearCoralGemstone',
};

const SEVERITY_KEYS: Record<string, string> = {
    low: 'tools.mangalDoshResult.severity.low',
    moderate: 'tools.mangalDoshResult.severity.moderate',
    medium: 'tools.mangalDoshResult.severity.moderate',
    high: 'tools.mangalDoshResult.severity.high',
};

const normalizeText = (value: string) => value.trim().toLowerCase().replace(/\s+/g, ' ');

interface Props {
    data: any;
}

export default function MangalDoshResult({ data }: Props) {
    const { t } = useTranslation();
    const d = data?.data ?? {};
    const hasDosh: boolean = d?.has_dosha ?? false;
    const marsHouse: number = d?.mars?.house ?? 1;
    const severity: string | null = d?.severity ?? null;
    const remedies: string[] = d?.remedies ?? [];
    const marsSign: string = d?.mars?.sign ?? '';
    const marsSignKey = marsSign ? `zodiac.${marsSign}` : '';
    const marsSignLabel = marsSignKey ? t(marsSignKey) : '';
    const marsSignPart = marsSignLabel && marsSignLabel !== `zodiac.${marsSign}` ? ` · ${marsSignLabel}` : (marsSign ? ` · ${marsSign}` : '');
    const severityKey = severity ? SEVERITY_KEYS[normalizeText(severity)] : undefined;
    const localizedRemedies = remedies.map((remedy) => ({
        raw: remedy,
        key: REMEDY_LABEL_KEYS[normalizeText(remedy)],
    }));
    const houseNames = HOUSE_KEY_MAP.map((key) => t(`tools.mangalDoshResult.houses.${key}`));
    const ordinals = ORDINAL_KEYS.map((key) => t(`tools.mangalDoshResult.ordinals.${key}`));

    return (
        <div className="px-4 flex flex-col gap-4 pb-6">

            {/* Status Card */}
            <div
                className={`rounded-[22px] px-6 py-8 flex flex-col items-center gap-3`}
                style={{
                    background: hasDosh
                        ? 'linear-gradient(160deg, #FDE8E8 0%, #FDF0EE 100%)'
                        : 'linear-gradient(160deg, #E8F8EE 0%, #EEF8F2 100%)',
                    border: hasDosh ? '1px solid #F5CECE' : '1px solid #C0E8CE',
                }}
            >
                {hasDosh ? (
                    <AlertTriangle size={44} className="text-[#D4900A]" strokeWidth={2} fill="#FDE68A" />
                ) : (
                    <CheckCircle2 size={44} className="text-[#2E9E52]" strokeWidth={2} />
                )}

                <h2 className={`text-[24px] font-serif font-bold text-center leading-snug ${hasDosh ? 'text-[#A02010]' : 'text-[#1A6E38]'}`}>
                    {hasDosh ? t('tools.mangalDoshResult.status.detected') : t('tools.mangalDoshResult.status.clear')}
                </h2>

                {hasDosh && severity && (
                    <span className="px-5 py-2 rounded-full bg-[#D86830] text-white text-[13px] font-semibold tracking-wide">
                        {severityKey ? t(severityKey) : t('tools.mangalDoshResult.severityLabel', { severity })}
                    </span>
                )}

                <p className="text-[13px] text-[#8A7070] text-center mt-1">
                    {t('tools.mangalDoshResult.marsInHouse', {
                        ordinal: ordinals[marsHouse - 1],
                        house: houseNames[marsHouse - 1],
                        sign: marsSignLabel || marsSign,
                        signPart: marsSignPart,
                    })}
                </p>
            </div>

            {/* Birth Chart Houses — standalone section, no white card wrapper */}
            <div className="flex flex-col gap-3">
                <p className="text-[17px] font-serif font-bold text-text-primary px-1">{t('tools.mangalDoshResult.birthChartTitle')}</p>
                <div className="grid grid-cols-4 gap-2">
                    {houseNames.map((name, i) => {
                        const houseNum = i + 1;
                        const isMars = houseNum === marsHouse;
                        const isDoshHouse = [1, 2, 4, 7, 8, 12].includes(houseNum);

                        let bgClass = '';
                        let borderClass = '';
                        let textNumClass = '';
                        let textNameClass = '';

                        if (isMars) {
                            bgClass = 'bg-[#FDECEE]'; // Soft pink
                            borderClass = 'border-[#F3C4C4]';
                            textNumClass = 'text-[#D02020]';
                            textNameClass = 'text-[#D03030]';
                        } else if (isDoshHouse) {
                            bgClass = 'bg-[#FAF0E6]'; // Warm cream
                            borderClass = 'border-[#EAD3B9]';
                            textNumClass = 'text-text-primary';
                            textNameClass = 'text-[#8A7870]';
                        } else {
                            bgClass = 'bg-[#EBE5DE]'; // Gray beige
                            borderClass = 'border-[#D9CFBE]';
                            textNumClass = 'text-text-primary';
                            textNameClass = 'text-[#8A7870]';
                        }

                        return (
                            <div
                                key={i}
                                className={`rounded-[14px] flex flex-col items-center justify-center p-2 min-h-[76px] gap-0.5 border ${bgClass} ${borderClass}`}
                            >
                                <span className={`text-[15px] font-serif font-bold leading-none ${textNumClass}`}>
                                    {houseNum}
                                </span>
                                <span className={`text-[11px] font-medium text-center leading-tight mt-0.5 ${textNameClass}`}>
                                    {name}
                                </span>
                                {isMars && (
                                    <span className="text-[10px] font-bold text-[#D02020] leading-none mt-1">{t('tools.mangalDoshResult.marsTag')}</span>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Remedies — sits on page bg */}
            {remedies.length > 0 && (
                <div className="bg-[#E6DED6] rounded-[18px] px-5 py-5 border border-[#E0D9D1]">
                    <div className="flex items-center gap-2 mb-3.5">
                        <span className="text-[20px]">🪔</span>
                        <p className="text-[17px] font-serif font-bold text-text-primary">{t('tools.mangalDoshResult.remediesTitle')}</p>
                    </div>
                    <div className="flex flex-col gap-3">
                        {localizedRemedies.map((remedy, i) => (
                            <div key={i} className="flex gap-3 items-start min-h-[22px]">
                                <div className="w-[22px] h-[22px] rounded-full bg-gradient-to-br from-[#683F27] to-[#C7A88A] flex items-center justify-center shrink-0">
                                    <span className="text-white text-[11px] font-bold">{i + 1}</span>
                                </div>
                                <p className="text-[13px] text-text-primary font-medium leading-relaxed pt-[2px]">
                                    {remedy.key ? t(remedy.key) : remedy.raw}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
