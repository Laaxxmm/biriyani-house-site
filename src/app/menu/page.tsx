"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Menu, X, Star } from "lucide-react";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

const biriyaniItems: MenuItem[] = [
  {
    id: 1,
    name: "Chicken Biriyani",
    description: "Fragrant basmati rice cooked with tender chicken pieces and aromatic spices.",
    price: 250,
    image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Chicken+Biriyani",
  },
  {
    id: 2,
    name: "Mutton Biriyani",
    description: "Succulent mutton pieces slow-cooked with basmati rice and a blend of traditional spices.",
    price: 320,
    image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Mutton+Biriyani",
  },
  {
    id: 3,
    name: "Vegetable Biriyani",
    description: "A flavorful mix of garden-fresh vegetables and basmati rice, infused with aromatic herbs and spices.",
    price: 200,
    image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Vegetable+Biriyani",
  },
];

const appetizerItems: MenuItem[] = [
  {
    id: 4,
    name: "Samosas",
    description: "Crispy and savory pastries filled with spiced potatoes and peas.",
    price: 80,
    image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Samosas",
  },
  {
    id: 5,
    name: "Pakoras",
    description: "Assorted vegetable fritters dipped in chickpea batter and deep-fried to golden perfection.",
    price: 100,
    image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Pakoras",
  },
];

const sideItems: MenuItem[] = [
  {
    id: 6,
    name: "Raita",
    description: "A refreshing yogurt-based condiment with cucumber and spices.",
    price: 50,
    image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Raita",
  },
  {
    id: 7,
    name: "Salad",
    description: "A simple and fresh salad with seasonal vegetables.",
    price: 60,
    image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Salad",
  },
];

const dessertItems: MenuItem[] = [
  {
    id: 8,
    name: "Gulab Jamun",
    description: "Deep-fried milk balls soaked in rose-flavored sugar syrup.",
    price: 120,
    image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Gulab+Jamun",
  },
  {
    id: 9,
    name: "Rasmalai",
    description: "Soft cheese patties immersed in creamy, sweetened milk.",
    price: 150,
    image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Rasmalai",
  },
];

interface HeroProps {
  title: string;
  subtitle: string;
}

function Hero({ title, subtitle }: HeroProps) {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0">
        <Image
          src="https://placehold.co/1920x1080/795548/FFFFFF/png?text=Biriyani+Background"
          alt="Biriyani background"
          fill
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-bold text-white leading-[0.9] mb-4">{title}</h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-200">{subtitle}</p>
      </div>
    </section>
  );
}

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
}

function MenuSection({ title, items }: MenuSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section className="py-24 md:py-32 bg-gray-100">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-gray-800 mb-8 text-center">{title}</h2>
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {items.map((item) => (
            <motion.div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden" variants={itemVariants}>
              <div className="relative h-64">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-900 font-bold">₹{item.price}</span>
                  <button className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300">
                    Order Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function NutritionalInfo() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-gray-800 mb-8">Nutritional Information</h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-600">
            We are committed to providing you with accurate nutritional information. Please contact us for detailed information on specific dishes.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <Hero title="Our Menu" subtitle="Explore our authentic Biriyani and Indian cuisine." />
      <MenuSection title="Biriyani Selection" items={biriyaniItems} />
      <MenuSection title="Appetizers" items={appetizerItems} />
      <MenuSection title="Sides" items={sideItems} />
      <MenuSection title="Desserts" items={dessertItems} />
      <NutritionalInfo />
    </>
  );
}