function SearchBar({searchTerm, setSearchTerm}: { searchTerm: string, setSearchTerm: (term: string) => void}) {
    return (
        <input
            type="search"
            className="search"
            placeholder="Search your books"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
        />
    );
}

function TopBar({searchTerm, setSearchTerm}: { searchTerm: string, setSearchTerm: (term: string) => void}) {
    return (
        <div className="top-bar">
            <div className="search-bar-container">
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>
        </div>
    )
}

export default TopBar;