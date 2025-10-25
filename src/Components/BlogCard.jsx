"use client"
import React, { useState } from 'react'

const BlogCard = ({ data }) => {
    const [body, setBody] = useState(data.body.slice(0, 10));

    const handleView = () => {
        if (body.length <= 10) setBody(data.body)
        else setBody(data.body.slice(0, 10))
    }

    return (
        <div className='w-3/4 m-auto bg-zinc-900 mt-10'>
            <div className='text-2xl p-4'>{data.title}</div>
            <div className='p-4'>{body}</div>
            <div
                className='p-4 text-right cursor-pointer text-zinc-400 hover:text-zinc-100'
                onClick={handleView}
            >
                {body.length > 10 ? "View Less" : "View more"}</div>
        </div>
    )
}

export default BlogCard