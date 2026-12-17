export default function Home() {
  return (
    <main className="test-page">
      <section className="window test-window" aria-labelledby="window-title">
        <div className="title-bar">
          <h1 className="title-bar-text" id="window-title">
            10.css style test
          </h1>
        </div>
        <div className="window-body">
          <button type="button">Test button</button>
        </div>
      </section>
    </main>
  );
}
