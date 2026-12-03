"use client";

import { useState } from "react";

interface CourseCardProps {
    code: string;
    title: string;
    units: number;
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [hasLab, setHasLab] = useState(false);

    const weeklyStudyHours = isEnrolled ? units * 3 + (hasLab ? 2 : 0) : 0;

    return (
        <div
            className={`p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-4 ${isEnrolled
                    ? "border-amber-400/70 bg-gradient-to-b from-rose-950/60 to-stone-900 shadow-lg shadow-amber-500/10 -translate-y-0.5"
                    : "border-stone-800 bg-stone-900/80 hover:border-amber-400/35 hover:-translate-y-0.5"
                }`}
        >
            <div>
                <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 text-xs font-mono font-bold rounded-lg bg-rose-900/70 text-amber-300 border border-amber-400/30">
                        {code}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-stone-800 text-amber-200 border border-stone-700">
                        {units} {units === 1 ? "Unit" : "Units"}
                    </span>
                </div>

                <h2 className="text-lg font-bold text-white mt-3">{title}</h2>

                {isEnrolled ? (
                    <div className="mt-3 p-3.5 rounded-xl bg-stone-950/80 border border-amber-400/25 text-sm">
                        <div className="flex items-center justify-between text-amber-300 font-semibold">
                            <span>● Active Load</span>
                            <span className="font-mono">{weeklyStudyHours} hrs/week</span>
                        </div>
                        <div className="flex items-center justify-between gap-2 mt-2.5 pt-2.5 border-t border-stone-800">
                            <span className="text-xs text-stone-300">
                                {hasLab ? "Lecture + Lab (+2h)" : "Lecture Only"}
                            </span>
                            <button
                                type="button"
                                onClick={() => setHasLab(!hasLab)}
                                className="px-2.5 py-1 rounded-lg bg-amber-400/15 hover:bg-amber-400/25 text-amber-300 border border-amber-400/30 text-xs font-semibold transition-colors cursor-pointer"
                            >
                                {hasLab ? "Switch to Lecture" : "Add +2h Lab"}
                            </button>
                        </div>
                    </div>
                ) : (
                    <p className="mt-3 text-xs text-stone-400">
                        Est. workload: {units * 3} hrs/week if enrolled
                    </p>
                )}
            </div>

            <button
                type="button"
                onClick={() => {
                    setIsEnrolled(!isEnrolled);
                    if (isEnrolled) setHasLab(false);
                }}
                className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm transition-all cursor-pointer ${isEnrolled
                        ? "bg-amber-400 hover:bg-amber-300 text-stone-950 shadow-sm"
                        : "bg-rose-800 hover:bg-rose-700 text-amber-100 border border-amber-400/20"
                    }`}
            >
                {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
            </button>
        </div>
    );
}