import { Link } from "react-router";
import { useState } from "react";

function PostListPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Sample data - replace with actual data from your API/database
  const allPosts = [
    {
      id: 1,
      title: "The Future of Web Development: Trends to Watch in 2024",
      excerpt:
        "Explore the latest technologies and frameworks shaping the future of web development, from AI integration to modern React patterns.",
      author: "John Doe",
      date: "March 15, 2024",
      category: "Technology",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop",
    },
    {
      id: 2,
      title: "Building Scalable React Applications",
      excerpt:
        "Learn best practices for structuring and scaling your React applications for production environments.",
      author: "Jane Smith",
      date: "March 12, 2024",
      category: "Development",
      readTime: "8 min read",
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
    },
    {
      id: 3,
      title: "CSS Grid vs Flexbox: When to Use What",
      excerpt:
        "A comprehensive guide to choosing the right layout method for your next project.",
      author: "Mike Johnson",
      date: "March 10, 2024",
      category: "Design",
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
    },
    {
      id: 4,
      title: "Getting Started with TypeScript",
      excerpt:
        "Everything you need to know to start using TypeScript in your JavaScript projects.",
      author: "Sarah Williams",
      date: "March 8, 2024",
      category: "Tutorial",
      readTime: "10 min read",
      image:
        "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop",
    },
    {
      id: 5,
      title: "Modern JavaScript: ES2024 Features You Should Know",
      excerpt:
        "Discover the latest JavaScript features and how they can improve your development workflow.",
      author: "David Brown",
      date: "March 5, 2024",
      category: "Technology",
      readTime: "7 min read",
      image:
        "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=250&fit=crop",
    },
    {
      id: 6,
      title: "Creating Beautiful UI with Tailwind CSS",
      excerpt:
        "Learn how to build modern, responsive interfaces using Tailwind CSS utility classes.",
      author: "Emily Davis",
      date: "March 3, 2024",
      category: "Design",
      readTime: "9 min read",
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
    },
    {
      id: 7,
      title: "Node.js Performance Optimization Tips",
      excerpt:
        "Best practices for optimizing your Node.js applications for better performance.",
      author: "Chris Wilson",
      date: "March 1, 2024",
      category: "Development",
      readTime: "12 min read",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop",
    },
    {
      id: 8,
      title: "Understanding React Hooks: A Complete Guide",
      excerpt:
        "Master React Hooks with this comprehensive guide covering useState, useEffect, and custom hooks.",
      author: "Alex Martinez",
      date: "February 28, 2024",
      category: "Tutorial",
      readTime: "15 min read",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
    },
  ];

  const categories = ["All", "Technology", "Development", "Design", "Tutorial"];

  // Filter posts based on category and search query
  const filteredPosts = allPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-24">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Blog
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover articles, tutorials, and insights from our community of
            developers
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pl-12 bg-white border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-600 transition-colors text-gray-900 placeholder-gray-400"
              />
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8 text-center">
          <p className="text-gray-600">
            Showing{" "}
            <span className="font-semibold text-gray-900">
              {filteredPosts.length}
            </span>{" "}
            {filteredPosts.length === 1 ? "article" : "articles"}
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredPosts.map((post) => (
              <Link key={post.id} to="/single" className="block group">
                <article className="bg-white rounded-xl shadow-md overflow-hidden h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white text-gray-700 text-xs font-semibold rounded-full shadow-md">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3 text-sm text-gray-500">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                          {post.author.charAt(0)}
                        </div>
                        <span className="text-gray-700 text-sm font-medium">
                          {post.author}
                        </span>
                      </div>
                      <span className="text-blue-600 font-semibold text-sm group-hover:underline">
                        Read →
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              No articles found
            </h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Load More / Pagination */}
        {filteredPosts.length > 0 && (
          <div className="text-center">
            <button className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-700 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200">
              Load More Articles
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PostListPage;
