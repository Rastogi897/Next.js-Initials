export async function getAllPosts() {
    const res = await fetch("http://localhost:3000/api/posts", {
        next: { revalidate: 3600 }, // cache for 1 hour
    });
    if (!res.ok) throw new Error("Failed to fetch posts");
    return res.json();
}

export async function getPostById(id) {
    const posts = await getAllPosts(); // cached fetch
    return posts.find((p) => p.id === Number(id));
}
