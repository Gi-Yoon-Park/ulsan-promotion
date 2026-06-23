import { UlsanHero } from "@/components/ulsan-hero";
import { TourismSection } from "@/components/tourism-section";
import { IndustrySection } from "@/components/industry-section";
import { CultureSection } from "@/components/culture-section";
import { GallerySection } from "@/components/gallery-section";
import { ChatWidget } from "@/components/chat-widget";

export default function Home() {
  return (
    <main className="relative">
      <UlsanHero />
      <TourismSection />
      <IndustrySection />
      <CultureSection />
      <GallerySection />
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-gradient">울산광역시</h3>
              <p className="text-gray-300 leading-relaxed">
                산업과 자연이 공존하는 동쪽의 빛,
                <br />
                찬란한 미래를 향해 나아가는 울산
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">주요 관광지</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• 태화강 국가정원</li>
                <li>• 대왕암공원</li>
                <li>• 간절곶</li>
                <li>• 울산대공원</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">문화유산</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• 반구대 암각화 (국보)</li>
                <li>• 장생포 고래박물관</li>
                <li>• 울산 12경</li>
                <li>• 처용문화제</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>© 2026 울산광역시. 이 페이지는 울산 홍보 목적으로 제작되었습니다.</p>
            <p className="mt-2 text-sm">Made with Next.js & Tailwind CSS</p>
          </div>
        </div>
      </footer>
      <ChatWidget />
    </main>
  );
}
