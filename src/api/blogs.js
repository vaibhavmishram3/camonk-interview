const BASE_URL = "http://localhost:3001/blogs";
export const getBlogs = async () => {
    const res = await fetch(BASE_URL);
    if (!res.ok)
        throw new Error("Failed to fetch blogs");
    return res.json();
};
export const getBlogById = async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok)
        throw new Error("Failed to fetch blog");
    return res.json();
};
export const createBlog = async (data) => {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok)
        throw new Error("Failed to create blog");
    return res.json();
};
