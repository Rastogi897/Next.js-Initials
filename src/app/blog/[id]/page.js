import { getPostById } from '@/lib/utils'
import React from 'react'
import BlogCard from '@/Components/BlogCard'

const page = async ({ params }) => {
    const { id } = await params
    const data = await getPostById(id);
    return (
        <div>
            <BlogCard data={data} />
        </div>
    )
}

export default page