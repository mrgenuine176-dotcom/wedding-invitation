import { useEffect, useState } from "react";
import AOS from "aos";

import "aos/dist/aos.css";
import "./App.css";

import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Couple from "./components/Couple";
import Countdown from "./components/Countdown";
import WeddingDetails from "./components/WeddingDetails";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import Story from "./components/Story";
import RSVP from "./components/RSVP";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";
import Petals from "./components/Petals";
import AddToCalendar from "./components/AddToCalendar";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });

    const loaderTimer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(loaderTimer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Petals />
      <Navbar />
      <Hero />
      <Couple />
      <Countdown />
      <WeddingDetails />
      <AddToCalendar />
      <Timeline />
      <Gallery />
      <Story />
      <RSVP />
      <Footer />
      <MusicPlayer />
    </>
  );
}

export default App;