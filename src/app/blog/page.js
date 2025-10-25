import BlogList from "@/Components/BlogList"
import { getAllPosts } from "@/lib/utils";

const Blog = async () => {
    const allPosts = await getAllPosts();
    return (
        <div>
            <BlogList posts={allPosts} />
        </div>
    )
}

export default Blog