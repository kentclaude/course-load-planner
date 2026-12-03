"use client";

import { useState } from "react";

interface CourseCardProps {
    code: string;
    title: string;
    units: number;
}

export default function CourseCard({ code, title, units }: CourseCardProps) {
    const [isEnrolled, setIsEnrolled] = useState(false);
    // Personal feature state: track study sessions/hours per week for enrolled courses
    const [extraLabHours, setExtraLabHours] = useState(0);

    // JavaScript calculation: each unit = 3 weekly study hours + optional extra lab hours
    const weeklyStudyHours = isEnrolled ? units * 3 + extraLabHours : 0;

    return (
        <div
            className={`p-5 rounded-xl border transition-all flex flex-col justify-between gap-4 ${isEnrolled
                ? "border-emerald-500 bg-emerald-950/20 shadow-md"
                : "border-slate-700 bg-slate-900/60"
                }`}
        >
            <div>
                <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 text-xs font-mono font-bold rounded bg-sky-500/15 text-sky-400 border border-sky-500/30">
                        {code}
                    </span>
                    <span className="text-sm font-medium text-slate-300">
                        {units} {units === 1 ? "Unit" : "Units"}
                    </span>
                </div>

                <h2 className="text-lg font-bold text-white mt-3">{title}</h2>

                {/* Personal Feature: Active Load Badge & Weekly Study Hour Estimator */}
                {isEnrolled ? (
                    <div className="mt-3 p-3 rounded-lg bg-slate-800/80 border border-slate-700 text-sm">
                        <div className="flex items-center justify-between text-emerald-400 font-semibold">
                            <span>● Active Load</span>
                            <span>{weeklyStudyHours} hrs/week</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-slate-400">Extra Lab Prep:</span>
                            <button
                                type="button"
                                onClick={() => setExtraLabHours(Math.max(0, extraLabHours - 1))}
                                className="px-2 py-0.5 rounded bg-slate-700 hover:bg-slate-600 text-white text-xs"
                            >
                                -1h
                            </button>
                            <span className="text-xs font-mono text-white">{extraLabHours}h</span>
                            <button
                                type="button"
                                onClick={() => setExtraLabHours(extraLabHours + 1)}
                                className="px-2 py-0.5 rounded bg-slate-700 hover:bg-slate-600 text-white text-xs"
                            >
                                +1h
                            </button>
                        </div>
                    </div>
                ) : (
                    <p className="mt-3 text-xs text-slate-400">
                        Est. workload: {units * 3} hrs/week if enrolled
                    </p>
                )}
            </div>

            <button
                type="button"
                onClick={() => {
                    setIsEnrolled(!isEnrolled);
                    if (isEnrolled) setExtraLabHours(0); // Reset extra hours when dropped
                }}
                className={`w-full py-2.5 px-4 rounded-lg font-semibold text-sm transition-colors cursor-pointer ${isEnrolled
                    ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                    : "bg-sky-600 hover:bg-sky-500 text-white"
                    }`}
            >
                {isEnrolled ? "Enrolled (Click to Drop)" : "Enroll Now"}
            </button>
        </div>
    );
}