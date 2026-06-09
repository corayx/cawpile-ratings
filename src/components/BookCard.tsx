import * as React from 'react';
import { BookOpenIcon, UserIcon } from '@phosphor-icons/react';
import { getBookRating } from '../lib/book.ts';
import { cn } from '../lib/utils.ts';
import { Progress } from './ui/Progress.tsx';

const LABELS_FICTION: Record<string, string> = {
    c: 'Character',
    a: 'Atmosphere',
    w: 'Writing',
    p: 'Plot',
    i: 'Intrigue',
    l: 'Logic',
    e: 'Enjoyment',
};

const LABELS_NON_FICTION: Record<string, string> = {
    c: 'Credibility/Research',
    a: 'Authenticity/Uniqueness',
    w: 'Writing',
    p: 'Personal Impact',
    i: 'Intrigue',
    l: 'Logic/Informativeness',
    e: 'Enjoyment',
};

function getFullLabel(letter: string, genre: Book['genre']): string {
    return genre === 'fiction' ? LABELS_FICTION[letter] : LABELS_NON_FICTION[letter];
}

function BookCardCover({ url, alt, className }: { url?: string; alt: HTMLImageElement['alt']; className?: string }) {
    return url ? (
        <img src={url} className={cn('book-card__image', className)} alt={alt} loading="lazy" decoding="async" />
    ) : (
        <div className={cn('book-card__image books__card-image--placeholder', className)}>
            <BookOpenIcon weight="duotone" fill="#FFF" />
        </div>
    );
}

function BookCardContent({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={cn('book-card__content', className)}>{children}</div>;
}

function BookCardTitle({ title }: { title: string }) {
    return <h2 className="book-card__title">{title}</h2>;
}

function BookCardAuthor({ name, icon = false }: { name: string; icon?: boolean }) {
    return (
        <div className="book-card__author">
            {icon && <UserIcon weight="fill" />}
            {name}
        </div>
    );
}

function BookCardRating({ rating }: { rating: string }) {
    return (
        <div className="book-card__rating" aria-label={`Rating ${rating} out of 10`}>
            {rating}
            <span className="book-card__rating--muted small"> / 10</span>
        </div>
    );
}

function BookCardDetails({ book, detailed = false }: { book: Book; detailed?: boolean }) {
    return (
        <div className="book-card__details">
            <div className={`rating-values ${detailed && `rating-values--detailed`}`}>
                {Object.entries(book.values).map(([label, value], index) => (
                    <div className="rating-values__item" key={index}>
                        <span className="rating-values__label" aria-label={getFullLabel(label, book.genre)}>
                            {label}
                        </span>
                        <span className="rating-values__bar">{detailed ? <RatingBar rating={Number(value) * 10} /> : String(value)}</span>
                        {detailed && <span className="rating-values__value">{Number(value)}</span>}
                    </div>
                ))}
            </div>
        </div>
    );
}

function RatingBar({ rating }: { rating: number }) {
    return <Progress value={rating} className="rating-bar" />;
}

function BookCard({ book, onClick, type = 'list-entry' }: { book: Book; onClick?: () => void; type?: 'list-entry' | 'single' }) {
    switch (type) {
        case 'list-entry':
            return <BookCardListEntry book={book} onClick={onClick} />;

        case 'single':
            return <BookCardSingle book={book} onClick={onClick} />;

        default:
            return <BookCardSingle book={book} onClick={onClick} />;
    }
}

function BookCardSingle({ book, onClick }: { book: Book; onClick?: () => void }) {
    return (
        <article className={cn('book-card', 'book-card--single book-card--dark')} {...(onClick && { onClick })}>
            <BookCardCover url={book.cover} alt={`Cover of ${book.title} by ${book.author}`} className="book-card__image--large" />
            <BookCardContent>
                <BookCardTitle title={book.title} />
                <BookCardAuthor name={book.author} icon />
                <BookCardRating rating={getBookRating(book)} />
                <BookCardDetails book={book} detailed />
            </BookCardContent>
        </article>
    );
}

function BookCardListEntry({ book, onClick }: { book: Book; onClick?: () => void }) {
    return (
        <article className={cn('book-card')} {...(onClick && { onClick })}>
            <div className="book-card__link">
                <BookCardCover alt={`Cover of ${book.title} by ${book.author}`} url={book.cover} />

                <div className="book-card__body">
                    <BookCardTitle title={book.title} />
                    <BookCardAuthor name={book.author} />
                    <BookCardRating rating={getBookRating(book)} />
                    <BookCardDetails book={book} />
                </div>
            </div>
        </article>
    );
}

export { BookCard };
