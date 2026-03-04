import Link from "next/link";
import { useFavorites } from "@/contexts/FavoriteContext";

export default function PostCard({ post }) {
  const {favorites, toggleFavorite} = useFavorites();
  const isFavorites = favorites.includes(post.id);

  return (
    <div className="card">
      <h2>{post.title}</h2>
      <p>{post.body}</p>

      <div className="card-footer">
        <button className="fav" onClick={() => toggleFavorite(post.id)}>
          {isFavorites ? '❤️' : '🤍'}
        </button>
        <Link href={`/posts/${post.id}`}>
          <button>Vedi dettaglio</button>
        </Link>
      </div>
    </div>
  )
}