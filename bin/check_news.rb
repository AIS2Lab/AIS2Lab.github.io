# frozen_string_literal: true

require "json"
require "nokogiri"
require "yaml"

root = ARGV.fetch(0, "_site")
base = YAML.safe_load_file("_config.yml").fetch("url")
archive = Nokogiri::HTML(File.read(File.join(root, "news/index.html")))
articles = archive.css("a.news-title").map { |link| link["href"] }
abort "No articles linked from /news/" if articles.empty?

sitemap = Nokogiri::XML(File.read(File.join(root, "sitemap.xml")), &:strict).remove_namespaces!
modified = sitemap.css("url").to_h { |entry| [entry.at_css("loc").text, entry.at_css("lastmod")&.text] }
feed = Nokogiri::XML(File.read(File.join(root, "feed.xml")), &:strict).remove_namespaces!
latest = archive.at_css(".news tr a")["href"]
abort "News feed does not start with #{latest}" unless feed.at_css("entry link")&.[]("href") == base + latest

home = Nokogiri::HTML(File.read(File.join(root, "index.html")))
abort "Latest news missing from the home page" unless home.at_css(%(.news a[href="#{latest}"]))
descriptions = [home.at_css('meta[name="description"]')["content"]]
pages = Dir.glob("news/*/index.html", base: root)
paths = pages.map { |file| "/" + File.dirname(file) + "/" }
missing = articles - paths
abort "Missing news pages: #{missing.join(', ')}" unless missing.empty?
paths.each do |path|
  url = base + path
  page = Nokogiri::HTML(File.read(File.join(root, path, "index.html")))
  title = page.at_css("h1")&.text.to_s.strip
  abort "Missing news title on #{path}" if title.empty? || title.casecmp?(File.basename(path))
  abort "Missing archive link for #{path}" unless archive.at_css(%(a[href="#{path}"]))
  abort "Missing sitemap entry for #{path}" unless modified.key?(url)
  abort "Incorrect canonical link for #{path}" unless page.css('link[rel="canonical"]').map { |link| link["href"] } == [url]
  abort "Unexpected noindex on #{path}" if page.at_css('meta[name="robots"]')&.[]("content")&.match?(/noindex/i)
  abort "Wrong feed on #{path}" unless page.at_css('link[type="application/atom+xml"]')&.[]("href") == "#{base}/feed.xml"
  description = page.at_css('meta[name="description"]')&.[]("content").to_s.strip
  abort "Missing or duplicate description on #{path}" if description.empty? || descriptions.include?(description)
  descriptions << description

  next unless articles.include?(path)

  article = JSON.parse(page.at_css('script[type="application/ld+json"]')&.text || "{}")
  abort "Invalid NewsArticle on #{path}" unless article["@type"] == "NewsArticle" && article["mainEntityOfPage"] == url
  abort "Headline mismatch on #{path}" unless article["headline"] == title
  abort "Summary mismatch on #{path}" unless article["description"] == description
  abort "Publication date mismatch on #{path}" unless article["datePublished"] == page.at_css("time")["datetime"]
  abort "Sitemap date mismatch on #{path}" unless (article["dateModified"] || article["datePublished"]) == modified[url]
end

puts "Checked #{paths.size} news pages, including #{articles.size} articles, against the archive, sitemap and feed."
