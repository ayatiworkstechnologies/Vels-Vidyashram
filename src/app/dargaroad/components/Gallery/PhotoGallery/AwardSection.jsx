"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const AWARDS_DATA = {
  awards: [
    {
      title: "GRADE I & II - TERMINAL 1 EXAM - PROFICIENCY CERTIFICATE HOLDERS",
      id: 20,
      images: [ 
        "/dargaroad/events/pch-1.jpeg", 
        "/dargaroad/events/pch-2.jpeg",
        "/dargaroad/events/pch-3.jpeg",
        "/dargaroad/events/pch-4.jpeg",

      ],
    },

      {
      title: "GRADE XII - REVISION 1 & 2 EXAM PROFICIENCY CERTIFICATE HOLDERS",
      id: 19,
      images: [ 
        "/dargaroad/events/grade12-1.jpeg", 

      ],
    },

       {
      title: "GRADE XI - III MID TERM - PROFICIENCY CERTIFICATE HOLDERS",
      id: 18,
      images: [ 
        "/dargaroad/events/grade11-1.jpeg", 

      ],
    },

      {
      title: "GRADE IX - III MID TERM - PROFICIENCY CERTIFICATE HOLDERS",
      id: 17,
      images: [ 
        "/dargaroad/events/grade9-1.jpeg", 

      ],
    },

       {
      title: "GRADE VIII - TERMINAL 1 EXAM - PROFICIENCY CERTIFICATE HOLDERS",
      id: 16,
      images: [ 
        "/dargaroad/events/grade8-1.jpeg", 

      ],
    },

       {
      title: "GRADE VII - TERMINAL 1 EXAM - PROFICIENCY CERTIFICATE HOLDERS",
      id: 15,
      images: [ 
        "/dargaroad/events/grade7-1.jpeg", 

      ],
    },

      {
      title: "VELS PLUS - GRADE VI to X - TERMINAL 1 / III MID TERM / REVISION 1 & 2 EXAM - PROFICIENCY CERTIFICATE HOLDERS",
      id: 14,
      images: [ 
        "/dargaroad/events/velsplus-1.jpeg", 
        "/dargaroad/events/velsplus-2.jpeg",
        "/dargaroad/events/velsplus-3.jpeg",
        "/dargaroad/events/velsplus-4.jpeg",
        "/dargaroad/events/velsplus-5.jpeg",
        
      ],
    },

      {
      title: "GRADE VI - TERMINAL 1 EXAM - PROFICIENCY CERTIFICATE HOLDERS",
      id: 13,
      images: [ 
        "/dargaroad/events/grade6-1.jpeg", 

      ],
    },
        {
      title: "GRADE III - V - TERMINAL 1 EXAM - PROFICIENCY CERTIFICATE HOLDERS",
      id: 12,
      images: [ 
        "/dargaroad/events/grade3-1.jpeg", 
        "/dargaroad/events/grade3-2.jpeg",
        "/dargaroad/events/grade3-3.jpeg",

        
      ],
    },

        {
      title: "GRADE X - REVISION 1 & 2 EXAM PROFICIENCY CERTIFICATE HOLDERS",
      id: 11,
      images: [ 
        "/dargaroad/events/x-1.jpeg", 
        "/dargaroad/events/x-2.jpeg",
        "/dargaroad/events/x-3.jpeg",
        "/dargaroad/events/x-4.jpeg",
        "/dargaroad/events/x-5.jpeg",
        
      ],
    },
    {
      title: "TEACHER RECEIVING BEST TEACHING AWARD FROM CSSC ZONE 4 CLUSTER ",
      id: 41,
      images: [
        "/dargaroad/awards/img_14.jpeg",
      ],
    },
    {
      title: "GRADE XII - QUARTERLY EXAM PROFICIENCY CERTIFICATE HOLDERS",
      id: 40,
      images: [
        "/dargaroad/awards/img_13.jpeg",
      ],
    },
    {
      title: "GRADE IX - QUARTERLY EXAM PROFICIENCY CERTIFICATE HOLDERS",
      id: 39,
      images: [
        "/dargaroad/awards/img_11.jpeg",,"/dargaroad/awards/img_12.jpeg",
      ],
    },
    {
      title: "GRADE XI - QUARTERLY EXAM PROFICIENCY CERTIFICATE HOLDERS",
      id: 38,
      images: [
        "/dargaroad/awards/img_10.jpeg",
      ],
    },
    {
      title: " QUARTERLY EXAM PROFICIENCY CERTIFICATE HOLDERS",
      id: 37,
      images: [
        "/dargaroad/awards/img_09.jpeg",
      ],
    },
    {
      title: "Yuva Legacy Awards, The Tamil Nadu Legacy Summit 2025 15th October 2025",
      id: 36,
      images: [
        "/dargaroad/awards/image-8.png",
      ],
    },
    {
      title: "State Shooting Championship Vijayalakshmi Kandavel of Class 12 (NIOS) won 15 Gold Medals in 15 categories",
      id: 35,
      images: [
        "/dargaroad/awards/image-5.png","/dargaroad/awards/image-6.png",
      ],
    },
    {
      title: "Madhubun Publications - Hindi Diwas award",
      id: 34,
      images: [
        "/dargaroad/awards/image-4.png",
      ],
    },
    {
      title: "Shreshta Acharya Award by the Hindu Educational &amp ; Charitable trust Avadi",
      id: 33,
      images: [
        "/dargaroad/awards/image-3.png",
      ],
    },
    {
      title: " THE MOHINI BAKSHIT PRIZE 2025-26",
      id: 32,
      images: [
        "/dargaroad/awards/image-2.png",
      ],
    },
    {
      title: "Excellent School – National South Zone by Times Education Icons 2025-26, Chennai!",
      id: 31,
      images: [
        "/dargaroad/awards/image-7.png",
      ],
    }, 
    {
      title: " Teachers Receiving Vels Excellence Award",
      id: 30,
      images: [
        "/dargaroad/awards/img_1.png",
      ],
    },  
    {
      title: "Best Teacher Award Given by Tambaram Corporation 17th ward Public Welfare Association.",
      id: 29,
      images: [
        "/dargaroad/awards/img_2.png","/dargaroad/awards/img_3.png",
      ],
    },  
    {
      title: "GRADE I - PT 1 PROFICIENCY CERTIFICATE HOLDERS",
      id: 28,
      images: [
        "/dargaroad/awards/grade-i-pt1-1.jpeg","/dargaroad/awards/grade-i-pt1-2.jpeg","/dargaroad/awards/grade-i-pt1-3.jpeg",
      ],
    },
    {
      title: "GRADE I - PT 2 PROFICIENCY CERTIFICATE HOLDERS",
      id: 28,
      images: [
        "/dargaroad/awards/g-1-pt-1-1.jpeg","/dargaroad/awards/g-1-pt-1-2.jpeg","/dargaroad/awards/g-1-pt-1-3.jpeg",
      ],
    },
    {
      title: "GRADE II - PT 1 PROFICIENCY CERTIFICATE HOLDERS",
      id: 28,
      images: [
        "/dargaroad/awards/grade-ii-pt1-1.jpeg","/dargaroad/awards/grade-ii-pt1-2.jpeg",
      ],
    },
    {
      title: "GRADE II - PT 2 PROFICIENCY CERTIFICATE HOLDERS",
      id: 28,
      images: [
        "/dargaroad/awards/g-2-pt-2-1.jpeg","/dargaroad/awards/g-2-pt-2-2.jpeg","/dargaroad/awards/g-2-pt-2-3.jpeg",
      ],
    },
    {
      title: "GRADE III - PT 1 PROFICIENCY CERTIFICATE HOLDERS",
      id: 28,
      images: [
        "/dargaroad/awards/grade-2-p-2-1.jpeg","/dargaroad/awards/grade-2-p-2-.jpeg","/dargaroad/awards/grade-2-p-2-3.jpeg",
      ],
    },
    {
      title: "GRADE III - PT 2 PROFICIENCY CERTIFICATE HOLDERS",
      id: 28,
      images: [
        "/dargaroad/awards/g-3-pt-2-1.jpeg",
      ],
    },
    
    {
      title: "GRADE IV - PT 1 PROFICIENCY CERTIFICATE HOLDERS",
      id: 28,
      images: [
        "/dargaroad/awards/grade-iv-pt1.jpeg",
      ],
    },
    {
      title: "GRADE IV - PT 2 PROFICIENCY CERTIFICATE HOLDERS",
      id: 28,
      images: [
        "/dargaroad/awards/g-4-pt-2-1.jpeg",
      ],
    },
    {
      title: "GRADE V - PT 1 PROFICIENCY CERTIFICATE HOLDERS",
      id: 27,
      images: [
        "/dargaroad/awards/grade-v-pt1.jpeg",
      ],
    },
    {
      title: "GRADE V - PT 2 PROFICIENCY CERTIFICATE HOLDERS",
      id: 27,
      images: [
        "/dargaroad/awards/g-5-pt-2-1.jpeg",
      ],
    },
    
    {
      title: "GRADE VI - PT 1 PROFICIENCY CERTIFICATE HOLDERS",
      id: 27,
      images: [
        "/dargaroad/awards/grade-vi-pt1.jpeg",
      ],
    },
{
      title: "GRADE VI - PT 2 PROFICIENCY CERTIFICATE HOLDERS",
      id: 27,
      images: [
        "/dargaroad/awards/g-6-pt-2-1.jpeg",
      ],
    },
    {
      title: "GRADE VII - PT 1 PROFICIENCY CERTIFICATE HOLDERS",
      id: 26,
      images: [
        "/dargaroad/awards/grade-vii-pt1.jpeg",
      ],
    },
    {
      title: "GRADE VII - PT 2 PROFICIENCY CERTIFICATE HOLDERS",
      id: 26,
      images: [
        "/dargaroad/awards/g-7-pt-2-1.jpeg",
      ],
    },
    {
      title: "GRADE VIII - PT 1 PROFICIENCY CERTIFICATE HOLDERS",
      id: 25,
      images: [
        "/dargaroad/awards/grade-viii-pt1.jpeg",
      ],
    },
    {
      title: "GRADE VIII - PT 2 PROFICIENCY CERTIFICATE HOLDERS",
      id: 25,
      images: [
        "/dargaroad/awards/g-8-pt-2-1.jpeg",
      ],
    },
    {
      title: "Inter School Bhajan Competition",
      id: 24,
      images: [
        "/dargaroad/awards/Bhajan-1.jpeg", "/dargaroad/awards/Bhajan-2.jpg","/dargaroad/awards/Bhajan-3.jpg","/dargaroad/awards/Bhajan-4.jpg","/dargaroad/awards/Bhajan-5.jpg","/dargaroad/awards/Bhajan-6.jpg",
      ],
    },
    {
      title: "GRADE XI - I MID TERM PROFICIENCY CERTIFICATE HOLDERS",
      id: 23,
      images: [
        "/dargaroad/awards/GRADE_XI-I_MIDTERM1.jpeg", "/dargaroad/awards/GRADE_XI-I_MIDTERM2.jpeg",
      ],
    },
    {
      title: "GRADE XII - III MID TERM PROFICIENCY CERTIFICATE HOLDERS",
      id: 22,
      images: [
        "/dargaroad/awards/GRADE_XII-III_MIDTERM.jpeg", 
      ],
    },
    {
      title: "GRADE X - III MID TERM PROFICIENCY CERTIFICATE HOLDERS",
      id: 21,
      images: [
        "/dargaroad/awards/GRADE_X-III_MIDTERM.jpeg", 
      ],
    },
    {
      title: "GRADE IX - II MID TERM PROFICIENCY CERTIFICATE HOLDERS",
      id: 20,
      images: [
        "/dargaroad/awards/GRADE_IX-II_MIDTERM.jpeg", 
      ],
    },
     {
      title: "Grade X - I Mid Term Proficiency Holders",
      id: 19,
      images: [
        "/dargaroad/awards/term-1.jpeg","/dargaroad/awards/term-2.jpeg", "/dargaroad/awards/term-3.jpeg","/dargaroad/awards/term-4.jpeg", "/dargaroad/awards/term-5.jpeg"
      ],
    },
       {
      title: "P. Navaneetha Krishnan of Grade X C (Under-15 category)",
      id: 18,
      images: [
        "/dargaroad/awards/teacher.jpeg",
      ],
    },
         {
      title: "Grade XII - I Mid Term Proficiency Holders",
      id: 17,
      images: [
        "/dargaroad/awards/std-mid.jpeg",
      ],
    },
          {
      title: "Grade XII - II Mid Term Proficiency Holders",
      id: 16,
      images: [
        "/dargaroad/awards/std-xii.jpeg",
      ],
    },
      {
      title: "Grade X - II Mid Term Proficiency Holders",
      id: 15,
      images: [
        "/dargaroad/awards/std-x.jpeg",
      ],
    },
    {
      title: "Grade IX - I Mid Term Proficiency Holders",
      id: 14,
      images: [
        "/dargaroad/awards/std.jpeg",
      ],
    },
    {
      title: "SOF -National Science Olympiad (NSO) – Medal Holders",
      id: 1,
      images: [
        "/dargaroad/awards/nso.png",
      ],
    },
    {
      title: "Grade 6 -PT4 Proficiency certificate holders",
      id: 2,
      images: [
        "/dargaroad/awards/grade-6-1.png",
        "/dargaroad/awards/grade-6-2.png",
 
      ],
    },
    {
      title: "Grade 5-PT4 Proficiency certificate holders",
      id: 3,
      images: [
        "/dargaroad/awards/grade-5.png",
       
      ],
    },
    {
      title: "Grade 2 -PT4 Proficiency certificate holders",
      category: "Excellence",
      id: 4,
      images: [
        "/dargaroad/awards/grade-2-1.png",
        "/dargaroad/awards/grade-2-2.png",
        "/dargaroad/awards/grade-2-3.png",
        "/dargaroad/awards/grade-2-4.png",
       
      ],
    },
    {
      title: "Grade 1 -PT4 Proficiency certificate holders",
      id: 5,
      images: [
        "/dargaroad/awards/grade-1-1.png",
        "/dargaroad/awards/grade-1-2.png"
       
      ],
    },
    {
      title: "SOF International English Olympiad (IEO) – Medal Holders",
      category: "Technology",
      id: 6,
      images: [
        "/dargaroad/awards/ieo-1.png",
        "/dargaroad/awards/ieo-2.png",
        "/dargaroad/awards/ieo-3.png",

       
      ],
    },
    {
      title: "SOF OLYMPIAD – INTERNATIONAL GENERAL KNOWLEDGE OLYMPIAD(IGKO) MEDAL HOLDERS",
     
      id: 7,
      images: [
        "/dargaroad/awards/igko.png",
       
      ],
    },
    {
      title: "SOF International Commerce Olympiad (ICO) – Medal Holders",
      category: "Arts",
      id: 8,
      images: [
        "/dargaroad/awards/ico.png",

      ],
    },
      {
      title: "Grade 2 – PT 3 merit certificate holders",
      id: 9,
      images: [
        "/dargaroad/awards/grade-pt3-1.png",
        "/dargaroad/awards/grade-pt3-2.png",
        "/dargaroad/awards/grade-pt3-3.png",
        "/dargaroad/awards/grade-pt3-4.png",
        "/dargaroad/awards/grade-pt3-5.png",
      ],
    },
        {
      title: "Women Edupreneur Award at the Times Education Icons 2025-26",
      id: 10,
      images: [
        "/dargaroad/awards/women-1.png",
        "/dargaroad/awards/women-2.png",
        "/dargaroad/awards/women-3.png",

      ],
    },
            {
      title: "Grade 1-PT 3 merit certificate holders",
      id: 11,
      images: [
        "/dargaroad/awards/grade1-pt3-1.png",
        "/dargaroad/awards/grade1-pt3-2.png",
        "/dargaroad/awards/grade1-pt3-3.png",
        "/dargaroad/awards/grade1-pt3-4.png",
     
      ],
    },
    {
      title: "Terminal 1 Proficiency Certificate Holders – Grade 5",
        id: 12,
      images: [
        "/dargaroad/awards/grade5-1.png",
        "/dargaroad/awards/grade5-2.png",
        "/dargaroad/awards/grade5-3.png",
      ],
    },
     {
      title: "Grade 3 – PT 3 merit certificate holders",
        id: 13,
      images: [
        "/dargaroad/awards/grade3-1.png",
        "/dargaroad/awards/grade3-2.png",
     
      ],
    },

  ],
};

