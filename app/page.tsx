export default async function Home() {
  const res = await fetch(
    "https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=10",
  );

  const data = await res.json();

  const user = data?.data.data ?? [];

  return (
    <div>
      <h1>hello dosto!</h1>
      {user.map((user: any) => {
        return (
          <div key={user.id}>
            <h1>{user.email}</h1>
            <h2>{user.name.first}</h2>
            <br />
          </div>
        );
      })}
    </div>
  );
}
