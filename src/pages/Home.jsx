import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { Link } from "react-router-dom";


const Home = () => {

  const [posts, setPosts] = useState([]);

  const getPosts = async () => {

    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
    } else {
      setPosts(data);
    }
  };

  const deletePost = async (id) => {

    const { error } = await supabase
      .from("posts")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
    } else {
      getPosts(); // refresh posts
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

return (
 <div className="min-h-screen bg-[#fafafa] py-10 sm:py-12">

  <div className="max-w-3xl mx-auto px-4 sm:px-6">

      {/* Write Button */}
      <div className="flex justify-end mb-12">
        <Link to="/write">
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full font-medium transition">
            start your story today...
          </button>
        </Link>
      </div>

      {/* Posts */}
      {posts.map((post) => (
        <div
          key={post.id}
          className="border-b border-gray-200 py-10 group"
        >

          {/* Title */}
         <Link to={`/post/${post.id}`}>
  <h2 className="text-2xl sm:text-3xl font-bold text-[#242424] hover:underline">
    {post.title}
  </h2>
</Link>

          {/* Content Preview */}
        <p className="text-gray-600 mt-3 leading-relaxed line-clamp-3 text-sm sm:text-base">
            {post.content}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-6 mt-4 text-sm">

            <Link to={`/edit/${post.id}`}>
              <button className="text-green-600 hover:underline font-medium">
                Edit
              </button>
            </Link>

            <button
              onClick={() => deletePost(post.id)}
              className="text-red-500 hover:underline font-medium"
            >
              Delete
            </button>

          </div>

        </div>
      ))}

    </div>

  </div>
);
};

export default Home;