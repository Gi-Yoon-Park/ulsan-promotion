"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const titles = [
  "System Administrator_",
  "Network Engineer_",
  "Server Specialist_",
  "Infrastructure Expert_"
];

export function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentTitle.length) {
          setDisplayText(currentTitle.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

  const scrollToSkills = () => {
    document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <MatrixBackground />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-primary font-mono text-sm md:text-base tracking-wider"
            >
              {">"} SYSTEM ONLINE
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
              <span className="text-gradient glow-effect">UBC</span>
              <br />
              <span className="text-white">Network Specialist</span>
            </h1>
            
            <div className="h-16 md:h-20 flex items-center justify-center">
              <p className="text-xl md:text-2xl lg:text-3xl font-mono text-primary">
                {displayText}
                <span className="animate-pulse">|</span>
              </p>
            </div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Network & Server Infrastructure Specialist
              <br />
              at{" "}
              <span className="text-white font-semibold">
                Ulsan Broadcasting Corporation
              </span>
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <Button
              size="lg"
              onClick={scrollToSkills}
              className="group bg-primary hover:bg-primary/80 text-primary-foreground font-mono text-base px-8 py-6 card-glow transition-all duration-300 hover:scale-105"
            >
              View Technical Stack
              <ChevronDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
      
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="h-8 w-8 text-primary/50" />
      </motion.div>
    </section>
  );
}

function MatrixBackground() {
  const [mounted, setMounted] = useState(false);
  const [characters] = useState(() =>
    [...Array(20)].map(() => ({
      text: Array.from({ length: 20 }, () =>
        String.fromCharCode(0x30a0 + Math.floor(Math.random() * 96))
      ).join(""),
      left: Math.random() * 100,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 3,
    }))
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden opacity-20">
      <div className="grid-pattern absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      
      {mounted &&
        characters.map((char, i) => (
          <motion.div
            key={i}
            className="absolute text-primary font-mono text-xs opacity-30"
            style={{
              left: `${char.left}%`,
              top: -20,
            }}
            animate={{
              y: ["0vh", "110vh"],
            }}
            transition={{
              duration: char.duration,
              repeat: Infinity,
              delay: char.delay,
              ease: "linear",
            }}
          >
            {char.text}
          </motion.div>
        ))}
    </div>
  );
}
