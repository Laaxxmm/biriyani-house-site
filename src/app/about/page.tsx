"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Menu, User, Users, Award, Lightbulb } from "lucide-react";

interface OurStoryProps { }

const OurStory: React.FC<OurStoryProps> = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-amber-50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid lg:grid-cols-2 gap-8 items-center"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div className="overflow-hidden rounded-2xl">
            <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
              <Image
                src="https://placehold.co/600x400/D4A373/6D6875/png?text=Our+Story"
                alt="Biriyani House Story"
                width={600}
                height={400}
                className="rounded-lg"
              />
            </motion.div>
          </div>
          <div>
            <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-6 text-gray-800">
              The Heart of Biriyani House
            </h2>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-700 mb-4">
              Our journey began with a simple dream: to share the authentic flavors of Indian biriyani with Bangalore. Founded by a family passionate about culinary traditions, Biriyani House is more than just a restaurant; it's a celebration of heritage and taste.
            </p>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-700">
              We meticulously source our ingredients, follow time-honored recipes, and infuse every dish with love. From our signature biriyani to our flavorful curries, each bite tells a story of tradition and dedication.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface OurChefsProps { }

const OurChefs: React.FC<OurChefsProps> = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-amber-100">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-12 text-center text-gray-800">
          Meet Our Culinary Masters
        </h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="text-center"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <div className="overflow-hidden rounded-full w-40 h-40 mx-auto mb-4">
                <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
                  <Image
                    src={`https://placehold.co/200x200/D4A373/6D6875/png?text=Chef+${i}`}
                    alt={`Chef ${i}`}
                    width={200}
                    height={200}
                    className="rounded-full object-cover"
                  />
                </motion.div>
              </div>
              <h3 className="text-[clamp(1.25rem,3vw,1.75rem)] font-semibold text-gray-800 mb-2">
                Chef {i}
              </h3>
              <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-600">
                Expert in Biriyani and Indian Cuisine
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface OurIngredientsProps { }

const OurIngredients: React.FC<OurIngredientsProps> = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-amber-50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid lg:grid-cols-2 gap-8 items-center"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <div>
            <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-6 text-gray-800">
              The Freshest Ingredients
            </h2>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-700 mb-4">
              We believe that the key to exceptional biriyani lies in the quality of our ingredients. That's why we source the freshest produce, premium meats, and aromatic spices from trusted local suppliers.
            </p>
            <ul className="list-disc pl-5 text-[clamp(1rem,2vw,1.25rem)] text-gray-700">
              <li>Locally sourced vegetables</li>
              <li>Premium Basmati rice</li>
              <li>Authentic Indian spices</li>
              <li>Freshly ground masalas</li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-2xl">
            <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.6 }}>
              <Image
                src="https://placehold.co/600x400/D4A373/6D6875/png?text=Ingredients"
                alt="Fresh Ingredients"
                width={600}
                height={400}
                className="rounded-lg"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

interface OurValuesProps { }

const OurValues: React.FC<OurValuesProps> = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-amber-100">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-12 text-center text-gray-800">
          Our Core Values
        </h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {[
            { title: "Authenticity", description: "We stay true to traditional recipes and cooking methods." },
            { title: "Quality", description: "We use only the finest ingredients to create exceptional dishes." },
            { title: "Customer Satisfaction", description: "We strive to exceed our customers' expectations with every meal." },
          ].map((value, index) => (
            <motion.div
              key={index}
              className="text-center"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <Lightbulb size={48} className="mx-auto mb-4 text-amber-600" />
              <h3 className="text-[clamp(1.25rem,3vw,1.75rem)] font-semibold text-gray-800 mb-2">
                {value.title}
              </h3>
              <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-600">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface AwardsRecognitionProps { }

const AwardsRecognition: React.FC<AwardsRecognitionProps> = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-amber-50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold leading-tight mb-12 text-center text-gray-800">
          Awards and Recognition
        </h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="bg-white rounded-lg shadow-md p-6 text-center"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <Award size={48} className="mx-auto mb-4 text-amber-600" />
              <h3 className="text-[clamp(1rem,2vw,1.25rem)] font-semibold text-gray-800 mb-2">
                Award {i}
              </h3>
              <p className="text-[clamp(0.875rem,1.5vw,1rem)] text-gray-600">
                Awarded for Best Biriyani in Bangalore
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface HeroSectionProps { }

const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section className="relative h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080/D4A373/6D6875/png?text=Biriyani+House"
        alt="Hero background"
        fill
        className="object-cover absolute z-0"
      />
      <div className="absolute inset-0 bg-black/40 z-10"></div>
      <div className="relative z-20 text-center">
        <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-bold text-white leading-tight mb-4">
          About Biriyani House
        </h1>
        <p className="text-[clamp(1.25rem,3vw,1.75rem)] text-white">
          Discover our story, our passion, and our commitment to authentic Indian flavors.
        </p>
      </div>
    </section>
  );
};

const Page = () => {
  return (
    <div>
      <HeroSection />
      <OurStory />
      <OurChefs />
      <OurIngredients />
      <OurValues />
      <AwardsRecognition />
    </div>
  );
};

export default Page;