import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Salad, Coffee, Soup, Cookie, ShoppingCart, Home } from 'lucide-react';
import "../app/global.css";

type MenuCategory = 'starters' | 'mains' | 'drinks' | 'desserts';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('starters');
  const [cart, setCart] = useState<MenuItem[]>([]);

  // Sequential animation variants
  const pageLoad = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  };

  const categoryButtons = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.6, // after hero section
      }
    }
  };

  const menuGrid = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.9, // after category buttons
      }
    }
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const animationItem = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const menuCategories = [
    { id: 'starters', name: 'Starters', icon: Soup },
    { id: 'mains', name: 'Main Courses', icon: Salad },
    { id: 'drinks', name: 'Drinks', icon: Coffee },
    { id: 'desserts', name: 'Desserts', icon: Cookie },
  ];

  const menuItems = {
    starters: [
      { id: 1, source: "/images/cannelloni.avif", name: "Fresh Vegetable Cannelloni", price: 12, description: "Relish our <strong>Fresh Vegan Vegetable Cannelloni</strong>, custom made pasta smothered in a vibrant mix of juicy tomatoes, fragrant herbs, and tasty sauce. <strong>Simple and heavenly</strong>, our cannelloni is a year-long delight to indulge in and share with friends and family.", tags: ["Vegan", "Local"] },
      { id: 2, source: "/images/carpaccio.webp", name: "Root Vegetable Carpaccio", price: 14, description: "<strong>Beetroot Carpaccio</strong>, thin beetroot dressed with a zesty vinaigrette and garnished with rich goat cheese and toasted almonds. In <strong>perfect harmony</strong> of earthy textures and mellow flavors, our beetroot carpaccio is a pretty starter dish, or a refreshing accompaniment to a meal.", tags: ["GF", "Local"] },
      { id: 3, source: "/images/mushroomsoup.webp", name: "Wild Mushroom Soup", price: 11, description: "Wrap yourself up with our <strong>Creamy Wild Mushroom and Parsnip Soup</strong>, an earthy blend of sweet parsnip and wild mushroom full of cream and finished with a swirl of soft cream. Silken and warm, our soup is a heartful comfort, <strong>perfect</strong> for cold winter’s evenings, recalling feelings of rustic abundance in its best produce.", tags: ["GF", "Local"] }
    ],
    mains: [
      { id: 4, source: "/images/buddhabowl.jpg", name: "Spicy Buddha Bowl", price: 18, description: "Only delights are in our <strong>Spicy Buddha Bowl</strong>, a vibrant stack of whole grain, crunchy vegetables, and a bold dressing that revives the senses. Stuffed with nutrition and pizzazz, this dish is a reflection of healthy living with a purpose, ideal for all who crave a healthy,  <strong>satisfying meal</strong>.", tags: ["Vegan", "GF", "Seasonal"] },
      { id: 5, source: "/images/rootpie.jpg", name: "Root Vegetable Pot Pie", price: 19, description: "Nourish your heart with our <strong>Curried Root Vegetable Pot Pies</strong>, in which a comfortingly warm mix of in-season root vegetables is encased in a flaky pastry crust and spiced with aromatic spices.  <strong>Warm and satisfying</strong>, yet with a heartiness that pleases, this dish places a new face on an age-old favorite.", tags: ["Seasonal"] },
      { id: 6, source: "/images/linguine.webp", name: "Garden Linguine", price: 17, description: "Indulge in our <strong>Garden Fresh Zucchini Linguine,</strong> in which al dente zucchini strands combine with a vibrant mix of garden-fresh ingredients. Tossed in an aromatic basil pesto and finished with in-season produce, a <strong>healthy yet flavorful alternative</strong>, this dish is a reflection of the tasty flavors of natural ingredients.", tags: ["Local"] }
    ],
    drinks: [ 
      { id: 7, source: "/images/sparklingherb.png", name: "Sparkling Herb Garden", price: 12, description: "A revitalizing and lively combination of hand-selected herbs, sparkling water, and a splash of citrus awaits. This fizzy beverage is the <strong>ideal representation</strong> of a sunny herb garden with hints of refreshing cool mint, basil, and a touch of lemon zest. Lightly sweetened and <strong>perfectly balanced</strong>, it makes an excellent palate cleanser and dinner companion.", tags: ["Vegan", "Non-Alcoholic"] },
      { id: 8, source: "/images/fancycoffeedrink.jpg", name: "DIY Coffee", price: 14, description: "Indulge in a new premium coffee delight with our <strong>Do-It-Yourself</strong> coffee. Choose your own selection of luxurious espresso, creamy milk, and flavor syrups so we can create a rich treat that delivers <strong>café-quality luxury</strong>. Experience the uplifting flavors of simple natural coffee.", tags: ["Contains Caffeine", "Seasonal"] },
      { id: 9, source: "/images/rootchai.jpeg", name: "Root Chai", price: 6, description: "Bring soothing tranquility into your life with our <strong>Dandelion Root Chai</strong>, an original mix blending the <strong>rich</strong> essence of old-school chai with dandelion root's medicinal virtues. The soothing blend induces relaxation as it nurtures your body and is a beautiful addition to day of rest.", tags: ["Vegan", "Contains Caffeine"] }
    ],
    desserts: [
      { id: 10, source: "/images/einkorncrumble.jpg", name: "Seasonal Fruit Crumble", price: 10, description: "Indulge in the <strong>nostalgic</strong> flavors of our <strong>Einkorn Summer Fruit Crumble</strong>, a delightful dessert featuring <strong>seasonal fruits</strong> nestled beneath a crumbly oat topping. This wholesome treat is sweetened naturally, providing a perfect finish to your meal while honoring the simplicity of summer’s <strong>harvest</strong>.", tags: ["Seasonal"] },
      { id: 11, source: "/images/torte.webp", name: "Dark Chocolate Torte", price: 11, description: "Indulge in a slice of our rich <strong>Chocolate Torte</strong>, a decadent dessert that showcases the depth of chocolate flavor in a luxurious composition. Finished with a touch of seasonal garnish, this torte promises to satisfy chocolate lovers and provide the perfect sweet ending to your dining experience at <strong>The Harvest</strong>.", tags: ["GF"] },
      { id: 12, source: "/images/icecream.jpg", name: "Lavender Ice Cream", price: 8, description: "Satisfy your sweet tooth with our <strong>Homemade Lavender Ice Cream</strong>, an exquisite blend of creamy textures infused with delicate lavender floral notes. This unique dessert offers a refreshing and aromatic finish, <strong>perfect</strong> for warm days and special celebrations alike.", tags: ["Local", "Seasonal"] }
    ]
  };

  interface MenuItem {
    id: number;
    name: string;
    price: number;
    description: string;
    tags: string[];
  }

  interface MenuCategoryItem {
    id: MenuCategory;
    name: string;
    icon: React.ComponentType;
  }

  const addToCart = (item: MenuItem) => {
    setCart([...cart, item]);
  };

  return (
    <motion.div 
      variants={pageLoad}
      initial="hidden"
      animate="show"
      className="min-h-screen bg-base-200 pb-16 relative text-neutral" 
    >
      {/* Home Button */}
      <motion.a
          href="/"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="btn btn-circle btn-primary absolute top-8 left-8 lg:top-12 lg:left-12 z-50 fixed"
          style={{ margin: '20px' }}
          >
          <Home className="w-6 h-6" />
      </motion.a>

      {/* Hero Section */}
      <motion.div 
        variants={fadeIn}
        className="hero bg-base-100 py-12"
      >
        <div className="hero-content text-center">
          <div>
            <motion.h1 
              variants={fadeIn}
              className="text-5xl font-bold text-primary mb-4"
            >
              Our Menu
            </motion.h1>
            <motion.p 
              variants={fadeIn}
              className="text-xl max-w-2xl text-neutral" 
            >
              Seasonal ingredients transformed into thoughtful dishes, celebrating the flavours of nature.
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Category Navigation */}
      <div className="container mx-auto px-4 mt-8">
        <motion.div 
          variants={categoryButtons}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {menuCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.id}
                variants={fadeIn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category.id as MenuCategory)}
                className={`btn btn-lg gap-2 ${activeCategory === category.id ? 'btn-primary' : 'btn-ghost'}`}
              >
                <Icon className="w-5 h-5" />
                {category.name}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Menu Items Grid */}
        <motion.div 
          variants={menuGrid}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {menuItems[activeCategory].map((item, index) => (
            <motion.div
              key={item.id}
              variants={fadeIn}
              whileHover={{ y: -5 }}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300"
            >
              <figure className="px-4 pt-4">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  src={`${item.source}`}
                  alt={item.name}
                  className="rounded-xl object-cover h-48 w-full"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title text-neutral">{item.name}</h2> 
                <p className="text-neutral" dangerouslySetInnerHTML= {{ __html: item.description }} ></p>
                <div className="flex flex-wrap gap-2 my-2">
                  {item.tags.map((tag) => (
                    <motion.span 
                      key={tag}
                      whileHover={{ scale: 1.1 }}
                      className="badge badge-primary badge-outline"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
                <div className="card-actions justify-between items-center mt-4">
                  <span className="text-xl font-bold text-neutral">${item.price}</span> 
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="btn btn-primary btn-sm"
                    onClick={() => addToCart(item)}
                  >
                    Add to Order
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Shopping Cart Indicator */}
      {cart.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 20,
            delay: 0.2 
          }}
          className="fixed bottom-8 right-8 lg:bottom-12 lg:right-12"
        >
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="btn btn-primary btn-circle btn-lg"
          >
            <ShoppingCart className="w-6 h-6" />
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 badge badge-secondary"
            >
              {cart.length}
            </motion.span>
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Menu;