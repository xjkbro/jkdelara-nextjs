/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            "api.jkdelara.com",
            "localhost",
            "api.localhost",
            "res.cloudinary.com",
            "i.scdn.co",
            "jkdelara.com",
            "jsondelara.com",
            "images.unsplash.com",
        ].map((hostname) => ({ hostname })),
    },
    async redirects() {
        // /posts was an older copy of the notes; send old links to /notes.
        // Two of its notes were saved under slugs that differ from the published ones.
        return [
            { source: "/posts", destination: "/notes", permanent: true },
            { source: "/posts/:category", destination: "/notes/:category", permanent: true },
            {
                source: "/post/animating-sv-gs-with-html-and-css",
                destination: "/note/animating-svgs-with-html-and-css",
                permanent: true,
            },
            {
                source: "/post/created-loading-animation-with-svgs",
                destination: "/note/created-a-loading-animation-to-my-website-with-svgs",
                permanent: true,
            },
            { source: "/post/:slug", destination: "/note/:slug", permanent: true },
        ];
    },
};

module.exports = nextConfig;
