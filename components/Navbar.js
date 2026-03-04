import Link from "next/link";
import { useFilter } from "@/contexts/FilterContext";
import { useFavorites } from "@/contexts/FavoriteContext";

export default function Navbar() {
  const { search, setSearch } = useFilter();
  const {showOnlyFavorites, setShowOnlyFavorites} = useFavorites();

  return (
    <nav>
      <Link href="/">Home</Link> <span> | </span>
      <Link href="/post">Posts</Link>
      <br />
      <input type="text" placeholder="Cerca nel titolo..." value={search} onChange={(e) => setSearch(e.target.value)}/>
      <button className="heart" onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}>
        {showOnlyFavorites ? '❤️ Solo preferiti' : '🤍 Mostra tutti'}
      </button>
    </nav>
  );
}