'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { bookData } from '@/lib/bookData';
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ChapterPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const chapterId = parseInt(resolvedParams.id);
  const router = useRouter();
  const [scrollProgress, setScrollProgress] = useState(0);

  const chapter = bookData.chapters.find((ch) => ch.id === chapterId);

  useKeyboardNavigation({
    currentChapter: chapterId,
    totalChapters: bookData.chapters.length,
    onEscape: () => router.push('/'),
  });

  // 스크롤 진행률 계산
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
      setScrollProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!chapter) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            챕터를 찾을 수 없습니다
          </h1>
          <Link
            href="/"
            className="text-indigo-600 hover:text-indigo-700 font-semibold"
          >
            목차로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  const prevChapter = chapterId > 1 ? chapterId - 1 : null;
  const nextChapter = chapterId < bookData.chapters.length ? chapterId + 1 : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* 스크롤 진행률 바 */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200 z-50">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      {/* 헤더 */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-40 mt-1">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span>목차</span>
          </Link>
          <div className="text-sm text-gray-600">
            {chapterId} / {bookData.chapters.length}
          </div>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* 챕터 헤더 */}
        <div className="mb-12 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-4">
            {chapter.title}
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
            {chapter.subtitle}
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"></div>
        </div>

        {/* 챕터 내용 */}
        <article className="prose prose-lg max-w-none mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
              {chapter.content}
            </div>
          </div>
        </article>

        {/* 핵심 요점 */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">핵심 요점</h2>
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-lg p-8">
            <ul className="space-y-4">
              {chapter.keyTakeaways.map((takeaway, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 text-lg pt-1">{takeaway}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 네비게이션 버튼 */}
        <nav className="flex justify-between items-center gap-4 mb-8">
          {prevChapter ? (
            <Link
              href={`/chapter/${prevChapter}`}
              className="group flex items-center gap-2 px-6 py-3 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-x-1"
            >
              <svg
                className="w-5 h-5 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <div className="text-left">
                <div className="text-xs text-gray-500">이전</div>
                <div className="text-sm font-semibold text-gray-900">
                  제{prevChapter}장
                </div>
              </div>
            </Link>
          ) : (
            <div></div>
          )}

          {nextChapter ? (
            <Link
              href={`/chapter/${nextChapter}`}
              className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:translate-x-1"
            >
              <div className="text-right">
                <div className="text-xs text-indigo-100">다음</div>
                <div className="text-sm font-semibold">제{nextChapter}장</div>
              </div>
              <svg
                className="w-5 h-5"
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
            </Link>
          ) : (
            <Link
              href="/"
              className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span className="text-sm font-semibold">목차로 돌아가기</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
            </Link>
          )}
        </nav>

        {/* 키보드 안내 */}
        <div className="bg-indigo-50 rounded-xl p-6">
          <div className="flex flex-wrap gap-4 justify-center text-sm text-indigo-700">
            <div className="flex items-center gap-2">
              <kbd className="px-3 py-1 bg-white rounded shadow text-xs font-mono">
                ←
              </kbd>
              <span>이전 챕터</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-3 py-1 bg-white rounded shadow text-xs font-mono">
                →
              </kbd>
              <span>다음 챕터</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-3 py-1 bg-white rounded shadow text-xs font-mono">
                ESC
              </kbd>
              <span>목차로 돌아가기</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
