import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface UseKeyboardNavigationProps {
  currentChapter?: number;
  totalChapters: number;
  onEscape?: () => void;
}

export function useKeyboardNavigation({
  currentChapter,
  totalChapters,
  onEscape
}: UseKeyboardNavigationProps) {
  const router = useRouter();

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // ESC 키 - 메인 페이지로 이동
      if (event.key === 'Escape' && onEscape) {
        onEscape();
        return;
      }

      // 챕터 상세 페이지에서만 화살표 키 동작
      if (currentChapter !== undefined) {
        // 왼쪽 화살표 - 이전 챕터
        if (event.key === 'ArrowLeft' && currentChapter > 1) {
          router.push(`/chapter/${currentChapter - 1}`);
        }
        // 오른쪽 화살표 - 다음 챕터
        else if (event.key === 'ArrowRight' && currentChapter < totalChapters) {
          router.push(`/chapter/${currentChapter + 1}`);
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentChapter, totalChapters, onEscape, router]);
}
