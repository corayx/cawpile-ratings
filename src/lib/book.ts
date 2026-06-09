// returns the book with the newest dateFinished. If no book has a dateFinished the last book in the file is returned
export function getNewestBook(books: Book[]): Book | null {
    return books.reduce<Book | null>(
        (newest, current) => {
            const getDate = (dateString: string) => new Date(dateString);

            return !newest ||
            !newest.dateFinished ||
            (current.dateFinished &&
                newest.dateFinished &&
                getDate(current.dateFinished) > getDate(newest.dateFinished))
                ? current
                : newest;
        },
        null,
    );
}

export function getBookRating(book: Book, digits = 1): string {
    return getRawBookRating(book).toFixed(digits);
}

export function getRawBookRating(book: Book): number {
    const ratings = Object.values(book.values);
    const sum: number = ratings.reduce((acc, value) => acc + value, 0);
    return sum / ratings.length;
}

