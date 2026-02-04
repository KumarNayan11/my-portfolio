'use client'

export default function Hero() {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        element?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className="min-h-screen flex items-center justify-center px-6 relative">
            <div className="max-w-4xl w-full animate-fade-in">
                {/* Terminal prompt style */}
                <div className="mb-4 text-terminal-muted text-sm">
                    <span className="text-terminal-green">guest@nayanjain.in</span>
                    <span>:</span>
                    <span className="text-terminal-accent">~</span>
                    <span>$ cat intro.txt</span>
                </div>

                {/* Name */}
                <h1 className="text-5xl md:text-7xl font-bold mb-6 text-terminal-text glow-text">
                    Nayan Jain
                </h1>

                {/* Animated tagline with cursor */}
                <div className="text-xl md:text-2xl text-terminal-muted mb-12 font-medium">
                    <span>Information Technology Student | Web Developer | Cloud &amp; Networking | Cybersecurity Enthusiast</span>
                    <span className="inline-block w-2 h-6 bg-terminal-accent ml-1 animate-cursor-blink"></span>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                    <button
                        onClick={() => scrollToSection('projects')}
                        className="px-8 py-3 bg-transparent border-2 border-terminal-accent text-terminal-accent hover:bg-terminal-accent hover:text-terminal-bg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-terminal-glow/50"
                    >
                        [ View Projects ]
                    </button>
                    <button
                        onClick={() => scrollToSection('contact')}
                        className="px-8 py-3 bg-transparent border-2 border-terminal-green text-terminal-green hover:bg-terminal-green hover:text-terminal-bg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-terminal-green/50"
                    >
                        [ Contact ]
                    </button>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-terminal-muted rounded-full flex items-start justify-center p-2">
                        <div className="w-1 h-2 bg-terminal-muted rounded-full"></div>
                    </div>
                </div>
            </div>
        </section>
    )
}
