"use client";

import React, { useState, useMemo } from "react";

import { VENUES } from "../lib/venues";
import { CATEGORY_COLORS } from "../lib/categoryColors";

const XMark = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

function FilterIcon({ category }) {
  if (category === "all") return <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" /></svg>;
  const cat = CATEGORY_COLORS[category];
  if (!cat || category === "etc") return <span className="w-5 shrink-0 text-center">🎸</span>;
  return <img src={cat.icon} alt="" className={`w-5 h-5 shrink-0 object-contain ${category === "meta" ? "invert dark:invert-0" : category === "chamber" ? "chamber-theme-logo scale-[1.3]" : ""}`} />;
}

function Legend({ catKey, cat, isActive, onClick }) {
  return (
    <button
      onClick={() => onClick(catKey)}
      className={`flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${isActive
        ? `${cat.color} ${catKey === 'solo' ? 'text-neutral-950 ring-4 ring-amber-300' : 'text-white'} `
        : "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 active:bg-neutral-200 dark:active:bg-neutral-700"
        }`}
    >
      {catKey === "etc" ? (
        <span className="text-xs leading-none">
          🎸
        </span>
      ) : (
        <img
          src={cat.icon}
          alt=""
          className={`w-5 h-5 shrink-0 object-contain ${catKey === "solo"
            ? "animate-pulse drop-shadow-[0_0_5px_rgba(250,204,21,0.9)]"
            : catKey === "meta"
  ? "invert dark:invert-0"
  : catKey === "chamber"
  ? "chamber-theme-logo scale-[1.3]"
    : ""
            }`}
        />
      )}
      <span>{cat.label}</span>
    </button>
  );
}

