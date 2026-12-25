// 4. Create React Inertia Pages (resources/js/Pages/Home.jsx)
// ------------------------------------------------------------
import { Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar.jsx";
import Hero from "../Components/Hero.jsx";
import Services from "../Components/About.jsx";
import Footer from "../Components/Footer";

export default function Home() {
    return (
        <>
            <Head title="IT Solutions & Services" />
            <Navbar />
            <Hero />
            <Services />
            <Footer />
        </>
    );
}
