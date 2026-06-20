import { useParams } from "react-router-dom";
import posts from "../db/data.json";

const PostDetail = () => {
  const { id } = useParams();

  const post = posts.find(
    (item) => item.id === Number(id)
  );

  if (!post) {
    return <h2>Post not found</h2>;
  }

  return (
    <>
      <h1>{post.title}</h1>
      <p style={{ fontSize: 25, padding: 10 }}>{post.text}</p>
    </>
  );
};

export default PostDetail;