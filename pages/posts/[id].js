export default function PostDetail({ post }) {
  if (!post) return <p>Post non trovato</p>;

  return (
    <>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </>
  );
}

export async function getServerSideProps({ params }) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params.id}`
  );

  const post = await res.json();

  return {
    props: { post },
  };
}