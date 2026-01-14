"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Menu, Star, Users, MessageCircle, Phone } from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
}

function HeroSection({ title, subtitle }: HeroSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div ref={ref} className="relative h-[calc(100vh-80px)] overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080/795548/FFFFFF/png?text=Biriyani+Feast"
        alt="Hero background"
        fill
        className="object-cover absolute z-0"
      />
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex items-center justify-center h-full text-center">
        <motion.div
          className="text-white"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
        >
          <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight mb-4 bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent">
            {title}
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl mb-8">{subtitle}</p>
          <Link href="/menu" className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-300">
            Order Now
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

interface AboutUsProps {
  title: string;
  description: string;
}

function AboutUs({ title, description }: AboutUsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about-us" className="py-24 md:py-32 bg-gray-100">
      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-center">
        <motion.div
          className="overflow-hidden rounded-2xl shadow-lg"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          <Image
            src="https://placehold.co/600x400/D35400/FFFFFF/png?text=Authentic+Ingredients"
            alt="Authentic Ingredients"
            width={600}
            height={400}
            className="object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-4 text-gray-800">{title}</h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-700">{description}</p>
        </motion.div>
      </div>
    </section>
  );
}

interface MenuItemProps {
  name: string;
  description: string;
  imageUrl: string;
}

function MenuItem({ name, description, imageUrl }: MenuItemProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <Image
        src={imageUrl}
        alt={name}
        width={600}
        height={400}
        className="object-cover w-full h-48"
      />
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-gray-800">{name}</h3>
        <p className="text-gray-700">{description}</p>
      </div>
    </div>
  );
}

interface MenuHighlightsProps {
  menuItems: MenuItemProps[];
}

function MenuHighlights({ menuItems }: MenuHighlightsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="menu-highlights" className="py-24 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-8 text-center text-gray-800">Menu Highlights</h2>
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
        >
          {menuItems.map((item, index) => (
            <motion.div key={index} variants={item}>
              <MenuItem {...item} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

interface TestimonialProps {
  name: string;
  text: string;
  avatarUrl: string;
}

function Testimonial({ name, text, avatarUrl }: TestimonialProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center mb-4">
        <Image
          src={avatarUrl}
          alt={name}
          width={60}
          height={60}
          className="rounded-full mr-4"
        />
        <h4 className="text-lg font-semibold text-gray-800">{name}</h4>
      </div>
      <p className="text-gray-700">{text}</p>
    </div>
  );
}

interface TestimonialsProps {
  testimonials: TestimonialProps[];
}

function Testimonials({ testimonials }: TestimonialsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-orange-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-8 text-center text-gray-800">
          What Our Customers Say
        </h2>
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: "easeInOut", staggerChildren: 0.2 }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index}>
              <Testimonial {...testimonial} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function OrderNow() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="order-now" className="py-24 md:py-32 bg-red-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          ref={ref}
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-8 text-gray-800"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          Ready to Experience Authentic Biriyani?
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.7, ease: "easeInOut", delay: 0.2 }}
        >
          <Link
            href="/menu"
            className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-300"
          >
            Order Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Page() {
  const menuItems = [
    {
      name: "Chicken Biriyani",
      description: "Aromatic rice cooked with tender chicken and spices.",
      imageUrl: "https://placehold.co/600x400/D35400/FFFFFF/png?text=Chicken+Biriyani",
    },
    {
      name: "Mutton Biriyani",
      description: "Succulent mutton pieces cooked with fragrant rice and spices.",
      imageUrl: "https://placehold.co/600x400/D35400/FFFFFF/png?text=Mutton+Biriyani",
    },
    {
      name: "Veg Biriyani",
      description: "A flavorful blend of vegetables and rice cooked with aromatic spices.",
      imageUrl: "https://placehold.co/600x400/D35400/FFFFFF/png?text=Veg+Biriyani",
    },
  ];

  const testimonialsData = [
    {
      name: "Priya Sharma",
      text: "The best biriyani I've ever had! The flavors are authentic and the service is excellent.",
      avatarUrl: "https://placehold.co/200x200/D35400/FFFFFF/png?text=Priya",
    },
    {
      name: "Rahul Verma",
      text: "Great food and a wonderful experience. Highly recommended for anyone craving authentic Indian cuisine.",
      avatarUrl: "https://placehold.co/200x200/D35400/FFFFFF/png?text=Rahul",
    },
    {
      name: "Anjali Patel",
      text: "The biriyani is simply amazing! The spices are perfectly balanced and the meat is so tender.",
      avatarUrl: "https://placehold.co/200x200/D35400/FFFFFF/png?text=Anjali",
    },
  ];

  return (
    <div>
      <HeroSection title="Authentic Biriyani, Flavors of India" subtitle="Experience the rich culinary heritage of India with our exquisite biriyani." />
      <AboutUs
        title="Our Story"
        description="We are passionate about bringing the authentic flavors of India to your table. Our biriyani is made with traditional recipes and the finest ingredients."
      />
      <MenuHighlights menuItems={menuItems} />
      <Testimonials testimonials={testimonialsData} />
      <OrderNow />
    </div>
  );
}