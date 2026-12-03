import CourseCard from "@/components/CourseCard";

export default function CoursesPage() {
    const courses = [
        { id: "c1", code: "CPEPE361", title: "Software Dev 1", units: 3 },
        { id: "c2", code: "CPE363", title: "Software Design", units: 3 },
        { id: "c3", code: "ES085", title: "Computer Prog 2", units: 2 },
        { id: "c4", code: "CPE463", title: "Computer Arch", units: 4 },
    ];

    return (
        <main className="min-h-screen bg-slate-950 text-white p-4 sm:p-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-6">
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                        CIT-U CPE Course Load Planner
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-base mt-1">
                        Select your courses below to calculate your weekly study workload.
                    </p>
                </header>

                {/* Responsive grid: 1 column on mobile, 2 columns on desktop */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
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