
const statusStyles = {
    Completed: "bg-green-500/15 text-green-300 border-green-400/20",
    "In Progress": "bg-blue-500/15 text-blue-300 border-blue-400/20",
    "On Hold": "bg-yellow-500/15 text-yellow-300 border-yellow-400/20",
    Planned: "bg-gray-500/15 text-gray-300 border-gray-400/20",
}

const resultStyles = {
    Passed: "text-green-300",
    Failed: "text-red-300",
    Skipped: "text-gray-400",
}

export default function DiaryEntry({ entry }) {
    const formattedDate = new Date(
        `${entry.date}T00:00:00`
    ).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    })

    const testResults = entry.tests?.results || []

    const passed = testResults.filter(
        test => test.status === "Passed"
    ).length

    const failed = testResults.filter(
        test => test.status === "Failed"
    ).length

    return (
        <article className="relative border-l border-[#f0f8ff]/20 pl-6 pb-10 last:pb-0">
            <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-[#f0f8ff]" />

            {/* Header */}
            <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-[#f0f8ff]/50">
                    {entry.id}
                </span>

                <span className="text-xs text-[#f0f8ff]/60">
                    {formattedDate}
                </span>

                <span
                    className={`rounded-full border px-2 py-1 text-xs ${
                        statusStyles[entry.status] || statusStyles.Planned
                    }`}
                >
                    {entry.status}
                </span>

                <span className="rounded-full border border-[#f0f8ff]/20 px-2 py-1 text-xs text-[#f0f8ff]/70">
                    {entry.category}
                </span>
            </div>

            {/* Summary */}
            <h3 className="text-lg sm:text-xl font-semibold text-[#f0f8ff]">
                {entry.title}
            </h3>

            <p className="mt-2 text-sm sm:text-base leading-6 text-[#f0f8ff]/80">
                {entry.summary}
            </p>

            {/* Details */}
            <details className="group mt-4">
                <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium text-[#f0f8ff] hover:text-white transition">
                    View development details
                    <span className="transition-transform group-open:rotate-180">
                        ↓
                    </span>
                </summary>

                <div className="mt-6 space-y-7">

                    {/* Objectives */}
                    {entry.objectives?.length > 0 && (
                        <section>
                            <h4 className="mb-3 text-sm font-semibold text-[#f0f8ff]">
                                Objectives
                            </h4>

                            <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#f0f8ff]/75">
                                {entry.objectives.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* Technologies */}
                    {entry.technologies?.length > 0 && (
                        <section>
                            <h4 className="mb-3 text-sm font-semibold text-[#f0f8ff]">
                                Technologies
                            </h4>

                            <div className="flex flex-wrap gap-2">
                                {entry.technologies.map(tech => (
                                    <span
                                        key={tech}
                                        className="rounded-md border border-[#f0f8ff]/20 px-3 py-1 text-xs text-[#f0f8ff]/80"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Implementation */}
                    {entry.implementation?.length > 0 && (
                        <section>
                            <h4 className="mb-3 text-sm font-semibold text-[#f0f8ff]">
                                Implementation
                            </h4>

                            <div className="space-y-4">
                                {entry.implementation.map((item, index) => (
                                    <div key={index}>
                                        <h5 className="text-sm font-medium text-[#f0f8ff]">
                                            {item.title}
                                        </h5>

                                        <p className="mt-1 text-sm leading-6 text-[#f0f8ff]/75">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Challenges */}
                    {entry.challenges?.length > 0 && (
                        <section>
                            <h4 className="mb-3 text-sm font-semibold text-[#f0f8ff]">
                                Challenges & Solutions
                            </h4>

                            <div className="space-y-4">
                                {entry.challenges.map((item, index) => (
                                    <div
                                        key={index}
                                        className="rounded-lg border border-[#f0f8ff]/20 p-4"
                                    >
                                        <p className="text-sm font-medium text-[#f0f8ff]">
                                            Challenge
                                        </p>

                                        <p className="mt-1 text-sm leading-6 text-[#f0f8ff]/75">
                                            {item.problem}
                                        </p>

                                        <p className="mt-3 text-sm font-medium text-[#f0f8ff]">
                                            Solution
                                        </p>

                                        <p className="mt-1 text-sm leading-6 text-[#f0f8ff]/75">
                                            {item.solution}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Testing */}
                    {testResults.length > 0 && (
                        <section>
                            <h4 className="mb-3 text-sm font-semibold text-[#f0f8ff]">
                                Testing & Results
                            </h4>

                            <div className="mb-4 grid grid-cols-3 gap-3">
                                {[
                                    ["Total", testResults.length],
                                    ["Passed", passed],
                                    ["Failed", failed],
                                ].map(([label, value]) => (
                                    <div
                                        key={label}
                                        className="rounded-lg border border-[#f0f8ff]/20 p-3"
                                    >
                                        <p className="text-xs text-[#f0f8ff]/60">
                                            {label}
                                        </p>

                                        <p className="mt-1 text-lg font-semibold text-[#f0f8ff]">
                                            {value}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-3">
                                {testResults.map((test, index) => (
                                    <div key={index} className="flex gap-3 text-sm">
                                        <span
                                            className={`font-medium ${
                                                resultStyles[test.status] || "text-[#f0f8ff]/60"
                                            }`}
                                        >
                                            {test.status}
                                        </span>

                                        <div>
                                            <p className="font-medium text-[#f0f8ff]">
                                                {test.name}
                                            </p>

                                            <p className="mt-1 leading-6 text-[#f0f8ff]/60">
                                                {test.details}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Errors */}
                    {entry.errors?.length > 0 && (
                        <section>
                            <h4 className="mb-3 text-sm font-semibold text-[#f0f8ff]">
                                Errors & Resolutions
                            </h4>

                            <div className="space-y-3">
                                {entry.errors.map((error, index) => (
                                    <div
                                        key={index}
                                        className="rounded-lg border border-[#f0f8ff]/20 p-4"
                                    >
                                        <div className="flex flex-wrap justify-between gap-2">
                                            <p className="text-sm font-semibold text-[#f0f8ff]">
                                                {error.title}
                                            </p>

                                            <span className="text-xs text-[#f0f8ff]/50">
                                                {error.status}
                                            </span>
                                        </div>

                                        <p className="mt-2 text-sm leading-6 text-[#f0f8ff]/75">
                                            {error.description}
                                        </p>

                                        <p className="mt-3 text-sm text-[#f0f8ff]/80">
                                            <strong className="text-[#f0f8ff]">
                                                Resolution:
                                            </strong>{" "}
                                            {error.resolution}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Results */}
                    {entry.results?.length > 0 && (
                        <section>
                            <h4 className="mb-3 text-sm font-semibold text-[#f0f8ff]">
                                Accomplishments
                            </h4>

                            <ul className="space-y-2 text-sm leading-6 text-[#f0f8ff]/75">
                                {entry.results.map((item, index) => (
                                    <li key={index} className="flex gap-2">
                                        <span className="text-green-300">✓</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* Learnings */}
                    {entry.learnings?.length > 0 && (
                        <section>
                            <h4 className="mb-3 text-sm font-semibold text-[#f0f8ff]">
                                Key Takeaways
                            </h4>

                            <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#f0f8ff]/75">
                                {entry.learnings.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* Next Steps */}
                    {entry.nextSteps?.length > 0 && (
                        <section>
                            <h4 className="mb-3 text-sm font-semibold text-[#f0f8ff]">
                                Next Steps
                            </h4>

                            <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#f0f8ff]/75">
                                {entry.nextSteps.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                </div>
            </details>
        </article>
    )
}
