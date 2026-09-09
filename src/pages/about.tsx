import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Sprout, Recycle, Users, Heart, UtensilsCrossed, X, Home } from 'lucide-react';
import "../app/global.css";
import LightGallery from 'lightgallery/react';
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';


const AboutPage = () => {
  interface GalleryImage {
    id: number;
    title: string;
    category: string;
  }
  
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const values = [
    {
      icon: Leaf,
      title: "Farm-to-Table",
      description: "The key to a plate of fresh produce on your table may start from locally produced organic farms directly. Every single ingredient carries over a story of sustainable farming and careful cultivation."
    },
    {
      icon: UtensilsCrossed,
      title: "Thoughtful Preparation",
      description: "Our chefs balance traditional techniques with fresh outlooks in ways that heighten the flavors found in the fields. Intention and care crafted into each plate."
    },
    {
      icon: Recycle,
      title: "Sustainability First",
      description: "From composting kitchen waste to using renewable energy, we are committed to lessening our footprint on the environment. Our packaging is 100% biodegradable, and we conserve water in our kitchen."
    },
    {
      icon: Sprout,
      title: "Seasonal Menu",
      description: "Our menu changes with the seasons so as to let you experience the best of what nature has to offer throughout the year. We are committed to working in harmony with the natural growing cycles."
    }
  ];

  const galleryImages = [
    { id: 1, title: "Fresh Ingredients", category: "Kitchen", src: "/images/fresh.jpg" },
    { id: 2, title: "Chef's Special", category: "Dishes", src: "/images/special.png" },
    { id: 3, title: "Restaurant Interior", category: "Ambiance", src: "/images/interior.jpg" },
    { id: 4, title: "Plating Process", category: "Kitchen", src: "/images/plating.jpg" },
    { id: 6, title: "Herb Garden", category: "Farm", src: "/images/herb.jpg" },
    { id: 7, title: "Seasonal Harvest", category: "Ingredients", src: "/images/farming.jpg" }
  ];

  return (
    <div className="min-h-screen bg-base-200 pb-16 relative text-neutral">
      <motion.a
        href="/"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="btn btn-circle btn-primary fixed top-8 left-8 z-[9999] p-4"
        style={{ margin: '20px', pointerEvents: 'auto' }}
      >
        <Home className="w-8 h-8" />
      </motion.a>

      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="hero min-h-[60vh] bg-base-100 -z-10"
      >
        <div className="hero-content text-center">
          <div className="max-w-3xl mt-8">
            <motion.h1 
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl font-bold text-primary mb-8"
            >
              Our Story
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl mb-6 text-neutral"
            >
              Welcome to The Harvest, where we celebrate the beauty of plant-based cuisine and sustainable dining. Our passion lies in creating memorable experiences through thoughtfully crafted dishes that showcase the incredible diversity of vegetarian cooking.
            </motion.p>
            <motion.div 
              variants={container}
              initial="hidden"
              animate="show"
              className="flex justify-center gap-4 mt-4"
            >
              <motion.div variants={item}><Heart className="text-primary w-8 h-8" /></motion.div>
              <motion.div variants={item}><Sprout className="text-primary w-8 h-8" /></motion.div>
              <motion.div variants={item}><Leaf className="text-primary w-8 h-8" /></motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Team Values */}
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="py-16 container mx-auto px-4"
      >
        <motion.h2 
          variants={item}
          className="text-3xl font-bold text-center mb-12 text-neutral"
        >
          Our Approach
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.02 }}
                className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="card-body">
                  <div className="flex items-center gap-4 mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                    <h3 className="text-2xl font-bold text-neutral">{value.title}</h3>
                  </div>
                  <p className="text-lg text-neutral">{value.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Gallery */}
      {/* Fixed the animation issue with the gallery, had to use more framer stuff and lighten the css */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="bg-base-100 py-16"
      >
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-center mb-12 text-neutral"
          >
            Our Gallery
          </motion.h2>
          <LightGallery
            speed={500}
            plugins={[]}
            elementClassNames="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {galleryImages.map((image) => (
              <motion.a
                key={image.id}
                href={image.src}
                variants={item}
                className="gallery-item relative block aspect-square overflow-hidden rounded-lg"
                data-src={image.src}
              >
                <div className="w-full h-full group">
                  <img 
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.a>
            ))}
          </LightGallery>
        </div>
      </motion.div>


      {/* Explains production process for food + card animation stuff */}
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="bg-base-100 py-16"
      >
        <div className="container mx-auto px-4">
          <motion.h2 
            variants={item}
            className="text-3xl font-bold text-center mb-12 text-neutral"
          >
            From Farm to Your Table
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
              { step: 1, path: "/images/ingredients.png", description: "At <strong>The Harvest</strong>, we only start with the best ingredients. Our vegetables are sourced from nearby organic farms, ensuring that everything on your plate is fresh and flavorful. We believe in supporting local agriculture, which not only benefits our community but also guarantees that you're enjoying the highest quality produce." },
              { step: 2, path: "/images/dicing.png", description: "Once our vegetables arrive, we don’t rush the process. Each one is carefully cut and blended by hand, allowing us to preserve their unique textures and tastes. This hands-on approach brings out the natural goodness in every ingredient, making our dishes vibrant and full of life."},
              { step: 3, path: "/images/spices.png", description: "The magic happens when we add our carefully selected herbs and spices. We focus on using real seasonings to enhance the flavors of our fresh vegetables, creating dishes that are not only delicious but also memorable. Every plate is crafted with care, ready to delight your senses at <strong>The Harvest</strong>. Come and enjoy a meal that celebrates the best of what nature has to offer!" },
            ].map((step) => (
              <motion.div 
                key={step.step}
                variants={item}
                whileHover={{ y: -5 }}
                className="card bg-base-200"
              >
                <figure className="px-4 pt-4">
                  <img src={`${step.path}`} alt={`Step ${step.step}`} className="rounded-xl" />
                </figure>
                <div className="card-body text-center">
                  <h3 className="card-title justify-center text-neutral">Step {step.step}</h3>
                  {/* Dangerous html is needed to allow for auto parsing on <strong> tags */}
                  <p className="text-neutral" dangerouslySetInnerHTML={{ __html: step.description }} ></p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-16 container mx-auto px-4"
      >
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Users className="w-12 h-12 text-primary mx-auto mb-4" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-3xl font-bold mb-6 text-neutral"
          >
            Say Hello!
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-lg mb-8 text-neutral"
          >
            Our passionate team of chefs, farmers, and service staff work together to create an exceptional dining experience. We're united by our love for sustainable, plant-based cuisine and our commitment to environmental stewardship.
          </motion.p>
          <motion.div className="relative">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              onClick={() => {
                window.location.href = 'mailto:thank-you@theharvest.com?subject=Thank%20You%20from%20a%20Happy%20Customer&body=I%20wanted%20to%20express%20my%20gratitude%20to%20the%20amazing%20team%20at%20The%20Harvest...';
              }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary gap-2"
            >
              Thank Our Team <Heart className="w-4 h-4" />
            </motion.button>
            <AnimatePresence>
              <motion.div 
                className="absolute left-1/2 -translate-x-1/2 bottom-full pointer-events-none"
                style={{ perspective: 500 }}
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 0, scale: 0 }}
                    animate={{ 
                      opacity: [0, 1, 0],
                      y: -100,
                      scale: [0.5, 1.5, 1],
                      x: (i - 2) * 30, // Parabola-ish curve of hearts
                      rotateX: [-45, 45],
                      rotateY: [-45, 45]
                    }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.1,
                      repeat: Infinity,
                      repeatDelay: 2
                    }}
                  >
                    <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default AboutPage;