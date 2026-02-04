export default function About() {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center px-6 py-20">
            <div className="max-w-4xl w-full">
                {/* Section header */}
                <div className="mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-terminal-accent mb-2">
                        <span className="text-terminal-green">$</span> whoami
                    </h2>
                    <div className="h-0.5 w-20 bg-terminal-accent"></div>
                </div>

                {/* About content */}
                <div className="terminal-border p-8 bg-terminal-surface/50 backdrop-blur-sm hover:shadow-lg hover:shadow-terminal-glow/20 transition-all duration-300">
                    <p className="text-terminal-text text-lg leading-relaxed">
                        I&apos;m a passionate <strong className="text-terminal-accent">Information Technology Student</strong> at Madhav Institute of Technology and Science, Gwalior, currently in my 2nd year. I have a keen interest in <strong className="text-terminal-green">Web Development</strong> and <strong className="text-terminal-green">Cybersecurity</strong>, constantly exploring the intersection of building secure, scalable web applications.
                    </p>
                    <p className="text-terminal-muted mt-4 text-sm">
                        → Focused on learning modern web technologies, cloud infrastructure, and security best practices
                    </p>
                </div>
            </div>
        </section>
    )
}
