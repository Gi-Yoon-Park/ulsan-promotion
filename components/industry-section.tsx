"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Car, Ship, Factory, TrendingUp } from "lucide-react";

const industries = [
  {
    icon: Car,
    title: "자동차 산업",
    subtitle: "현대자동차",
    description: "세계 최대 규모의 단일 자동차 공장. 연간 140만 대 생산능력을 갖춘 글로벌 생산기지.",
    stats: [
      { label: "생산능력", value: "140만대/년" },
      { label: "수출액", value: "200억 달러" },
    ],
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: Ship,
    title: "조선 산업",
    subtitle: "현대중공업그룹",
    description: "세계 최고 수준의 조선기술. 초대형 컨테이너선부터 LNG선까지 모든 선종을 건조.",
    stats: [
      { label: "세계 점유율", value: "1위" },
      { label: "고용 인원", value: "3만명+" },
    ],
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    icon: Factory,
    title: "석유화학",
    subtitle: "SK에너지 · S-OIL",
    description: "국내 최대의 석유화학 단지. 정유, 석유화학, 비료 생산의 중심지.",
    stats: [
      { label: "정제능력", value: "하루 140만 배럴" },
      { label: "국내 비중", value: "40%" },
    ],
    gradient: "from-orange-500 to-red-600",
  },
];

export function IndustrySection() {
  return (
    <section id="industry" className="py-24 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 text-base px-4 py-2 bg-indigo-100 text-indigo-700 hover:bg-indigo-200">
            산업
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">대한민국 산업의</span>
            <br />
            <span className="text-gray-800">심장부, 울산</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            자동차, 조선, 석유화학 3대 주력 산업으로 대한민국 경제를 이끌어가는 산업 수도
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full card-hover border-0 shadow-xl overflow-hidden group bg-white">
                  <div className={`h-2 bg-gradient-to-r ${industry.gradient}`} />
                  <CardHeader>
                    <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${industry.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <CardTitle className="text-3xl font-bold text-gray-800 mb-2">
                      {industry.title}
                    </CardTitle>
                    <div className="text-primary font-semibold text-lg mb-4">
                      {industry.subtitle}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-gray-600 leading-relaxed">
                      {industry.description}
                    </p>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                      {industry.stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                          <div className="text-2xl font-bold text-gradient mb-1">
                            {stat.value}
                          </div>
                          <div className="text-sm text-gray-500">{stat.label}</div>
                        </div>
                      ))}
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
          className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-12 text-white shadow-2xl"
        >
          <div className="flex items-center justify-center mb-6">
            <TrendingUp className="h-12 w-12" />
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-4">
            대한민국 경제성장의 견인차
          </h3>
          <p className="text-xl text-center text-white/90 max-w-3xl mx-auto">
            울산의 산업생산액은 전국의 <span className="font-bold text-yellow-300">17.6%</span>를 차지하며,
            1인당 GRDP는 <span className="font-bold text-yellow-300">전국 1위</span>를 기록하고 있습니다.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
