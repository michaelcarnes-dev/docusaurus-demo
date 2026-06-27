import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Easy to Use',
    emoji: '🚀',
    description: (
      <>
        Docusaurus was designed from the ground up to be easily installed and
        used to get your site up and running quickly.
      </>
    ),
  },
  {
    title: 'Focus on Your Content',
    emoji: '📝',
    description: (
      <>
        Write docs in Markdown or MDX and Docusaurus handles the rest:
        navigation, search, dark mode, and more.
      </>
    ),
  },
  {
    title: 'Deployed with GitHub Actions',
    emoji: '⚙️',
    description: (
      <>
        Every push to <code>main</code> builds the site and publishes it to
        GitHub Pages automatically.
      </>
    ),
  },
];

function Feature({emoji, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <span className={styles.featureEmoji} role="img" aria-hidden="true">
          {emoji}
        </span>
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
