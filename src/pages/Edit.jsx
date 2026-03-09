import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const getPost = async () => {
    const { data } = await supabase
      .from("posts")
      .select("*")
      .eq("id", id)
      .single();

    setTitle(data.title);
    setContent(data.content);
  };

  const updatePost = async () => {

    const { error } = await supabase
      .from("posts")
      .update({
        title,
        content
      })
      .eq("id", id);

    if (error) {
      alert(error.message);
    } else {
      navigate("/");
    }
  };

  useEffect(() => {
    getPost();
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-20">

      <input
        className="w-full text-5xl font-serif outline-none mb-6"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full h-96 text-xl outline-none"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={updatePost}
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-full"
      >
        Update Post
      </button>

    </div>
  );
};

export default Edit;