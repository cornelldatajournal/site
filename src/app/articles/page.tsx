import Link from 'next/link';
import { getAllArticles } from '@/lib/articles';

const authorFormat = new Intl.ListFormat('en', { type: 'conjunction', style: 'long' })

export default async function ArticleListPage() {
    const articles = (await getAllArticles()).filter((article) => article.order !== -1);

    return (
        <div className="container max-w-8xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-12">
                <h1 className="text-4xl font-eb-garamond">The <i>Archives</i></h1>
            </div>

            <div className="space-y-6">
                {articles.map((article) => {
                    const articleLink = article.external_link || `/articles/${article.slug}`;

                    return (
                        <div
                            key={article.slug}
                            className="border-b border-neutral-200 dark:border-neutral-800 pb-6"
                        >
                            <Link
                                href={articleLink}
                                target={article.external_link ? "_blank" : undefined}
                                rel={article.external_link ? "noopener noreferrer" : undefined}
                                className="group"
                            >
                                <div className="flex justify-between items-start gap-8">
                                    <div>
                                        <h3 className="text-xl font-space-mono mb-2 hover:italic">
                                            {article.title}
                                        </h3>
                                        <div className="flex items-center gap-4 text-sm text-neutral-500 font-helvetica">
                                            <span>By {authorFormat.format(article.author)}</span>
                                        </div>
                                    </div>
                                    <div className="text-sm text-neutral-500 font-space-grotesk">
                                        {article.section}
                                    </div>
                                </div>
                            </Link>
                        </div>
                    );
                })}
            </div>

            {articles.length === 0 && (
                <div className="text-center py-12">
                    <h3 className="text-xl font-medium text-neutral-600 dark:text-neutral-400">
                        No articles found
                    </h3>
                    <p className="text-neutral-500 mt-2">
                        Check back later for new content
                    </p>
                </div>
            )}
        </div>
    );
}