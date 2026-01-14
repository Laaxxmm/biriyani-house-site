"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  ShoppingCart,
  MapPin,
  Clock,
  CreditCard,
  ArrowRight,
  ArrowLeft,
  Truck,
  Home,
  Phone,
} from "lucide-react";

interface OrderProcessProps {
  steps: { id: number; title: string; description: string }[];
}

const OrderProcess: React.FC<OrderProcessProps> = ({ steps }) => {
  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          How to Order
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mr-4">
                  {step.id}
                </div>
                <h3 className="text-xl font-semibold text-gray-700">{step.title}</h3>
              </div>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface DeliveryOptionsProps {
  options: { id: number; title: string; description: string; icon: React.FC }[];
}

const DeliveryOptions: React.FC<DeliveryOptionsProps> = ({ options }) => {
  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Delivery Options
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {options.map((option) => (
            <div
              key={option.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 flex items-start"
            >
              <div className="mr-4 text-orange-600">
                <option.icon size={32} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {option.title}
                </h3>
                <p className="text-gray-600">{option.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface PickupOptionsProps {
  options: { id: number; title: string; description: string; icon: React.FC }[];
}

const PickupOptions: React.FC<PickupOptionsProps> = ({ options }) => {
  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Pickup Options
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {options.map((option) => (
            <div
              key={option.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 flex items-start"
            >
              <div className="mr-4 text-orange-600">
                <option.icon size={32} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {option.title}
                </h3>
                <p className="text-gray-600">{option.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface PaymentMethodsProps {
  methods: { id: number; title: string; description: string; icon: React.FC }[];
}

const PaymentMethods: React.FC<PaymentMethodsProps> = ({ methods }) => {
  return (
    <section className="py-24 md:py-32">
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Payment Methods
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {methods.map((method) => (
            <div
              key={method.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 flex items-start"
            >
              <div className="mr-4 text-orange-600">
                <method.icon size={32} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {method.title}
                </h3>
                <p className="text-gray-600">{method.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface OrderTrackingProps {
  orderId: string;
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ orderId }) => {
  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Track Your Order
        </h2>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-700 mb-4">
            Your Order ID: <span className="font-semibold">{orderId}</span>
          </p>
          <p className="text-gray-600">
            We'll send you updates on your order status via email and SMS.
          </p>
        </div>
      </div>
    </section>
  );
};

const HeroSection = () => {
  return (
    <section className="relative h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
      <Image
        src="https://placehold.co/1920x1080/795548/FFFFFF/png?text=Biriyani+Feast"
        alt="Biriyani background"
        fill
        className="object-cover absolute z-0"
      />
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20">
        <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold text-white leading-[0.9] mb-4">
          Order Authentic Biriyani Online
        </h1>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-gray-200 mb-8">
          Experience the rich flavors of India with our seamless online ordering
          platform.
        </p>
        <Link
          href="#"
          className="inline-block bg-orange-500 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors duration-300"
        >
          Order Now
        </Link>
      </div>
    </section>
  );
};

const Page = () => {
  const orderProcessSteps = [
    {
      id: 1,
      title: "Choose Your Biriyani",
      description:
        "Browse our menu and select your favorite biriyani and sides.",
    },
    {
      id: 2,
      title: "Place Your Order",
      description: "Add your items to the cart and proceed to checkout.",
    },
    {
      id: 3,
      title: "Enjoy!",
      description:
        "Choose delivery or pickup, and savor the authentic flavors of India.",
    },
  ];

  const deliveryOptions = [
    {
      id: 1,
      title: "Fast Delivery",
      description: "Get your biriyani delivered to your doorstep quickly.",
      icon: Truck,
    },
    {
      id: 2,
      title: "Contactless Delivery",
      description: "We offer contactless delivery for your safety and convenience.",
      icon: Home,
    },
  ];

  const pickupOptions = [
    {
      id: 1,
      title: "Curbside Pickup",
      description: "Pick up your order without leaving your car.",
      icon: MapPin,
    },
    {
      id: 2,
      title: "In-Store Pickup",
      description: "Pick up your order inside our restaurant.",
      icon: Clock,
    },
  ];

  const paymentMethods = [
    {
      id: 1,
      title: "Credit Card",
      description: "Pay securely with your credit card.",
      icon: CreditCard,
    },
    {
      id: 2,
      title: "UPI",
      description: "Pay using any UPI app.",
      icon: Phone,
    },
    {
      id: 3,
      title: "Cash on Delivery",
      description: "Pay when your order is delivered.",
      icon: ShoppingCart,
    },
  ];

  return (
    <div>
      <HeroSection />
      <OrderProcess steps={orderProcessSteps} />
      <DeliveryOptions options={deliveryOptions} />
      <PickupOptions options={pickupOptions} />
      <PaymentMethods methods={paymentMethods} />
      <OrderTracking orderId="BH12345" />
    </div>
  );
};

export default Page;