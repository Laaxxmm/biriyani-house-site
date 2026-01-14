"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Check, Mail, User, Phone, MapPin, Globe, MessageCircle } from "lucide-react";

interface ContactFormProps { }

const ContactForm: React.FC<ContactFormProps> = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form submitted", { name, email, message });
    // Reset form fields
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
    >
      <h2 className="text-3xl font-semibold text-gray-100 mb-6">Send us a message</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-gray-300 text-sm font-medium mb-2">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-gray-300 text-sm font-medium mb-2">
            Your Email
          </label>
          <input
            type="email"
            id="email"
            className="shadow-sm bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 dark:shadow-sm-light"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-gray-300 text-sm font-medium mb-2">
            Your Message
          </label>
          <textarea
            id="message"
            rows={4}
            className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg shadow-sm border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="Leave a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="py-3 px-5 text-sm font-medium text-center text-white rounded-lg bg-blue-700 sm:w-fit hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
};

interface AddressMapProps { }

const AddressMap: React.FC<AddressMapProps> = () => {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9], delay: 0.2 }}
    >
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.582128992326!2d77.63093927474032!3d12.939213687311426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15b3c6fff93d%3A0x79523d20e649a96e!2sCTR%20Central!5e0!3m2!1sen!2sin!4v1701935917404!5m2!1sen!2sin"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Biriyani House Location"
      />
    </motion.div>
  );
};

interface PhoneEmailProps { }

const PhoneEmail: React.FC<PhoneEmailProps> = () => {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9], delay: 0.4 }}
    >
      <h2 className="text-3xl font-semibold text-gray-100 mb-6">Contact Information</h2>
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <Phone size={24} className="text-blue-400" />
          <a href="tel:+919876543210" className="text-gray-300 hover:text-white transition-colors duration-300">
            +91 9876543210
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <Mail size={24} className="text-blue-400" />
          <a href="mailto:info@biriyanihouse.com" className="text-gray-300 hover:text-white transition-colors duration-300">
            info@biriyanihouse.com
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <MapPin size={24} className="text-blue-400" />
          <p className="text-gray-300">
            123, CTR Central, Bangalore, India
          </p>
        </div>
      </div>
    </motion.div>
  );
};

interface SocialMediaProps { }

const SocialMedia: React.FC<SocialMediaProps> = () => {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9], delay: 0.6 }}
    >
      <h2 className="text-3xl font-semibold text-gray-100 mb-6">Follow Us</h2>
      <div className="flex space-x-4">
        <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
          {/* Replace with actual social media icons */}
          Facebook
        </a>
        <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
          {/* Replace with actual social media icons */}
          Instagram
        </a>
        <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
          {/* Replace with actual social media icons */}
          Twitter
        </a>
      </div>
    </motion.div>
  );
};

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-700 py-4">
      <button
        className="flex items-center justify-between w-full text-left text-gray-300 hover:text-white transition-colors duration-300"
        onClick={() => setIsOpen(!isOpen)}
      >
        {question}
        <svg
          className={`w-4 h-4 ml-2 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="mt-2 text-gray-400"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface FAQProps { }

const FAQ: React.FC<FAQProps> = () => {
  const faqs = [
    {
      question: "What are your opening hours?",
      answer: "We are open from 11 AM to 11 PM, 7 days a week."
    },
    {
      question: "Do you offer catering services?",
      answer: "Yes, we offer catering services for all types of events. Please contact us for more details."
    },
    {
      question: "Do you have vegetarian options?",
      answer: "Yes, we have a wide range of vegetarian biryanis and other dishes."
    },
    {
      question: "Where do you deliver?",
      answer: "We deliver to most areas in Bangalore. Please check our delivery radius on our website or app."
    }
  ];

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9], delay: 0.8 }}
    >
      <h2 className="text-3xl font-semibold text-gray-100 mb-6">Frequently Asked Questions</h2>
      <div>
        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </motion.div>
  );
};

interface HeroSectionProps { }

const HeroSection: React.FC<HeroSectionProps> = () => {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0">
        <Image
          src="https://placehold.co/1920x1080/442200/FFFFFF/png?text=Biriyani+House"
          alt="Hero background"
          fill
          className="object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-transparent" />
      </div>
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] mb-4">
          Contact Us
        </h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-300 mb-8">
          We'd love to hear from you! Get in touch with us for inquiries, feedback, or catering requests.
        </p>
      </div>
    </section>
  );
};

const ContactPage: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <HeroSection />
      <section className="py-24 md:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ContactForm />
          <AddressMap />
          <PhoneEmail />
          <SocialMedia />
          <FAQ />
        </div>
      </section>
    </div>
  );
};

export default ContactPage;