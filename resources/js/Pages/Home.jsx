import ContactBand from "@/Components/Site/ContactBand";
import Ecommerce from "@/Components/Site/Ecommerce";
import HeroCarousel from "@/Components/Site/HeroCarousel";
import Layout from "@/Components/Site/Layout";
import Process from "@/Components/Site/Process";
import ProductPanels from "@/Components/Site/ProductPanels";
import ServiceTiles from "@/Components/Site/ServiceTiles";
import { home } from "@/data/home";

export default function Home() {
    return (
        <Layout>
            <HeroCarousel />
            <ServiceTiles />
            <Process />
            <ProductPanels />
            <Ecommerce />
            <ContactBand topic="project" title={home.contact.title} text={home.contact.text} />
        </Layout>
    );
}
