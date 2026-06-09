interface Book {
    title: string;
    author: string;
    cover?: string;
    dateFinished?: string;
    genre: 'fiction' | 'non-fiction';
    values: Record<string, number>
}
