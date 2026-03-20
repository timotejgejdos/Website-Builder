import { Link } from "react-router-dom"
import Footer from "../components/Footer"
import Header from "../components/Header"

function Home() {
    return (
        <>
            <div className="page">
                <Header />
                <main>
                    <section>
                        <h2 className="section-title">Website Builder</h2>
                        <p className="section-subtitle">Build yourself a webstite using this simple tool.</p>
                        <p className="section-subtitle">For free!</p>
                    </section>
                    <section>
                        <h2 className="section-title">Start now</h2>
                        <p className="section-subtitle">You can start building right away!</p>
                        <p className="section-subtitle">Click below to get started!</p>
                        <Link className="cta-btn" to='/get-started'>Get started</Link>
                    </section>
                </main>
                <Footer />
            </div>
        </>
    )
}

export default Home