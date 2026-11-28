import { useMemo, useState } from 'react';
import { POSTS, SPECIALTIES } from '../data/clinicData';
import { ArrowLeftIcon } from './Icons';

const CATEGORIES = ['الكل', ...SPECIALTIES.map((spec) => spec.title)];

export default function Blog({ onOpenArticle }) {
  const [activeCategory, setActiveCategory] = useState('الكل');

  const filteredPosts = useMemo(
    () =>
      activeCategory === 'الكل'
        ? POSTS
        : POSTS.filter((post) => post.cat === activeCategory),
    [activeCategory],
  );

  return (
    <section className="section section-alt" id="blog">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">التوعية الطبية</span>
          <h2>مقالات وإرشادات مبسطة للمرضى</h2>
          <p>معلومات توعوية تساعدك على فهم الأعراض الشائعة ومتى تستشير الجراح، وكيف تستعد للفحص.</p>
        </div>

        <div className="filter-bar" id="tags" role="group" aria-label="تصفية المقالات حسب التخصص">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill${category === activeCategory ? ' active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="posts-grid" id="posts">
          {filteredPosts.map((post) => (
            <article className="card post-card" key={post.id}>
              <div>
                <div className="post-meta">
                  <span className="post-cat">{post.cat}</span>
                  <span className="post-time">{post.time}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
              </div>
              <div>
                <button
                  type="button"
                  className="read-more"
                  onClick={() => onOpenArticle(post)}
                >
                  اقرأ الملخص التوعوي
                  <ArrowLeftIcon />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
