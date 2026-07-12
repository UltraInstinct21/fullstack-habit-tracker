import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

const LandingPage = () => {
    const navigate = useNavigate()

    return (
        <div className="min-h-screen flex flex-col">
            {/* Navbar */}
            <nav className="border-b border-border sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
                <div className="flex items-center justify-between px-6 md:px-10 py-4 max-w-7xl mx-auto w-full">
                    <h1 className="text-xl font-bold tracking-tight">Momentum</h1>
                    <Button onClick={() => navigate("/login")}>
                        Get Started
                    </Button>
                </div>
            </nav>

            {/* Hero */}
            <section className="flex-1 flex flex-col items-center justify-center text-center px-6 gap-8 max-w-3xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
                    Build habits that
                    <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                        actually stick
                    </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
                    A distraction-free habit tracker designed for consistency and long-term change.
                </p>
                <Button size="lg" className="text-lg px-8 py-6 h-auto" onClick={() => navigate("/login")}>
                    Start your journey
                </Button>
            </section>

            {/* Features */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 md:px-10 pb-16 max-w-5xl mx-auto w-full">
                <div className="rounded-xl border border-border p-6 text-center">
                    <p className="text-3xl font-bold mb-2">100%</p>
                    <p className="text-sm text-muted-foreground">Free to use</p>
                </div>
                <div className="rounded-xl border border-border p-6 text-center">
                    <p className="text-3xl font-bold mb-2">365</p>
                    <p className="text-sm text-muted-foreground">Days to build a habit</p>
                </div>
                <div className="rounded-xl border border-border p-6 text-center">
                    <p className="text-3xl font-bold mb-2">∞</p>
                    <p className="text-sm text-muted-foreground">No limits, just progress</p>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
                <p>Momentum track what matters.</p>
            </footer>
        </div>
    )
}

export default LandingPage
