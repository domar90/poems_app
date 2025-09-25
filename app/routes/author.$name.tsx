import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

interface Poem {
  title: string;
  lines: string[];
}

const AuthorPage = () => {
  const { name } = useParams();
  const [poems, setPoems] = useState<Poem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!name) return;

    fetch(`https://poetrydb.org/author/${name}`)
      .then((res) => res.json())
      .then((data) => {
        setPoems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching poems:", err);
        setLoading(false);
      });
  }, [name]);

  if (loading) return <p>Cargando poemas...</p>;

  return (
    <div className="poem">
      <h2>Poemas de {name}</h2>
      <br />
      {poems.map((poem) => (
        <div key={poem.title} >
          <h3><strong>{poem.title}</strong></h3>
          <br />
          <pre>{poem.lines.join("\n")}</pre>
          <br />
          <hr />
          <br />
        </div>
      ))}
    </div>
  );
};

export default AuthorPage;
