"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const galleryImages = [
  {
    id: 1,
    title: "태화강 국가정원",
    category: "자연",
    color: "bg-gradient-to-br from-green-400 to-emerald-600",
  },
  {
    id: 2,
    title: "대왕암공원 일출",
    category: "자연",
    color: "bg-gradient-to-br from-orange-400 to-red-600",
  },
  {
    id: 3,
    title: "울산대교 야경",
    category: "도시",
    color: "bg-gradient-to-br from-blue-400 to-indigo-600",
  },
  {
    id: 4,
    title: "현대자동차 공장",
    category: "산업",
    color: "bg-gradient-to-br from-gray-400 to-gray-700",
  },
  {
    id: 5,
    title: "반구대 암각화",
    category: "문화",
    color: "bg-gradient-to-br from-amber-400 to-brown-600",
  },
  {
    id: 6,
    title: "간절곶 등대",
    category: "자연",
    color: "bg-gradient-to-br from-cyan-400 to-blue-600",
  },
  {
    id: 7,
    title: "조선소 전경",
    category: "산업",
    color: "bg-gradient-to-br from-slate-400 to-slate-700",
  },
  {
    id: 8,
    title: "울산대공원",
    category: "자연",
    color: "bg-gradient-to-br from-pink-400 to-purple-600",
  },
];

const categories = ["전체", "자연", "도시", "산업", "문화"];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("전체");

  const filteredImages = selectedCategory === "전체" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-purple-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 text-base px-4 py-2 bg-pink-100 text-pink-700 hover:bg-pink-200">
            갤러리
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">사진으로 만나는</span>
            <br />
            <span className="text-gray-800">울산의 순간들</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            울산의 아름다운 풍경과 역동적인 모습을 담은 갤러리
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-primary"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className="overflow-hidden card-hover border-0 shadow-lg group cursor-pointer">
                  <div className={`aspect-square ${image.color} relative`}>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white p-6">
                        <div className="text-4xl mb-3">📷</div>
                        <h3 className="text-xl font-bold drop-shadow-lg">
                          {image.title}
                        </h3>
                      </div>
                    </div>
                    <Badge className="absolute top-4 right-4 bg-white/90 text-gray-800 border-0">
                      {image.category}
                    </Badge>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredImages.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-gray-500"
          >
            선택한 카테고리에 이미지가 없습니다.
          </motion.div>
        )}
      </div>
    </section>
  );
}
