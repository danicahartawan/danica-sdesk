import assert from 'node:assert/strict';
import fs from 'node:fs';

await import('../js/portfolio-layout.js');

const { distributeItems, getAccessibleLabels, getColumnCount, splitTypewriterMessage } = globalThis.PortfolioLayout;
const js = fs.readFileSync(new URL('../js/project-rail.js', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('../css/project-rail.css', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const infoHtml = fs.readFileSync(new URL('../info.html', import.meta.url), 'utf8');
const buildStoryHtml = fs.readFileSync(new URL('../how-i-built-search.html', import.meta.url), 'utf8');
const buildStoryCss = fs.readFileSync(new URL('../css/build-story.css', import.meta.url), 'utf8');
const restoredStoryHtml = fs.readFileSync(new URL('../livinglist/index.html', import.meta.url), 'utf8');

assert.deepEqual(
  distributeItems(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'], 4),
  [['a', 'e'], ['b', 'f'], ['c', 'g'], ['d', 'h']],
  'desktop experiments distribute round-robin across four independent columns'
);
assert.deepEqual(
  distributeItems(['a', 'b', 'c', 'd', 'e'], 2),
  [['a', 'c', 'e'], ['b', 'd']],
  'tablet experiments distribute round-robin across two independent columns'
);
assert.deepEqual(
  distributeItems(['a', 'b', 'c'], 1),
  [['a', 'b', 'c']],
  'mobile experiments return to one source-ordered column'
);
assert.equal(getColumnCount('work', 1440), 2, 'projects stay at two columns on desktop');
assert.equal(getColumnCount('work', 561), 2, 'projects stay at two columns just above the narrow breakpoint');
assert.equal(getColumnCount('work', 560), 1, 'projects collapse at the narrow breakpoint');
assert.equal(getColumnCount('play', 1200), 4, 'experiments switch to four columns at the desktop breakpoint');
assert.equal(getColumnCount('play', 1199), 2, 'experiments remain two columns just below desktop');
assert.equal(getColumnCount('play', 900), 2, 'experiments use two columns on tablet');
assert.equal(getColumnCount('play', 768), 2, 'experiments switch to two columns at the tablet breakpoint');
assert.equal(getColumnCount('play', 767), 1, 'experiments use one column just below tablet');
assert.deepEqual(
  getAccessibleLabels([
    { caption: 'journals' },
    { caption: 'YouTube' },
    { caption: 'freelance' }
  ]),
  ['journals', 'YouTube', 'freelance'],
  'accessible experiment labels preserve chronology independently of visual columns'
);
assert.deepEqual(
  splitTypewriterMessage('Hey, I’m Danica.', 'Danica'),
  { prefix: 'Hey, I’m ', name: 'Danica', suffix: '.' },
  'typewriter derives its parts from the visible intro instead of stale hardcoded copy'
);
assert.match(html, /Hey, I&rsquo;m <span[^>]*>Danica<\/span>\. Welcome to my desk!/, 'the hero welcomes visitors to Danica’s desk');
assert.doesNotMatch(js, /lifelong learner as well&mdash;/, 'the homepage About copy removes “as well” and its em dash');
assert.doesNotMatch(infoHtml, /lifelong learner as well&mdash;/, 'the legacy About copy removes “as well” and its em dash');
assert.match(js, /Definitely a lifelong learner, always looking for something to humble me!/, 'the homepage About copy uses the revised sentence');
assert.match(infoHtml, /Definitely a lifelong learner, always looking for something to humble me!/, 'the legacy About copy uses the revised sentence');

assert.match(js, /name:\s*'Bean'/, 'Bean project is present');
assert.match(js, /assets\/projects\/cady-blueberry\.mp4/, 'Blueberry uses the cache-safe CAD video URL');
assert.match(js, /assets\/projects\/bean-research-launcher\.mp4/, 'Bean uses a cache-safe research launcher URL');
assert.match(js, /assets\/projects\/nvidia-dgx-jupyter-window\.mp4/, 'NVIDIA uses a cache-safe Jupyter demo URL');
assert.match(js, /Bean turns a notes app for laundries into artifacts\./, 'Bean explains the laundry notes-to-artifacts workflow');
assert.match(js, /https:\/\/danicahartawan\.github\.io\/bean\/new\//, 'Bean links to its demo site');
assert.match(
  html,
  /I&rsquo;ve spent time at the desks of engineers, journalists, designers and researchers, building new tools for the way they work\./,
  'the intro describes the desks where Danica has worked'
);
assert.match(html, /I make things for people who make things\./, 'the animated tagline uses the revised making statement');
assert.match(html, /I study cognition and mechanical engineering at UC Berkeley\. Oh, and I love making videos\./, 'the intro closes with Danica’s studies and videos');
assert.match(js, /I study how humans learn through active manipulation of 3D environments/, 'the About section uses the revised BAIR research description');
assert.doesNotMatch(html, /<br><br>Building with intention and empathy\./, 'the previous standalone closing line is removed');
assert.ok(
  js.indexOf("name: 'NVIDIA'") < js.indexOf("name: 'Blueberry'") &&
  js.indexOf("name: 'Blueberry'") < js.indexOf("name: 'Moldable'"),
  'featured projects begin NVIDIA, Blueberry, then Moldable'
);
assert.match(js, /caption: 'A Parkinson’s phone case for my grandpa\.'/u, 'experiment data stores the readable curly apostrophe');
assert.doesNotMatch(js, /Parkinson&rsquo;s/, 'experiment data does not leak an HTML entity into the accessible chronology');
assert.match(js, /width:\s*1920,\s*height:\s*1080/, 'landscape projects declare their source dimensions');
assert.match(js, /width:\s*800,\s*height:\s*800/, 'square projects declare their source dimensions');
assert.match(js, /--media-aspect:\s*'\s*\+\s*project\.width\s*\+\s*'\s*\/\s*'\s*\+\s*project\.height/, 'project cards pass their source aspect ratio to CSS');
assert.match(js, /width="'\s*\+\s*project\.width/, 'project videos render with an intrinsic width');
assert.match(js, /height="'\s*\+\s*project\.height/, 'project videos render with an intrinsic height');
assert.match(js, /project-card-title/, 'project cards render a title row');
assert.match(js, /project-card-category/, 'project cards render category metadata');
assert.doesNotMatch(js, /--card-order/, 'removed card-order metadata is not left behind after responsive reflow changed');
assert.doesNotMatch(js, /rail\.scrollLeft|project-rail-distance/, 'horizontal scroll translation is removed');
assert.doesNotMatch(js, /hero-typewriter-accessible|typeNextCharacter/, 'the first hero line remains static without typewriter behavior');
assert.match(js, /portfolio-experiment-accessible-list/, 'experiment chronology has a source-ordered accessible list');
assert.doesNotMatch(js, /experiment-card-category|>EXPERIMENT</, 'experiment cards omit the repeated experiment label');
assert.doesNotMatch(css, /\.experiment-card-category/, 'removed experiment labels leave no dead styling');
assert.ok(
  js.indexOf("caption: 'Architecture class project redesigning the Ferry Building as a continuation of Market Street.'") <
  js.indexOf("caption: 'A Parkinson’s phone case for my grandpa.'") &&
  js.indexOf("caption: 'A Parkinson’s phone case for my grandpa.'") <
  js.indexOf("caption: 'Rebuilding a 3D printer to learn how it works.'"),
  'the three new experiments lead the source chronology in the requested order'
);
assert.match(js, /aria-selected/, 'category tabs expose their selected state');
assert.match(js, /HOW I BUILT THIS/, 'the portfolio exposes a How I Built This tab');
assert.match(js, /portfolio-tab-builds/, 'the build-vlog tab participates in the accessible tablist');
assert.match(js, /portfolio-build-panel/, 'build vlogs render in their own tabpanel');
assert.match(js, /https:\/\/www\.youtube\.com\/watch\?v=CLfPRAAfsF8/, 'the Moldable build vlog uses the requested YouTube URL');
assert.match(js, /assets\/projects\/moldable-build-vlog-thumbnail\.png/, 'the Moldable build vlog uses the supplied screenshot thumbnail');
assert.ok(fs.existsSync(new URL('../assets/projects/moldable-build-vlog-thumbnail.png', import.meta.url)), 'the supplied build-vlog thumbnail exists');
assert.match(js, /How to build a personal search engine that learns your taste with just 385 trainable parameters\./, 'the Living Lists build story uses the approved title');
assert.match(js, /href:\s*'livinglist'/, 'the Living Lists card links to the short public route');
assert.match(restoredStoryHtml, /https:\/\/danicahartawan\.work\/livinglist/, 'the Living Lists case study uses the short canonical URL');
assert.match(js, /label: 'BLOG'/, 'the search build-story card is labelled as a blog');
assert.match(js, /data-category', 'build'/, 'build-vlog cards have their own filter category');
assert.match(js, /target="_blank" rel="noopener noreferrer"/, 'external build-vlog links open safely');
assert.ok(
  html.indexOf('js/portfolio-layout.js') < html.indexOf('js/project-rail.js'),
  'layout helpers load before the renderer that consumes them'
);

assert.match(css, /\.portfolio-project-grid/, 'projects have their own bounded grid');
assert.match(css, /\.portfolio-project-grid\s*\{[\s\S]*width:\s*100%/, 'the desktop project grid spans its available width');
assert.match(css, /\.portfolio-project \.home-index-media\s*\{[\s\S]*aspect-ratio:\s*var\(--media-aspect\)/, 'project cards use each source media aspect ratio');
assert.match(css, /\.portfolio-experiment-grid/, 'experiments have their own full-width masonry grid');
assert.match(css, /\.portfolio-experiment (?:img|video),?[\s\S]{0,320}height:\s*auto/, 'experiment media keeps its source aspect ratio');
assert.match(css, /\.portfolio-build \.work-video,[\s\S]{0,180}height:\s*auto\s*!important/, 'build-vlog thumbnails preserve the full supplied frame');
assert.match(css, /--project-title-size:\s*1rem/, 'project captions define one shared title size');
assert.match(css, /--project-meta-size:\s*0\.72rem/, 'project captions define one shared metadata size');
assert.match(css, /--project-description-size:\s*0\.78rem/, 'project captions define one shared description size');
assert.match(css, /\.project-card-title\s*\{[\s\S]*font-family:\s*"Albert Sans"/, 'card titles use the same sans family as project captions');
assert.match(css, /\.project-card-category\s*\{[\s\S]*font-family:\s*"Albert Sans"/, 'project metadata uses the same sans family as project captions');
assert.match(css, /\.project-card-description\s*\{[\s\S]*font-family:\s*"Newsreader"/, 'project descriptions use the same serif family as the hero copy');
assert.match(js, /scope:\s*\["My Dad's Coin Laundry"\]/, 'Bean keeps the family-business context label');
assert.match(js, /name:\s*'Lucid'[\s\S]*scope:\s*\['Non-technical Researchers'\]/, 'Lucid keeps its non-technical researcher audience label');
assert.match(js, /production internally at Lucid Motors\./, 'Lucid description names Lucid Motors');
assert.match(css, /\.is-cady (?:video|img),[\s\S]{0,180}filter:\s*brightness\(0\.82\) contrast\(1\.14\) saturate\(1\.02\)/, 'Blueberry media has enough tonal separation to remain legible against the white page');
assert.match(css, /\.is-hidden\s*\{[\s\S]*display:\s*none/, 'hidden category cards leave grid flow');

assert.ok(fs.existsSync(new URL('../assets/projects/bean.mp4', import.meta.url)), 'Bean video exists');
assert.equal(fs.statSync(new URL('../assets/projects/lucid.mp4', import.meta.url)).size, 3716676, 'Lucid uses the latest Drive video');
assert.equal(fs.statSync(new URL('../assets/projects/cady-blueberry.mp4', import.meta.url)).size, 3326262, 'cache-safe Blueberry video is the CAD demo');
assert.equal(fs.statSync(new URL('../assets/projects/bean-research-launcher.mp4', import.meta.url)).size, 337704, 'cache-safe Bean video is the research launcher demo');
assert.equal(fs.statSync(new URL('../assets/projects/nvidia.mp4', import.meta.url)).size, 2397885, 'NVIDIA uses the Jupyter window demo');
assert.equal(fs.statSync(new URL('../assets/projects/nvidia-dgx-jupyter-window.mp4', import.meta.url)).size, 2397885, 'cache-safe NVIDIA video is the Jupyter window demo');
assert.doesNotMatch(html, /sticker-board|sticker-section|sb-sheet/, 'the removed sticker board is not loaded or rendered');
assert.ok(fs.existsSync(new URL('../assets/experiments/ferry-building-collage.jpg', import.meta.url)), 'Ferry Building experiment image exists');
assert.ok(fs.existsSync(new URL('../assets/experiments/parkinsons-phone-case.jpg', import.meta.url)), 'Parkinson’s phone case experiment image exists');
assert.ok(fs.existsSync(new URL('../assets/experiments/rebuilt-3d-printer.jpg', import.meta.url)), '3D printer experiment image exists');

assert.ok(fs.existsSync(new URL('../assets/danica-ribbon-knot.png', import.meta.url)), 'shared ribbon mark exists');
assert.match(html, /hero-string-tagline-svg/, 'hero includes the string-drawn tagline');
assert.match(html, /class="currently-list" hidden aria-hidden="true"/, 'legacy template cards are absent from the initial accessibility tree');
assert.match(css, /@keyframes hero-string-write\s*\{\s*to\s*\{\s*y:\s*0;\s*height:\s*100%/, 'the tagline reveals upward');
assert.match(html, /js\/desk-decor\.js/, 'desk objects remain part of the homepage');
assert.match(buildStoryHtml, /<title>How to build a personal search engine that learns your taste with just 385 trainable parameters\. \| Danica's desk<\/title>/, 'the build story has the supplied title');
assert.match(buildStoryHtml, /aria-label="Case study sections"/, 'the build story has accessible section navigation');
assert.doesNotMatch(buildStoryHtml, /story-meta|<dt>Role<\/dt>|<dt>Timeline<\/dt>|<dt>Scope<\/dt>/, 'the Living Lists story omits the metadata block');
assert.match(buildStoryHtml, /github\.com\/danicahartawan\/livinglists/, 'the Living Lists story links to its repository');
assert.doesNotMatch(buildStoryHtml, /Rache?lLLM/i, 'the Living Lists story contains no RachelLLM control');
assert.match(buildStoryHtml, /id="overview"[\s\S]*id="updating"[\s\S]*id="model"[\s\S]*id="discovery"[\s\S]*id="reflection"/, 'the build story preserves the supplied section order');
assert.ok(buildStoryHtml.indexOf('I love making lists so so much') < buildStoryHtml.indexOf('Making lists that update themselves'), 'the supplied introduction appears before the technical explanation');
assert.match(buildStoryHtml, /Exa's Monitors API/, 'the supplied Exa Monitors explanation is included');
assert.match(buildStoryHtml, /384 weights and one bias/, 'the supplied 385-parameter explanation is included');
assert.doesNotMatch(buildStoryHtml, /Rachel|Notion|rachelchen\.tech/, 'the adapted page does not retain source-site identity');
assert.match(buildStoryCss, /position:\s*sticky/, 'the build story keeps the reference page’s sticky navigation behavior');
assert.match(restoredStoryHtml, /data-living-lists="true"/, 'the recovered Living Lists case study is published as a standalone page');
assert.doesNotMatch(restoredStoryHtml, /Rache?lLLM|rachelchen\.tech|rachel-jiayi-chen/i, 'the recovered page contains no Rachel identity or chat control');
assert.doesNotMatch(restoredStoryHtml, /project-meta-label/, 'the removed role, timeline, and scope block stays removed');
for (const clip of ['theme-transition', 'lists-and-timeline', 'model-settings', 'train-your-list', 'local-first']) {
  assert.match(restoredStoryHtml, new RegExp(`assets/build-stories/living-lists-${clip}\\.mp4`), `${clip} uses its own video clip`);
  assert.ok(fs.existsSync(new URL(`../assets/build-stories/living-lists-${clip}.mp4`, import.meta.url)), `${clip} clip exists`);
}

console.log('project grid contract: ok');
