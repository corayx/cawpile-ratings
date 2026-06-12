# CAWPILE Ratings

CAWPILE Ratings is a simple, lightweight web application designed to help me track and rate my books using the **CAWPILE** rating system. I simply wanted to create a website without too many dependencies/packages – almost like in the olden days...

> [!NOTE]
> For now this has TERRIBLE responsiveness and accessibility since it has been made with just me as a user on a large screen in mind. But I'll sort that out eventually.

## What is CAWPILE?

CAWPILE is an acronym used to rate books based on seven key categories, each scored out of 10. This application supports both **fiction** and **non-fiction** genres, adapting the criteria for each:

| Letter | Fiction | Non-Fiction |
| :--- | :--- | :--- |
| **C** | Characters | Credibility / Research |
| **A** | Atmosphere | Authenticity / Uniqueness |
| **W** | Writing | Writing |
| **P** | Plot | Personal Impact |
| **I** | Intrigue | Intrigue |
| **L** | Logic | Logic / Informativeness |
| **E** | Enjoyment | Enjoyment |

The application takes these scores, calculates an average, and provides you with a comprehensive look at your reading statistics.

## Features

![Screenshot](./screenshot.png)

*   **Book Statistics**: Instantly see your total books read, average rating across all books, and your highest and lowest-rated titles.
*   **Search & Filter**: Quickly find specific books by title using the search bar.
*   **Sorting**: Sort your book list by title or by rating.
*   **Visual Cards**: Each book is displayed with its cover, author, individual category scores, and the calculated overall CAWPILE rating.




## Development Setup

### Prerequisites

*   [Node.js](https://nodejs.org/) (latest LTS recommended)
*   npm (comes with Node.js)

### Installation

1.  Clone or download the repository.
2.  In the project root, install the dependencies:
    ```bash
    npm install
    ```
3.  Open `dist/books.json` in a text editor. 
4.  Follow the existing format to add your books.
5. ```bash
    npm run dev
    ```

## Data Format

The `books.json` file uses the following structure:

```json
[
  {
    "title": "Book Title",
    "author": "Author Name",
    "genre": "fiction",
    "dateFinished": "2026-06-09",
    "cover": "URL_TO_COVER_IMAGE",
    "values": {
      "c": 8,
      "a": 7,
      "w": 9,
      "p": 8,
      "i": 7,
      "l": 9,
      "e": 8
    }
  }
]
```
