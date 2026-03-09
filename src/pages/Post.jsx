import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../supabaseClient";

function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  async function getPost() {
    const { data } = await supabase
      .from("posts")
      .select("*")
      .eq("id", id)
      .single();

    setPost(data);
  }

  async function clapPost() {
    const { data } = await supabase
      .from("posts")
      .update({ claps: post.claps + 1 })
      .eq("id", id)
      .select()
      .single();

    setPost(data);
  }

  useEffect(() => {
    getPost();
  }, []);

  if (!post) return <p className="text-center mt-20">Loading...</p>;

  return (
   <div className="max-w-3xl mx-auto py-12 sm:py-20 px-4 sm:px-6">

     <h1 className="text-3xl sm:text-5xl font-bold mb-6">
        {post.title}
      </h1>

   <p className="text-base sm:text-lg leading-relaxed text-gray-700 whitespace-pre-line">
        {post.content}
      </p>

      <button 
        onClick={clapPost}
  className="flex items-center gap-2 border border-gray-300 px-5 py-2 rounded-full hover:bg-gray-100 transition"
      >
        👏 {post.claps}
      </button>

    </div>
  );
}

export default Post;