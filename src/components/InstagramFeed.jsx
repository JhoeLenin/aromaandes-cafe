const posts = [
  { image: '/img/CAF/CAF-01.jpg', likes: 234 },
  { image: '/img/CAF/CAF-04.jpg', likes: 189 },
  { image: '/img/ACC/ACC-01.jpg', likes: 312 },
  { image: '/img/SNK/SNK-01.jpg', likes: 156 },
  { image: '/img/CAF/CAF-02.jpg', likes: 278 },
  { image: '/img/ACC/ACC-04.jpg', likes: 198 },
];

export default function InstagramFeed() {
  return (
    <section className="section instagram-section">
      <div className="container">
        <div className="section-title">
          <h2><i className="fab fa-instagram"></i> @aromaandescafe</h2>
          <p>Síguenos en Instagram para recetas, tips y novedades</p>
        </div>
        <div className="instagram-grid">
          {posts.map((post, i) => (
            <a href="https://instagram.com/aromaandescafe" target="_blank" rel="noopener noreferrer" className="instagram-item" key={i}>
              <img src={post.image} alt="Instagram AromaAndes" loading="lazy" />
              <div className="instagram-overlay">
                <i className="fas fa-heart"></i> {post.likes}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
