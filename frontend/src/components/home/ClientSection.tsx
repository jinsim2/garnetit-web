"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, X, ExternalLink } from "lucide-react";

// 1. 고객사 데이터 타입 정의(desc, url은 선택 사항으로 설계!)
interface ClientItem {
    name: string;
    logo: string;
    desc?: string; // 필요할 때만 입력(예: 공공기관, 통신사)
    url?: string;  // 필요할 때만 입력(입력 시 클릭하면 새 탭 이동)
}

const CLIENTS: ClientItem[] = [
    // { name: "케이티", desc: "통신사", logo: "/clients/kt.png", url: "https://www.kt.com" },
    { name: "케이티(KT)", logo: "/clients/kt.png" },
    { name: "부산광역시", logo: "/clients/부산광역시.png" },
    { name: "부산광역시 16개 구군청", logo: "/clients/부산광역시_구군청.png" },
    { name: "부산시설공단", logo: "/clients/부산시설공단.png" },
    { name: "아르피나", logo: "/clients/아르피나.png" },
    { name: "부산광역시교육청", logo: "/clients/부산광역시교육청.png" },
    { name: "부산에듀.넷", logo: "/clients/부산에듀넷.png" },
    { name: "국민건강보험", logo: "/clients/국민건강보험.png" },
    { name: "원자력병원", logo: "/clients/원자력병원.png" },
    { name: "고신대학교복음병원", logo: "/clients/고신대학교복음병원.png" },
    { name: "파나시아", logo: "/clients/파나시아.png" },
    { name: "대한민국 국방부", logo: "/clients/대한민국_국방부.png" },
    { name: "대한민국해군", logo: "/clients/대한민국해군.png" },


];

