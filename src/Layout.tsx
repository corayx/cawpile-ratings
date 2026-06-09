import * as React from 'react';
import Sidebar from './components/layout/Sidebar.tsx';
import TopBar from './components/layout/TopBar.tsx';

type LayoutProps = {
    books: Book[];
    children: React.ReactNode;
    searchTerm: string;
    setSearchTerm: (term: string) => void;
};

function Layout({ books, children, searchTerm, setSearchTerm }: LayoutProps) {
    return (
        <main className="container">
            <Sidebar books={books} />
            <TopBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            {children}
        </main>
    );
}

export default Layout;
