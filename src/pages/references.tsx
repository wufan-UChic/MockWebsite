import React from 'react';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import "../app/global.css";
const References: React.FC = () => {
    const sources = [
        {citation: "“Beetroot Carpaccio.” Good Food, www.bbcgoodfood.com/recipes/beetroot-carpaccio."},
        {citation: "“Blocked Page.” Weddingjournalonline.com, 2025, www.weddingjournalonline.com/15-cute-creative-cocktails-to-personalise-your-wedding-day/. Accessed 27 Jan. 2025."},
        {citation: "“Delicious Recipes Using Fresh Farm Ingredients – CountryBloom Market.” Ecoheritage.store, Dec. 2024, ecoheritage.store/delicious-recipes-using-fresh-farm-ingredients/. Accessed 27 Jan. 2025."},
        {citation: "“Docs - Motion.” Motion.dev, 2024, motion.dev/docs."},
        {citation: "“Documentation - Tailwind CSS.” Tailwindcss.com, v2.tailwindcss.com/docs."},
        {citation: "“Free Busy Kitchen Action Image | Download at StockCake.” Stockcake.com, StockCake, 2025, stockcake.com/i/busy-kitchen-action_1370142_745556?signup=true. Accessed 27 Jan. 2025."},
        {citation: "“Lucide Icons.” Lucide, lucide.dev/icons/."},
        {citation: "“Ninja Test Kitchen.” Ninja Test Kitchen, 2025, ninjatestkitchen.com/recipe/low-sugar-lavender-ice-cream/bowl-balls-old-table-selective-focus-image96836814. Accessed 27 Jan. 2025."},
        {citation: "“Summer Fruit Crumble with Einkorn.” Jovial Foods, Sept. 2020, jovialfoods.com/recipes/einkorn-summer-fruit-crumble-recipe/. Accessed 27 Jan. 2025."},
        {citation: "“Vercel. “Getting Started | Next.js.” Nextjs.org, 2024, nextjs.org/docs.”"},
        {citation: "Elengold, Landon. “Plant Food for Vegetables: Nourishing Your Garden’s Bounty.” Blooms, 3 Nov. 2023, getblooms.com/blogs/news/plant-food-for-vegetables-nourishing-your-gardens-bounty. Accessed 27 Jan. 2025."},
        {citation: "Frugal Village. “Save Money by Making Your Own Fancy Coffee Drinks.” Frugal Village Forums, 13 Aug. 2018, www.frugalvillage.com/threads/save-money-by-making-your-own-fancy-coffee-drinks.249209/. Accessed 27 Jan. 2025."},
        {citation: "Crazy Vegan. “Buddha Bowl.” Crazy Vegan Kitchen, 18 June 2024, www.crazyvegankitchen.com/spicy-buddha-bowl/. Accessed 27 Jan. 2025."},
        {citation: "Heartland Cooking. “Garden-Fresh Zucchini Linguine.” Heartlandcooking.com, 19 July 2024, heartlandcooking.com/recipe/garden-fresh-zucchini-linguine. Accessed 27 Jan. 2025."},
        {citation: "Hill, Shaun. “Chocolate Torte Recipe.” Great British Chefs, 18 May 2015, www.greatbritishchefs.com/recipes/chocolate-torte-recipe. Accessed 27 Jan. 2025."},
        {citation: "Joanne, and Joanne. “Curried Root Vegetable Pot Pies - Joanne Eats Well with Others.” Joanne Eats Well with Others - Mostly Ridiculous Always Delicious, 13 Nov. 2014, joanne-eatswellwithothers.com/2014/11/curried-root-vegetable-pot-pies.html. Accessed 27 Jan. 2025."},
        {citation: "Jordan, Julia. “Garden Fresh Bruschetta Recipe.” Julias Simply Southern, 8 July 2020, juliassimplysouthern.com/2020/07/garden-fresh-bruschetta-recipe.html. Accessed 27 Jan. 2025."},
        {citation: "La Tourangelle. “La Tourangelle.” La Tourangelle, 16 July 2021, latourangelle.com/blogs/general/food-plating-7-tips-for-plating-your-food-like-a-chef."},
        {citation: "Med Center Mazda. “Med Center Mazda.” Med Center Mazda, Feb. 2021, www.medcentermazda.com/add-a-fresh-flare-to-your-food/. Accessed 27 Jan. 2025."},
        {citation: "“Ninja Test Kitchen.” Ninja Test Kitchen, 2025, ninjatestkitchen.com/recipe/low-sugar-lavender-ice-cream/bowl-balls-old-table-selective-focus-image96836814. Accessed 27 Jan. 2025."},
        {citation: "Tanis, David. “Creamy Wild Mushroom and Parsnip Soup.” NYT Cooking, 2025, cooking.nytimes.com/recipes/1013910-creamy-wild-mushroom-and-parsnip-soup. Accessed 27 Jan. 2025."},
        {citation: "Wilson, Caroline. “Refreshing Herb-Infused Cocktail & Mocktail Recipes Straight from the Garden.” Painters Greenhouse, 18 Apr. 2023, www.paintersgreenhouse.com/post/refreshing-herb-infused-cocktail-mocktail-recipes-straight-from-the-garden. Accessed 27 Jan. 2025."}
    ];

    return (
        <div className="min-h-screen bg-base-200 py-12 px-4">
          <div className="max-w-4xl mx-auto relative">
            {/* Home Button */}
            <motion.a
              href="/"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary btn-circle absolute -left-16 top-0 shadow-lg hover:shadow-xl transition-shadow fixed"
            >
              <Home className="w-5 h-5" />
            </motion.a>
    
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h1 className="text-3xl font-bold text-base-content">References</h1>
              <div className="h-1 w-24 bg-primary mx-auto mt-4 rounded-full" />
            </motion.div>
    
            {/* References List */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-base-100 flex items-center justify-center p-8"
                >
                <div className="w-full max-w-3xl items-center justify-center ">
                    <ul className="space-y-8">
                    {sources.map((source, index) => (
                        <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="group"
                        >
                        <a
                            href={source.citation}
                            className="block p-6 hover:bg-base-200 transition-all duration-200"
                        >
                            <p className="text-xl text-primary group-hover:text-primary-focus transition-colors duration-200">
                            {source.citation}
                            </p>
                        </a>
                        </motion.li>
                    ))}
                    </ul>
                </div>
                </motion.div>
          </div>
        </div>
      );
};

export default References;