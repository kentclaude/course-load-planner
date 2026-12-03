import CourseCard from "@/components/CourseCard";

export default function CoursesPage() {
    const courses = [
        { id: "c1", code: "CPEPE361", title: "Software Dev 1", units: 3 },
        { id: "c2", code: "CPE363", title: "Software Design", units: 3 },
        { id: "c3", code: "ES085", title: "Computer Prog 2", units: 2 },
        { id: "c4", code: "CPE463", title: "Computer Arch", units: 4 },
    ];

    return (
        <main className="min-h-screen bg-stone-950 text-stone-100 p-4 sm:p-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-7 rounded-2xl border border-amber-400/25 bg-gradient-to-br from-rose-950/80 via-stone-900 to-stone-900 p-5 sm:p-6 shadow-lg">
                    <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold tracking-wide text-amber-300">
                        <span>CIT-U CPE</span>
                        <span>•</span>
                        <span>Maroon &amp; Gold Planner</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mt-3">
                        CIT-U CPE Course Load Planner
                    </h1>
                    <p className="text-stone-300 text-sm sm:text-base mt-1.5">
                        Mix and match your courses, toggle lab sessions, and plan your weekly study hours.
                    </p>
                </header>

                <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    {courses.map((course) => (
                        <CourseCard
                            key={course.id}
                            code={course.code}
                            title={course.title}
                            units={course.units}
                        />
                    ))}
                </section>
            </div>
        </main>
    );
}