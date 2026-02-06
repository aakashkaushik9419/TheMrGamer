import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';
import avtar from "../../assets/Logo_The_Mr_Gamer.png"; // Ensure this path is correct

const BlogContent = () => {
  const { id } = useParams(); // Get blog ID from the route parameter
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`https://themrgamer.com/api/blog_details.php?id=${id}`);
        if (!response.ok) {
          throw new Error("Failed to fetch blog details");
        }
        const result = await response.json();
        setBlog(result);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching blog details:", err);
        setError(true);
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error || !blog) {
    return <p>Something went wrong. Please try again later.</p>;
  }

  return (
    <>
      <Helmet>
        {/* Dynamic Meta Tags */}
        <title>{blog.main_title} | The Mr. Gamer</title>
        <meta name="description" content={blog.sections[0]?.content.slice(0, 150) || blog.main_title} />
        <meta
          name="keywords"
          content={`blog, ${blog.main_title}, The Mr. Gamer blog`}
        />
        <meta name="author" content="The Mr. Gamer" />

        {/* Open Graph Meta Tags */}
        <meta property="og:title" content={blog.main_title} />
        <meta property="og:description" content={blog.sections[0]?.content.slice(0, 150) || blog.main_title} />
        <meta
          property="og:image"
          content={`https://themrgamer.com/uploads/${blog.main_image}`}
        />
        <meta
          property="og:url"
          content={`https://themrgamer.com/blog/${id}`}
        />
        <meta property="og:type" content="article" />

        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={blog.main_title} />
        <meta
          name="twitter:description"
          content={blog.sections[0]?.content.slice(0, 150) || blog.main_title}
        />
        <meta
          name="twitter:image"
          content={`https://themrgamer.com/uploads/${blog.main_image}`}
        />

        {/* Robots Meta Tags */}
        <meta name="robots" content="index, follow" />
      </Helmet>

      <section className="container mx-auto mt-20 p-5">
        <article className="bg-gray-900 shadow-lg rounded-lg p-6">
          <h2 className="text-2xl text-transparent bg-custom-gradient bg-clip-text font-bold mb-4">{blog.main_title}</h2>

          {/* Large Image */}
          <img
            src={`https://themrgamer.com/uploads/${blog.main_image}`}
            alt={blog.main_title}
            className="w-full h-auto rounded-lg mb-6"
          />

          {/* Author and Date */}
          <div className="flex items-center space-x-4 mb-6">
            <img
              src={avtar} // Avatar image
              alt="Author"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="text-sm text-gray-700">By The Mr. Gamer</p>
              <p className="text-sm text-gray-500">{new Date(blog.date).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Blog Sections */}
          <div className="text-transparent bg-custom-gradient bg-clip-text space-y-8">
            {blog.sections.map((section, index) => (
              <div key={index} className="mb-6">
                <h3 className="text-xl text-transparent bg-custom-gradient bg-clip-text font-bold mb-2">{section.secondary_title}</h3>
                <p
                  className="text-white"
                  dangerouslySetInnerHTML={{ __html: section.content.replace(/\n/g, '<br />') }}
                ></p>
              </div>
            ))}
          </div>

          {/* Blog Images */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {blog.blog_image_1 && (
              <img
                src={`https://themrgamer.com/uploads/${blog.blog_image_1}`}
                alt="Blog Image 1"
                className="w-full h-auto rounded-lg"
              />
            )}
            {blog.blog_image_2 && (
              <img
                src={`https://themrgamer.com/uploads/${blog.blog_image_2}`}
                alt="Blog Image 2"
                className="w-full h-auto rounded-lg"
              />
            )}
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {blog.blog_image_3 && (
              <img
                src={`https://themrgamer.com/uploads/${blog.blog_image_3}`}
                alt="Blog Image 3"
                className="w-full h-auto rounded-lg"
              />
            )}
            {blog.blog_image_4 && (
              <img
                src={`https://themrgamer.com/uploads/${blog.blog_image_4}`}
                alt="Blog Image 4"
                className="w-full h-auto rounded-lg"
              />
            )}
          </div>
        </article>
      </section>
    </>
  );
};

export default BlogContent;
