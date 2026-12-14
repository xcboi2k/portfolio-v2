import React, { useMemo, useState } from 'react'
import Head from 'next/head'
import Layout from '@/components/Layout'
import PageTitle from '@/components/PageTitle'
import SectionTitle from '@/components/SectionTitle'
import DiaryEntry from '@/components/diary/DiaryEntry'
import diaryData from '@/data/development-diary.json'

const DevelopmentDiary = () => {
    const [selectedProject, setSelectedProject] = useState('all')

    const projects = diaryData.projects || []

    const totalEntries = projects.reduce(
        (total, project) => total + (project.entries?.length || 0),
        0
    )

    const documentedProjects = projects.filter(
        project => project.entries?.length > 0
    ).length

    const filteredProjects = useMemo(() => {
        if (selectedProject === 'all') return projects

        return projects.filter(project => project.id === selectedProject)
    }, [selectedProject, projects])

    return (
        <>
            <Head>
                <title>AG Portfolio | Development Diary</title>
            </Head>

            <main className="w-full flex flex-col items-center justify-center">
                <Layout className="pt-6">
                    <PageTitle title="Development Diary" />

                    <div className="mt-5">
                        {/* Introduction */}
                        <div className="max-w-3xl mx-auto text-center mb-8">
                            <p className="text-[#f0f8ff] text-sm sm:text-base mb-4">
                                This development diary documents my journey
                                building and maintaining web and mobile
                                applications. It highlights the implementation
                                process, technical challenges, solutions, and
                                improvements made throughout each project.
                            </p>

                            <p className="text-[#f0f8ff] text-sm sm:text-base">
                                Each entry provides insight into the decisions,
                                testing, and lessons learned during development.
                            </p>
                        </div>

                        {/* Development Statistics */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-center">
                            <div className="border border-[#f0f8ff]/20 rounded-lg p-4">
                                <h3 className="text-2xl font-bold text-[#f0f8ff]">
                                    {projects.length}
                                </h3>
                                <p className="text-[#f0f8ff]/70 text-sm">
                                    Total Projects
                                </p>
                            </div>

                            <div className="border border-[#f0f8ff]/20 rounded-lg p-4">
                                <h3 className="text-2xl font-bold text-[#f0f8ff]">
                                    {documentedProjects}
                                </h3>
                                <p className="text-[#f0f8ff]/70 text-sm">
                                    Documented Projects
                                </p>
                            </div>

                            <div className="border border-[#f0f8ff]/20 rounded-lg p-4">
                                <h3 className="text-2xl font-bold text-[#f0f8ff]">
                                    {totalEntries}
                                </h3>
                                <p className="text-[#f0f8ff]/70 text-sm">
                                    Development Entries
                                </p>
                            </div>
                        </div>

                        {/* Project Filter */}
                        <div className="mb-8">
                            <SectionTitle title="Projects" />

                            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mt-4">
                                <button
                                    onClick={() => setSelectedProject('all')}
                                    className={`px-4 py-2 rounded-full text-sm transition ${
                                        selectedProject === 'all'
                                            ? 'bg-[#f0f8ff] text-[#1b1b1b]'
                                            : 'border border-[#f0f8ff]/30 text-[#f0f8ff] hover:bg-[#f0f8ff]/10'
                                    }`}
                                >
                                    All Projects
                                </button>

                                {projects.map(project => (
                                    <button
                                        key={project.id}
                                        onClick={() => setSelectedProject(project.id)}
                                        className={`px-4 py-2 rounded-full text-sm transition ${
                                            selectedProject === project.id
                                                ? 'bg-[#f0f8ff] text-[#1b1b1b]'
                                                : 'border border-[#f0f8ff]/30 text-[#f0f8ff] hover:bg-[#f0f8ff]/10'
                                        }`}
                                    >
                                        {project.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Development Entries */}
                        <div className="mb-6">
                            <SectionTitle title="Development History" />

                            <div className="mt-4 space-y-6">
                                {filteredProjects.map(project => (
                                    <div key={project.id}>
                                        <div className="mb-4">
                                            <h3 className="text-[#f0f8ff] text-lg sm:text-xl font-semibold">
                                                {project.name}
                                            </h3>

                                            <p className="text-[#f0f8ff]/70 text-sm mt-1">
                                                {project.description}
                                            </p>

                                            {project.technologies?.length > 0 && (
                                                <div className="flex flex-wrap gap-2 mt-3">
                                                    {project.technologies.map(
                                                        (technology, index) => (
                                                            <span
                                                                key={index}
                                                                className="text-xs text-[#f0f8ff]/80 border border-[#f0f8ff]/20 rounded-full px-3 py-1"
                                                            >
                                                                {technology}
                                                            </span>
                                                        )
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        {project.entries?.length > 0 ? (
                                            <div className="space-y-4">
                                                {project.entries.map(entry => (
                                                    <DiaryEntry
                                                        key={entry.id}
                                                        entry={entry}
                                                    />
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-[#f0f8ff]/50 text-sm">
                                                No development entries yet.
                                            </p>
                                        )}
                                    </div>
                                ))}

                                {filteredProjects.length === 0 && (
                                    <p className="text-[#f0f8ff]/70 text-sm text-center">
                                        No projects found.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </Layout>
            </main>
        </>
    )
}

export default DevelopmentDiary