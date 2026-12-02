import mongoose from 'mongoose';
import config from '../config/environment.js';
import User from '../models/User.js';
import Publication from '../models/Publication.js';
import Article from '../models/Article.js';
import Subscription from '../models/Subscription.js';
import Comment from '../models/Comment.js';

export const seedDatabase = async () => {
  try {
    const isCliRun = process.argv[1]?.endsWith('seeder.js');
    if (mongoose.connection.readyState === 0) {
      if (!isCliRun || !config.mongoUri) {
        console.log('Skipping database seed: MongoDB is not connected.');
        return;
      }
      await mongoose.connect(config.mongoUri);
    }
    if (mongoose.connection.readyState !== 1) {
      return;
    }

    console.log('🌱 Checking database for existing content...');
    const existingArticles = await Article.countDocuments();
    if (existingArticles > 0) {
      console.log(`ℹ️ Database already contains ${existingArticles} articles. Skipping seed.`);
      return;
    }

    console.log('🚀 Seeding initial publications and articles...');

    // 1. Create or retrieve primary writer account
    let author = await User.findOne({ email: 'ashishmandal1889@gmail.com' });
    if (!author) {
      author = await User.create({
        fullName: 'Ashish Kumar',
        username: 'ashishkumar',
        email: 'ashishmandal1889@gmail.com',
        password: 'Password123',
        bio: 'Writer, software engineer, and architect exploring independent publishing, system simplicity, and modern web platforms.'
      });
      console.log('✅ Created writer account: Ashish Kumar (@ashishkumar)');
    }

    // 2. Create Publications
    let pub1 = await Publication.findOne({ slug: 'the-signal' });
    if (!pub1) {
      pub1 = await Publication.create({
        name: 'The Signal',
        slug: 'the-signal',
        description: 'Essays on software craft, system architecture, and building independent technology products.',
        about: 'The Signal is a publication dedicated to engineering principles, clean code, minimalist design, and the architecture of modern web applications.',
        category: 'Technology',
        author: author._id,
        subscriberCount: 24,
        isFeatured: true
      });
      console.log('✅ Created publication: The Signal');
    }

    let pub2 = await Publication.findOne({ slug: 'modern-thoughts' });
    if (!pub2) {
      pub2 = await Publication.create({
        name: 'Modern Thoughts',
        slug: 'modern-thoughts',
        description: 'Perspectives on writing, creative workflows, productivity, and the independent creator economy.',
        about: 'Modern Thoughts explores how independent creators build direct audiences, sustain meaningful work, and cultivate focused creative habits.',
        category: 'Writing',
        author: author._id,
        subscriberCount: 18,
        isFeatured: true
      });
      console.log('✅ Created publication: Modern Thoughts');
    }

    // 3. Create Articles
    const articlesToCreate = [
      {
        title: 'The Future of Independent Publishing: Why Direct Reader Relationships Matter',
        subtitle: 'How decentralized newsletters and independent publications are redefining media and community.',
        slug: 'future-of-independent-publishing',
        content: `For the past decade, the internet was dominated by algorithmically curated feeds. Writers, journalists, and creators spent years building followings on social platforms, only to find that an algorithm tweak could reduce their reach overnight.

The shift toward independent publishing platforms represents a return to first principles. When a reader subscribes directly to your publication, an unmediated connection is established. There is no feed algorithm deciding whether your essay is worthy of attention. Your words land directly in their inbox or in their personal reading feed.

Direct reader relationships also transform the creative process. When you write for an algorithmic timeline, incentives naturally push you toward sensationalism, rapid hot-takes, and engagement bait. Conversely, when you write directly for dedicated subscribers, the incentive shifts entirely toward depth, clarity, and genuine insight.

As we look toward the future of digital writing, platforms that prioritize reader ownership, clean editorial typography, and direct creator-audience trust will inevitably become the bedrock of thoughtful discourse.`,
        status: 'published',
        publication: pub1._id,
        author: author._id,
        readingTime: '4 min read',
        viewsCount: 142,
        likesCount: 28,
        commentsCount: 2,
        publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        title: 'Designing Systems for Simplicity: The Philosophy of Minimalist Software',
        subtitle: 'Why the most resilient applications are built with fewer abstractions, clean boundaries, and zero visual clutter.',
        slug: 'designing-systems-for-simplicity',
        content: `Complexity is an insidious force in software engineering. It rarely arrives all at once; rather, it creeps in through well-intentioned abstractions, unnecessary dependencies, and visual noise added in the name of flair.

In both user experience design and backend architecture, simplicity is an active achievement, not an accidental byproduct. A clean interface that eliminates redundant icons, emoji decorations, and flashy animations allows the user to focus entirely on the substance—whether that is drafting an article or absorbing an essay.

On the architecture side, keeping boundaries explicit and data flows straightforward ensures maintainability over time. A Node.js backend using standard Express routing, explicit database models, and centralized error handling is far easier to audit, optimize, and deploy to modern cloud platforms like Render.

When building products meant to last, choose simplicity as your guiding aesthetic and engineering doctrine. Strip away the non-essential until only the pure core of the experience remains.`,
        status: 'published',
        publication: pub1._id,
        author: author._id,
        readingTime: '3 min read',
        viewsCount: 98,
        likesCount: 19,
        commentsCount: 1,
        publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      },
      {
        title: 'Building in Public: Lessons from Crafting Modern Web Platforms',
        subtitle: 'Practical insights on iterative design, real-world deployment, and cultivating early reader feedback.',
        slug: 'building-in-public-lessons',
        content: `Shipping software in the open is one of the most rewarding ways to learn. When you build in public, you invite feedback early, test assumptions against real constraints, and force yourself to solve genuine problems rather than theoretical ones.

Throughout the journey of building WriteWave, the primary goal was to capture the focused, reader-centric spirit of modern independent publishing. That meant making deliberate trade-offs: eschewing distracting UI elements in favor of strong typographic hierarchy, building real relational database schemas instead of relying on mock data, and streamlining the deployment process so anyone can host their own publishing platform on Render.

The biggest lesson from this process is that momentum is generated by shipping. When you move from local development to production deployment, you encounter real-world edge cases—cold starts, CORS headers, environment variable isolation, and single-page application routing rules. Tackling these challenges head-on produces robust, production-grade software that inspires trust.`,
        status: 'published',
        publication: pub2._id,
        author: author._id,
        readingTime: '3 min read',
        viewsCount: 76,
        likesCount: 15,
        commentsCount: 0,
        publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      }
    ];

    for (const artData of articlesToCreate) {
      const art = await Article.create(artData);
      console.log(`✅ Published article: "${art.title}" (${art.slug})`);

      // Add sample comment on first article
      if (art.slug === 'future-of-independent-publishing') {
        await Comment.create({
          content: 'This reflects exactly why I left social platforms. Having a direct connection with readers changes everything about the writing process.',
          article: art._id,
          user: author._id
        });
      }
    }

    // Add subscription record
    await Subscription.create({
      subscriberEmail: 'reader@example.com',
      publication: pub1._id,
      subscriberUser: null,
      status: 'active'
    });

    console.log('🎉 Database seeding completed successfully! 3 articles published.');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

// If executed directly from command line
if (process.argv[1]?.endsWith('seeder.js')) {
  seedDatabase().then(() => {
    process.exit(0);
  });
}

export default seedDatabase;