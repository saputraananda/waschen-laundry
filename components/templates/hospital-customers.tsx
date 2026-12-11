"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const hospitals = [
    { logo: "permata-cibubur", name: "RS Permata Cibubur" },
    { logo: "columbia-asia", name: "Columbia Asia Hospital BSD" },
    { logo: "atma-jaya", name: "RS Atma Jaya" },
    { logo: "eka-hospital", name: "Eka Hospital BSD" },
    { logo: "eka-hospital", name: "Eka Hospital Cibubur" },
    { logo: "eka-hospital", name: "Eka Hospital Depok" },
    { logo: "eka-hospital", name: "Eka Hospital Bekasi" },
    { logo: "eka-hospital", name: "Eka Hospital MT Haryono" },
    { logo: "bunda", name: "RSU Bunda Margonda" },
    { logo: "bunda", name: "RSU Bunda Jakarta" },
    { logo: "grand-family", name: "RSIA Grand Family PIK" },
    { logo: "family", name: "RSIA Family Pluit" },
];

export function HospitalCustomer() {
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const reveal = `transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
    }`;

    return (
        <div ref={ref} className="w-full pt-10 pb-6 sm:pt-16 sm:pb-10">
            <div className="max-w-6xl mx-auto px-6 sm:px-10">
                <div className={`${reveal} max-w-2xl mx-auto text-center`}>
                    <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#C2982B]">
                        Hospital Customers
                    </p>
                    <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#631F48]">
                        Trusted by hospitals across Jabodetabek
                    </h2>
                    <p className="mt-4 text-sm sm:text-base text-slate-600">
                        <span className="font-extrabold text-[#C2982B]">15+</span> B2B clients we proudly serve
                    </p>
                </div>

                <ul className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                    {hospitals.map((h, i) => (
                        <li
                            key={h.name}
                            className={reveal}
                            style={{ transitionDelay: visible ? `${100 + i * 40}ms` : "0ms" }}
                        >
                            <div className="flex h-36 sm:h-40 flex-col items-center justify-center gap-4 rounded-xl bg-white px-4 ring-1 ring-slate-200 transition duration-300 hover:ring-[#631F48]/30 hover:shadow-[0_10px_24px_-14px_rgba(30,20,40,0.35)]">
                                <div className="relative h-11 sm:h-14 w-full max-w-[180px]">
                                    <Image
                                        src={`/hospital-customers/logo/${h.logo}.webp`}
                                        alt={`Waschen Laundry B2B Rumah Sakit Partner - ${h.name}`}
                                        fill
                                        sizes="180px"
                                        className="object-contain"
                                    />
                                </div>
                                <p className="text-center text-[11px] sm:text-xs font-medium tracking-wide text-slate-600">
                                    {h.name}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
