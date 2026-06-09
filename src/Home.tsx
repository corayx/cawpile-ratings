import { BookIcon, HeartIcon, SkullIcon, StarIcon } from '@phosphor-icons/react';
import { useMemo, useState } from 'react';
import { BookCard } from './components/BookCard.tsx';
import { StatsCard } from './components/StatsCard.tsx';
import { Alert, AlertDescription, AlertTitle } from './components/ui/Alert.tsx';
import { SortButton } from './components/ui/SortButton.tsx';
import { getBookRating, getRawBookRating } from './lib/book.ts';
import { TypographyH1 } from './components/ui/Typography.tsx';

type SortMode = 'title-asc' | 'title-desc' | 'rating-asc' | 'rating-desc';

export function Home({ books, searchTerm }: { books: Book[]; searchTerm: string }) {
    const [sortMode, setSortMode] = useState<SortMode>('title-asc');

    const filteredBooks: Book[] = useMemo(() => {
        return books.filter((book) => book.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [books, searchTerm]);

    const sortedBooks: Book[] = useMemo((): Book[] => {
        return [...filteredBooks].sort((a: Book, b: Book) => {
            switch (sortMode) {
                case 'title-asc':
                    return a.title.localeCompare(b.title);
                case 'title-desc':
                    return b.title.localeCompare(a.title);
                case 'rating-asc':
                    return getRawBookRating(a) - getRawBookRating(b);
                case 'rating-desc':
                    return getRawBookRating(b) - getRawBookRating(a);
                default:
                    return a.title.localeCompare(b.title); // same as title-asc
            }
        });
    }, [filteredBooks, sortMode]);

    const getTotalBooks: number = books.length;

    const getBestBook: Book | null = useMemo(() => {
        return books.reduce<Book | null>((best, current) => (!best || getBookRating(current) > getBookRating(best) ? current : best), null);
    }, [books]);

    const getWorstBook: Book | null = useMemo(() => {
        return books.reduce<Book | null>(
            (worst, current) => (!worst || getBookRating(current) < getBookRating(worst) ? current : worst),
            null,
        );
    }, [books]);

    const getAverageRating = useMemo((): string | null => {
        if (getTotalBooks === 0) return null;
        const totalRatings = books.reduce((sum, book) => {
            return sum + getRawBookRating(book);
        }, 0);
        return (totalRatings / getTotalBooks).toFixed(1);
    }, [books, getTotalBooks]);

    return (
        <>
            <section className="statistics">
                <TypographyH1 className="section-header">
                    Book <span>Statistics</span>
                </TypographyH1>
                <div className="statistics__block">
                    <StatsCard title="Total Books" value={getTotalBooks} Icon={BookIcon} />
                    <StatsCard
                        title="Average Rating"
                        value={
                            <>
                                {getAverageRating || '-'} <span className="small">/ 10</span>
                            </>
                        }
                        Icon={StarIcon}
                    />
                    <StatsCard title="Best Book" value={getBestBook?.title} color="#E05A84" Icon={HeartIcon} />
                    <StatsCard title="Worst Book" value={getWorstBook?.title} color="#7241C2" Icon={SkullIcon} />
                </div>
            </section>
            <section className="books">
                <div className="books__header">
                    <TypographyH1 className="section-header">
                        Rated <span>Books</span>
                    </TypographyH1>
                    {getTotalBooks > 0 && (
                        <span className="sort-buttons">
                            by title:
                            <SortButton
                                currentMode={sortMode === 'title-desc' ? 'desc' : 'asc'}
                                onAscClick={() => setSortMode('title-asc')}
                                onDescClick={() => setSortMode('title-desc')}
                                isActive={sortMode.startsWith('title')}
                            />
                            by rating:
                            <SortButton
                                currentMode={sortMode === 'rating-desc' ? 'desc' : 'asc'}
                                onAscClick={() => setSortMode('rating-asc')}
                                onDescClick={() => setSortMode('rating-desc')}
                                isActive={sortMode.startsWith('rating')}
                            />
                        </span>
                    )}
                </div>
                {getTotalBooks === 0 ? (
                    <Alert>
                        <AlertTitle>No Books Available</AlertTitle>
                        <AlertDescription>
                            No books, yet. Please edit the file <i>public/books.json</i>
                        </AlertDescription>
                    </Alert>
                ) : (
                    <div className="books__block">
                        {sortedBooks.map((book) => (
                            <BookCard key={book.title} book={book} />
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}
