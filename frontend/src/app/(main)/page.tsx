import HeroSection from "@/components/home/HeroSection";
import BusinessSection from "@/components/home/BusinessSection";
import ProductShowcase from "@/components/home/ProductShowcase";
import PartnerSection from "@/components/home/PartnerSection";
import ClientSection from "@/components/home/ClientSection";
import NoticePopup from "@/components/home/NoticePopup";


export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-slate-50">
      {/* 리뉴얼 아내 팝업(내부 수정 완료 후 이 줄만 주석 처리하면 즉시 OFF!) */}
      <NoticePopup />

      {/* 컴포넌트를 조합하여 단일 책임 원칙을 준수하는 엔터프라이즈 패턴 */}
      <HeroSection />
      <BusinessSection />
      <ProductShowcase />
      {/* <PartnerSection /> */}
      <ClientSection />

    </main>
  );
}
