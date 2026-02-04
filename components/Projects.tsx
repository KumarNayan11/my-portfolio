interface Project {
    name: string
    description: string
    techStack: string[]
    github?: string
    live?: string
}

export default function Projects() {
    const projects: Project[] = [
        {
            name: 'Portfolio Website',
            description: 'Minimal hacker-themed portfolio built with Next.js and Tailwind CSS',
            techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
            github: 'https://github.com/KumarNayan11',
            live: 'https://nayanjain.in',
        },
        {
            name: 'RaktSetu App',
            description: 'A blood donation platform that connects donors with those in need, ensuring timely access to life-saving blood.',
            techStack: ['React', 'Node.js', 'MongoDB'],
            github: 'https://github.com/KumarNayan11/RaktSetu',
            live: 'https://rakt-setu-kappa.vercel.app/',
        },
        {
            name: 'campus facility booking system- upcoming',
            description: 'A comprehensive system for managing and booking campus facilities, streamlining access for students and staff.',
            techStack: ['Python', 'Django', 'PostgreSQL'],
            github: 'https://github.com/KumarNayan11',
        },
    ]

    return (
        <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
            <div className="max-w-6xl w-full">
                {/* Section header */}
                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-terminal-accent mb-2">
                        <span className="text-terminal-green">$</span> ls -la ./projects
                    </h2>
                    <div className="h-0.5 w-20 bg-terminal-accent"></div>
                </div>

                {/* Projects grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="terminal-border p-6 bg-terminal-surface/50 backdrop-blur-sm hover:shadow-lg hover:shadow-terminal-glow/20 transition-all duration-300 group"
                        >
                            {/* Project name */}
                            <h3 className="text-xl font-bold text-terminal-text mb-3 group-hover:text-terminal-accent transition-colors">
                                {project.name}
                            </h3>

                            {/* Description */}
                            <p className="text-terminal-muted text-sm mb-4 leading-relaxed">
                                {project.description}
                            </p>

                            {/* Tech stack */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.techStack.map((tech, techIndex) => (
                                    <span
                                        key={techIndex}
                                        className="text-xs px-2 py-1 bg-terminal-border text-terminal-accent border border-terminal-border hover:border-terminal-accent transition-colors"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Links */}
                            <div className="flex gap-4 text-sm">
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-terminal-green hover:text-terminal-accent transition-colors flex items-center gap-1"
                                    >
                                        <span>→</span> GitHub
                                    </a>
                                )}
                                {project.live && (
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-terminal-green hover:text-terminal-accent transition-colors flex items-center gap-1"
                                    >
                                        <span>→</span> Live
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <p className="text-terminal-muted text-sm mt-8 text-center">
                    → More projects coming soon. Check my <a href="https://github.com/KumarNayan11" target="_blank" rel="noopener noreferrer" className="text-terminal-accent hover:underline">GitHub</a> for updates.
                </p>
            </div>
        </section>
    )
}
