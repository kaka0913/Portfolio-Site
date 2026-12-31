import { Box, Container, Flex, Heading, Link, Text } from "@radix-ui/themes";
import { GitHubLogoIcon, TwitterLogoIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Hero from "./_components/Hero";
import { AnimatedName, Item, Section } from "./_components/Reveal";
import { features, hobbies, links, news, photos, skills } from "./profile";

const formatMonth = (date: string) => {
  const [year, month] = date.split("-");
  return `${year}年${Number(month)}月`;
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <Heading as="h2" size="6" mb="4">
      {children}
    </Heading>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <Flex asChild direction="column" gap="3">
      <ul className="plain-list">
        {items.map((item) => (
          <Item key={item} hover="shift">
            <Text className="body-text">
              <span aria-hidden="true">• </span>
              {item}
            </Text>
          </Item>
        ))}
      </ul>
    </Flex>
  );
}

export default function Home() {
  return (
    <>
      <Hero name="Yuichiro Kabutan" role="Engineer" />

      <Container asChild size="3" px="4" py="8">
        <main>
          <Flex direction="column" gap="6">
            <Section>
              <SectionHeading>
                <AnimatedName text="株丹優一郎" />
              </SectionHeading>
              <Flex gap="4">
                <Link href={links.x} target="_blank" rel="noopener noreferrer" className="social-link">
                  <TwitterLogoIcon width="20" height="20" aria-hidden="true" />
                  X (Twitter)
                </Link>
                <Link href={links.github} target="_blank" rel="noopener noreferrer" className="social-link">
                  <GitHubLogoIcon width="20" height="20" aria-hidden="true" />
                  GitHub
                </Link>
              </Flex>
            </Section>

            <Section>
              <SectionHeading>技術スタック</SectionHeading>
              <Flex asChild gap="2" wrap="wrap">
                <ul className="plain-list">
                  {skills.map((skill) => (
                    <Item key={skill.name} hover="zoom">
                      <Flex align="center" gap="2" className="skill">
                        <Image src={skill.icon} alt="" width={24} height={24} className="skill-icon" />
                        <Text size="2">{skill.name}</Text>
                      </Flex>
                    </Item>
                  ))}
                </ul>
              </Flex>
            </Section>

            <Section>
              <SectionHeading>特徴</SectionHeading>
              <BulletList items={features} />
            </Section>

            <Section>
              <SectionHeading>News</SectionHeading>
              <Flex asChild direction="column" gap="3">
                <ol className="plain-list">
                  {news.map((item) => (
                    <Item key={`${item.date}-${item.content}`} hover="shift">
                      <Flex align="center" gap={{ initial: "4", sm: "6" }}>
                        <Text asChild weight="bold" className="news-date">
                          <time dateTime={item.date}>{formatMonth(item.date)}</time>
                        </Text>
                        <Text className="body-text">{item.content}</Text>
                      </Flex>
                    </Item>
                  ))}
                </ol>
              </Flex>
            </Section>

            <Section>
              <SectionHeading>趣味</SectionHeading>
              <BulletList items={hobbies} />
            </Section>

            <Section>
              <SectionHeading>フォトギャラリー</SectionHeading>
              <Box py="4">
                <ul className="plain-list gallery">
                  {photos.map((photo) => (
                    <li key={photo.src} className="photo">
                      <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 30vw, 250px" />
                    </li>
                  ))}
                </ul>
              </Box>
            </Section>
          </Flex>
        </main>
      </Container>
    </>
  );
}
