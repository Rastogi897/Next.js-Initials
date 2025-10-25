import Link from 'next/link'
import React from 'react'

const BlogList = ({ posts }) => {
    //hi
    return (
        <div className='flex flex-col w-1/2 m-auto'>
            <div className='m-auto mt-6 mb-4 text-xl'>Bloglist</div>
            {posts.map(item => {
                return <Link key={item.id} href={`blog/${item.id}`} className='p-2 bg-zinc-900 m-4 hover:bg-zinc-800'>
                    {item.title}
                </Link>
            })}
        </div>
    )
}

export default BlogList