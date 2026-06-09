import {BookCard} from '../BookCard.tsx';
import {getNewestBook} from '../../lib/book.ts';
import {TypographyH1, TypographyH2} from '../ui/Typography.tsx';
import {Alert, AlertDescription, AlertTitle} from '../ui/Alert.tsx';

function Sidebar({books}: { books: Book[] }) {

    const newestBook = getNewestBook(books);

    return (
        <div className="side">
            <TypographyH1>
                CAWPILE <span>Ratings</span>
            </TypographyH1>
            <TypographyH2>
                last read <span>book</span>
            </TypographyH2>
            <div>
                {newestBook ? (
                    <BookCard book={newestBook} type="single"/>
                ) : (
                    <Alert>
                        <AlertTitle>No Books Available</AlertTitle>
                        <AlertDescription>
                            No books, yet. Please edit the file <i>public/books.json</i>
                        </AlertDescription>
                    </Alert>
                )}
            </div>
        </div>
    );
}

export default Sidebar;