import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/sections/Hero";
import BookingForm from "./components/sections/BookingForm";
import Services from "./components/sections/Services";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import MeetDentists from "./components/sections/MeetDentists";
import Testimonials from "./components/sections/Testimonials";
import BeforeAfter from "./components/sections/BeforeAfter";
import FAQ from "./components/sections/FAQ";
import CTA from "./components/sections/CTA";


export default function App() {

  return (

    <>

      <Navbar />


      <main>


        {/* Hero */}

        <section id="home">
          <Hero />
        </section>



        {/* Booking */}

        <section id="booking">
          <BookingForm />
        </section>



        {/* Services */}

        <Services />



        {/* Why Choose Us */}

        <WhyChooseUs />



        {/* Doctors */}

        <section id="doctors">
          <MeetDentists />
        </section>



        {/* Testimonials */}

        <Testimonials />



        {/* Before After */}

        <BeforeAfter />



        {/* FAQ */}

        <FAQ />



        {/* Final CTA */}

        <CTA />


      </main>



      <Footer />


    </>

  );

}