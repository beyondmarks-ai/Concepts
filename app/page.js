import AtlasClient from "./AtlasClient";
import catalog from "./catalog.json";

const styles = [
  "index-CNd-Rn3p.css",
  "exam-Dkv0PShe.css",
  "ExamApp-f7L9ixw0.css",
  "Practice-DV2lhCyB.css",
  "Playground-Dz8lBscO.css",
];
export default function Home() {
  return (
    <>
      {styles.map((name) => (
        <link
          rel="stylesheet"
          key={name}
          href={"/assets/" + name}
          precedence="atlas"
        />
      ))}
      <AtlasClient />
      <noscript>
        <main>
          <h1>AI Atlas</h1>
          <p>Enable JavaScript to play the interactive lessons.</p>
          {catalog.map((track) => (
            <section key={track.name}>
              <h2>{track.name}</h2>
              {track.modules.map((module) => (
                <div key={module.name}>
                  <h3>{module.name}</h3>
                  <ul>
                    {module.lessons.map(([name, url]) => (
                      <li key={url}>
                        <a href={url}>{name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </main>
      </noscript>
    </>
  );
}