export default function AwardSection() {
  const [carouselStates, setCarouselStates] = useState({});
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [activeImages, setActiveImages] = useState([]);

  // Initialize carousel states
  useEffect(() => {
    const states = {};
    AWARDS_DATA.awards.forEach((award) => {
      if (award.images.length > 1) {
        states[award.id] = 0;
      }
    });
    setCarouselStates(states);
  }, []);

  // Auto-advance carousels
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselStates((prev) => {
        const newStates = { ...prev };
        Object.keys(newStates).forEach((key) => {
          const id = parseInt(key);
          const award = AWARDS_DATA.awards.find((a) => a.id === id);
          if (award && award.images.length > 1) {
            newStates[key] =
              (newStates[key] + 1) % award.images.length;
          }
        });
        return newStates;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleCarouselClick = (awardId, direction, e) => {
    e.stopPropagation();
    const award = AWARDS_DATA.awards.find((a) => a.id === awardId);
    if (!award || award.images.length <= 1) return;

    setCarouselStates((prev) => {
      const currentIndex = prev[awardId] || 0;
      const newIndex =
        direction === "next"
          ? (currentIndex + 1) % award.images.length
          : (currentIndex - 1 + award.images.length) %
            award.images.length;
      return { ...prev, [awardId]: newIndex };
    });
  };

  // Open lightbox with that award’s images
  const openLightbox = (award) => {
    if (!award.images || award.images.length === 0) return;
    setActiveImages(award.images);
    setSelectedIndex(0);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % activeImages.length);
  };

  const handlePrev = () => {
    setSelectedIndex(
      (prev) => (prev - 1 + activeImages.length) %
        activeImages.length
    );
  };

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 w-full">
        {AWARDS_DATA.awards.map((award, i) => {
          const images = award.images || [];
          const hasMultiple = images.length > 1;
          const currentIndex = carouselStates[award.id] || 0;
          const currentImage = images[currentIndex] || images[0];

          return (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="relative overflow-hidden rounded-3xl bg-white group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 h-[260px]"
              whileHover={{ y: -6 }}
              onClick={() => openLightbox(award)}
            >
              <div className="relative h-full w-full">
                {/* Image Slider */}
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${award.id}-${currentIndex}`}
                    src={currentImage}
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="h-full w-full object-cover"
                    alt={award.title}
                  />
                </AnimatePresence>

                {/* Navigation Arrows */}
                {hasMultiple && (
                  <>
                    <button
                      onClick={(e) =>
                        handleCarouselClick(award.id, "prev", e)
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all z-10"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={(e) =>
                        handleCarouselClick(award.id, "next", e)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all z-10"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Title */}
                <div className="absolute bottom-4 left-4 right-4 text-white font-secondary">
                  {award.title}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 text-white"
            >
              <X size={28} />
            </button>

            {/* Big image */}
            <div
              className="max-w-5xl w-full h-[65vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImages[selectedIndex]}
                className="max-w-full max-h-full object-contain rounded-xl"
                alt=""
              />
            </div>

            {/* Thumbnails */}
            <div
              className="flex gap-3 mt-6 overflow-x-auto max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {activeImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-20 h-16 rounded-lg overflow-hidden border-2 ${
                    selectedIndex === idx
                      ? "border-white"
                      : "border-white/30 opacity-70"
                  }`}
                >
                  <img
                    src={img}
                    className="w-full h-full object-cover"
                    alt=""
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
