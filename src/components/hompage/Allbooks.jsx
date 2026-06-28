import React, { use } from 'react';

const booksPromise = fetch('/booksData.json').then(res => res.json());

const Allbooks = () => {
    const books = use(booksPromise);
    console.log(books, 'books');
    return <div className='my-12'>
        <h2 className='font-bold text-3xl text-red-900 text-center'>All Books in Hearing</h2>
    </div>

};

export default Allbooks;