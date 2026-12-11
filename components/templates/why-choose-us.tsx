"use client";

import { useState, useEffect, useRef } from "react";
import { ShieldCheck, Truck, BadgeCheck, type LucideIcon } from "lucide-react";

type Reason = { icon: LucideIcon; title: string; description: string };

const reasons: Reason[] = [
    {
        icon: ShieldCheck,
        title: "Higienis dan Aman",
        description: "Standar higienis rumah sakit.",
    },
    {
        icon: Truck,
        title: "Free Pickup & Delivery",
        description: "Gratis dijemput & diantar ke alamat Anda.",
    },
    {
        icon: BadgeCheck,
        title: "Jaminan Kehilangan",
        description: "Setiap cucian tercatat dan dijamin aman.",
    },
];

export function WhyChooseUs() {
    const sectionRef = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const reveal = `transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
    }`;
    const delay = (ms: number) => ({ transitionDelay: visible ? `${ms}ms` : "0ms" });

    return (
        <div ref={sectionRef} className="w-full py-10 sm:py-16">
            <div className="max-w-6xl mx-auto px-6 sm:px-10 grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:items-center">
                <div className={reveal}>
                    <span aria-hidden="true" className="mb-5 block h-1 w-12 rounded-full bg-[#C2982B]" />
                    <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
                        <span className="text-[#631F48]">Why </span>
                        <span className="text-[#C2982B]">Choose </span>
                        <span className="text-[#631F48]">Us</span>
                    </h2>
                    <p className="mt-4 max-w-md text-sm sm:text-base text-slate-600 leading-relaxed">
                        Tiga alasan pelanggan rumah tangga hingga rumah sakit mempercayakan cuciannya kepada kami.
                    </p>


                </div>

                <ul className="border-t border-slate-200">
                    {reasons.map((r, i) => {
                        const Icon = r.icon;
                        return (
                            <li
                                key={r.title}
                                className={`${reveal} border-b border-slate-200 py-2`}
                                style={delay(120 + i * 120)}
                            >
                                <div className="group relative flex items-center gap-5 sm:gap-6 rounded-2xl px-3 sm:px-4 py-4 sm:py-5 transition-colors duration-300 hover:bg-white hover:shadow-[0_12px_28px_-20px_rgba(60,20,45,0.45)]">
                                <span aria-hidden="true" className="absolute left-0 top-1/2 h-0 w-[3px] -translate-y-1/2 rounded-full bg-[#C2982B] transition-all duration-300 group-hover:h-10" />
                                <span className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl bg-[#631F48]/[0.07] text-[#631F48] transition-colors duration-300 group-hover:bg-[#631F48] group-hover:text-[#E8BD44]">
                                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.8} />
                                </span>
                                <div className="flex-1">
                                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">{r.title}</h3>
                                    <p className="mt-1 text-sm sm:text-base text-slate-600">{r.description}</p>
                                </div>
                                <span className="hidden sm:block text-sm font-semibold tabular-nums text-[#C2982B]">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}
