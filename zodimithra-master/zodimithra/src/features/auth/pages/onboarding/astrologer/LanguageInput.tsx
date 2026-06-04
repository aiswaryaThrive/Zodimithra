import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setAstroLanguages } from "@/store/auth/slice/auth-slice";
import type { RootState } from "@/store";
import { baseApi } from "@/config/base-api";

// Inline query using the existing baseApi — no new API file needed
const languagesApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getLanguages: builder.query<{ id: number; name: string }[], void>({
            query: () => ({ url: "/languages", method: "GET" }),
            transformResponse: (res: { status: boolean; data: { id: number; name: string }[] }) => res.data,
        }),
    }),
    overrideExisting: false,
});

const { useGetLanguagesQuery } = languagesApi;

const AstroLanguageInput = () => {
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.auth.user);
    const { data: languages = [], isLoading } = useGetLanguagesQuery();

    const [selected, setSelected] = useState<number[]>(user?.language_ids ?? []);

    const toggle = (id: number) => {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    useEffect(() => {
        dispatch(setAstroLanguages(selected));
    }, [selected, dispatch]);

    return (
        <div className="flex flex-col gap-6">
            <h2 className="mt-[60px] text-[52px] font-albert font-bold leading-[100%] tracking-[-4px] w-full text-left text-text-primary">
                Languages Known
            </h2>
            <p className="text-text-secondary text-[18px] font-normal font-albert -mt-4">
                Select all languages you can consult in
            </p>

            {isLoading ? (
                <p className="text-text-secondary text-sm font-albert">Loading languages...</p>
            ) : languages.length === 0 ? (
                <p className="text-text-secondary text-sm font-albert">No languages available yet.</p>
            ) : (
                <div className="flex flex-wrap gap-3">
                    {languages.map((lang) => {
                        const isSelected = selected.includes(lang.id);
                        return (
                            <button
                                key={lang.id}
                                type="button"
                                onClick={() => toggle(lang.id)}
                                className={`px-5 py-2.5 rounded-[18px] text-[18px] font-albert border-2 transition-all cursor-pointer shadow-sm
                                    ${isSelected
                                        ? "bg-accent-light text-accent-primary border-accent-primary"
                                        : "bg-card-bg text-text-secondary border-border-light hover:border-accent-light"
                                    }`}
                            >
                                {lang.name}
                            </button>
                        );
                    })}
                </div>
            )}

            {selected.length > 0 && (
                <p className="text-text-secondary text-xs font-albert pt-4">
                    {selected.length} language{selected.length > 1 ? "s" : ""} selected
                </p>
            )}
        </div>
    );
};

export default AstroLanguageInput;
