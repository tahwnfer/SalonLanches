import About from "@/src/component/about/about"
import FeaturedMenu from "@/src/component/catalog/FeaturedMenu";
import ContactSection from "@/src/component/contact/contactSection";
import Footer from "@/src/component/footer/footer";


export default function Home() {
  return (
    <div>
      <About />
      <FeaturedMenu />
      <ContactSection />
      <Footer />
    </div>);
}
