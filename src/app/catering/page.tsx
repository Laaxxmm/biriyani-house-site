"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, Mail, User, ChevronRight, Star, Calendar, Phone, MapPin, Briefcase } from "lucide-react";

interface CateringPackagesProps {
  packages: {
    id: number;
    name: string;
    description: string;
    price: number;
    features: string[];
  }[];
}

const CateringPackages: React.FC<CateringPackagesProps> = ({ packages }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-24 md:py-32 bg-amber-50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={containerRef}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {packages.map((pkg) => (
            <motion.div key={pkg.id} variants={itemVariants} className="bg-white rounded-xl shadow-md shadow-gray-300 p-6">
              <h3 className="text-xl font-semibold mb-2 text-orange-700">{pkg.name}</h3>
              <p className="text-gray-700 mb-4">{pkg.description}</p>
              <p className="text-lg font-bold text-green-600">₹{pkg.price}</p>
              <ul className="list-disc pl-5 mt-2">
                {pkg.features.map((feature, index) => (
                  <li key={index} className="text-sm text-gray-600">{feature}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface CustomMenusProps {
  menuItems: {
    id: number;
    name: string;
    description: string;
    image: string;
  }[];
}

const CustomMenus: React.FC<CustomMenusProps> = ({ menuItems }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-24 md:py-32 bg-orange-50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-8 text-center text-orange-800">Customizable Menu Options</h2>
        <motion.div
          ref={containerRef}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {menuItems.map((item) => (
            <motion.div key={item.id} variants={itemVariants} className="bg-white rounded-xl shadow-md shadow-gray-300 overflow-hidden">
              <div className="overflow-hidden rounded-2xl">
                <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={600}
                    height={400}
                    className="object-cover w-full h-64"
                  />
                </motion.div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-orange-700">{item.name}</h3>
                <p className="text-gray-700">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface EventTypesProps {
  eventTypes: {
    id: number;
    name: string;
    description: string;
    icon: React.ReactNode;
  }[];
}

const EventTypes: React.FC<EventTypesProps> = ({ eventTypes }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-24 md:py-32 bg-amber-100">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-8 text-center text-orange-800">Catering for All Event Types</h2>
        <motion.div
          ref={containerRef}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {eventTypes.map((type) => (
            <motion.div key={type.id} variants={itemVariants} className="bg-white rounded-xl shadow-md shadow-gray-300 p-6 flex flex-col items-center">
              <div className="text-4xl text-orange-600 mb-4">{type.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-center text-orange-700">{type.name}</h3>
              <p className="text-gray-700 text-center">{type.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface TestimonialProps {
  testimonials: {
    id: number;
    name: string;
    text: string;
    image: string;
  }[];
}

const Testimonials: React.FC<TestimonialProps> = ({ testimonials }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-24 md:py-32 bg-orange-100">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-8 text-center text-orange-800">What Our Clients Say</h2>
        <motion.div
          ref={containerRef}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id} variants={itemVariants} className="bg-white rounded-xl shadow-md shadow-gray-300 p-6">
              <div className="flex items-center mb-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={60}
                  height={60}
                  className="rounded-full mr-4"
                />
                <h4 className="text-lg font-semibold text-orange-700">{testimonial.name}</h4>
              </div>
              <p className="text-gray-700 italic">"{testimonial.text}"</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface RequestQuoteProps { }

const RequestQuote: React.FC<RequestQuoteProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-24 md:py-32 bg-orange-200">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={containerRef}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-white rounded-xl shadow-md shadow-gray-300 p-8 text-center"
        >
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold mb-6 text-orange-800">Request a Catering Quote</h2>
          <p className="text-gray-700 mb-8">
            Fill out the form below to receive a personalized catering quote for your event.
          </p>
          <Link href="/contact" className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors duration-300">
            Get a Quote
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

interface HeroProps { }

const Hero: React.FC<HeroProps> = () => {
  return (
    <section className="relative h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080/795548/FFFFFF/png?text=Biriyani+Catering"
        alt="Catering Hero"
        fill
        className="object-cover absolute z-0"
      />
      <div className="absolute inset-0 bg-black/40 z-10"></div>
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20">
        <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-bold text-white leading-[0.9] mb-4">
          Authentic Biriyani Catering for Your Special Event
        </h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-200 mb-8">
          Experience the rich flavors of India with our customizable catering services.
        </p>
        <Link href="/contact" className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors duration-300">
          Contact Us
        </Link>
      </div>
    </section>
  );
};

const Page: React.FC = () => {
  const cateringPackagesData = [
    {
      id: 1,
      name: "Silver Package",
      description: "A basic package perfect for small gatherings.",
      price: 4999,
      features: ["Two Biriyani options", "Salad", "Raita", "Dessert"],
    },
    {
      id: 2,
      name: "Gold Package",
      description: "A comprehensive package for medium-sized events.",
      price: 7999,
      features: ["Three Biriyani options", "Appetizers", "Salad", "Raita", "Two Desserts"],
    },
    {
      id: 3,
      name: "Platinum Package",
      description: "A premium package for large and lavish celebrations.",
      price: 12999,
      features: ["Four Biriyani options", "Multiple Appetizers", "Salad Bar", "Raita", "Three Desserts", "Custom Drinks"],
    },
  ];

  const customMenuItemsData = [
    {
      id: 1,
      name: "Chicken Biriyani",
      description: "Classic chicken biriyani with aromatic spices.",
      image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Chicken+Biriyani",
    },
    {
      id: 2,
      name: "Mutton Biriyani",
      description: "Delicious mutton biriyani cooked to perfection.",
      image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Mutton+Biriyani",
    },
    {
      id: 3,
      name: "Vegetable Biriyani",
      description: "Flavorful vegetable biriyani for vegetarian guests.",
      image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Vegetable+Biriyani",
    },
  ];

  const eventTypesData = [
    {
      id: 1,
      name: "Weddings",
      description: "Make your special day even more memorable with our catering.",
      icon: <User size={48} />,
    },
    {
      id: 2,
      name: "Corporate Events",
      description: "Impress your clients and employees with our delicious biriyani.",
      icon: <Briefcase size={48} />,
    },
    {
      id: 3,
      name: "Birthday Parties",
      description: "Celebrate your birthday with the authentic taste of India.",
      icon: <Calendar size={48} />,
    },
    {
      id: 4,
      name: "Family Gatherings",
      description: "Enjoy quality time with your family over a flavorful meal.",
      icon: <Users size={48} />,
    },
  ];

  const testimonialsData = [
    {
      id: 1,
      name: "Priya Sharma",
      text: "The biriyani was absolutely delicious! Our guests loved it.",
      image: "https://placehold.co/200x200/795548/FFFFFF/png?text=Priya",
    },
    {
      id: 2,
      name: "Rahul Verma",
      text: "Excellent service and amazing food. Highly recommended!",
      image: "https://placehold.co/200x200/795548/FFFFFF/png?text=Rahul",
    },
    {
      id: 3,
      name: "Sneha Patel",
      text: "Best biriyani catering in Bangalore. Will definitely use again.",
      image: "https://placehold.co/200x200/795548/FFFFFF/png?text=Sneha",
    },
  ];

  return (
    <div>
      <Hero />
      <CateringPackages packages={cateringPackagesData} />
      <CustomMenus menuItems={customMenuItemsData} />
      <EventTypes eventTypes={eventTypesData} />
      <Testimonials testimonials={testimonialsData} />
      <RequestQuote />
    </div>
  );
};

export default Page;
