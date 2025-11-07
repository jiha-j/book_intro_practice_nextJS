'use client';

import Link from 'next/link';
import { bookData } from '@/lib/bookData';
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation';

export default function Home() {
  useKeyboardNavigation({
    totalChapters: bookData.chapters.length,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* 헤더 */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-indigo-900">책 소개</h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* 책 소개 섹션 */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 transform hover:scale-[1.01] transition-transform duration-300">
            <div className="grid md:grid-cols-3 gap-8">
              {/* 책 표지 */}
              <div className="md:col-span-1">
                <div className="relative aspect-[3/4] bg-gradient-to-br from-indigo-600 to-purple-700 rounded-lg shadow-2xl overflow-hidden group">
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="text-center">
                      <h2 className="text-3xl font-bold text-white mb-4 leading-tight">
                        {bookData.title}
                      </h2>
                      <p className="text-indigo-100 text-lg">
                        {bookData.author}
                      </p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              {/* 책 정보 */}
              <div className="md:col-span-2 flex flex-col justify-center">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  {bookData.title}
                </h2>
                <p className="text-xl text-indigo-600 mb-6 font-semibold">
                  저자: {bookData.author}
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {bookData.description}
                </p>
                <div className="flex gap-4 text-sm text-gray-600">
                  <span className="px-4 py-2 bg-indigo-50 rounded-full">
                    총 {bookData.chapters.length}개 챕터
                  </span>
                  <span className="px-4 py-2 bg-purple-50 rounded-full">
                    심리학
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 챕터 목록 */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">목차</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {bookData.chapters.map((chapter, index) => (
              <Link
                key={chapter.id}
                href={`/chapter/${chapter.id}`}
                className="group"
              >
                <div className="bg-white rounded-xl shadow-md p-6 h-full transform transition-all duration-300 hover:scale-105 hover:shadow-xl border-2 border-transparent hover:border-indigo-400">
                  <div className="flex items-start gap-4">
                    {/* 챕터 번호 */}
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                      {chapter.id}
                    </div>

                    {/* 챕터 정보 */}
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">
                        {chapter.title}
                      </h3>
                      <p className="text-base text-gray-600 mb-3">
                        {chapter.subtitle}
                      </p>
                      <div className="flex items-center text-sm text-indigo-600 font-semibold">
                        <span>자세히 보기</span>
                        <svg
                          className="w-4 h-4 ml-1 transform group-hover:translate-x-2 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 키보드 안내 */}
        <section className="mt-12 bg-indigo-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-indigo-900 mb-3">
            키보드 네비게이션
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-indigo-700">
            <div className="flex items-center gap-2">
              <kbd className="px-3 py-1 bg-white rounded shadow text-xs font-mono">←</kbd>
              <span>이전 챕터</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-3 py-1 bg-white rounded shadow text-xs font-mono">→</kbd>
              <span>다음 챕터</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-3 py-1 bg-white rounded shadow text-xs font-mono">ESC</kbd>
              <span>목차로 돌아가기</span>
            </div>
          </div>
        </section>
      </main>

      {/* 푸터 */}
      <footer className="bg-white/80 backdrop-blur-sm mt-16 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-600">
          <p>Next.js로 만든 책 소개 페이지</p>
        </div>
      </footer>
    </div>
  );
}
