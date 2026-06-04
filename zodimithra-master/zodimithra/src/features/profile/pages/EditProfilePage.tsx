import { ChevronDown, Eye, EyeOff, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppBar from '@/features/shared/components/AppBar';
import CalendarBg from '@/assets/profile/profilepage.png';
import { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import countryList from 'country-list';
import profile from '@/assets/listen/profile.svg';
import camera from '@/assets/listen/camera.png';
import { useLazyGetUserDetailsQuery, useUpdateProfileMutation } from '@/store/profile/api/profile-api';
import { toast } from 'react-toastify';
import guestImg from '@/assets/common/guest.jpg';
import { MEDIA_URL } from '@/config/api';
import { GlobalLoader } from '@/components/common/GlobalLoader';
import { useNativeApp } from '@/context/NativeAppContext';
import { useTranslation } from 'react-i18next';

const inputClass = 'w-full h-[44px] px-[15px] rounded-[6px] border border-[rgba(84,76,76,0.14)] bg-transparent text-[14px] font-sans text-[#A58A6C] focus:outline-none focus:border-[#855940] transition-colors';

export default function EditProfilePage() {
    useEffect(() => { window.scrollTo(0, 0); }, []);
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { statusBarHeight, isNativeApp } = useNativeApp();
    const [triggerGetUserDetails, { isLoading }] = useLazyGetUserDetailsQuery();
    const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();
    const user = useSelector((state: RootState) => state.auth.user);
    const countries = countryList.getNames();

    const fileInputRef = useRef<HTMLInputElement>(null);
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        date_of_birth: '',
        country: 'India',
        birth_place: '',
    });

    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [placeSuggestions, setPlaceSuggestions] = useState<any[]>([]);
    const [showPlaceSuggestions, setShowPlaceSuggestions] = useState(false);
    const [placeError, setPlaceError] = useState("");

    useEffect(() => {
        triggerGetUserDetails();
    }, [triggerGetUserDetails]);

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                password: '',
                date_of_birth: user.date_of_birth ? user.date_of_birth.split('T')[0] : '',
                country: user.country || 'India',
                birth_place: (user as any).birth_place || '',
            });
            setPreviewImage(user.image_url || (user.image ? `${MEDIA_URL}/${user.image}` : null) || user.profile_image || guestImg);
        }
    }, [user]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedImage(file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const fetchPlaceSuggestions = async (query: string) => {
        if (!query || query.length < 3) { setPlaceSuggestions([]); return; }
        try {
            const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=5`);
            const results = await res.json();
            if (results.length === 0) {
                setPlaceError(t('editProfile.noMatchingLocation'));
            } else {
                setPlaceError("");
            }
            setPlaceSuggestions(results);
        } catch { /* ignore */ }
    };

    const handleBirthPlaceChange = (val: string) => {
        setFormData(f => ({ ...f, birth_place: val }));
        setShowPlaceSuggestions(true);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => fetchPlaceSuggestions(val), 500);
    };

    const handleSubmit = async () => {
        try {
            const data = new FormData();
            if (formData.name) data.append('name', formData.name);
            if (formData.email) data.append('email', formData.email);
            if (formData.password) data.append('password', formData.password);
            if (formData.date_of_birth) data.append('date_of_birth', formData.date_of_birth);
            if (formData.country) data.append('country', formData.country);
            if (formData.birth_place) data.append('birth_place', formData.birth_place);
            if (selectedImage) data.append('image', selectedImage);

            await updateProfile(data).unwrap();
            toast.success(t('editProfile.updateSuccess'));
            navigate(-1);
        } catch (error) {
            console.error(error);
            toast.error(t('editProfile.updateError'));
        }
    };

    if (isLoading) {
        return <GlobalLoader />;
    }

    return (
        <div className="flex flex-col min-h-screen bg-bg-primary pb-10" style={{ paddingTop: '130px' }}>
            <AppBar
                title={t('editProfile.title')}
                showBackButton={true}
                image={CalendarBg}
            />

            <div className="flex flex-col px-6 w-full max-w-md mx-auto z-10">
                {/* Avatar */}
                <div className="flex justify-center mt-6 mb-10">
                    <div className="relative">
                        <img
                            src={previewImage || profile}
                            alt={t('editProfile.profileImageAlt')}
                            onError={(e) => { (e.target as HTMLImageElement).src = profile; }}
                            className="w-[165px] h-[169px] border border-[#ECECEC] rounded-full object-cover shadow-[0px_2px_6px_0.2px_rgba(0,0,0,0.6)]"
                        />
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute bottom-[8px] right-[4px] w-[32px] h-[32px] rounded-full flex items-center justify-center shadow-md cursor-pointer hover:scale-105 transition-transform"
                        >
                            <img src={camera} alt={t('editProfile.cameraAlt')} className="w-full h-full object-contain" />
                        </button>
                        <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
                    </div>
                </div>

                {/* Form Fields */}
                <div className="flex flex-col gap-5 w-full">

                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[18px] font-[600] text-[#855940]">{t('editProfile.name')}</label>
                        <input
                            style={{ textTransform: 'capitalize' }}
                            type="text" name="name" value={formData.name}
                            onChange={handleChange} className={inputClass}
                        />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[18px] font-[600] text-[#855940]">{t('editProfile.email')}</label>
                        <input
                            type="email" name="email" value={formData.email}
                            onChange={handleChange} className={inputClass}
                        />
                    </div>

                    {/* Password */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[18px] font-[600] text-[#855940]">
                            {t('editProfile.password')} <span className="text-xs font-normal opacity-70">({t('editProfile.passwordHint')})</span>
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password" value={formData.password}
                                onChange={handleChange} placeholder={t('editProfile.passwordPlaceholder')}
                                className={`${inputClass} pr-10 tracking-widest placeholder:tracking-widest`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A58A6C] hover:text-[#855940] transition-colors focus:outline-none"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    {/* Date of Birth */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[18px] font-[600] text-[#855940]">{t('editProfile.dateOfBirth')}</label>
                        <input
                            type="date" name="date_of_birth" value={formData.date_of_birth}
                            onChange={handleChange}
                            className={`${inputClass} cursor-pointer`}
                        />
                    </div>

                    {/* Place of Birth */}
                    <div className="flex flex-col gap-1.5 relative">
                        <label className="text-[18px] font-[600] text-[#855940]">{t('editProfile.placeOfBirth')}</label>
                        <div className="relative">
                            <MapPin size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A58A6C] pointer-events-none" />
                            <input
                                type="text"
                                placeholder={t('editProfile.birthPlacePlaceholder')}
                                value={formData.birth_place}
                                onChange={e => handleBirthPlaceChange(e.target.value)}
                                onFocus={() => setShowPlaceSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowPlaceSuggestions(false), 200)}
                                autoComplete="off"
                                className={`${inputClass} pl-9`}
                            />
                        </div>
                        {placeError && (
                            <p className="mt-1 text-xs text-red-500">{placeError}</p>
                        )}
                        {showPlaceSuggestions && placeSuggestions.length > 0 && (
                            <div className="absolute top-[76px] left-0 w-full bg-white border border-[#DACCBE] rounded-[10px] shadow-lg z-50 max-h-[180px] overflow-y-auto">
                                {placeSuggestions.map((s, i) => (
                                    <div
                                        key={i}
                                        onMouseDown={() => {
                                            setFormData(f => ({ ...f, birth_place: s.display_name }));
                                            setPlaceSuggestions([]);
                                            setShowPlaceSuggestions(false);
                                        }}
                                        className="px-4 py-3 hover:bg-[#FDF8F4] cursor-pointer text-[13px] text-text-primary border-b border-[#F0E8E0] last:border-0"
                                    >
                                        {s.display_name}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Country/Region */}
                    <div className="flex flex-col gap-1.5 relative">
                        <label className="text-[18px] font-[600] text-[#855940]">{t('editProfile.countryRegion')}</label>
                        <div className="relative">
                            <select
                                name="country" value={formData.country} onChange={handleChange}
                                className={`${inputClass} appearance-none`}
                            >
                                <option value="" disabled>{t('editProfile.selectCountry')}</option>
                                {countries.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                            <ChevronDown size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--accent-primary)] pointer-events-none" />
                        </div>
                    </div>

                </div>
            </div>

            {/* Save Button */}
            <div className="fixed bottom-10 left-0 right-0 p-5 bg-gradient-to-t from-bg-primary via-bg-primary to-transparent z-40 pb-[100px] pointer-events-none">
                <div className="max-w-md mx-auto pointer-events-auto flex justify-center mt-20">
                    <button
                        onClick={handleSubmit}
                        disabled={isUpdating}
                        className="w-full max-w-[342px] h-[45px] bg-[#2A0B07] text-[#E9DCC9] rounded-[30px] text-[20px] font-sans font-medium transition-colors shadow-lg disabled:opacity-50 flex items-center justify-center"
                    >
                        {isUpdating ? <GlobalLoader fullScreen={false} /> : t('editProfile.saveChanges')}
                    </button>
                </div>
            </div>

            <div className="h-[200px]" />
        </div>
    );
}
