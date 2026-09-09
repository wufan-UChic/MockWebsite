import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Home } from 'lucide-react';
import "../app/global.css";

const ReservationPage = () => {
  {/* Just for fun :D */}
  const phoneNumber = "(281) 398-1866";

  function handleCallClick(event: React.MouseEvent<HTMLButtonElement, MouseEvent>): void {
    event.preventDefault();
    window.location.href = `tel:${phoneNumber.replace(/[^0-9]/g, '')}`;
  }

  return (
    <div className="min-h-screen bg-base-200 text-neutral"> 
      <div className="justify-start items=left">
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
      </div>
      <div className="flex flex-col items-center justify-center min-h-screen p-6 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center w-full max-w-2xl mx-auto"
        >
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold mb-8 text-primary tracking-tight"
          >
            Make a Reservation
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl mb-16 max-w-xl mx-auto leading-relaxed text-neutral" 
          >
            We'd love to prepare a special table for you. Give us a call to make your reservation.
          </motion.p>
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-base-100 rounded-2xl shadow-xl p-10 md:p-12 mb-12 mx-auto max-w-xl mt-8"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCallClick}
              className="flex flex-col items-center justify-center min-h-[300px] w-full group rounded-xl hover:bg-base-200/50 transition-colors duration-200"
            >
              <motion.div 
                className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200 mb-6"
                whileHover={{ rotate: 15 }}
              >
                <Phone className="w-12 h-12 text-primary" />
              </motion.div>
              <div className="space-y-3">
                <p className="text-4xl md:text-5xl font-bold text-primary tracking-wide">
                  {phoneNumber}
                </p>
                <p className="text-base opacity-70 text-neutral">Tap to call</p> 
              </div>
            </motion.button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg space-y-3 max-w-md mx-auto"
          >
            <p className="font-medium text-xl mb-4 text-neutral">Reservation Hours</p> 
            <p className="opacity-75 text-neutral">Tuesday - Sunday: 2:00 PM - 10:00 PM</p> 
            <p className="opacity-75 text-neutral">Closed Mondays</p> 
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg space-y-3 max-w-md mx-auto"
          >
            <p className="font-medium text-xl mb-4 text-neutral">Reservation Hours</p> 
            <p className="opacity-75 text-neutral">Tuesday - Sunday: 2:00 PM - 10:00 PM</p> 
            <p className="opacity-75 text-neutral">Closed Mondays</p> 
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
export default ReservationPage;