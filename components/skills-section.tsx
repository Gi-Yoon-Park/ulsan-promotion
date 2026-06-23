"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { skills, getAllCategories, getSkillsByCategory } from "@/lib/skills-data";
import { 
  Network, 
  Server, 
  Shield, 
  Radio, 
  Code,
  type LucideIcon 
} from "lucide-react";

const categoryIcons: Record<string, LucideIcon> = {
  "Network Infrastructure": Network,
  "Server Management": Server,
  "Monitoring & Security": Shield,
  "Broadcasting Tech": Radio,
  "Development": Code,
};

export function SkillsSection() {
  const categories = getAllCategories();

  return (
    <section id="skills" className="min-h-screen py-20 relative">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-gradient">Technical</span>{" "}
            <span className="text-white">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive skill set in network infrastructure, server management, and IT operations
          </p>
        </motion.div>

        <div className="space-y-12">
          {categories.map((category, categoryIndex) => {
            const categorySkills = getSkillsByCategory(category);
            const Icon = categoryIcons[category];

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    {category}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categorySkills.map((skill, skillIndex) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      delay={skillIndex * 0.05}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface SkillCardProps {
  skill: {
    name: string;
    level: number;
    description: string;
  };
  delay: number;
}

function SkillCard({ skill, delay }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.05, y: -5 }}
    >
      <Card className="h-full bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 hover:card-glow transition-all duration-300 group">
        <CardHeader>
          <div className="flex items-start justify-between mb-2">
            <CardTitle className="text-xl font-bold text-white group-hover:text-primary transition-colors">
              {skill.name}
            </CardTitle>
            <Badge 
              variant="outline" 
              className="font-mono text-xs border-primary/50 text-primary"
            >
              {skill.level}%
            </Badge>
          </div>
          <CardDescription className="text-muted-foreground">
            {skill.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary via-primary/80 to-primary rounded-full"
              style={{ 
                boxShadow: "0 0 10px rgba(0, 255, 65, 0.5)" 
              }}
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
