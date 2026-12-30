import { articleDocuments } from "../content/blog/index.js";
export const editorialDocuments = articleDocuments;
export const editorial = Object.fromEntries(Object.entries(articleDocuments).map(([slug, article]) => [slug, article.sections]));