export default function ClientSection() {
    // 1. 전체보기 모달 열림/닫힘 상태
    const [isModalOpen, setIsModalOpen] = useState(false);

    // 2. 자동 롤링 + 모바일 터치 슬라이드를 동시에 지원하는 스크롤 컨테이너 Ref & 일시정지 상태
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const container = scrollRef.current;
        if (!container) return;

        let animationFrameId: number;
        // 소수점 단위 스크롤 누적을 위한 변수 (부드러운 속도 제어)
        let exactScroll = container.scrollLeft;

        const step = () => {
            if (!isPaused && !isModalOpen && container) {
                exactScroll += 0.6; // 숫자 조절로 롤링 속도 제어 (0.5 ~ 1.0)
                // 원본 배열 길이(전체 폭의 절반)만큼 지나가면 감쪽같이 0으로 되돌려 무한 루프 구현
                if (exactScroll >= container.scrollWidth / 2) {
                    exactScroll = 0;
                }
                container.scrollLeft = exactScroll;
            } else if (container) {
                // 사용자가 손가락으로 직접 밀었을 때의 위치값을 그대로 이어받음!
                exactScroll = container.scrollLeft;
            }
            animationFrameId = requestAnimationFrame(step);
        };
        animationFrameId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(animationFrameId);
    }, [isPaused, isModalOpen]);

    // 💡 고객사 수가 적을 때(예: 2~4개)도 화면을 꽉 채워 부드럽게 무한 롤링되도록 트랙 배열 생성
    const rollingClients =
        CLIENTS.length < 6
            ? [...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS]
            : [...CLIENTS, ...CLIENTS];

    return (
        <section className="py-16 bg-white border-y border-slate-100 overflow-hidden">
            {/* 상단 헤더: Our Clients 타이틀 & 심플한 텍스트형 '전체보기 →' 링크 */}
            <div className="container mx-auto px-6 lg:px-12 mb-8 flex items-center justify-between">
                <div className="hidden sm:block w-24" /> {/* 데스크톱 중앙 정렬 균형용 투명 여백 */}
                <h3 className="text-slate-400 font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase">
                    Our Customers
                </h3>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="group flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-400 hover:text-[#C1121F] transition-colors cursor-pointer"
                >
                    전체보기
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            <div className="relative w-full flex overflow-hidden group">
                {/* 1. 양쪽 그라데이션 마스크: 모바일에서는 좁게(w-10), 데스크톱에서는 넓게(md:w-32) */}
                <div className="absolute top-0 left-0 w-10 md:w-32 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-10 md:w-32 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

                {/* 2. 무한 롤링 + 모바일 터치 스와이프 트랙 (overflow-x-auto + hide-scrollbar) */}
                <div
                    ref={scrollRef}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    onTouchStart={() => setIsPaused(true)}
                    onTouchEnd={() => {
                        // 모바일에서 손가락을 뗀 뒤 관성 스크롤이 끝날 때쯤(1.2초 후) 다시 자동 롤링 재개
                        setTimeout(() => setIsPaused(false), 1200);
                    }}
                    className="flex w-full overflow-x-auto hide-scrollbar py-2"
                >
                    <div className="flex w-max">
                        {rollingClients.map((client, idx) => {
                            // url이 있으면 <a>, 없으면 <div>로 동적 렌더링
                            const Wrapper = client.url ? "a" : "div";
                            const linkProps = client.url
                                ? { href: client.url, target: "_blank", rel: "noopener noreferrer" }
                                : {};

                            return (
                                <Wrapper
                                    key={idx}
                                    {...linkProps}
                                    className={`relative flex flex-col items-center justify-center w-44 h-24 mx-2 md:w-64 md:h-28 md:mx-4 bg-white border border-slate-100 rounded-xl hover:border-[#C1121F]/30 hover:shadow-lg transition-all duration-300 group/card overflow-hidden shrink-0 ${client.url ? "cursor-pointer" : "cursor-default"
                                        }`}
                                >
                                    {/* 로고 이미지 영역 (로고가 있을 때만 호버 시 살짝 위로 이동 + 축소) */}
                                    <div
                                        className={`relative w-full h-full flex items-center justify-center transition-all duration-500 ${client.logo
                                            ? "transform group-hover/card:-translate-y-3 group-hover/card:scale-75"
                                            : ""
                                            }`}
                                    >
                                        {client.logo ? (
                                            <Image
                                                src={client.logo}
                                                alt={client.name}
                                                fill
                                                className="object-contain px-6 py-4 grayscale opacity-45 group-hover/card:grayscale-0 group-hover/card:opacity-100 transition-all duration-500"
                                            />
                                        ) : (
                                            <span className="text-base md:text-lg font-extrabold text-slate-400 group-hover/card:text-slate-900 transition-colors duration-300 px-4 text-center">
                                                {client.name}
                                            </span>
                                        )}
                                    </div>

                                    {/* 💡 하단 텍스트 영역: 로고가 있는 카드에서 호버 시 고객사 이름(+ 선택적 desc) 표시 */}
                                    {client.logo && (
                                        <div className="absolute bottom-0 left-0 w-full text-center pt-4 pb-2.5 bg-gradient-to-t from-white via-white/95 to-transparent transform translate-y-full opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-300">
                                            <span className="block text-xs md:text-sm font-bold text-slate-900 leading-tight">
                                                {client.name}
                                            </span>
                                            {client.desc && (
                                                <span className="block text-[11px] font-semibold text-[#C1121F] mt-0.5">
                                                    {client.desc}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </Wrapper>
                            );

                        })};
                    </div>
                </div>
            </div>

            {/* 3. 전체 파트너사 한눈에 보기 모달 (Modal) */}
            {isModalOpen && (
                <div
                    onClick={() => setIsModalOpen(false)}
                    className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-3xl max-w-3xl w-full p-6 md:p-8 shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200 max-h-[85vh] flex flex-col"
                    >
                        {/* 모달 헤더 */}
                        <div className="flex items-start justify-between pb-5 border-b border-slate-100">
                            <div>
                                <span className="text-[11px] font-bold tracking-widest text-[#C1121F] uppercase">
                                    OUR CUSTOMERS
                                </span>
                                <h4 className="text-xl md:text-2xl font-bold text-slate-900 mt-1">
                                    가넷정보기술 주요 고객사
                                </h4>
                                <p className="text-xs md:text-sm text-slate-500 mt-1">
                                    가넷정보기술과 함께 안전하고 신뢰할 수 있는 IT 인프라를 구축한 주요 고객사입니다.
                                </p>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* 모달 본문: 고객사 그리드 (카드를 bg-white로 맞춰 JPG 로고도 깔끔하게 녹아듦!) */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4 mt-6 overflow-y-auto pr-1">
                            {CLIENTS.map((client, idx) => {
                                const Wrapper = client.url ? "a" : "div";
                                const linkProps = client.url
                                    ? { href: client.url, target: "_blank", rel: "noopener noreferrer" }
                                    : {};

                                return (
                                    <Wrapper
                                        key={idx}
                                        {...linkProps}
                                        className={`group/item relative flex flex-col items-center justify-between p-4 md:p-5 bg-white rounded-2xl border border-slate-100 hover:border-[#C1121F]/30 hover:shadow-md transition-all duration-300 ${client.url ? "cursor-pointer" : "cursor-default"
                                            }`}
                                    >
                                        {/* 링크가 있는 고객사일 때만 우측 상단 외부링크 아이콘 표시 */}
                                        {client.url && (
                                            <ExternalLink
                                                size={14}
                                                className="absolute top-3 right-3 text-slate-300 group-hover/item:text-[#C1121F] transition-colors"
                                            />
                                        )}

                                        <div className="relative w-full h-14 flex items-center justify-center my-2">
                                            {client.logo ? (
                                                <Image
                                                    src={client.logo}
                                                    alt={client.name}
                                                    fill
                                                    className="object-contain px-2 group-hover/item:scale-105 transition-transform duration-300"
                                                />
                                            ) : (
                                                <span className="text-base font-extrabold text-slate-700 text-center">
                                                    {client.name}
                                                </span>
                                            )}
                                        </div>

                                        <div className="text-center mt-2 pt-2.5 border-t border-slate-100 w-full">
                                            <span className="block text-sm font-bold text-slate-900 group-hover/item:text-[#C1121F] transition-colors">
                                                {client.name}
                                            </span>
                                            {client.desc && (
                                                <span className="block text-xs text-slate-500 mt-0.5">
                                                    {client.desc}
                                                </span>
                                            )}
                                        </div>
                                    </Wrapper>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}