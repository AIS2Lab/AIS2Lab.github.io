# AIS2 (Artificial Intelligence and Systems Security) Lab

[Visit the official AIS2 Lab website](https://ais2lab.github.io/).

AIS2 Lab is a research group led by Assistant Professor Daoyuan Wu at Lingnan University in Hong Kong. We study AI and LLM security, blockchain security, and software and systems security.

- [Research team](https://ais2lab.github.io/team/)
- [Publications](https://ais2lab.github.io/publication/)
- [LLMs for Cybersecurity](https://ais2lab.github.io/llm4sec/)

This repository contains the Jekyll source for the lab website. It uses the [al-folio theme](https://github.com/alshedivat/al-folio). See the [installation guide](INSTALL.md) for local setup and the [customization guide](CUSTOMIZE.md) for theme settings.

## Publishing lab news

Give every file in `_news/` a descriptive `title` and a publication `date`. Set `inline: false` for a full article. The first paragraph supplies the summary unless you provide a `description`. An optional `image` should point to a representative image shown in the article. Set `last_modified_at` when you make a substantive update and keep the original publication date.

Run `JEKYLL_ENV=production bundle exec jekyll build` and then `bundle exec ruby bin/check_news.rb` to check the generated pages, [news archive](https://ais2lab.github.io/news/), [sitemap](https://ais2lab.github.io/sitemap.xml) and [Atom feed](https://ais2lab.github.io/feed.xml).

After deployment, use [URL Inspection in Google Search Console](https://support.google.com/webmasters/answer/9012289) to check the article's indexing status and Google's chosen canonical URL. If HTML tag verification is needed, set `google_site_verification` to the tag's content value and `enable_google_verification` to `true` in `_config.yml`, then deploy.
