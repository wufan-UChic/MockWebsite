import React from 'react';
import Link from 'next/link';
import { Clock, Map, Archive, Leaf, Carrot, Apple, Citrus, Smile } from 'lucide-react';
import "../app/global.css";
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const HomePage = () => {
  const [showVegetables, setShowVegetables] = useState(false);

  const vegetables = [
    { Icon: Carrot, color: "text-orange-500" },
    { Icon: Citrus, color: "text-yellow-500" },
    { Icon: Apple, color: "text-purple-500" },
  ];

  const [isSmiling, setIsSmiling] = useState(false);

  const handleClick = () => {
    setIsSmiling(true);
    setShowVegetables(true);
    setTimeout(() => {
      setIsSmiling(false);
      setShowVegetables(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-base-200 text-neutral">
      <div className="fixed top-0 left-0 w-screen flex justify-between items-center px-8 py-4 lg:px-12 lg:py-6 bg-transparent customdiv">
        {/* Home Button */}
        <motion.a
          href="/references"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="btn btn-circle btn-primary"
        >
          <Archive className="w-6 h-6" />
        </motion.a>

        {/* Leaf Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleClick}
          className="btn btn-circle btn-success border-2 border-gold"
        >
          <AnimatePresence mode="wait">
            {isSmiling ? (
              <motion.div
                key="smile"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Smile className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="leaf"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Leaf className="w-6 h-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {showVegetables &&
        Array.from({ length: 80 }).map((_, index) => {
          const randomVegetable =
            vegetables[Math.floor(Math.random() * vegetables.length)];
          const randomLeft = Math.random() * 96;
          const randomDelay = Math.random(); 

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: "70vh" }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 3,
                ease: "easeIn",
                delay: randomDelay,
              }}
              className={`absolute ${randomVegetable.color}`}
              style={{ left: `${randomLeft}%` }}
            >
              <randomVegetable.Icon className="w-6 h-6" />
            </motion.div>
          );
      })}

      {/* Main Section */}
      <div className="hero min-h-[70vh] bg-base-100">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-primary mb-8">The Harvest</h1>
            <p className="text-xl mb-8 text-neutral">
              Where nature meets nurture in every thoughtfully crafted vegetarian dish.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/menu">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="btn btn-primary hover:shadow-lg"
                >
                  View Menu
                </motion.button>
              </Link>
              <Link href="/reservation">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="btn btn-outline hover:shadow-lg"
                >
                  Make Reservation
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Hours */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body items-center text-center">
                <Clock className="w-12 h-12 text-primary mb-4" />
                <h2 className="card-title text-neutral">Hours</h2>
                <p className="text-neutral">Mon-Fri: 11am - 10pm</p>
                <p className="text-neutral">Sat-Sun: 10am - 11pm</p>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xl">
              <div className="card-body items-center text-center">
                <Map className="w-12 h-12 text-primary mb-4" />
                <h2 className="card-title text-neutral">Location</h2>
                <p className="text-neutral">123 Nature Street</p>
                <p className="text-neutral">Greenville, EV 12345</p>
              </div>
            </div>

            <div className="card bg-base-100 shadow-xl">
              <div className="card-body items-center text-center">
                <Leaf className="w-12 h-12 text-primary mb-4" />
                <h2 className="card-title text-neutral">Today's Specials</h2>
                <p className="text-neutral">Wild Mushroom Soup</p>
                <p className="text-neutral">Garden Linguine</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Section */}
      <div className="bg-base-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-neutral">Featured Dishes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {step: 1, image: "/images/buddhabowl.jpg", title: "Spicy Buddha Bowl", description: "A vibrant mix of roasted vegetables, quinoa, and a spiced sauce glaze, full of nutrition and plant-based flavor."}, 
              {step: 2, image: "/images/fancycoffeedrink.jpg", title: "DIY Coffee", description: "Create your perfect cup with our selection of freshly ground coffee, homemade syrups, and alternative milks."}, 
              {step: 3, image: "/images/icecream.jpg", title: "Lavender Ice Cream", description: "A rich, dreamlike dessert with a sweet, heady scent of fragrant lavender and a hint of honey, a floral haven in every bite."}
            ].map((item) => (
              <div key={item.step} className="card bg-base-200 shadow-xl">
                
                <figure className="px-4 pt-4">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    src={`${item.image}`}
                    alt={item.title}
                    className="rounded-xl object-cover h-48 w-full"
                  />
                </figure>
                <div className="card-body">
                  <h3 className="card-title text-neutral" dangerouslySetInnerHTML={{ __html: item.title }}></h3>
                  <p className="text-neutral" dangerouslySetInnerHTML={{ __html: item.description }}></p>
                  <div className="card-actions justify-end">
                    <Link href="/menu">
                      <button className="btn btn-primary btn-sm">Learn More</button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/menu">
              <button className="btn btn-outline border-coffee-500 text-coffee-500 hover:bg-coffee-500 hover:text-white text-lg">
                Full Menu
              </button>
            </Link>
            <Link href="/about">
              <button className="btn btn-outline border-coffee-700 text-coffee-700 hover:bg-coffee-700 hover:text-white text-lg">
                About Us
              </button>
            </Link>
            <Link href="/reservation">
              <button className="btn btn-outline border-coffee-300 text-coffee-300 hover:bg-coffee-300 hover:text-coffee-900 text-lg">
                Make a Reservation
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Newsletter Section - just for show lol */}
      <div className="py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl font-bold mb-4 text-neutral">Stay Updated</h2>
            <p className="mb-8 text-neutral">Subscribe to our newsletter for seasonal menus and special events!</p>
            <div className="join">
              <input className="input input-bordered join-item" placeholder="Email" />
              <button className="btn btn-primary join-item">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;