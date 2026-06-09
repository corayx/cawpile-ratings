import Layout from './Layout.tsx';
import { Home } from './Home.tsx';
import { useEffect, useState } from 'react';

function App() {

    const [books, setBooks] = useState<Book[]>([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const url = `${import.meta.env.BASE_URL}books.json`;

        fetch(url)
            .then((res) => res.json())
            .then((data: Book[]) => {
                setBooks(data);
            })
            .catch((err) => {
                console.error('Failed to load books.json', err);
            });
    }, []);

    return (
        <>
            <Layout books={books} setSearchTerm={setSearchTerm} searchTerm={searchTerm}>
                <div className="content">
                    <Home books={books} searchTerm={searchTerm}  />
                </div>
            </Layout>
        </>
    );
}

export default App;
