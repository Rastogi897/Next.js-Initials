const { NextResponse } = require("next/server");

export async function GET() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=100");

    if (!res.ok) {
        return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
    }
    const data = await res.json();

    return NextResponse.json(data, { status: 200 });
}
