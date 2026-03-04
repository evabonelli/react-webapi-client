import { useEffect, useState } from "react";
import PostCard from "@/components/PostCard";
// import Navbar from "@/components/Navbar";
import { useFilter } from "@/contexts/FilterContext";
import { useFavorites } from "@/contexts/FavoriteContext";

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const { search } = useFilter(); //filtro globale
  const { favorites, showOnlyFavorites } = useFavorites();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

   // filtro ricerca e preferiti
  let filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  if (showOnlyFavorites) {
    filteredPosts = filteredPosts.filter(post => favorites.includes(post.id));
  }

  return (
    <>
      {/* <Navbar /> */}

      <h1>Lista Post</h1>

      <div className="grid">
        {filteredPosts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </>
  )
}