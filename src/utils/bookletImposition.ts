import type { Book, BookPage } from '../types/curriculum';

export type BookletLogicalPage =
  | {
      kind: 'cover';
      logicalPageNumber: number;
      book: Book;
    }
  | {
      kind: 'story';
      logicalPageNumber: number;
      book: Book;
      page: BookPage;
    }
  | {
      kind: 'vocab';
      logicalPageNumber: number;
      book: Book;
    }
  | {
      kind: 'activity';
      logicalPageNumber: number;
      book: Book;
    }
  | {
      kind: 'back';
      logicalPageNumber: number;
      book: Book;
    };

export interface SaddleStitchSheet {
  sheetIndex: number;
  front: {
    left: BookletLogicalPage;
    right: BookletLogicalPage;
  };
  back: {
    left: BookletLogicalPage;
    right: BookletLogicalPage;
  };
}

/**
 * Builds the ordered list of logical pages for a printable book,
 * padding with "My Favorite Part" drawing/notes pages before the Back Cover
 * so the total page count is an exact multiple of 4.
 */
export function buildBookLogicalPages(book: Book): BookletLogicalPage[] {
  const middlePages: Omit<BookletLogicalPage, 'logicalPageNumber'>[] = [
    ...book.pages.map((page) => ({
      kind: 'story' as const,
      book,
      page,
    })),
    {
      kind: 'vocab' as const,
      book,
    },
  ];

  // Cover (1) + middlePages + Back Cover (1)
  const rawTotal = 1 + middlePages.length + 1;
  const targetTotal = Math.ceil(rawTotal / 4) * 4;
  const paddingNeeded = targetTotal - rawTotal;

  for (let i = 0; i < paddingNeeded; i += 1) {
    middlePages.push({
      kind: 'activity' as const,
      book,
    });
  }

  const allUnnumbered: Omit<BookletLogicalPage, 'logicalPageNumber'>[] = [
    { kind: 'cover', book },
    ...middlePages,
    { kind: 'back', book },
  ];

  return allUnnumbered.map((item, idx) => ({
    ...item,
    logicalPageNumber: idx + 1,
  })) as BookletLogicalPage[];
}

/**
 * Arranges logical pages into double-sided landscape sheets for saddle-stitch
 * (fold-in-half and staple-spine) booklet printing.
 *
 * For total N (multiple of 4), sheet i (0-indexed) has:
 * - Front: Left = N - 2i, Right = 2i + 1
 * - Back:  Left = 2i + 2, Right = N - 2i - 1
 */
export function buildSaddleStitchSheets(
  pages: BookletLogicalPage[],
): SaddleStitchSheet[] {
  if (pages.length === 0 || pages.length % 4 !== 0) {
    throw new Error(
      `buildSaddleStitchSheets requires a non-empty multiple of 4 pages (got ${pages.length})`,
    );
  }

  const total = pages.length;
  const sheetCount = total / 4;
  const sheets: SaddleStitchSheet[] = [];

  for (let i = 0; i < sheetCount; i += 1) {
    sheets.push({
      sheetIndex: i + 1,
      front: {
        left: pages[total - 1 - 2 * i],
        right: pages[2 * i],
      },
      back: {
        left: pages[2 * i + 1],
        right: pages[total - 2 - 2 * i],
      },
    });
  }

  return sheets;
}
