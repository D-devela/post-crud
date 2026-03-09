import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

const Write = () => {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

const publishPost = async () => {

  if (!title.trim() || !content.trim()) {
    alert("Title and content are required");
    return;
  }

  const { error } = await supabase
    .from("posts")
    .insert([
      {
        title,
        content
      }
    ]);

  if (error) {
    console.error(error);
    alert(error.message);
  } else {
    navigate("/");
  }
};

  return (
    <div className="max-w-3xl mx-auto mt-20">

      <input
        className="w-full text-5xl font-serif outline-none mb-6"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full h-96 text-xl outline-none"
        placeholder="Tell your story..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={publishPost}
        className="mt-6 bg-green-600 text-white px-6 py-2 rounded-full"
      >
        Publish
      </button>

    </div>
  );
};

export default Write;