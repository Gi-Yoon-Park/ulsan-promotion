"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Landmark, Waves as WhaleIcon, Calendar, Scroll } from "lucide-react";

const culturalSites = [
  {
    icon: Scroll,
    title: "반구대 암각화",
    period: "선사시대 (약 7,000년 전)",
    description: "세계 최고(最古)의 고래 사냥 그림이 새겨진 국보. 선사시대 사람들의 생활상을 생생하게 보여주는 세계적 문화유산.",
    badge: "국보 제285호",
    color: "from-amber-400 to-orange-600",
  },
  {
    icon: WhaleIcon,
    title: "울산 고래문화",
    period: "수천 년의 역사",
    description: "한반도 최대의 포경기지였던 울산. 장생포 고래박물관에서 고래와 함께한 울산의 역사를 만나보세요.",
    badge: "고래문화특구",
    color: "from-blue-400 to-cyan-600",
  },
  {
    icon: Landmark,
    title: "울산 12경",
    period: "자연과 문화의 조화",
    description: "태화강 십리대숲, 울산대교, 간절곶 등 울산을 대표하는 12곳의 명소. 각각의 장소가 품은 역사와 이야기.",
    badge: "관광명소",
    color: "from-green-400 to-emerald-600",
  },
  {
    icon: Calendar,
    title: "울산 축제",
    period: "연중 다양한 문화행사",
    description: "처용문화제, 울산큰애기놀이, 고래축제 등 전통과 현대가 어우러진 다채로운 축제가 사계절 펼쳐집니다.",
    badge: "문화행사",
    color: "from-purple-400 to-pink-600",
  },
];

export function CultureSection() {
  return (
    <section id="culture" className="py-24 bg-gradient-to-b from-white to-purple-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 text-base px-4 py-2 bg-purple-100 text-purple-700 hover:bg-purple-200">
            문화 & 역사
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">천년을 이어온</span>
            <br />
            <span className="text-gray-800">울산의 문화유산</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            선사시대부터 현대까지, 울산의 풍부한 역사와 살아있는 문화를 경험하세요
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {culturalSites.map((site, index) => {
            const Icon = site.icon;
            return (
              <motion.div
                key={site.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full card-hover border-0 shadow-lg overflow-hidden group bg-white">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${site.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-2xl font-bold text-gray-800">
                            {site.title}
                          </h3>
                          <Badge variant="outline" className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 text-purple-700 font-semibold">
                            {site.badge}
                          </Badge>
                        </div>
                        <p className="text-sm text-primary font-semibold mb-3">
                          {site.period}
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                          {site.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="bg-white rounded-3xl p-8 shadow-lg text-center border border-gray-100">
            <div className="text-5xl font-bold text-gradient mb-2">7,000+</div>
            <div className="text-gray-600">반구대 암각화 역사 (년)</div>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-lg text-center border border-gray-100">
            <div className="text-5xl font-bold text-gradient mb-2">12</div>
            <div className="text-gray-600">울산 12경 명소</div>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-lg text-center border border-gray-100">
            <div className="text-5xl font-bold text-gradient mb-2">365</div>
            <div className="text-gray-600">연중 문화 행사 (일)</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
