import { useState } from 'react'

export const useBookSearch = (books) => {
    const [query, setQuery] = useState('')

    const text = query.trim().toLowerCase()

    const results = text === ''
        ? books
        : books.filter((book) => book.title.toLowerCase().includes(text))

    return { query, setQuery, results }
}