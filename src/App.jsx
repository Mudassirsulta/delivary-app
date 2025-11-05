import './App.css'
import Card from './componenet/card'
import Header from './componenet/header'
import Banner from './componenet/Banner'
import { bannerText1, bannerText2, bannerText3, bannerText4, card1, card2, card3 } from './componenet/bannertext.js'
import Footer from './componenet/Footer.jsx'
import ContactSection from './componenet/contact.jsx'

function App() {
  return (
    // give top padding so fixed header doesn't overlap content
    <div className="pt-24 bg-gray-50 min-h-screen">
      <Header />

      {/* main centered container for consistent horizontal gap */}
      <main className="max-w-6xl mx-auto px-4 md:px-6">

        {/* each section has consistent vertical spacing */}
        <section  id="home" className="py-14 md:py-20">
          <Banner data={bannerText1} />
        </section>

        <section id="about" className="py-14 md:py-20">
          <Banner isrotate data={bannerText2} />
        </section>

        <section className="py-14 md:py-20">
          <Banner data={bannerText3} />
        </section>

        <section id="services"  className="py-10 md:py-16 flex justify-center">
          <h1 className="text-3xl font-bold">Some Services We Offer</h1>
        </section>

        <section  id="services" className="py-8 md:py-12">
          <div className="flex flex-wrap justify-center gap-6 px-2">
            <Card data={card1} />
            <Card data={card2} />
            <Card data={card3} />
          </div>
        </section>

        <section className="py-14 md:py-20">
          <Banner isrotate data={bannerText4} />
        </section>

        <section id="contact" className="py-14 md:py-20">
          <ContactSection />
        </section>

        <section className="pt-10">
          <Footer />
        </section>

      </main>
    </div>
  )
}

export default App