function EventModal({ isOpen, onClose, dayString, events }) {
  if (!isOpen) return null;

  return (
    <div
  data-event-modal="true"
  className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/60 backdrop-blur-sm"
>
      <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 max-w-sm w-full shadow-2xl border border-neutral-100 dark:border-neutral-800 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500"
        >
          <XMark className="w-4 h-4" />
        </button>

        <h3 className="text-lg font-black text-neutral-900 dark:text-white mb-0.5">
          {dayString} 일정
        </h3>
        <p className="text-[11px] text-neutral-400 font-semibold mb-4">
          해당 일자에 등록된 공식 일정입니다.
        </p>

        {events && events.length > 0 ? (
          <div className="space-y-3 max-h-[50vh] overflow-y-auto overscroll-contain touch-pan-y pr-1">
            {events.map((evt) => {
              const cat = CATEGORY_COLORS[evt.category] || CATEGORY_COLORS.etc;
              const venueInfo = evt.venueKey ? VENUES[evt.venueKey] : null;

              return (
                <div key={evt.id} className="p-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/80 space-y-2">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${evt.category === 'solo' ? '' : 'text-white'} ${cat.color}`}>
                    {cat.label}
                  </span>

                  <h4 className="font-bold text-xs text-neutral-900 dark:text-white">{evt.title}</h4>

                  <div className="space-y-0.5 text-[11px] text-neutral-600 dark:text-neutral-300 font-medium">
                    <p className="flex items-center gap-1">🕒 {evt.startTime}</p>
                    {(venueInfo || evt.customVenue) && (
                      <p className="flex items-center gap-1">
                        📍 {venueInfo?.name || evt.customVenue}
                      </p>
                    )}
                    {evt.lineup && evt.lineup.length > 0 && <p className="flex items-center gap-1">👤 {evt.lineup.join(" · ")}</p>}
                    {evt.price > 0 && <p className="font-bold text-neutral-900 dark:text-white pt-0.5">💰 ₩ {evt.price.toLocaleString()}</p>}
                    {evt.description && (
                      <div className="mt-2 pt-2 border-t border-neutral-200 dark:border-neutral-700/60">
                        <p className="text-[10px] font-black text-neutral-400 mb-1">
                          공연 소개
                        </p>
                        <p className="text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                          {evt.description}
                        </p>
                      </div>
                    )}
                  </div>

                  
<div className="flex gap-2 pt-3 border-t border-neutral-200 dark:border-neutral-700/60">
  {/* 왼쪽: 인스타그램 */}
  {venueInfo?.instagram && (
    <a
      href={venueInfo.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-1 min-w-0 min-h-11 inline-flex items-center justify-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-bold text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"
    >
      📷 인스타
    </a>
  )}

  {/* 오른쪽: 예매하기 */}
  {(evt.booking || venueInfo?.booking) && (
    <a
      href={evt.booking || venueInfo.booking}
      target="_blank"
      rel="noopener noreferrer"
      className="flex-1 min-w-0 min-h-11 inline-flex items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-red-500"
    >
      🔗 예매하기
    </a>
  )}
</div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-8 text-center text-neutral-400">
            <p className="text-xs font-bold text-neutral-700 dark:text-neutral-300">등록된 일정이 없습니다.</p>
          </div>
        )}

        <button
          onClick={onClose}
          className="mt-4 w-full py-2.5 bg-neutral-950 dark:bg-white dark:text-neutral-900 text-white rounded-xl font-bold text-xs"
        >
          닫기
        </button>
      </div>
    </div>
  );
}

export default function Calendar({ events, allEvents, activeCategory, onCategoryChange, currentDate, setCurrentDate }) {
  const [selectedDayNum, setSelectedDayNum] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const year = currentDate.year;
  const month = currentDate.month;
  const hasMonthlyEvents = allEvents.some((evt) => {
  const [eYear, eMonth] = evt.date.split("-").map(Number);
  return eYear === year && eMonth === month + 1;
});

  const firstDay = new Date(year, month, 1).getDay();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const blanks = Array.from({ length: startOffset });
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handlePrevMonth = () => {
  const today = new Date();

  if (
    year < today.getFullYear() ||
    (year === today.getFullYear() && month <= today.getMonth())
  ) {
    return;
  }

  if (month === 0) {
    setCurrentDate({ year: year - 1, month: 11 });
  } else {
    setCurrentDate({ year, month: month - 1 });
  }
};

  const handleNextMonth = () => {
    if (month === 11) {
      setCurrentDate({ year: year + 1, month: 0 });
    } else {
      setCurrentDate({ year, month: month + 1 });
    }
  };


  const eventsByDay = useMemo(() => {
  const map = {};

  events.forEach((evt) => {
    const [eYear, eMonth, eDay] = evt.date.split('-').map(Number);

    if (eYear === year && eMonth === month + 1) {
      if (!map[eDay]) map[eDay] = [];
      map[eDay].push(evt);
    }
  });

  // 같은 날짜의 일정은 시작 시간 빠른 순으로 정렬
  Object.values(map).forEach((dayEvents) => {
    dayEvents.sort((a, b) =>
      (a.startTime || "23:59").localeCompare(b.startTime || "23:59")
    );
  });

  return map;
}, [events, year, month]);

  const today = new Date();
  const currentDay = today.getDate();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const handleDayClick = (day) => {
    setSelectedDayNum(day);
    setIsModalOpen(true);
  };

  return (
    <>
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs><filter id="chamber-light-ink" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="1 -1 0 0 0  0 0 0 0 0  0 -1 1 0 0  0 0 0 1 0" /></filter></defs>
      </svg>
      <section className="w-full text-[var(--site-text)]">
        <h2 className="mb-5 text-2xl font-black tracking-tight">공연 일정</h2>
        <div className="flex items-center justify-between border-y border-[var(--site-border)] py-3 mb-2">
          <button
  onClick={handlePrevMonth}
  disabled={
    year < new Date().getFullYear() ||
    (year === new Date().getFullYear() &&
      month <= new Date().getMonth())
  }
  className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--site-text)] font-semibold text-2xl hover:bg-neutral-200 dark:hover:bg-neutral-800 disabled:opacity-20 disabled:cursor-not-allowed"
>
  ‹
</button>
          <div className="text-center">
            <h2 className="text-xl font-bold text-[var(--site-text)]">
              {month + 1}월
            </h2>
          </div>
          <button
            onClick={handleNextMonth}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--site-text)] font-semibold text-2xl hover:bg-neutral-200 dark:hover:bg-neutral-800"
          >
            ›
          </button>
        </div>

        <div className="grid grid-cols-7 mb-1.5 text-center">
          {["월", "화", "수", "목", "금", "토", "일"].map((day, index) => (
            <div key={day} className={`font-semibold text-xs py-2 ${index === 5 ? "text-blue-500" : index === 6 ? "text-red-500" : "text-[var(--site-muted)]"}`}>
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {blanks.map((_, i) => (
            <div key={`blank-${i}`} className="h-[clamp(44px,6.5dvh,68px)] opacity-0" />
          ))}

          {days.map((day) => {
            const dayEvents = eventsByDay[day] || [];

            const uniqueDayEvents = dayEvents.filter(
              (evt, index, self) =>
                index === self.findIndex((e) => e.category === evt.category)
            );



            const hasEvents = dayEvents.length > 0;
            const isToday = currentYear === year && currentMonth === month && currentDay === day;
            const isPast = new Date(year, month, day) < new Date(currentYear, currentMonth, currentDay);

            return (
              <div key={day} className="relative">
                <button
                  onClick={() => handleDayClick(day)}
                  className={`w-full h-[clamp(44px,6.5dvh,68px)] rounded-lg p-1 flex flex-col gap-0.5 transition-all text-left border overflow-hidden ${hasEvents
                    ? "bg-[#ebebeb] dark:bg-[#202020] border-[var(--site-border)] hover:border-red-500"
                    : "bg-transparent border-[var(--site-border)] hover:bg-[var(--site-card)]"
                    } ${isToday ? "!border-red-500 !bg-red-50 dark:!bg-red-950/30" : ""}`}
                >
                  <div className="flex items-center justify-between gap-px w-full shrink-0">
                    <span className={`text-xs leading-none ${isToday ? "text-red-500 font-bold" : isPast ? "text-[var(--site-muted)] font-normal" : "text-[var(--site-text)] font-medium"}`}>
                      {day}
                    </span>
                    {isToday && (
                      <span className="text-[6px] sm:text-[8px] leading-none font-bold text-red-600 dark:text-red-400 tracking-tighter shrink-0">
                        <span className="hidden min-[360px]:inline">TODAY</span>
                        <span className="min-[360px]:hidden" aria-label="오늘">●</span>
                      </span>
                    )}
                  </div>

                  <div className="flex flex-nowrap items-center justify-center gap-0.5 flex-1 min-h-0 w-full">
                    {uniqueDayEvents.map((evt, index) => {

                      const iconMap = {
  seoul: "/icons/seococl.png",
  meta: "/icons/metacocl.png",
  chamber: "/icons/chamber.png",
  samgak: "/icons/samgakjidae.png",
  solo: "/icons/taehyun.png",
  etc: "🎸",
};

                      const icon = iconMap[evt.category] || "🎸";


                      return (
                        <span
                          key={index}
                          title={evt.title}
                          className={`min-w-0 flex items-center justify-center h-full max-h-10 flex-1 max-w-10 ${isPast ? "opacity-60" : ""}`}
                        >
                          {icon.startsWith("/") ? (
                            <img
                              src={icon}
                              alt=""
                              className={`w-full h-full object-contain ${
  evt.category === "solo"
    ? "animate-pulse drop-shadow-[0_0_5px_rgba(250,204,21,0.9)]"
    : evt.category === "meta"
      ? "invert dark:invert-0 scale-[1.4]"
      : evt.category === "seoul"
        ? "scale-[1.15]"
        : evt.category === "samgak"
          ? "scale-[1]"
          : evt.category === "chamber"
  ? uniqueDayEvents.length === 1
    ? "chamber-theme-logo scale-[0.95] lg:scale-[1.1]"
    : "chamber-theme-logo scale-[1.4] lg:scale-[1.1]"
  : ""
}`}
                            />
                          ) : (
                            <span className="text-xs leading-none">
                              {icon}
                            </span>
                          )}
                        </span>
                      );
                    })}
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        
{!hasMonthlyEvents && (
  <div className="mt-3 rounded-xl border border-[var(--site-border)] bg-[var(--site-card)] p-3">
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800 text-lg">
        📅
      </div>

      <div>
        <p className="text-sm font-semibold text-[var(--site-text)]">
          아직 등록된 공연 일정이 없어요
        </p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-400">
          새로운 공연 일정은 확정되는 대로 업데이트됩니다.
        </p>
      </div>
    </div>

    <div className="mt-2 border-t border-[var(--site-border)] pt-2">
      <p className="text-sm font-semibold text-[var(--site-text)]">
  공연이 없는 날엔, 미국식농담!{" "}
<img
  src="https://flagcdn.com/w40/us.png"
  alt="미국 국기"
  className="inline-block w-5 h-auto align-middle mx-1"
/>
</p>

      <p className="mt-1 text-xs text-neutral-400">
        유튜브 채널에서 콘텐츠를 만나보세요.
      </p>

      <a
        href="https://www.youtube.com/@americanjoke0"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-red-500"
      >
        ▶ 미국식농담 보러가기
      </a>
    </div>
  </div>
)}


        <div className="mt-4 pt-3 border-t border-[var(--site-border)]">
          <div className="lg:hidden">
            <button type="button" aria-expanded={filterOpen} aria-controls="mobile-category-options" onClick={() => setFilterOpen(v => !v)} className="flex w-full min-h-11 items-center gap-3 rounded-xl border border-[var(--site-border)] bg-[var(--site-card)] px-3 py-2 text-sm font-semibold">
              <FilterIcon category={activeCategory} />
              <span className="flex-1 text-left">{activeCategory === "all" ? "전체 공연 일정" : CATEGORY_COLORS[activeCategory]?.label}</span>
              <span aria-hidden="true">{filterOpen ? "⌃" : "⌄"}</span>
            </button>
            {filterOpen && (
              <div id="mobile-category-options" className="mt-2 max-h-52 overflow-y-auto overscroll-contain rounded-xl border border-[var(--site-border)] bg-[var(--site-card)] p-1">
                {[["all", { label: "전체 공연 일정" }], ...Object.entries(CATEGORY_COLORS)].map(([key, cat]) => (
                  <button key={key} type="button" aria-pressed={activeCategory === key} onClick={() => { onCategoryChange(key); setFilterOpen(false); }} className={`flex w-full min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-left text-xs font-semibold ${activeCategory === key ? "bg-neutral-200 dark:bg-neutral-800" : ""}`}>
                    <FilterIcon category={key} />
                    <span className="flex-1">{cat.label}</span>
                    {activeCategory === key && <span className="text-red-500">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="hidden lg:flex flex-wrap gap-2 py-1 justify-start">
            <button
              onClick={() => onCategoryChange("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${activeCategory === "all"
                ? "bg-neutral-950 dark:bg-white dark:text-neutral-900 text-white "
                : "bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200"
                }`}
            >
              전체
            </button>
            {Object.entries(CATEGORY_COLORS).map(([key, cat]) => (
              <Legend
                key={key}
                catKey={key}
                cat={cat}
                isActive={activeCategory === key}
                onClick={onCategoryChange}
              />
            ))}
          </div>
        </div>
      </section>

      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        dayString={`${month + 1}월 ${selectedDayNum}`}
        events={selectedDayNum ? (eventsByDay[selectedDayNum] || []) : []}
      />
    </>
  );
}

