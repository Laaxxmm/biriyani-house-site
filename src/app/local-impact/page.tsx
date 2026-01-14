"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, Menu, Users, Globe, Heart, Award, Smile } from "lucide-react";

interface CommunityPartnershipsProps {
  partners: {
    id: number;
    name: string;
    logo: string;
    description: string;
  }[];
}

const CommunityPartnerships: React.FC<CommunityPartnershipsProps> = ({ partners }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          ref={ref}
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-gray-800 mb-8 text-center"
          style={{ opacity: isInView ? 1 : 0,
            y: isInView ? 0 : 30,
            transition: "all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s", }}
        >
          Our Community Partners
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner) => (
            <motion.div
              key={partner.id}
              className="bg-white rounded-xl shadow-md shadow-gray-300 p-6"
              style={{
                opacity: isInView ? 1 : 0,
                y: isInView ? 0 : 30,
                transition: `all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) ${0.3 + partner.id * 0.1}s`,
              }}
            >
              <div className="h-24 w-full relative mb-4">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">{partner.name}</h3>
              <p className="text-gray-600">{partner.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface SustainabilityInitiativesProps {
  initiatives: {
    id: number;
    title: string;
    description: string;
    image: string;
  }[];
}

const SustainabilityInitiatives: React.FC<SustainabilityInitiativesProps> = ({ initiatives }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          ref={ref}
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-gray-800 mb-8 text-center"
          style={{ opacity: isInView ? 1 : 0,
            y: isInView ? 0 : 30,
            transition: "all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s", }}
        >
          Sustainability Initiatives
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {initiatives.map((initiative) => (
            <motion.div
              key={initiative.id}
              className="flex flex-col md:flex-row items-center bg-gray-50 rounded-xl shadow-md shadow-gray-300 p-6"
              style={{
                opacity: isInView ? 1 : 0,
                y: isInView ? 0 : 30,
                transition: `all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) ${0.3 + initiative.id * 0.1}s`,
              }}
            >
              <div className="md:w-1/2 mb-4 md:mb-0 md:mr-6">
                <Image
                  src={initiative.image}
                  alt={initiative.title}
                  width={600}
                  height={400}
                  className="rounded-xl object-cover"
                />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-xl font-semibold text-gray-700 mb-2">{initiative.title}</h3>
                <p className="text-gray-600">{initiative.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface EmployeeStoriesProps {
  stories: {
    id: number;
    name: string;
    position: string;
    story: string;
    image: string;
  }[];
}

const EmployeeStories: React.FC<EmployeeStoriesProps> = ({ stories }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          ref={ref}
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-gray-800 mb-8 text-center"
          style={{ opacity: isInView ? 1 : 0,
            y: isInView ? 0 : 30,
            transition: "all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s", }}
        >
          Employee Stories
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story) => (
            <motion.div
              key={story.id}
              className="bg-white rounded-xl shadow-md shadow-gray-300 p-6 flex flex-col items-center"
              style={{
                opacity: isInView ? 1 : 0,
                y: isInView ? 0 : 30,
                transition: `all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) ${0.3 + story.id * 0.1}s`,
              }}
            >
              <div className="w-32 h-32 relative rounded-full overflow-hidden mb-4">
                <Image
                  src={story.image}
                  alt={story.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-1 text-center">{story.name}</h3>
              <p className="text-gray-500 mb-2 text-center">{story.position}</p>
              <p className="text-gray-600 text-center">{story.story}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface LocalSourcingProps {
  suppliers: {
    id: number;
    name: string;
    location: string;
    products: string;
    image: string;
  }[];
}

const LocalSourcing: React.FC<LocalSourcingProps> = ({ suppliers }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          ref={ref}
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-gray-800 mb-8 text-center"
          style={{ opacity: isInView ? 1 : 0,
            y: isInView ? 0 : 30,
            transition: "all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s", }}
        >
          Local Sourcing
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {suppliers.map((supplier) => (
            <motion.div
              key={supplier.id}
              className="flex flex-col md:flex-row items-center bg-gray-50 rounded-xl shadow-md shadow-gray-300 p-6"
              style={{
                opacity: isInView ? 1 : 0,
                y: isInView ? 0 : 30,
                transition: `all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) ${0.3 + supplier.id * 0.1}s`,
              }}
            >
              <div className="md:w-1/2 mb-4 md:mb-0 md:mr-6">
                <Image
                  src={supplier.image}
                  alt={supplier.name}
                  width={600}
                  height={400}
                  className="rounded-xl object-cover"
                />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-xl font-semibold text-gray-700 mb-2">{supplier.name}</h3>
                <p className="text-gray-500 mb-2">Location: {supplier.location}</p>
                <p className="text-gray-600">Products: {supplier.products}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface CharityEventsProps {
  events: {
    id: number;
    title: string;
    date: string;
    description: string;
    image: string;
  }[];
}

const CharityEvents: React.FC<CharityEventsProps> = ({ events }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          ref={ref}
          className="text-[clamp(1.75rem,5vw,3.5rem)] font-bold text-gray-800 mb-8 text-center"
          style={{ opacity: isInView ? 1 : 0,
            y: isInView ? 0 : 30,
            transition: "all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s", }}
        >
          Charity Events
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <motion.div
              key={event.id}
              className="bg-white rounded-xl shadow-md shadow-gray-300 p-6"
              style={{
                opacity: isInView ? 1 : 0,
                y: isInView ? 0 : 30,
                transition: `all 0.8s cubic-bezier(0.17, 0.55, 0.55, 1) ${0.3 + event.id * 0.1}s`,
              }}
            >
              <div className="h-48 w-full relative mb-4">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">{event.title}</h3>
              <p className="text-gray-500 mb-2">Date: {event.date}</p>
              <p className="text-gray-600">{event.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface HeroSectionProps {
  title: string;
  subtitle: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ title, subtitle }) => {
  return (
    <section className="relative h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080/795548/FFFFFF/png?text=Community+Impact"
        alt="Hero background"
        fill
        className="object-cover absolute z-0"
      />
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20">
        <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-bold text-white leading-[0.9] mb-4">
          {title}
        </h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-200">{subtitle}</p>
      </div>
    </section>
  );
};

const Page = () => {
  const communityPartners = [
    {
      id: 1,
      name: "Akshaya Patra",
      logo: "https://placehold.co/400x400/000000/FFFFFF/png?text=Akshaya+Patra+Logo",
      description:
        "Partnering to provide nutritious meals to underprivileged children in Bangalore.",
    },
    {
      id: 2,
      name: "Robin Hood Army",
      logo: "https://placehold.co/400x400/000000/FFFFFF/png?text=Robin+Hood+Army+Logo",
      description:
        "Working together to distribute surplus food to those in need, reducing food waste.",
    },
    {
      id: 3,
      name: "CRY - Child Rights and You",
      logo: "https://placehold.co/400x400/000000/FFFFFF/png?text=CRY+Logo",
      description:
        "Supporting initiatives to ensure education and well-being for children in marginalized communities.",
    },
  ];

  const sustainabilityInitiatives = [
    {
      id: 1,
      title: "Reducing Food Waste",
      description:
        "Implementing strategies to minimize food waste in our kitchen and operations.",
      image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Reducing+Food+Waste",
    },
    {
      id: 2,
      title: "Eco-Friendly Packaging",
      description:
        "Using sustainable and biodegradable packaging materials for takeout and delivery orders.",
      image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Eco-Friendly+Packaging",
    },
  ];

  const employeeStories = [
    {
      id: 1,
      name: "Priya Sharma",
      position: "Chef",
      story:
        "I'm proud to be part of a team that values tradition and quality. It's inspiring to see our efforts make a positive impact.",
      image: "https://placehold.co/200x200/795548/FFFFFF/png?text=Priya+Sharma",
    },
    {
      id: 2,
      name: "Ramesh Kumar",
      position: "Delivery Driver",
      story:
        "Delivering smiles and delicious biriyani to our customers is my passion. I'm glad to be part of the Biriyani House family.",
      image: "https://placehold.co/200x200/795548/FFFFFF/png?text=Ramesh+Kumar",
    },
  ];

  const localSuppliers = [
    {
      id: 1,
      name: "Sri Lakshmi Farms",
      location: "Hosur",
      products: "Fresh Vegetables",
      image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Sri+Lakshmi+Farms",
    },
    {
      id: 2,
      name: "Ganesh Dairy",
      location: "Bangalore",
      products: "Dairy Products",
      image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Ganesh+Dairy",
    },
  ];

  const charityEvents = [
    {
      id: 1,
      title: "Annual Food Drive",
      date: "December 24, 2024",
      description:
        "Collecting and distributing food to families in need during the holiday season.",
      image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Annual+Food+Drive",
    },
    {
      id: 2,
      title: "Community Kitchen Support",
      date: "Ongoing",
      description:
        "Providing resources and support to local community kitchens that serve meals to the homeless.",
      image: "https://placehold.co/600x400/795548/FFFFFF/png?text=Community+Kitchen+Support",
    },
  ];

  return (
    <div>
      <HeroSection
        title="Making a Difference in Bangalore"
        subtitle="Our commitment to the community and sustainable practices."
      />
      <CommunityPartnerships partners={communityPartners} />
      <SustainabilityInitiatives initiatives={sustainabilityInitiatives} />
      <EmployeeStories stories={employeeStories} />
      <LocalSourcing suppliers={localSuppliers} />
      <CharityEvents events={charityEvents} />
    </div>
  );
};

export default Page;