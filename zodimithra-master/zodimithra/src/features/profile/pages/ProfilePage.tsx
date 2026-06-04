import {
    ChevronRight,
    CheckCircle2,
    Theater,
    MessageSquareDot,
    BadgeCheck,
    Bell,
    Type,
    Wallet,
    History,
    Crown,
    Globe,
    Box,
    LogOut
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLazyGetUserDetailsQuery } from '@/store/profile/api/profile-api';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { logOut, setAppLanguage } from '@/store/auth/slice/auth-slice';
import { useLogoutMutation, useDeleteAccountMutation } from '@/store/auth/api/auth-api';
import { useNativeApp } from '@/context/NativeAppContext';
import profile from '@/assets/listen/profile.svg';
import guestImg from '@/assets/common/guest.jpg';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { MEDIA_URL } from '@/config/api';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import ProfileHeader from '../components/ProfileHeader';

const languageOptions = [
    { code: 'en', label: 'English (US)' },
    { code: 'ml', label: 'Malayalam' },
    { code: 'ta', label: 'Tamil' },
    { code: 'hi', label: 'Hindi' },
    { code: 'bn', label: 'Bangla' },
    { code: 'gu', label: 'Gujarati' },
    { code: 'te', label: 'Telugu' },
];

export default function ProfilePage() {
    const { t, i18n } = useTranslation();
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { statusBarHeight, isNativeApp, showPayments } = useNativeApp();
    const [triggerGetUserDetails, { isLoading }] = useLazyGetUserDetailsQuery();
    const [logoutMutation] = useLogoutMutation();
    const [deleteAccountMutation] = useDeleteAccountMutation();
    const user = useSelector((state: RootState) => state.auth.user);
    const [isLanguagePickerOpen, setIsLanguagePickerOpen] = useState(false);

    const [modalData, setModalData] = useState<{
        isOpen: boolean;
        type: 'logout' | 'delete' | null;
        title: string;
        message: string;
    }>({
        isOpen: false,
        type: null,
        title: '',
        message: ''
    });

    useEffect(() => {
        triggerGetUserDetails();
    }, [triggerGetUserDetails]);

    const settingsItems = [
        {
            id: 1, label: t('profile.rateUs'), icon: (
                <svg width="41" height="28" viewBox="0 0 41 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M37.5328 6.34317L25.8764 3.22293C23.7885 2.66372 22.2806 3.24989 21.6239 5.02528L21.5022 5.44693L22.8693 10.5574C24.1921 15.4854 23.0953 19.673 19.9961 22.3781C21.1846 24.2639 23.2385 25.6671 25.9317 26.384C31.8164 27.9508 36.2992 25.2094 37.9502 19.0636L40.1777 10.8354C40.7995 8.50879 39.8924 6.97246 37.5328 6.34317ZM25.6275 13.6894C24.8083 13.4838 24.3236 12.653 24.5463 11.8167C24.7689 10.9976 25.6019 10.515 26.421 10.7355C27.2402 10.9603 27.7249 11.8029 27.5118 12.6199C27.2849 13.4391 26.4541 13.9184 25.6275 13.6894ZM32.5064 15.5292C31.6968 15.3141 31.21 14.4715 31.4369 13.6448C31.65 12.8257 32.4808 12.3485 33.3 12.5754C34.1287 12.7809 34.6038 13.6193 34.3907 14.448C34.166 15.2693 33.3351 15.754 32.5064 15.5292ZM27.5917 20.0313C26.3814 19.702 25.18 19.6987 23.7475 19.9994C23.2661 20.1028 22.9954 19.714 23.2394 19.3357C24.2557 17.7748 26.2483 17.0932 28.2288 17.644C30.2669 18.1596 31.6361 19.7257 31.7085 21.588C31.7362 22.0526 31.3068 22.256 30.9405 21.9354C29.8289 20.9398 28.8117 20.3519 27.5917 20.0313Z" fill="#6B1C10" />
                    <path d="M14.442 23.3458C20.3396 21.7514 22.8755 17.1567 21.2192 10.9971L19.0151 2.74336C18.3922 0.43266 16.8399 -0.423275 14.4877 0.194302L2.8196 3.29321C0.455697 3.93211 -0.433285 5.43539 0.19601 7.79507L2.38835 16.0329C4.02757 22.185 8.53179 24.9244 14.442 23.3458ZM13.2645 18.8974C10.8153 19.5344 8.46592 18.6982 7.22256 16.7334C6.97014 16.3554 7.18952 15.9794 7.6899 16.0209C9.17256 16.1414 11.0051 15.8887 12.3664 15.517C13.7148 15.1624 15.4067 14.4806 16.6316 13.6331C17.0436 13.3329 17.4408 13.5405 17.4195 14.0294C17.3312 16.3416 15.7276 18.2198 13.2645 18.8974ZM7.39623 11.2509C6.51733 11.497 6.40014 12.0766 6.02936 12.1416C5.84725 12.1788 5.63631 11.9796 5.53084 11.6271C5.2517 10.6373 5.87819 9.57515 6.89233 9.32062C7.91397 9.0682 8.96116 9.67007 9.21475 10.6352C9.32233 10.9973 9.22858 11.2669 9.03686 11.333C8.61803 11.4769 8.20998 11.0337 7.39623 11.2509ZM14.5046 9.32788C13.6194 9.58359 13.5022 10.1557 13.1356 10.2068C12.9556 10.2462 12.7405 10.0491 12.6371 9.70406C12.3601 8.71968 12.9844 7.64999 13.9944 7.39968C15.0298 7.13015 16.0632 7.73742 16.3168 8.71218C16.4244 9.0839 16.3327 9.34382 16.1389 9.41202C15.7339 9.5496 15.3183 9.10101 14.5046 9.32788Z" fill="#6B1C10" />
                </svg>

            )
        },
        // { id: 2, label: t('profile.contactUs'), icon: <MessageSquareDot size={24} color="#6B1C10" strokeWidth={2} /> },
        {
            id: 2, label: t('profile.contactUs'), icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.70601 26.0722C6.13125 26.0722 9.56555 24.5729 11.6737 23.0715C11.8983 22.9183 12.075 22.8618 12.2623 22.8618C12.4104 22.8714 12.5501 22.881 12.6813 22.881C21.1432 22.8747 27.1329 18.2408 27.1329 11.9725C27.1329 11.0793 26.9913 10.2309 26.7412 9.40468C25.7494 10.2477 24.4718 10.7519 23.0929 10.7519C19.9547 10.7519 17.381 8.1782 17.381 5.03992C17.381 3.83477 17.7701 2.71164 18.4298 1.78469C16.9176 1.31945 15.2798 1.05859 13.5675 1.05859C6.0307 1.05859 0 5.93031 0 11.9725C0 15.7394 2.26852 19.1062 6.1125 21.1787C6.32414 21.2957 6.38484 21.4715 6.27633 21.6768C5.59055 22.8076 4.44609 24.084 3.98601 24.6826C3.46992 25.334 3.76781 26.0722 4.70601 26.0722Z" fill="#6B1C10" />
                <path d="M23.0928 9.08735C25.2993 9.08735 27.1328 7.26555 27.1328 5.03992C27.1328 2.82391 25.2993 1 23.0928 1C20.8672 1 19.0454 2.82391 19.0454 5.03992C19.0454 7.26555 20.8672 9.08735 23.0928 9.08735Z" fill="#6B1C10" />
            </svg>
        },
        // { id: 3, label: t('profile.followUs'), icon: <BadgeCheck size={24} color="#6B1C10" strokeWidth={2} /> },
        {
            id: 3, label: t('profile.followUs'), icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.31151 24.6505H9.82495C10.0467 24.6505 10.2077 24.7145 10.3729 24.8797L12.1565 26.6516C13.6774 28.1842 15.1096 28.1745 16.6305 26.6516L18.4141 24.8797C18.5889 24.7145 18.7403 24.6505 18.9717 24.6505H21.4755C23.6343 24.6505 24.6492 23.641 24.6492 21.4747V18.9709C24.6492 18.7417 24.7153 18.5881 24.8805 18.4133L26.6524 16.6318C28.1828 15.111 28.1732 13.6787 26.6524 12.1557L24.8805 10.3742C24.7132 10.209 24.6492 10.048 24.6492 9.82627V7.31283C24.6492 5.16362 23.6397 4.13916 21.4755 4.13916H18.9717C18.7403 4.13916 18.5868 4.08268 18.4141 3.91745L16.6305 2.14557C15.1075 0.612993 13.6774 0.622602 12.1565 2.14768L10.3729 3.91745C10.2098 4.08268 10.0467 4.13916 9.82495 4.13916H7.31151C5.15269 4.13916 4.13784 5.14229 4.13784 7.31283V9.82627C4.13784 10.048 4.08136 10.2111 3.91613 10.3742L2.14425 12.1557C0.613783 13.6787 0.623392 15.111 2.14425 16.6318L3.91613 18.4133C4.08136 18.5881 4.13784 18.7417 4.13784 18.9709V21.4747C4.13784 23.6335 5.1548 24.6505 7.31151 24.6505Z" fill="#6B1C10" />
                <path d="M13.0922 20.1752C12.6495 20.1752 12.2897 19.9934 11.9619 19.5684L9.09006 16.0751C8.88053 15.8069 8.77295 15.5269 8.77295 15.2395C8.77295 14.633 9.24639 14.1488 9.85084 14.1488C10.2127 14.1488 10.4937 14.2828 10.7951 14.6695L13.0538 17.5374L17.8974 9.77887C18.1538 9.36918 18.4859 9.16809 18.8551 9.16809C19.4286 9.16809 19.9681 9.57871 19.9681 10.1832C19.9681 10.4632 19.8263 10.7496 19.6625 11.0093L14.1779 19.56C13.9107 19.9603 13.5308 20.1752 13.0922 20.1752Z" fill="url(#paint0_linear_1_16397)" />
                <defs>
                    <linearGradient id="paint0_linear_1_16397" x1="14.3705" y1="9.16809" x2="14.3705" y2="20.1752" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#FAF8F6" />
                        <stop offset="1" stop-color="#EFE9E2" />
                    </linearGradient>
                </defs>
            </svg>
        },
        // { id: 4, label: t('profile.notification'), icon: <Bell size={24} color="#6B1C10" strokeWidth={2} />, isToggle: true },
        {
            id: 4, label: t('profile.notification'), icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.93617 22.1291H23.6475C24.8419 22.1291 25.5858 21.4801 25.5858 20.5023C25.5858 19.2692 24.4432 18.2061 23.4016 17.1906C22.5818 16.3925 22.3856 14.7137 22.237 13.1846C22.0727 8.87021 20.8141 5.8313 17.7729 4.73372C17.2917 3.18591 16.0235 2.00208 14.287 2.00208C12.5623 2.00208 11.2845 3.18591 10.8129 4.73372C7.77163 5.8313 6.51093 8.87021 6.34875 13.1846C6.20016 14.7137 6.00187 16.3925 5.18414 17.1906C4.13297 18.2061 3 19.2692 3 20.5023C3 21.4801 3.73218 22.1291 4.93617 22.1291ZM14.287 26.9548C16.3594 26.9548 17.8715 25.4722 18.0218 23.7683H10.564C10.7121 25.4722 12.2264 26.9548 14.287 26.9548Z" fill="#6B1C10" />
            </svg>
            , isToggle: true
        },
        // { id: 5, label: t('profile.fontSize'), icon: <Type size={24} color="#6B1C10" strokeWidth={2} />, value: t('profile.medium') },
        // {
        //     id: 5, label: t('profile.fontSize'), icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        //         <path d="M21.2552 22.7077C23.0304 22.7077 24.6947 21.7592 25.4233 20.259H25.4765V21.5844C25.4955 22.2905 25.9657 22.7173 26.6451 22.7173C27.3447 22.7173 27.8275 22.2737 27.8275 21.4911V13.7591C27.8275 11.1749 25.8639 9.48876 22.7545 9.48876C20.3826 9.48876 18.4711 10.4699 17.8158 12.0111C17.6911 12.2999 17.6079 12.5727 17.6079 12.8272C17.6079 13.4166 18.0515 13.8156 18.6672 13.8156C19.1022 13.8156 19.4341 13.6517 19.6689 13.2899C20.3568 12.0064 21.2749 11.4369 22.6781 11.4369C24.3754 11.4369 25.4126 12.3847 25.4126 13.9325V14.9024L21.7497 15.1069C18.671 15.2773 16.968 16.659 16.968 18.8998C16.968 21.1761 18.7413 22.7077 21.2552 22.7077ZM21.915 20.8384C20.4426 20.8384 19.4299 20.0281 19.4299 18.8108C19.4299 17.6424 20.369 16.861 22.0718 16.7501L25.4126 16.538V17.7275C25.4126 19.479 23.8593 20.8384 21.915 20.8384ZM1.29655 22.6383C2.08428 22.6383 2.49021 22.3196 2.74451 21.4883L4.04951 17.8451H10.7421L12.0492 21.4883C12.3014 22.3196 12.7073 22.6383 13.4876 22.6383C14.309 22.6383 14.8383 22.1452 14.8383 21.38C14.8383 21.0985 14.7926 20.8541 14.6777 20.5384L9.48957 6.52812C9.13567 5.5454 8.47169 5.06189 7.4053 5.06189C6.38766 5.06189 5.71829 5.5379 5.37189 6.51851L0.156327 20.5986C0.047812 20.8995 0 21.1545 0 21.4044C0 22.1675 0.495229 22.6383 1.29655 22.6383ZM4.72076 15.6673L7.37225 8.05273H7.43928L10.0887 15.6673H4.72076Z" fill="#6B1C10" />
        //     </svg>
        //     , value: t('profile.medium')
        // },
        // { id: 6, label: t('profile.wallet'), icon: <Wallet size={24} color="#6B1C10" strokeWidth={2} />, onClick: () => navigate('/wallet', { state: { source: 'profile' } }), showChevron: true },
        {
            id: 6, label: t('profile.wallet'), icon: <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M25.9136 5.26965C26.8373 5.26969 27.7233 5.637 28.3765 6.29016C29.0296 6.94334 29.3969 7.82933 29.397 8.75305V23.2472C29.3968 24.1709 29.0296 25.0569 28.3765 25.7101C27.7233 26.3632 26.8373 26.7296 25.9136 26.7296H6.08643C5.16274 26.7295 4.2767 26.3632 3.62354 25.7101C2.9704 25.0569 2.60316 24.1709 2.60303 23.2472V8.75305C2.60311 7.82933 2.97036 6.94334 3.62354 6.29016C4.27671 5.63699 5.16271 5.26974 6.08643 5.26965H25.9136ZM6.08643 6.90344C5.59589 6.90353 5.12567 7.09857 4.77881 7.44543C4.43194 7.7923 4.2369 8.26252 4.23682 8.75305V23.2472C4.23694 23.7377 4.43198 24.208 4.77881 24.5548C5.12567 24.9016 5.59593 25.0967 6.08643 25.0968H25.9136C26.4041 25.0968 26.8743 24.9016 27.2212 24.5548C27.568 24.208 27.7631 23.7377 27.7632 23.2472V20.1437H19.353C18.2525 20.1436 17.1966 19.706 16.4185 18.9279C15.6403 18.1496 15.2036 17.0938 15.2036 15.9933C15.2036 14.8927 15.6403 13.837 16.4185 13.0587C17.1966 12.2805 18.2525 11.843 19.353 11.8429H27.7632V8.75305C27.7631 8.26252 27.5681 7.7923 27.2212 7.44543C26.8743 7.09858 26.4041 6.90348 25.9136 6.90344H6.08643ZM19.353 13.4767C18.6857 13.4768 18.0456 13.7421 17.5737 14.214C17.1019 14.6859 16.8364 15.3259 16.8364 15.9933C16.8364 16.6606 17.1019 17.3006 17.5737 17.7726C18.0456 18.2445 18.6857 18.5098 19.353 18.5099H27.7632V13.4767H19.353Z" fill="#6B1C10" stroke="#6B1C10" stroke-width="0.3" />
                <path d="M19.3584 14.511C20.1775 14.511 20.8416 15.1753 20.8418 15.9944C20.8418 16.8136 20.1776 17.4778 19.3584 17.4778C18.5393 17.4776 17.875 16.8135 17.875 15.9944C17.8752 15.1754 18.5394 14.5112 19.3584 14.511Z" fill="#6B1C10" stroke="#6B1C10" stroke-width="0.3" />
            </svg>
            , onClick: () => navigate('/wallet', { state: { source: 'profile' } }), showChevron: true
        },
        // { id: 7, label: t('profile.orderHistory'), icon: <History size={24} color="#6B1C10" strokeWidth={2} />, onClick: () => navigate('/orders'), showChevron: true },
        {
            id: 7, label: t('profile.orderHistory'), icon: <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M6.77196 6.7587C11.832 1.70536 20.0586 1.7587 25.1493 6.8507C30.2426 11.944 30.296 20.1747 25.2346 25.2347C20.1733 30.2947 11.944 30.2427 6.85063 25.1494C5.41779 23.7227 4.33521 21.9833 3.6879 20.0678C3.0406 18.1522 2.84619 16.1127 3.11996 14.1094C3.15586 13.8464 3.29472 13.6086 3.50601 13.448C3.71731 13.2875 3.98371 13.2175 4.24663 13.2534C4.50955 13.2893 4.74744 13.4281 4.90797 13.6394C5.0685 13.8507 5.13852 14.1171 5.10263 14.38C4.87021 16.0778 5.03474 17.8063 5.58328 19.4297C6.13182 21.0531 7.04943 22.5272 8.26396 23.736C12.5906 28.0614 19.5546 28.0867 23.8213 23.8214C28.0866 19.5547 28.0613 12.5907 23.736 8.26403C19.412 3.94136 12.452 3.91336 8.1853 8.17336L9.18263 8.17736C9.31395 8.17797 9.44387 8.20445 9.56496 8.25527C9.68605 8.30609 9.79595 8.38026 9.88837 8.47356C9.9808 8.56685 10.0539 8.67743 10.1036 8.79899C10.1533 8.92055 10.1786 9.05071 10.178 9.18203C10.1774 9.31335 10.1509 9.44327 10.1001 9.56436C10.0492 9.68545 9.97506 9.79534 9.88177 9.88777C9.78848 9.98019 9.6779 10.0533 9.55634 10.103C9.43478 10.1527 9.30462 10.178 9.1733 10.1774L5.77863 10.1614C5.51503 10.16 5.26265 10.0545 5.07638 9.86801C4.89011 9.68149 4.78502 9.42896 4.78396 9.16536L4.76663 5.77336C4.76593 5.64204 4.7911 5.51187 4.84071 5.39027C4.89032 5.26868 4.96339 5.15805 5.05575 5.06469C5.14812 4.97134 5.25796 4.89709 5.37902 4.84619C5.50008 4.79529 5.62998 4.76873 5.7613 4.76803C5.89262 4.76733 6.02279 4.7925 6.14439 4.84211C6.26598 4.89172 6.37661 4.96479 6.46997 5.05715C6.56332 5.14951 6.63757 5.25936 6.68847 5.38042C6.73937 5.50148 6.76593 5.63137 6.76663 5.7627L6.77196 6.7587ZM15.9986 9.66536C16.2638 9.66536 16.5182 9.77072 16.7057 9.95826C16.8933 10.1458 16.9986 10.4001 16.9986 10.6654V15.5854L20.04 18.6254C20.1355 18.7176 20.2118 18.8279 20.2642 18.9499C20.3167 19.0718 20.3443 19.203 20.3455 19.3358C20.3468 19.4686 20.3215 19.6003 20.2713 19.7232C20.2211 19.8461 20.1469 19.9578 20.053 20.0517C19.9592 20.1457 19.8476 20.22 19.7247 20.2703C19.6018 20.3207 19.4702 20.346 19.3374 20.3449C19.2046 20.3438 19.0734 20.3163 18.9513 20.264C18.8293 20.2116 18.7189 20.1355 18.6266 20.04L15 16.4134V10.6667C15 10.4015 15.1053 10.1471 15.2929 9.95959C15.4804 9.77205 15.7347 9.6667 16 9.6667" fill="#6B1C10" />
            </svg>
            , onClick: () => navigate('/orders'), showChevron: true
        },
        // { id: 8, label: t('profile.subscriptions'), icon: <Crown size={24} color="#6B1C10" strokeWidth={2} />, value: t('profile.freePlan'), onClick: () => navigate('/home/premium'), showChevron: true },
        {
            id: 8, label: t('profile.subscriptions'), icon: <svg width="31" height="28" viewBox="0 0 31 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.09156 20.1972L5.47687 21.7426C5.94539 23.6657 6.99609 24.6433 9.00139 24.6433H21.7026C23.7155 24.6433 24.7565 23.6849 25.2368 21.7426L25.6221 20.1972H5.09156ZM4.64789 18.3576H26.0754L28.2047 9.64631L26.824 8.9078L21.6452 12.6428C21.2911 12.8903 21.049 12.8017 20.8495 12.5169L15.8269 5.06569L14.8868 5.04647L9.84257 12.5226C9.66233 12.7956 9.44905 12.8767 9.09491 12.6271L4.00474 8.95186L2.48953 9.58443L4.64789 18.3576ZM2.95687 11.8825C4.58812 11.8825 5.90202 10.559 5.90202 8.916C5.90202 7.30398 4.58812 5.97085 2.95687 5.97085C1.32351 5.97085 0 7.29437 0 8.916C0 10.559 1.33312 11.8825 2.95687 11.8825ZM15.3558 6.90202C16.9774 6.90202 18.3009 5.57851 18.3009 3.94515C18.3009 2.33312 16.9774 1 15.3558 1C13.7128 1 12.3989 2.32351 12.3989 3.94515C12.3989 5.57851 13.7245 6.90202 15.3558 6.90202ZM27.7324 11.8825C29.3519 11.8825 30.6872 10.559 30.6872 8.916C30.6872 7.29437 29.3615 5.97085 27.7324 5.97085C26.1087 5.97085 24.7851 7.30398 24.7851 8.916C24.7851 10.559 26.1087 11.8825 27.7324 11.8825Z" fill="#6B1C10" />
            </svg>
            , value: t('profile.freePlan'), onClick: () => navigate('/home/premium'), showChevron: true
        },
        {
            id: 9,
            label: t('profile.changeLanguage'),
            icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.90085 19.2434C6.65562 17.9328 6.61179 15.6976 7.26288 15.6976C7.61984 15.6976 7.97468 16.0098 8.60116 16.812C9.67296 18.1918 10.3857 18.8853 11.1123 18.8853C11.7941 18.8853 12.624 17.8934 12.624 17.0923C12.624 16.73 11.9335 16.2453 11.9335 15.9662C11.9335 15.8084 12.0955 15.7264 12.3172 15.7264C13.9316 15.7264 15.4016 14.3731 15.4016 13.2673C15.4016 12.4885 14.1242 11.7683 14.1242 11.2665C14.1242 11.0534 14.3042 10.9128 14.5173 10.9128C14.6579 10.9128 14.8198 10.9693 15.016 11.1132C16.2934 12.1316 16.8868 11.5852 17.0103 10.9597C17.0593 10.6986 17.2032 10.4152 17.8606 10.0913C19.2594 9.34671 20.229 8.35366 20.229 7.57062C20.229 6.70437 18.6542 5.94804 18.6542 5.61663C18.6542 5.43335 18.9282 5.28194 19.6784 5.0539C18.4946 3.97343 16.617 3.15007 14.0659 3.15007C7.51648 3.41843 3.2389 8.05999 3.20163 14.1219C3.18991 16.0203 3.78757 17.8838 4.90085 19.2434ZM19.2641 23.8787C21.5483 22.418 23.2231 20.6558 24.2865 18.6165C24.0936 17.1291 23.3766 16.2598 22.3709 16.2598C22.1035 16.2598 21.7658 16.3067 21.4632 16.4122C21.0678 16.5369 20.99 16.5155 20.6682 16.149C20.2016 15.6141 19.7935 15.4287 19.1532 15.4287C17.9429 15.4287 17.2419 16.0616 16.7166 17.6246C16.5706 18.0945 16.3639 18.2565 15.5562 18.5687L15.0725 18.7423C14.1605 19.0918 13.9262 19.7459 14.2384 21.1203C14.5175 22.3285 15.1013 22.9496 15.9312 22.9496C16.677 22.9496 17.1277 22.6801 17.6349 22.6801C18.3744 22.6587 18.7409 23.1446 19.2641 23.8787ZM16.8828 13.4366C17.6382 13.4366 17.9759 12.7632 18.823 12.5075C19.3834 12.3434 19.6838 11.7755 19.6838 11.2855C19.6838 10.8912 19.4867 10.5535 19.0573 10.5535C18.6024 10.5535 18.1848 10.903 17.9056 11.4964C17.7554 11.832 17.4976 11.9961 16.8828 12.1698C16.3948 12.32 16.2212 12.4958 16.2212 12.8666C16.2212 13.2629 16.5334 13.4366 16.8828 13.4366ZM13.5118 18.7578C14.1755 18.7578 14.8255 17.9907 14.8255 17.3056C14.8255 16.4565 14.4739 16.0623 14.0701 16.0623C13.629 16.0623 13.3498 16.5854 13.3498 17.3738C13.3498 17.8287 12.9535 17.8426 12.9535 18.2954C12.9535 18.5745 13.1741 18.7578 13.5118 18.7578ZM11.4294 20.9108C11.9387 20.9108 12.2551 20.6455 12.2551 20.2236C12.2551 19.8997 12.009 19.6887 11.6595 19.6887C10.2563 19.6887 10.1977 18.9003 9.52226 18.9003C9.15148 18.9003 8.89367 19.1209 8.89367 19.4448C8.89367 19.7005 9.15148 19.8997 9.49882 19.8997C10.2425 19.8997 9.89304 20.9108 11.4294 20.9108ZM14.105 26.21C20.7369 26.21 26.2121 20.7273 26.2121 14.105C26.2121 7.47312 20.7273 2 14.0954 2C7.47523 2 2 7.47312 2 14.105C2 20.7273 7.48484 26.21 14.105 26.21ZM14.105 24.3336C8.51233 24.3336 3.8785 19.6998 3.8785 14.105C3.8785 8.51023 8.50273 3.87639 14.0954 3.87639C19.6902 3.87639 24.3336 8.51023 24.3336 14.105C24.3336 19.6998 19.6998 24.3336 14.105 24.3336Z" fill="#6B1C10" />
            </svg>
            ,
            value: languageOptions.find(option => option.code === (user?.app_language ?? 'en'))?.label ?? 'English (US)',
            onClick: () => setIsLanguagePickerOpen(true),
            showChevron: true
        },
        {
            id: 10, label: t('profile.changeProfileIcon'), icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.9873 13.072L25.1066 6.84035C24.9181 6.65191 24.6903 6.50074 24.4135 6.35168L16.1928 1.73145C15.4632 1.31918 14.7167 1.09863 13.9894 1.09863C13.2505 1.09863 12.504 1.31918 11.7744 1.73145L3.56328 6.35168C3.28648 6.50074 3.05867 6.65191 2.85852 6.84035L13.9873 13.072ZM13.1239 26.7105V14.5942L2.07898 8.35511C2.01922 8.58761 2 8.83511 2 9.14238V18.4886C2 20.1625 2.58711 20.8354 3.71586 21.4734L12.8 26.5734C12.9041 26.6371 13.0102 26.6849 13.1239 26.7105ZM14.8412 26.7105C14.9548 26.6849 15.0589 26.6371 15.1747 26.5734L24.2492 21.4734C25.3876 20.8354 25.9651 20.1625 25.9651 18.4886V9.14238C25.9651 8.83511 25.9437 8.58761 25.8861 8.35511L14.8412 14.5942V26.7105Z" fill="#6B1C10" />
            </svg>
            , onClick: () => navigate('/profile/edit'), showChevron: true
        },
        {
            id: 11,
            label: t('profile.logout'),
            icon: <svg width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M12.3752 0C12.5229 -3.07489e-09 12.6692 0.0287399 12.8057 0.0845785C12.9422 0.140417 13.0662 0.222261 13.1707 0.325437C13.2751 0.428613 13.358 0.551101 13.4145 0.685907C13.4711 0.820714 13.5002 0.965198 13.5002 1.11111C13.5002 1.25702 13.4711 1.40151 13.4145 1.53631C13.358 1.67112 13.2751 1.79361 13.1707 1.89679C13.0662 1.99996 12.9422 2.08181 12.8057 2.13764C12.6692 2.19348 12.5229 2.22222 12.3752 2.22222H2.25003V16.6667C2.25003 16.9614 2.36856 17.244 2.57954 17.4523C2.79052 17.6607 3.07667 17.7778 3.37505 17.7778H12.3752C12.6735 17.7778 12.9597 17.8948 13.1707 18.1032C13.3817 18.3116 13.5002 18.5942 13.5002 18.8889C13.5002 19.1836 13.3817 19.4662 13.1707 19.6746C12.9597 19.8829 12.6735 20 12.3752 20H3.37505C2.47993 20 1.62147 19.6488 0.988528 19.0237C0.355584 18.3986 0 17.5507 0 16.6667V1.11111C0 0.816426 0.118528 0.533811 0.329509 0.325437C0.540491 0.117063 0.826642 0 1.12502 0H12.3752ZM14.2956 5.88111C14.1383 5.72583 13.938 5.62007 13.7199 5.57718C13.5018 5.5343 13.2757 5.5562 13.0702 5.64015C12.8647 5.72409 12.689 5.86629 12.5653 6.0488C12.4416 6.23131 12.3754 6.44593 12.3752 6.66556V8.88778H5.62508C5.3267 8.88778 5.04055 9.00484 4.82957 9.21321C4.61859 9.42159 4.50006 9.7042 4.50006 9.99889C4.50006 10.2936 4.61859 10.5762 4.82957 10.7846C5.04055 10.9929 5.3267 11.11 5.62508 11.11H12.3752V13.3322C12.3752 13.5519 12.4412 13.7667 12.5648 13.9494C12.6885 14.1321 12.8641 14.2745 13.0697 14.3585C13.2752 14.4426 13.5014 14.4646 13.7196 14.4218C13.9378 14.3789 14.1382 14.2731 14.2956 14.1178L17.6706 10.7844C17.8815 10.5761 18 10.2935 18 9.99889C18 9.70426 17.8815 9.4217 17.6706 9.21333L14.2956 5.88111Z" fill="#6B1C10" />
            </svg>
            ,
            isDestructive: true,
            onClick: () => setModalData({
                isOpen: true,
                type: 'logout',
                title: t('profile.logout'),
                message: t('profile.logoutMessage')
            })
        },
    ];

    const handleConfirm = async () => {
        try {
            if (modalData.type === 'logout') {
                await logoutMutation().unwrap();
            } else if (modalData.type === 'delete') {
                await logoutMutation().unwrap();
            }
            toast.success(modalData.type === 'delete' ? t('profile.deleteAccountSuccess') : t('profile.logoutSuccess'));
            dispatch(logOut());
            navigate('/login');
        } catch (error) {
            console.error('Action failed:', error);
            dispatch(logOut());
            navigate('/login');
        } finally {
            setModalData(prev => ({ ...prev, isOpen: false }));
        }
    };

    const handleLanguageChange = async (languageCode: string) => {
        try {
            dispatch(setAppLanguage(languageCode));
            await i18n.changeLanguage(languageCode);
            toast.success(t('profile.languageUpdated'));
            setIsLanguagePickerOpen(false);
        } catch (error) {
            console.error('Failed to update language:', error);
            toast.error(t('profile.languageUpdateError'));
        }
    };

    return (
        <div className="flex flex-col overflow-x-hidden overscroll-x-none pb-6 min-h-screen bg-bg-primary" style={{ paddingTop: isNativeApp ? statusBarHeight + 49 : 90 }}>
            <ProfileHeader />


            {/* Profile Card */}
            <div className="px-3 mb-8">
                <div
                    onClick={() => navigate('/profile/edit')}
                    className="flex items-center justify-between cursor-pointer pb-2.5 border-b-[0.6px] border-black/60 max-w-[407px] mx-auto w-full"
                >
                    <div className="flex items-center gap-4">
                        <div className="relative w-[64px] h-[64px]">
                            <img
                                src={user?.image_url || (user?.image ? `${MEDIA_URL}/${user.image}` : guestImg)}
                                className="w-full h-full rounded-full object-cover border border-[#ECECEC] shadow-[0px_2px_6px_0.2px_rgba(0,0,0,0.6)]"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = profile;
                                }}
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            {isLoading ? (
                                <GlobalLoader fullScreen={false} />
                            ) : (
                                <>
                                    <p className="text-[18px] font-semibold text-[#2A0B07] font-heading leading-tight" style={{ textTransform: "capitalize" }}>
                                        {user?.name}
                                    </p>
                                    <p className="text-[14px] text-[#5C4B3E] font-normal font-sans leading-tight">
                                        {user?.email}
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                    <ChevronRight size={24} className="text-[#5C4B3E]" strokeWidth={2} />
                </div>
            </div>

            {/* Settings List */}
            <div className="px-5 flex flex-col mb-10">
                {settingsItems.filter(item => !(showPayments === false && (item.id === 6 || item.id === 8))).map(item => (
                    <div
                        key={item.id}
                        className="flex items-center justify-between py-[14px] border-b-[0.6px] border-[#EBB863]/60 cursor-pointer last:border-0"
                        // @ts-ignore
                        onClick={item.onClick}
                    >
                        <div className="flex items-center gap-[12px]">
                            <div className="w-[28px] h-[28px] flex items-center justify-center">
                                {item.icon}
                            </div>
                            <span className={`text-[14px] font-normal font-sans ${item.isDestructive ? 'text-[#FF383C]' : 'text-[#5C4B3E]'}`}>
                                {item.label}
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            {/* @ts-ignore */}
                            {item.value && (
                                <div className="bg-[#B0A095] flex items-center justify-center px-[12px] py-[4px] rounded-full">
                                    {/* @ts-ignore */}
                                    <span className="text-[12px] text-[#FCF9F7] font-semibold leading-none">{item.value}</span>
                                </div>
                            )}
                            {/* @ts-ignore */}
                            {item.isToggle && (
                                <div className="w-[42px] h-[24px] bg-[#D4C8C0] rounded-full p-[2px] flex items-center transition-colors shadow-inner relative">
                                    <div className="w-[20px] h-[20px] bg-white rounded-full shadow-sm absolute left-[2px] transition-transform translate-x-[18px]"></div>
                                </div>
                            )}
                            {/* @ts-ignore */}
                            {item.showChevron && (
                                <ChevronRight size={18} className="text-[#5C4B3E]/30" strokeWidth={2} />
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Confirmation Modal */}
            {modalData.isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    <div
                        className="absolute inset-0 bg-[#301F17]/40 backdrop-blur-sm"
                        onClick={() => setModalData(prev => ({ ...prev, isOpen: false }))}
                    ></div>
                    <div className="relative bg-[#FCFAF8] rounded-[24px] w-full max-w-sm p-6 shadow-2xl border border-[#F0EBE6] animate-in fade-in zoom-in duration-200">
                        <h3 className="text-xl font-serif font-bold mb-3 text-[#301F17]">
                            {modalData.title}
                        </h3>
                        <p className="text-[#5C4B3E] text-[15px] leading-relaxed mb-8">
                            {modalData.message}
                        </p>
                        <div className="flex gap-3">
                            <div
                                onClick={() => setModalData(prev => ({ ...prev, isOpen: false }))}
                                className="flex flex-1 items-center px-4 justify-center py-3.5 rounded-[16px] border border-[#DCC6A0] text-[#855940] font-semibold transition-colors hover:bg-[#F2E9E1]"
                            >
                                {t('profile.cancel')}
                            </div>
                            <button
                                onClick={handleConfirm}
                                className={`flex-1 py-3.5 rounded-[16px] text-white font-semibold transition-all shadow-md active:scale-95 ${modalData.type === 'delete' ? 'bg-[#FF4A4A] hover:bg-[#E63E3E]' : 'bg-[#855940] hover:bg-[#724a35]'
                                    }`}
                            >
                                {modalData.type === 'delete' ? t('profile.delete') : t('profile.logout')}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Language Picker Modal */}
            {isLanguagePickerOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    <div
                        className="absolute inset-0 bg-[#301F17]/40 backdrop-blur-sm"
                        onClick={() => setIsLanguagePickerOpen(false)}
                    ></div>
                    <div className="relative bg-[#FCFAF8] rounded-[24px] w-full max-w-sm p-6 shadow-2xl border border-[#F0EBE6] animate-in fade-in zoom-in duration-200">
                        <h3 className="text-xl font-serif font-bold mb-2 text-[#301F17]">
                            {t('profile.selectLanguage')}
                        </h3>
                        <p className="text-[#5C4B3E] text-[15px] leading-relaxed mb-5">
                            {t('profile.selectLanguageDescription')}
                        </p>

                        <div className="grid grid-cols-1 gap-3">
                            {languageOptions.map((language) => {
                                const isSelected = (user?.app_language ?? 'en') === language.code;

                                return (
                                    <button
                                        key={language.code}
                                        onClick={() => handleLanguageChange(language.code)}
                                        className={`flex items-center justify-between rounded-[16px] border px-4 py-3 text-left transition-colors ${isSelected
                                            ? 'border-[#855940] bg-[#F2E9E1]'
                                            : 'border-[#E6DDD5] bg-white hover:bg-[#FAF7F4]'
                                            }`}
                                    >
                                        <div className="flex flex-col">
                                            <span className="text-[15px] font-semibold text-[#2B1B12]">
                                                {language.label}
                                            </span>
                                            <span className="text-[12px] text-[#7E7169]">
                                                {language.code.toUpperCase()}
                                            </span>
                                        </div>
                                        {isSelected && (
                                            <CheckCircle2 size={22} className="text-[#855940] fill-[#855940]" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            onClick={() => setIsLanguagePickerOpen(false)}
                            className="mt-5 w-full py-3.5 rounded-[16px] border border-[#DCC6A0] text-[#855940] font-semibold transition-colors hover:bg-[#F2E9E1]"
                        >
                            {t('profile.cancel')}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
