import { NavLink } from "react-router-dom";
import cls from "./Post.module.scss";
import posts from "../../db/data.json";

const Post = () => {
  return (
    <div>
        <div className={cls.posts}>
            <h1>Posts</h1>

            {posts.map((post) => (
                <div className={cls.card} key={post.id}>
                    <h2>{post.title}</h2>
                    <p>{post.text}</p>

                    <NavLink to={`/posts/${post.id}`}>
                        read info
                    </NavLink>
                </div>
            ))}
        </div>
    </div>
  );
}

export default Post;