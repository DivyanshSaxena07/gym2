import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

function GallerySlider() {
  const images = [
    "/images/gy2.jpg",

    "/images/gym2.jpg",
    "/images/spgym.jpg",
    "/images/spgym2.jpg",
    "/images/gy.jpg",
    "/images/gym1.jpg",
    "/images/gym2.jpg",
  ];

  const [startIndex, setStartIndex] = useState(0);

  const nextSlide = () => {
    if (startIndex < images.length - 1) {
      setStartIndex(startIndex + 1);
    }
  };

  const prevSlide = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

 

  return (
    <div className="relative overflow-hidden">
      {/* Slider Track */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{
          transform: `translateX(-${startIndex * 100}%)`,
        }}
      >
        {images.map((img, i) => (
          <div key={i} className="w-full md:w-1/3 flex-shrink-0 px-4">
            <div className="overflow-hidden rounded-2xl border border-yellow-500/30 shadow-[0_0_30px_rgba(255,165,0,0.25)] hover:shadow-[0_0_50px_rgba(255,165,0,0.5)] transition duration-300">
              <img
                src={img}
                alt="gym"
                className="w-full h-72 object-cover hover:scale-110 transition duration-500"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:-left-6 top-1/2 -translate-y-1/2 bg-black border border-yellow-500/40 p-3 rounded-full hover:bg-yellow-500 hover:text-black transition z-10"
      >
        <ChevronLeft />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-2 md:-right-6 top-1/2 -translate-y-1/2 bg-black border border-yellow-500/40 p-3 rounded-full hover:bg-yellow-500 hover:text-black transition z-10"
      >
        <ChevronRight />
      </button>
    </div>
  );
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

   const handleWhatsAppSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    const phoneNumber = "916386266256"; // without + sign

    const text = `${message},%0A%0AName: ${name}%0AEmail: ${email}%0A`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${text}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="bg-black text-white font-sans scroll-smooth overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-md border-b border-yellow-500/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2">
          {/* <h1 className="text-2xl font-extrabold tracking-wider bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            FITNESS LORD GYM
          </h1> */}

          <div className="flex items-center space-x-3">
            <img
              src="/images/logo2.png"
              alt="Fitness Lord Gym Logo"
              className="h-18 w-18 object-contain"
            />
            <h1 className="text-xl md:text-2xl font-extrabold tracking-wider bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              PACIFY FITNESS GYM
            </h1>
          </div>
          <div className="space-x-8 hidden md:flex font-medium">
            <a href="#home" className="hover:text-yellow-400 transition">
              Home
            </a>
            <a href="#programs" className="hover:text-yellow-400 transition">
              Programs
            </a>
            <a href="#why" className="hover:text-yellow-400 transition">
              Why Choose Us
            </a>
            <a href="#plans" className="hover:text-yellow-400 transition">
              Membership
            </a>
            <a
              href="#testimonials"
              className="hover:text-yellow-400 transition"
            >
              Testimonials
            </a>
            <a href="#contact" className="hover:text-yellow-400 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="h-screen flex items-center justify-center text-center relative bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)), url('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Power Your{" "}
            <span className="text-yellow-400 drop-shadow-[0_0_20px_rgba(255,255,0,0.7)]">
              Peace
            </span>{" "}
            with pacify
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Strength. Discipline. Transformation.
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-full hover:scale-110 transition duration-300 shadow-lg shadow-yellow-500/40">
            Join Now
          </button>
        </motion.div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="py-24 px-6 max-w-7xl mx-auto">
        {/* <h3 className="text-4xl font-bold text-center text-yellow-400 mb-16">
          Our Programs
        </h3> */}

        <h3 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
          Our Programs
        </h3>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Strength Training",
              img: "https://images.unsplash.com/photo-1517964603305-11c0f6f66012?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Fat Loss",
              img: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=800&q=80",
            },
            {
              title: "Personal Training",
              img: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=800&q=80",
            },
          ].map((program, i) => (
            <div
              key={i}
              className="bg-black border border-yellow-500/40 rounded-2xl overflow-hidden shadow-[0_0_25px_rgba(255,165,0,0.25)] hover:scale-105 hover:shadow-[0_0_45px_rgba(255,165,0,0.5)] transition duration-300"
            >
              <img
                src={program.img}
                alt={program.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2">{program.title}</h4>
                <p className="text-gray-400 text-sm">
                  Structured plans designed to push your limits and deliver real
                  transformation.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TRANSFORMATIONS */}
      {/* TRANSFORMATIONS */}
      <section id="transformations" className="py-24 px-6 bg-black">
        <h3 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
          Real Transformations
        </h3>

        {/* Mobile Slider */}
        <div className="md:hidden max-w-sm mx-auto">
          <Swiper
            modules={[Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
          >
            {[
              {
                name: "Anjali Sharma",
                image: "/images/t1.png",
                time: "20 Days. Visible Change.",
              },
              {
                name: "Rohit Verma",
                image: "/images/t2.png",
                time: "8 Weeks Transformation",
              },
              {
                name: "Neha Singh",
                image: "/images/t3.png",
                time: "10 Weeks Transformation",
              },
              {
                name: "Neha Singh",
                image: "/images/t4.png",
                time: "1 Month. Visible Change.",
              },
              {
                name: "Neha Singh",
                image: "/images/t5.png",
                time: "6 Weeks Transformation",
              },
            ].map((client, i) => (
              <SwiperSlide key={i}>
                <div className="bg-black border border-yellow-500/40 rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={client.image}
                    alt={client.name}
                    className="w-full h-[400px] object-cover"
                  />
                  <div className="p-6 text-center">
                    <h4 className="text-xl font-bold text-yellow-400">
                      {client.name}
                    </h4>
                    <p className="text-gray-400 text-sm mt-2">{client.time}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {[
            {
              name: "Anjali Sharma",
              image: "/images/t1.png",
              time: "20 Days. Visible Change.",
              coach: "Virat Singh Kushwaha",
            },
            {
              name: "Rohit Verma",
              image: "/images/t2.png",
              time: "8 Weeks Transformation",
              coach: "Lucky Pal",
            },
            {
              name: "Neha Singh",
              image: "/images/t3.png",
              time: "10 Weeks Transformation",
              coach: "Naagar Bhatia",
            },
            {
              name: "Neha Singh",
              image: "/images/t4.png",
              time: "1 Month. Visible Change.",
              coach: "Virat Singh Kushwaha",
            },
            {
              name: "Neha Singh",
              image: "/images/t5.png",
              time: "6 Weeks Transformation",
              coach: "Naagar Bhatia",
            },
          ].map((client, i) => (
            <div
              key={i}
              className="bg-black border border-yellow-500/40 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(255,165,0,0.25)] hover:shadow-[0_0_60px_rgba(255,165,0,0.5)] transition duration-300"
            >
              <img
                src={client.image}
                alt={client.name}
                className="w-full h-[400px] object-cover"
              />
              <div className="p-6 text-center">
                <h4 className="text-xl font-bold">
                  <span className="text-yellow-400">Coach - </span>
                  <span className="text-white">{client.coach}</span>
                </h4>
                <p className="text-gray-400 text-sm mt-2">{client.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section
        id="why"
        className="py-20 md:py-24 px-5 md:px-6 max-w-7xl mx-auto"
      >
        {/* <h3 className="text-4xl font-bold text-center text-yellow-400 mb-16">
          Why Choose Us
        </h3> */}

        <h3 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
          Why Choose Us
        </h3>

        {[
          {
            title: "Premium Equipment",
            desc: "We invest in international standard strength and conditioning machines engineered for performance, safety, and durability. From plate-loaded systems to advanced resistance technology, every station is designed to help you train efficiently, progressively overload with confidence, and achieve measurable results without compromise.",
            img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80",
          },
          {
            title: "Certified Trainers",
            desc: "Our certified fitness professionals bring experience, technical knowledge, and structured coaching into every session. Whether your goal is fat loss, muscle gain, or athletic performance, they provide personalized guidance, form correction, progress tracking, and accountability to ensure your transformation is both safe and sustainable.",
            img: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=1000&q=80",
          },
          {
            title: "Spacious & Hygienic Environment",
            desc: "A clean and motivating atmosphere changes everything. Our gym is regularly sanitized, well-ventilated, and thoughtfully designed to prevent overcrowding. You get enough personal space to focus on intensity while enjoying a professional environment that feels energetic yet comfortable.",
            img: "/images/spgym.jpg",
          },
          {
            title: "Advanced Cardio & Functional Zone",
            desc: "Boost endurance and burn calories with our modern cardio section featuring high-performance treadmills, cross trainers, and cycling stations. Our functional training zone supports HIIT, mobility work, and athletic conditioning so your workouts stay dynamic and result-driven.",
            img: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1000&q=80",
          },
          {
            title: "Strong & Supportive Community",
            desc: "Progress accelerates when you train around driven individuals. Our community thrives on discipline, encouragement, and shared growth. Whether you’re a beginner or advanced lifter, you’ll feel supported, motivated, and challenged in an atmosphere built around transformation.",
            img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80",
          },
        ].map((item, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            } gap-10 md:gap-16 items-center mb-16 md:mb-24`}
          >
            <img
              src={item.img}
              alt={item.title}
              className="rounded-2xl w-full md:w-1/2 h-64 md:h-[400px] object-cover shadow-[0_0_40px_rgba(255,165,0,0.25)]"
            />

            <div className="text-center md:text-left md:w-1/2">
              <h4 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-yellow-400">
                {item.title}
              </h4>
              <p className="text-gray-400 text-lg leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* GLIMPSE OF OUR GYM */}
      <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto">
        {/* <h3 className="text-4xl font-bold text-center text-yellow-400 mb-16">
          A Glimpse of Our Gym
        </h3> */}
        <h3 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          A Glimpse of Our Gym
        </h3>

        <GallerySlider />
      </section>

      {/* MEMBERSHIP */}
      <section id="plans" className="py-24 px-6 bg-black">
        {/* <h3 className="text-4xl font-bold text-center text-yellow-400 mb-16">
          Membership Plans
        </h3> */}
        <h3 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
          Membership Plans
        </h3>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {/* BASIC */}
          <div className="bg-black border border-yellow-500/40 p-8 rounded-2xl text-center shadow-[0_0_35px_rgba(255,165,0,0.25)] hover:shadow-[0_0_60px_rgba(255,165,0,0.55)] transition duration-300">
            <h4 className="text-2xl font-bold mb-4 text-yellow-400">
              Basic Beast
            </h4>
            <p className="text-4xl font-extrabold text-white drop-shadow-[0_0_15px_rgba(255,200,0,0.8)] mb-6">
              ₹999<span className="text-lg text-gray-400">/month</span>
            </p>
            <ul className="text-gray-300 space-y-3 mb-8">
              <li>✔ Access to All Equipment</li>
              <li>✔ Locker Facility</li>
              <li>✔ Free Fitness Assessment</li>
              <li>✔ Cardio Zone Access</li>
            </ul>
            <button className="w-full py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-lg hover:scale-105 transition">
              Join Now
            </button>
          </div>

          {/* PRO (Highlighted) */}
          <div className="bg-black border-2 border-orange-500 p-8 rounded-2xl text-center shadow-[0_0_60px_rgba(255,140,0,0.6)] scale-105">
            <h4 className="text-2xl font-bold mb-4 text-orange-400">
              Pro Warrior
            </h4>
            <p className="text-4xl font-extrabold text-white drop-shadow-[0_0_20px_rgba(255,165,0,1)] mb-6">
              ₹1,999<span className="text-lg text-gray-400">/month</span>
            </p>
            <ul className="text-gray-300 space-y-3 mb-8">
              <li>✔ Everything in Basic</li>
              <li>✔ Personal Trainer (2 Sessions)</li>
              <li>✔ Diet Consultation</li>
              <li>✔ Steam Bath Access</li>
            </ul>
            <button className="w-full py-3 bg-gradient-to-r from-orange-500 to-yellow-400 text-black font-bold rounded-lg hover:scale-105 transition">
              Most Popular
            </button>
          </div>

          {/* ELITE */}
          <div className="bg-black border border-yellow-500/40 p-8 rounded-2xl text-center shadow-[0_0_35px_rgba(255,200,0,0.3)] hover:shadow-[0_0_60px_rgba(255,200,0,0.6)] transition duration-300">
            <h4 className="text-2xl font-bold mb-4 text-yellow-300">
              Elite Titan
            </h4>
            <p className="text-4xl font-extrabold text-white drop-shadow-[0_0_20px_rgba(255,215,0,0.9)] mb-6">
              ₹3,499<span className="text-lg text-gray-400">/month</span>
            </p>
            <ul className="text-gray-300 space-y-3 mb-8">
              <li>✔ Everything in Pro</li>
              <li>✔ Unlimited Personal Training</li>
              <li>✔ Customized Diet Plan</li>
              <li>✔ Priority Support</li>
            </ul>
            <button className="w-full py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-lg hover:scale-105 transition">
              Go Elite
            </button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 px-6 max-w-6xl mx-auto">
        {/* <h3 className="text-4xl font-bold text-center text-yellow-400 mb-16">
          What Members Say
        </h3> */}

        <h3 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
          What Members Say
        </h3>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              name: "Aman Sharma",
              img: "https://randomuser.me/api/portraits/men/32.jpg",
            },
            {
              name: "Priya Verma",
              img: "https://randomuser.me/api/portraits/women/44.jpg",
            },
            {
              name: "Rahul Singh",
              img: "https://randomuser.me/api/portraits/men/65.jpg",
            },
            {
              name: "Neha Kapoor",
              img: "https://randomuser.me/api/portraits/women/68.jpg",
            },
            {
              name: "Vikram Patel",
              img: "https://randomuser.me/api/portraits/men/22.jpg",
            },
            {
              name: "Simran Kaur",
              img: "https://randomuser.me/api/portraits/women/12.jpg",
            },
          ].map((member, i) => (
            <div
              key={i}
              className="bg-black border border-yellow-500/40 p-8 rounded-2xl shadow-[0_0_25px_rgba(255,200,0,0.25)] hover:shadow-[0_0_45px_rgba(255,200,0,0.5)] transition duration-300"
            >
              <div className="flex items-center mb-4 space-x-4">
                <img
                  src={member.img}
                  alt="profile"
                  className="w-14 h-14 rounded-full object-cover"
                />
                <h4 className="font-bold">{member.name}</h4>
              </div>
              <p className="text-gray-400">
                This gym completely transformed my fitness journey. The
                environment and trainers keep me motivated every single day.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* THE MAN BEHIND THE BRAND */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          The Man Behind The Brand
        </h3>

        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Image */}
          <div className="md:w-1/2">
            <div className="relative group">
              <img
                src="/images/oner.png"
                alt="Founder"
                className="rounded-2xl w-full h-full object-cover shadow-[0_0_50px_rgba(255,165,0,0.4)] transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </div>

          {/* Description */}
          <div className="md:w-1/2 text-center md:text-left">
            <h4 className="text-3xl font-bold text-yellow-400 mb-6">
              A Vision Built on Discipline & Power
            </h4>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              PACIFY FITNESS GYM was not built as just another training
              facility. It was created with a singular mission — to build
              stronger bodies and stronger mindsets. The vision was simple:
              create a space where discipline meets ambition, and transformation
              becomes inevitable.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Every machine selected, every trainer appointed, and every plan
              designed reflects a commitment to excellence. The foundation of
              this gym is rooted in consistency, relentless effort, and the
              belief that limits are meant to be broken.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed">
              This is more than a brand. It’s a movement built to inspire
              confidence, ignite strength, and empower individuals to become the
              strongest version of themselves — physically and mentally.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 bg-black">
        {/* <h3 className="text-4xl font-bold text-center text-yellow-400 mb-16">
          Contact Us
        </h3> */}
        <h3 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
          Contact Us
        </h3>
        <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
          <div className="space-y-6">
            <div className="bg-black border border-yellow-500/40 p-6 rounded-2xl shadow-[0_0_25px_rgba(255,165,0,0.35)]">
              <h4 className="text-yellow-400 font-bold mb-2">Address</h4>
              <p className="text-gray-300">
                Plot No. 9, Infront Of Lucky Electronics, near Sarojni Nursing
                Home, Damodar Nagar, Kanpur, Uttar Pradesh 208027
              </p>
            </div>
            <div className="bg-black border border-yellow-500/40 p-6 rounded-2xl shadow-[0_0_25px_rgba(255,200,0,0.35)] space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="text-yellow-400 drop-shadow-[0_0_10px_rgba(255,165,0,0.8)]" />
                <span className="text-gray-300 text-lg">+91 63862 66256</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="text-orange-400 drop-shadow-[0_0_10px_rgba(255,200,0,0.8)]" />
                <span className="text-gray-300 text-lg">
                  pacifyfitnessgym@gmail.com
                </span>
              </div>
            </div>
            <div className="bg-black border border-yellow-500/40 p-6 rounded-2xl shadow-[0_0_30px_rgba(255,165,0,0.4)] space-y-4">
              <div>
                <h4 className="text-yellow-400 font-bold mb-1">Instagram</h4>
                <a
                  href="https://www.instagram.com/pacifyfitnessgym/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:text-yellow-400 transition"
                >
                  @pacifyfitnessgym
                </a>
              </div>
              <div>
                <h4 className="text-yellow-400 font-bold mb-1">Location</h4>
                <a
                  href="https://maps.app.goo.gl/BzXUFB7Wf6xt8xb16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:text-yellow-400 transition"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="bg-black border border-yellow-500/40 p-8 rounded-2xl shadow-[0_0_40px_rgba(255,200,0,0.25)]">
            <form className="space-y-4" onSubmit={handleWhatsAppSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="w-full p-3 rounded-lg bg-black border border-yellow-500/30 text-white"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="w-full p-3 rounded-lg bg-black border border-yellow-500/30 text-white"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                className="w-full p-3 rounded-lg bg-black border border-yellow-500/30 text-white"
              ></textarea>
              <button className="w-full py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold rounded-lg">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
