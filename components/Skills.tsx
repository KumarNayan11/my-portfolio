interface SkillCategory {
    category: string
    skills: string[]
}

export default function Skills() {
    const skillCategories: SkillCategory[] = [
        {
            category: 'Languages',
            skills: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'SQL'],
        },
        {
            category: 'Systems',
            skills: ['Linux', 'Docker', 'Git', 'AWS', 'Networking', 'Bash'],
        },
        {
            category: 'Tools & Frameworks',
            skills: ['React', 'Next.js', 'Node.js', 'Django', 'Tailwind CSS', 'MongoDB'],
        },
    ]

    return (
        <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20">
            <div className="max-w-4xl w-full">
                {/* Section header */}
                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-terminal-accent mb-2">
                        <span className="text-terminal-green">$</span> cat skills.json
                    </h2>
                    <div className="h-0.5 w-20 bg-terminal-accent"></div>
                </div>

                {/* Skills display */}
                <div className="space-y-8">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="terminal-border p-6 bg-terminal-surface/50 backdrop-blur-sm">
                            {/* Category name in terminal style */}
                            <div className="mb-4">
                                <span className="text-terminal-green">&quot;{category.category}&quot;</span>
                                <span className="text-terminal-muted">: [</span>
                            </div>

                            {/* Skills as terminal-style array */}
                            <div className="pl-6 space-y-2">
                                {category.skills.map((skill, skillIndex) => (
                                    <div key={skillIndex} className="text-terminal-text">
                                        <span className="text-terminal-muted">  &quot;</span>
                                        <span className="text-terminal-accent hover:text-terminal-green transition-colors cursor-default">
                                            {skill}
                                        </span>
                                        <span className="text-terminal-muted">&quot;{skillIndex < category.skills.length - 1 ? ',' : ''}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Close bracket */}
                            <div className="mt-2 text-terminal-muted">
                                ]
                                {index < skillCategories.length - 1 ? ',' : ''}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Terminal output style note */}
                <div className="mt-6 text-terminal-muted text-sm">
                    <span className="text-terminal-green">→</span> Continuously learning and expanding my skillset
                </div>
            </div>
        </section>
    )
}
