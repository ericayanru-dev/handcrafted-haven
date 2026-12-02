import { Button, Card, Container } from "@/components/ui";
import styles from "./page.module.css";

const featuredProducts = [
  {
    title: "Hand-thrown ceramic mug",
    category: "Home Decor",
    description: "Warm-toned stoneware with a matte glaze and a comfortable grip.",
    imageClass: "productImageCeramic",
  },
  {
    title: "Woven market tote",
    category: "Wearables",
    description: "Durable handmade cotton with natural fibers and reinforced handles.",
    imageClass: "productImageWoven",
  },
  {
    title: "Beaded gift bracelet",
    category: "Gift Ideas",
    description: "A subtle handcrafted accent with a thoughtful presentation box.",
    imageClass: "productImageBracelet",
  },
] as const;

const categories = [
  {
    title: "Home Decor",
    description: "Ceramics, textiles, wall art, and pieces that make a space feel lived in.",
  },
  {
    title: "Wearables",
    description: "Jewelry, bags, scarves, and artisan-made clothing accessories.",
  },
  {
    title: "Gift Ideas",
    description: "Small-batch items and one-of-a-kind presents for important moments.",
  },
];

export default function Home() {
  return (
    <main className={styles.main}>
      <Container>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>A marketplace for the made-by-hand</p>
            <h1>
              Made by hand.
              <br />
              <em>Meant to be kept.</em>
            </h1>
            <p className={styles.heroLead}>
              Find thoughtful pieces with a story behind them, made by independent artisans and
              small-batch makers.
            </p>
            <div className={styles.ctas}>
              <Button href="/marketplace" size="lg">
                Explore the marketplace <span aria-hidden="true">↗</span>
              </Button>
              <Button href="#why" size="lg" variant="secondary">
                Meet the makers
              </Button>
            </div>
            <div className={styles.makerNote}>
              <span className={styles.noteMark} aria-hidden="true">
                ✳
              </span>
              <span>
                Small batches. <strong>Made with meaning.</strong>
              </span>
            </div>
          </div>
          <div
            className={styles.heroArtwork}
            role="img"
            aria-label="Handmade pottery arranged in a sunlit studio"
          >
            <div className={styles.heroImage} />
            <div className={styles.heroBadge}>
              <span>One of a kind</span>
              <strong>Just like you.</strong>
            </div>
            <span className={styles.imageCaption}>Objects with a little more soul</span>
          </div>
        </section>
      </Container>

      <Container>
        <section id="featured" className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.eyebrow}>The good things</p>
              <h2>Made slowly. Loved for a long time.</h2>
            </div>
            <Button href="/marketplace" variant="ghost">
              Shop all handmade <span aria-hidden="true">↗</span>
            </Button>
          </div>

          <div className={styles.productGrid}>
            {featuredProducts.map((product) => (
              <Card as="article" key={product.title} className={styles.productCard} padded={false}>
                <div
                  className={`${styles.productImage} ${styles[product.imageClass]}`}
                  role="img"
                  aria-label={product.title}
                />
                <div className={styles.productInfo}>
                  <p className={styles.cardKicker}>{product.category}</p>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </Container>

      <Container>
        <section className={`${styles.section} ${styles.categorySection}`}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.eyebrow}>Find your kind of lovely</p>
              <h2>A little something for every corner.</h2>
            </div>
          </div>

          <div className={styles.categoryGrid}>
            {categories.map((category, index) => (
              <article
                key={category.title}
                className={`${styles.categoryCard} ${
                  index === 0
                    ? styles.categoryCardOne
                    : index === 1
                      ? styles.categoryCardTwo
                      : styles.categoryCardThree
                }`}
              >
                <div className={styles.categoryImage} aria-hidden="true" />
                <div className={styles.categoryCopy}>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Container>

      <Container>
        <section id="why" className={styles.storySection}>
          <div
            className={styles.storyArtwork}
            role="img"
            aria-label="A maker shaping a piece by hand"
          />
          <div className={styles.storyCopy}>
            <p className={styles.eyebrow}>The hands behind the handmade</p>
            <h2>Good things take a little time.</h2>
            <p>
              Behind every piece is a maker, a well-loved skill, and the joy of creating something
              that lasts. Shop small and bring home something with a story.
            </p>
            <ul className={styles.whyList}>
              <li>
                <span aria-hidden="true">01</span> Meet independent makers and their work
              </li>
              <li>
                <span aria-hidden="true">02</span> Find something thoughtfully made
              </li>
              <li>
                <span aria-hidden="true">03</span> Shop with confidence through real reviews
              </li>
            </ul>
            <Button href="/marketplace" variant="secondary">
              Discover the marketplace <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </section>
      </Container>

      <Container>
        <section id="next" className={styles.ctaSection}>
          <Card className={styles.ctaCard}>
            <div className={styles.ctaContent}>
              <div>
                <p className={styles.eyebrow}>For the makers, too</p>
                <h2>Your work deserves a place to be found.</h2>
              </div>
              <p className={styles.ctaLead}>
                Share what you make with people who believe the best things aren’t made on an
                assembly line.
              </p>
            </div>

            <div className={styles.ctas}>
              <Button href="/dashboard/seller-profile">
                Set up your shop <span aria-hidden="true">↗</span>
              </Button>
              <Button href="/login" variant="secondary">
                Already a seller? Sign in
              </Button>
            </div>
          </Card>
        </section>
      </Container>
    </main>
  );
}
