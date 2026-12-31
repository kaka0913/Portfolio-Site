import { GitHubLogoIcon, TwitterLogoIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Hero from "./_components/Hero";
import { features, hobbies, links, news, photos, skills } from "./profile";

const formatMonth = (date: string) => {
  const [year, month] = date.split("-");
  return `${year}年${Number(month)}月`;
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="stack">
      {items.map((item) => (
        <li key={item} className="shift body-text">
          <span aria-hidden="true">• </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <Hero name="Yuichiro Kabutan" role="Engineer" />

      <main>
        <Section title="株丹優一郎">
          <div className="social">
            <a href={links.x} target="_blank" rel="noopener noreferrer" className="social-link">
              <TwitterLogoIcon width="20" height="20" aria-hidden="true" />
              X (Twitter)
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="social-link">
              <GitHubLogoIcon width="20" height="20" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </Section>

        <Section title="技術スタック">
          <ul className="skills">
            {skills.map((skill) => (
              <li key={skill.name} className="skill">
                <Image src={skill.icon} alt="" width={24} height={24} className="skill-icon" />
                {skill.name}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="特徴">
          <BulletList items={features} />
        </Section>

        <Section title="News">
          <ol className="stack">
            {news.map((item) => (
              <li key={`${item.date}-${item.content}`} className="shift news-row">
                <time dateTime={item.date} className="news-date">
                  {formatMonth(item.date)}
                </time>
                <span className="body-text">{item.content}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="趣味">
          <BulletList items={hobbies} />
        </Section>

        <Section title="フォトギャラリー">
          <ul className="gallery">
            {photos.map((photo) => (
              <li key={photo.src} className="photo">
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 30vw, 250px" />
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </>
  );
}
