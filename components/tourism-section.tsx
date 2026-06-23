"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trees, Waves, Mountain, Camera } from "lucide-react";

const attractions = [
  {
    icon: Trees,
    title: "태화강 국가정원",
    description: "도심 속 생태 낙원",
    details: "십리대숲과 계절마다 피어나는 꽃들이 어우러진 한국 최초의 국가정원. 연중 200만 명이 찾는 울산의 자랑.",
    tags: ["국가정원", "생태", "산책"],
    color: "from-green-400 to-emerald-600",
  },
  {
    icon: Waves,
    title: "대왕암공원",
    description: "동해의 절경",
    details: "신라 문무대왕의 전설이 깃든 바위와 해안 절벽. 일출 명소로 유명하며 등대와 출렁다리가 볼거리.",
    tags: ["일출", "해안", "역사"],
    color: "from-blue-400 to-cyan-600",
  },
  {
    icon: Mountain,
    title: "간절곶",
    description: "한반도 최동단",
    details: "한반도에서 해가 가장 먼저 뜨는 곳. 거대한 소망우체통과 아름다운 등대가 있는 일출 성지.",
    tags: ["일출", "등대", "포토존"],
    color: "from-orange-400 to-red-600",
  },
  {
    icon: Camera,
    title: "울산대공원",
    description: "도시의 휴식처",
    details: "3.7km²의 광활한 공간에 장미원, 나비생태관, 동물원까지. 가족과 함께 즐기는 종합 공원.",
    tags: ["공원", "가족", "동물원"],
    color: "from-purple-400 to-pink-600",
  },
];

export function TourismSection() {
  return (
    <section id="tourism" className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 text-base px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200">
            관광
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">자연이 선사하는</span>
            <br />
            <span className="text-gray-800">울산의 아름다움</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            태화강부터 동해의 해안선까지, 울산의 명소를 만나보세요
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {attractions.map((attraction, index) => {
            const Icon = attraction.icon;
            return (
              <motion.div
                key={attraction.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full card-hover border-0 shadow-lg overflow-hidden group">
                  <div className={`h-3 bg-gradient-to-r ${attraction.color}`} />
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${attraction.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-800">
                      {attraction.title}
                    </CardTitle>
                    <CardDescription className="text-base font-semibold text-gray-500">
                      {attraction.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {attraction.details}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {attraction.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="bg-gray-50 text-gray-700 border-gray-200"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
