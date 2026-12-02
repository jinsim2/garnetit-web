"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Sparkles, ArrowRight, PhoneCall } from "lucide-react";

// 💡 나중에 완전히 새로운 공지로 팝업을 다시 띄우고 싶을 때는 v1 -> v2로만 바꾸세요!
const STORAGE_KEY = "garnet_renewal_popup_hide_v1";

export default function NoticePopup() {
    // 1. SSR Hydration 에러 방지 및 SEO 보호를 위해 초기값은 반드시 false
    const [isOpen, setIsOpen] = useState(false);

    // 2. 브라우저 마운트 후 localStorage를 검사하여 팝업 노출 여부 결정
    useEffect(() => {
        try {
            const hideUntil = localStorage.getItem(STORAGE_KEY);
            // 저장된 만료 시각이 없거나, 이미 24시간이 지났다면 팝업 열기
            if (!hideUntil || Date.now() > Number(hideUntil)) {
                setIsOpen(true);
            }
        } catch (error) {
            // 사파리 시크릿 모드 등 localStorage 접근이 막힌 환경에서도 안전하게 동작
            console.error("팝업 상태 확인 실패:", error);
            setIsOpen(true);
        }
    }, []);

    // 3. 팝업 열림 시: 뒤쪽 배경 스크롤 잠금 + ESC 키로 닫기 지원
    useEffect(() => {
        if (!isOpen) return;

        document.body.style.overflow = "hidden";

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);

        // 🛡️ 클린업 함수: 팝업이 닫히거나 페이지 이탈 시 원래대로 복구!
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    // 단순 닫기 (새로고침하면 다시 뜸)
    const handleClose = () => {
        setIsOpen(false);
    };

    // 오늘 하루 보지 않기 (현재 시각 + 24시간 저장 후 닫기)
    const handleHideForToday = () => {
        try {
            const tomorrow = Date.now() + 24 * 60 * 60 * 1000;
            localStorage.setItem(STORAGE_KEY, String(tomorrow));
        } catch (error) {
            console.error("팝업 숨김 저장 실패:", error);
        }
        setIsOpen(false);
    };

    // 닫혀 있으면 화면에 아무것도 그리지 않음
    if (!isOpen) return null;

    return (
        // 반투명 어두운 배경 (바깥 영역 클릭 시 닫힘, 헤더보다 높은 z-[100])
        <div
            onClick={handleClose}
            className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
        >
            {/* 모달 카드 본체 (내부 클릭 시 닫히지 않도록 stopPropagation 적용) */}
            <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-200 max-h-[85vh] flex flex-col"
            >
                {/* 상단 다크 헤더 (가넷정보기술 브랜드 톤앤매너) */}
                <div className="bg-slate-900 px-6 py-6 text-white relative">
                    <button
                        onClick={handleClose}
                        aria-label="팝업 닫기"
                        className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                    >
                        <X size={20} />
                    </button>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C1121F]/20 border border-[#C1121F]/40 text-[#FF4D5A] text-[11px] font-bold tracking-wider uppercase mb-3">
                        <Sparkles size={12} /> Renewal Notice
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight leading-snug">
                        가넷정보기술 홈페이지<br />리뉴얼 오픈 및 고도화 안내
                    </h2>
                </div>

                {/* 본문 영역 (모바일에서 내용이 길어져도 스크롤 가능) */}
                <div className="p-6 space-y-4 overflow-y-auto text-sm text-slate-600 leading-relaxed">
                    <p>
                        안녕하십니까, <strong className="text-slate-900">(주)가넷정보기술</strong>입니다.
                        <br />
                        고객 여러분께 더 나은 서비스를 제공하기 위해 공식 홈페이지를 새롭게 리뉴얼하였습니다.
                    </p>
                    <p>
                        현재 일부 세부 콘텐츠 및 자료는 순차적으로 최종 정비 중입니다.
                        이용에 참고 부탁드리며, <strong className="text-slate-900">제품 상담 및 온라인 문의는 정상적으로 접수</strong>하실 수 있습니다.
                    </p>

                    {/* 안심 연락처 & 문의 바로가기 박스 */}
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2.5">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            <PhoneCall size={14} className="text-[#C1121F]" />
                            <span>
                                대표전화: <strong className="text-slate-800">051-925-1222</strong>
                            </span>
                        </div>
                        <Link
                            href="/support/inquiry"
                            onClick={handleClose}
                            className="w-full py-2.5 px-4 bg-[#C1121F] hover:bg-[#9E0E19] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                        >
                            온라인 문의 바로가기 <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

                {/* 하단 버튼 바 (모바일 엄지손가락 조작 최적화) */}
                <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                    <button
                        onClick={handleHideForToday}
                        className="text-slate-500 hover:text-slate-800 font-medium transition-colors cursor-pointer"
                    >
                        오늘 하루 보지 않기
                    </button>
                    <button
                        onClick={handleClose}
                        className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-colors cursor-pointer"
                    >
                        닫기
                    </button>
                </div>
            </div>
        </div>
    );
}