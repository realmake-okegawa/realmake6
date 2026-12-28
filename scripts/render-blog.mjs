import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { sitemapExclusionReason } from "./sitemap-pages.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = "https://realmake-okegawa.github.io/realmake6";
const lineUrl = "https://lin.ee/sEbKJ6O";
const phoneUrl = "tel:09014340189";
const contactUrl = "contact/";
const postsPath = path.join(root, "blog-posts.json");
const homePath = path.join(root, "index.html");
const duplicateReminderSlug = "2026-08-06-obon-inspection-deadline";
const legacyRedirects = [
  ["chalking", "2026-07-12-chalking-check"],
  ["caulking-deterioration", "2026-07-13-caulking-deterioration"],
  ["wall-crack", "2026-07-14-wall-crack-check"],
];
const defaultOgImage = "assets/og/default.webp";

// リフォーム系の記事の末尾に出す関連ページ。記事を増やしたら、ここに slug を足してください。
const relatedTargets = {
  kumagaya: ["works/kumagaya-inner-window/", "熊谷市で内窓19ヶ所を取り付けた施工事例"],
  windows: ["works/?type=windows#works-list", "窓まわり（内窓・網戸・面格子）の施工事例"],
  faq: ["faq/", "リフォーム・小さな工事のよくある質問"],
  home: ["works/?type=home#works-list", "小修繕の施工事例"],
  toilet: ["toilet-reform/", "トイレリフォームについて"],
  okegawa: ["area/okegawa/", "桶川市のリフォーム・外壁塗装"],
  budgetInterior: ["budget/#budget-interior", "工事ごとの予算の目安（内装・窓まわり）"],
  windowService: ["window-reform/", "窓まわりの工事（網戸・障子・内窓・面格子）"],
  screenPickup: ["blog/2026-09-19-screen-replacement/", "網戸の取り外し・引き取りから張り替えまで対応した記録"],
  exteriorService: ["exterior-painting/", "桶川市の外壁塗装・外壁補修（症状・施工方法・料金目安）"],
  worksExterior: ["works/?type=exterior#works-list", "外壁・屋根塗装の施工事例（費用・工期つき）"],
  paintPrice: ["price/", "外壁塗装・屋根塗装の料金目安と、費用を知る3つの方法"],
  roofService: ["roof-painting/", "桶川市の屋根塗装・屋根修理（劣化症状・施工方法・料金目安）"],
  paintCost: ["blog/2026-11-12-okegawa-exterior-painting-cost/", "桶川市で外壁塗装をするといくら？費用の目安と金額が変わる理由"],
  interiorService: ["interior-reform/", "桶川市周辺の内装リフォーム"],
  iwatsukiRoof: ["works/saitama-iwatsuki-monier/", "モニエル瓦の屋根塗装の施工事例（さいたま市岩槻区）"],
  roofCost: ["blog/2026-11-13-okegawa-roof-painting-cost/", "桶川市で屋根塗装をするといくら？費用の目安と、塗装が必要な屋根"],
  balconyCost: ["blog/2026-11-13-okegawa-balcony-waterproofing-cost/", "桶川市でベランダ防水を頼むといくら？費用の目安と点検したいサイン"],
  balconyPrep: ["blog/2026-09-05-okegawa-balcony-waterproofing-prep/", "床が浮いていたベランダの、シートの撤去と下地処理の記録"],
  innerService: ["inner-window/", "内窓の費用と施工写真・補助金の確認方法"],
  subsidyOkegawa: ["subsidy/okegawa/", "桶川市の住宅リフォーム補助金の条件と申請の順番"],
  innerCost: ["blog/2026-11-13-okegawa-inner-window-cost/", "桶川市で内窓を付けるといくら？費用の例と、使える補助金"],
  shojiInner: ["works/okegawa-shoji-style-inner-window/", "桶川市で障子風の内窓を取り付けた施工事例"],
  grilleCase: ["works/okegawa-kawatagaya-window-grille/", "桶川市川田谷の面格子の取付け写真と費用"],
  ageoInsideGrille: ["works/ageo-inside-window-grille/", "この工事の施工事例（内側に付けた理由・工賃・作業時間）"],
  ageoGrille: ["works/ageo-window-grille/", "上尾市T様邸の面格子の取付け（取付け前後の写真）"],
  shutterCase: ["works/kitamoto-shutter-box/", "北本市の防犯対策（2階の窓4か所にシャッターボックスを設置）"],
  screenCost: ["blog/2026-11-11-okegawa-screen-repair-price/", "網戸1枚の張り替え料金と頼み方"],
  ageo: ["area/ageo/", "上尾市での工事の費用目安と近隣の施工例"],
  clearCase: ["works/okegawa-kawatagaya-clear/", "桶川市川田谷で白い粉のつく外壁を塗り替えた例"],
  sealingCase: ["works/okegawa-kamogawa-bluegray/", "桶川市鴨川で外壁の目地を打ち替えた工程と写真"],
  photoEstimate: ["photo-estimate/", "外壁塗装の概算に必要な写真と図面"],
  checkTable: ["check/", "住まいの「これ、大丈夫？」早見表（急ぐ症状・急がなくていい症状）"],
  smallRepairs: ["small-repairs/", "住まいの小さな修理、どこに頼めばいい？困りごと別の相談先"],
  budgetExterior: ["budget/#budget-exterior", "工事ごとの予算の目安（外壁・屋根・ベランダ防水）"],
  servicesHub: ["services/", "できる工事の一覧と料金の目安"],
  houseCleaning: ["house-cleaning/", "ハウスクリーニング（エアコン・キッチン・浴室・洗面所）"],
  budgetAll: ["budget/", "工事ごとの予算の目安"],
  worksAll: ["works/", "施工事例を見る"],
  ihCase: ["works/okegawa-ih-cooking-heater/", "桶川市でIHクッキングヒーターを取り替えた施工事例"],
  kitchenService: ["kitchen-reform/", "桶川市周辺のキッチンリフォーム"],
  budgetWater: ["budget/#budget-water", "工事ごとの予算の目安（水まわり・設備）"],
  condensationInner: ["blog/2026-11-19-okegawa-window-condensation-inner-window/", "窓の結露・窓ぎわの寒さは、内窓で減らせる？理由と今日からできる対策"],
  washitsuCase: ["works/okegawa-washitsu-kyokabe-fusuma/", "桶川市で和室の京壁を塗装し、ふすまを張り替えた施工事例"],
};
const relatedGroups = [
  [["2026-12-28-interior-window-grille-installation"], ["ageoInsideGrille", "ageoGrille", "grilleCase"]],
  [["2026-12-27-year-end-new-year-holiday"], ["checkTable", "smallRepairs", "servicesHub"]],
  [["2026-12-26-air-conditioner-cleaning"], ["houseCleaning", "smallRepairs", "servicesHub"]],
  [["2026-12-24-new-year-painting-campaign"], ["exteriorService", "roofService", "worksExterior"]],
  [["2026-12-23-year-end-screen-repair"], ["screenCost", "screenPickup", "windowService"]],
  [["2026-12-22-astec-paint-direct-purchase"], ["exteriorService", "roofService", "paintPrice"]],
  [["2026-12-21-snowy-cold-inner-window-consultation"], ["innerService", "innerCost", "condensationInner"]],
  [["2026-07-12-chalking-check"], ["clearCase", "exteriorService", "paintCost"]],
  [["2026-07-13-caulking-deterioration", "2026-07-19-caulking-work-1"], ["sealingCase", "exteriorService", "worksExterior"]],
  [["2026-08-21-line-photo-elevation-estimate", "2026-08-27-estimate-consultation-poster"], ["photoEstimate", "paintPrice", "worksExterior"]],
  [["2026-08-30-shoji-style-inner-window-installation"], ["shojiInner", "windowService", "innerCost"]],
  [["2026-08-24-bay-window-security-consultation", "2026-08-28-window-grille-research", "2026-12-01-okegawa-window-security"], ["grilleCase", "shutterCase", "windowService"]],
  [["2026-09-10-rainy-day-window-grille-installation", "2026-09-11-okegawa-inner-window-window-grille-installation"], ["grilleCase", "windowService", "innerCost"]],
  [["2026-09-25-rainy-day-dehumidification", "2026-12-08-rainy-days-indoor-drying-condensation-mold"], ["windowService", "shojiInner", "houseCleaning"]],
  [["2026-10-24-okegawa-ageo-site-work"], ["ageo", "okegawa", "worksAll"]],
  [["2026-11-19-okegawa-window-condensation-inner-window"], ["windowService", "shojiInner", "innerCost"]],
  [["2026-11-27-year-end-guests-reform"], ["washitsuCase", "toilet", "windowService"]],
  [["2026-09-04-kumagaya-inner-window-opening"], ["kumagaya"]],
  [[
    "2026-08-07-inner-window-installation", "2026-09-01-inner-window-installation-ten-windows",
    "2026-09-04-kumagaya-inner-window-opening", "2026-09-08-okegawa-factory-glass-replacement", "2026-09-16-shoji-repapering",
  ], ["windowService", "innerCost", "windows"]],
  [["2026-06-10-screen-repair-1", "2026-09-19-screen-replacement", "2026-10-21-screen-replacement-27", "2026-11-10-screen-repair"], ["screenCost", "windowService", "windows"]],
  [["2026-09-21-toilet-holder-iron-bar"], ["smallRepairs", "toilet", "home"]],
  [["2026-06-08-post-replacement-1", "2026-07-08-room-cleanout-request-1", "2026-07-10-cleanout-complete-1"], ["smallRepairs", "servicesHub", "home"]],
  [["2026-09-05-okegawa-balcony-waterproofing-prep"], ["balconyCost", "exteriorService", "faq"]],
  [["2026-10-03-higashimatsuyama-inner-window-kitamoto-wave-plate-film"], ["windowService", "innerCost", "windows"]],
  [["2026-10-09-kitamoto-window-shutter-box"], ["shutterCase", "windowService", "windows"]],
  [["2026-11-11-okegawa-screen-repair-price"], ["windowService", "budgetInterior", "screenPickup"]],
  [["2026-11-12-okegawa-exterior-painting-cost"], ["exteriorService", "worksExterior", "paintPrice"]],
  [["2026-11-13-okegawa-roof-painting-cost"], ["roofService", "iwatsukiRoof", "paintPrice"]],
  [["2026-11-13-okegawa-balcony-waterproofing-cost"], ["exteriorService", "balconyPrep", "budgetExterior"]],
  [["2026-11-13-okegawa-inner-window-cost"], ["windowService", "subsidyOkegawa", "shojiInner"]],
  [[
    "2026-11-29-year-end-washitsu-wall-fusuma", "2026-12-10-okegawa-washitsu-kyokabe-painting-start",
    "2026-12-13-washitsu-wall-topcoat-fusuma", "2026-12-14-okegawa-washitsu-kyokabe-fusuma-complete",
  ], ["washitsuCase", "interiorService", "budgetInterior"]],
  [["2026-12-15-okegawa-ih-cooking-heater-replacement"], ["ihCase", "kitchenService", "budgetWater"]],
  [["2026-12-20-ageo-window-grille-installation"], ["ageoGrille", "grilleCase", "windowService"]],
];
// 個別に決めていない記事は、内容から工事ページへの案内を自動で付ける（読んだ人を工事の説明・費用・事例へ）。
// タイトルを優先して判定する。日々のこと・地域活動の記事はタイトルだけで判定し、当てはまらなければ工事の一覧だけを付ける。
// どれにも当てはまらない記事には、工事の一覧・予算の目安・施工事例を付ける。
const autoTopics = [
  ["innerWindow", /内窓/, ["innerCost", "windowService", "windows"]],
  ["window", /網戸|内窓|障子|面格子|ガラス|雨戸|サッシ/, ["windowService", "smallRepairs", "windows"]],
  ["interior", /トイレ|キッチン|クロス|壁紙|内装|洗面|浴室|お風呂|給湯|木枠|和室|襖|ふすま/, ["interiorService", "smallRepairs", "budgetInterior"]],
  ["balcony", /防水|トップコート/, ["balconyCost", "exteriorService", "worksExterior"]],
  ["roof", /屋根|棟板金|瓦/, ["roofService", "roofCost", "worksExterior"]],
  ["smallRepair", /表札|ポスト|ホルダー|手すり/, ["smallRepairs", "servicesHub", "home"]],
  ["cleaning", /カビ|除湿|湿気|ハウスクリーニング/, ["houseCleaning", "servicesHub", "smallRepairs"]],
  ["exterior", /外壁|塗装|塗り替え|コーキング|シーリング|防水|笠木|破風|雨樋|軒天|サビ止め|ケレン|トップコート|高圧洗浄|足場|付帯部|上塗り|中塗り|下塗り|養生|雨漏り/, ["exteriorService", "paintCost", "worksExterior"]],
];
const autoRelatedKeys = (post) => {
  if (!post) return [];
  if (["日々のこと", "地域活動"].includes(post.category)) {
    const hit = autoTopics.find(([, pattern]) => pattern.test(post.title || ""));
    return hit ? hit[2] : ["servicesHub"];
  }
  // 記事の最後によく入る「外壁塗装・屋根塗装の塗り替え工事をお考えの方は…」などの決まり文句は判定に使わない
  const body = (Array.isArray(post.body) ? post.body : [post.body || ""]).join("\n")
    .split(/\n/).filter((line) => !/外壁塗装・屋根塗装/.test(line)).join(" ");
  for (const text of [post.title || "", body]) {
    const hit = autoTopics.find(([, pattern]) => pattern.test(text));
    if (hit) return hit[2];
  }
  return ["servicesHub", "budgetAll", "worksAll"];
};
const relatedLinks = (slug, post) => {
  let keys = relatedGroups.filter(([slugs]) => slugs.includes(slug)).flatMap(([, targets]) => targets);
  if (!keys.length) keys = [...autoRelatedKeys(post)];
  else if (slug.includes("okegawa")) keys.push("okegawa");
  if (/inner-window|condensation|dehumidification/.test(slug) || /内窓|結露/.test(post.title)) {
    keys = ["innerService", ...keys.filter(key => key !== "windowService")];
  }
  return [...new Set(keys)].filter((key) => !relatedTargets[key][0].includes(slug)).slice(0, 3).map((key) => relatedTargets[key]);
};

// 特定の記事だけ、本文のすぐ下に出す相談の案内。キャンペーンが終わったら、ここから slug を消してください。
const consultBoxes = {
  "2026-12-24-new-year-painting-campaign": (relativePath) => `      <section class="blog-consult" aria-labelledby="campaign-consult-title" data-ga-location="campaign_article" style="margin:34px 0 0;padding:24px 20px;background:#fff;border:1px solid var(--line);border-top:4px solid #a3302a">
        <h2 id="campaign-consult-title" style="margin:0 0 12px;font-size:20px;line-height:1.5">迷ったら、この例文をお使いください</h2>
        <p style="margin:0 0 14px">〇〇を書きかえてお送りください。わからないところや、当てはまらない行は消して大丈夫です。写真がなくても、工事をするか決めていなくてもご相談いただけます。</p>
        <p style="margin:0 0 14px;padding:16px;background:#f7f5f1;line-height:1.9">新春キャンペーンの記事を見ました。<br>〇〇市の戸建てで、築〇年です。<br>外壁の色あせが気になっています。<br>屋根も一緒に塗るか迷っています。<br>費用の目安を教えてください。</p>
        <p style="margin:0 0 18px;font-size:14px">期間内にご契約いただいた先着3組様が対象です。受付状況は、ご相談のときにご案内します。<br>お電話では「新春キャンペーンの記事を見ました」とお伝えください。</p>
        <div class="ctabtns"><a class="btn line" href="https://lin.ee/sEbKJ6O" target="_blank" rel="noopener">LINEで相談する</a><a class="btn" href="${relativePath}contact/#contact-form-title">フォームで相談する</a><a class="btn ghost" href="tel:09014340189">電話で相談する</a></div>
      </section>`,
};

const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const escapeJson = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
const indent = (value, spaces) => value.split("\n").map((line) => line ? `${" ".repeat(spaces)}${line}` : line).join("\n");
const displayDate = (date) => String(date).split("-").join(".");
const paragraphs = (body) => (Array.isArray(body) ? body : String(body || "").split(/\n{2,}/))
  .map((item) => String(item).trim()).filter(Boolean);
const renderBody = (body) => paragraphs(body)
  .map((paragraph) => `<p>${escapeHtml(paragraph).replaceAll("\n", "<br>")}</p>`).join("\n");
const sourceImage = (relativePath, src) => /^(https?:)?\/\//.test(src) ? src : `${relativePath}${src}`;

function images(post) {
  const candidates = Array.isArray(post.images) && post.images.length ? post.images : post.image ? [{ src: post.image, alt: post.imageAlt }] : [];
  return candidates.map((image) => typeof image === "string" ? { src: image, alt: post.title } : image)
    .filter((image) => image?.src && (/^(https?:)?\/\//.test(image.src) || fs.existsSync(path.join(root, image.src))))
    .map((image) => ({
      src: image.src,
      thumbnail: image.thumbnail || image.src,
      alt: image.alt || post.title || "ブログ写真",
      loading: image.loading,
    }));
}

function excerpt(post, limit = 150) {
  const text = paragraphs(post.body).join("\n\n");
  if (text.length <= limit) return text;
  const head = text.slice(0, limit);
  const punctuation = [...head.matchAll(/[。！？!?]/g)].at(-1);
  return `${text.slice(0, punctuation ? punctuation.index + 1 : limit).trim()}...`;
}

function metaDescription(post, limit = 120) {
  const greeting = /^(?:おはようございます|こんにちは|こんばんは|いつもありがとうございます|本日もありがとうございます)[\s、,。！!]*/;
  const prelude = /^(?:さて[、,]?\s*|今日は[、,]?\s*|本日は[、,]?\s*)/;
  const emoji = /[\p{Extended_Pictographic}\p{Emoji_Presentation}\uFE0F\u200D]/gu;
  const lines = paragraphs(post.body).map((line) => line.replace(emoji, "").replace(/\s+/g, " ").trim())
    .map((line) => line.replace(greeting, "").replace(prelude, "").trim()).filter(Boolean);
  const useful = lines.find((line) => !/^(?:梅雨|天気|暑い|寒い|昨日の夜|今日は良い)/.test(line)) || lines[0] || post.title;
  const text = [useful, ...lines.filter((line) => line !== useful)].join(" ").replace(/\s+/g, " ").trim();
  if (text.length <= limit) return text;
  const shortened = text.slice(0, limit);
  const punctuation = [...shortened.matchAll(/[。！？]/g)].at(-1);
  return `${shortened.slice(0, punctuation ? punctuation.index + 1 : Math.max(0, limit - 1)).trim()}…`;
}

async function makeOgImage(input, output) {
  const inputPath = path.join(root, input);
  const outputPath = path.join(root, output);
  if (!fs.existsSync(inputPath)) return false;
  if (fs.existsSync(outputPath) && fs.statSync(outputPath).mtimeMs >= fs.statSync(inputPath).mtimeMs) return true;
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  await sharp(inputPath).rotate().resize({ width: 1200, height: 630, fit: "contain", background: "#f7f5f1" }).webp({ quality: 82, effort: 5 }).toFile(outputPath);
  return true;
}

function header(relativePath) {
  return `  <div class="trustbar">
    <div class="trustbar-in">
      <a class="trustbar-item" href="https://share.google/U1dqcpyOBwvAJcPx8" target="_blank" rel="noopener"><span class="trustbar-stars" aria-hidden="true">★★★★★</span><span class="trustbar-score">5.0</span><span>Googleクチコミ24件</span></a>
      <span class="trustbar-item">職人歴24年以上</span>
      <span class="trustbar-item is-optional">桶川市を拠点に一貫管理</span>
      <span class="trustbar-item is-optional">現地調査・お見積り無料</span>
    </div>
  </div>
  <header class="sitehead">
    <div class="in">
      <div class="sitehead-row">
        <a class="logo" href="${relativePath}index.html"><img class="sitehead-logo-mark" src="${relativePath}assets/web/site/logo.webp" alt="" width="38" height="38"><span class="sitehead-logo-name">Real Make<span class="sitehead-logo-kana">（リアルメイク）</span></span></a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="menu-toggle-icon" aria-hidden="true">☰</span><span class="visually-hidden">メニューを開く</span></button>
        <a class="sitehead-phone" href="${phoneUrl}">電話する</a>
      </div>
      <nav class="site-nav" id="site-nav" aria-label="主要メニュー">
        <a href="${relativePath}index.html#services">できる工事</a><a href="${relativePath}works/index.html">施工事例</a><a href="${relativePath}budget/index.html">料金</a><a href="${relativePath}reason/index.html">選ばれる理由</a><a href="${relativePath}area/okegawa/index.html">桶川市</a><a href="${relativePath}company/index.html">代表・会社情報</a><a href="${relativePath}faq/index.html">よくある質問</a><a href="${relativePath}${contactUrl}">相談する</a>
      </nav>
    </div>
  </header>`;
}

function footer(relativePath) {
  return `  <footer class="sitefoot"><div class="wrap"><a href="${relativePath}index.html">ホーム</a><a href="${relativePath}exterior-painting/">外壁塗装</a><a href="${relativePath}roof-painting/">屋根塗装</a><a href="${relativePath}interior-reform/index.html">内装リフォーム</a><a href="${relativePath}window-reform/index.html">窓まわりの工事</a><a href="${relativePath}kitchen-reform/index.html">キッチンリフォーム</a><a href="${relativePath}toilet-reform/index.html">トイレリフォーム</a><a href="${relativePath}house-cleaning/index.html">ハウスクリーニング</a><a href="${relativePath}small-repairs/index.html">小さな修理</a><a href="${relativePath}services/index.html">工事の一覧</a><a href="${relativePath}works/index.html">施工事例</a><a href="${relativePath}company/index.html">代表・会社情報</a><a href="${relativePath}faq/index.html">FAQ</a><a href="${relativePath}area/okegawa/index.html">桶川市</a><div class="cp">Real Make（リアルメイク）／埼玉県桶川市上日出谷南2-1-19／090-1434-0189</div></div></footer>`;
}

function head({ title, description, canonical, relativePath, data, ogImage = defaultOgImage, type = "website" }) {
  const absoluteOgImage = /^(https?:)?\/\//.test(ogImage) ? ogImage : `${siteUrl}/${ogImage}`;
  return `<head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${escapeHtml(canonical)}"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:image" content="${escapeHtml(absoluteOgImage)}"><meta property="og:url" content="${escapeHtml(canonical)}"><meta property="og:type" content="${type}"><meta name="twitter:card" content="summary_large_image"><link rel="stylesheet" href="${relativePath}assets/css/site.css?v=20261024-fix">
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-PCG1M6JXX0"></script>
  <script src="${relativePath}assets/js/site-analytics.js"></script>
  <script src="${relativePath}assets/js/nav.js" defer></script>${data ? `\n  <script type="application/ld+json">${escapeJson(data)}</script>` : ""}
</head>`;
}

function homeCard(post) {
  const image = images(post)[0];
  return `<a class="home-blog-card" href="./blog/${escapeHtml(post.slug)}/" data-ga-location="home_blog">${image ? `\n  <img src="./${escapeHtml(image.thumbnail)}" alt="${escapeHtml(image.alt)}" loading="lazy" decoding="async">` : ""}
  <div>
    <time datetime="${escapeHtml(post.date)}">${displayDate(post.date)}｜${escapeHtml(post.category || "お知らせ")}</time>
    <h3>${escapeHtml(post.title)}</h3>
    <span class="home-blog-more">記事を読む →</span>
  </div>
</a>`;
}

function articleContact(slug) {
  if (slug === "2026-12-28-interior-window-grille-installation") return {"url": "window-reform/#contents", "label": "面格子など窓まわりの工事を見る", "desc": "「この窓に面格子を付けられる？」とお聞かせください。窓全体の写真があると、ご案内しやすくなります。"};
  if (slug === "2026-12-26-air-conditioner-cleaning") return {"url": "house-cleaning/#price", "label": "エアコンのクリーニング料金を見る", "desc": "「エアコンを1台だけ」でもご相談いただけます。台数と、付いているお部屋をお聞かせください。"};
  if (slug === "2026-12-15-okegawa-ih-cooking-heater-replacement") return {"url": "kitchen-reform/#ih", "label": "IH交換の工事費と含まれる作業を見る", "desc": "「今のキッチンのまま、IHだけ交換できますか？」とお聞かせください。型番は分かる範囲で大丈夫です。"};
  if (slug === "2026-12-03-year-end-house-cleaning") return {"url": "house-cleaning/#price", "label": "場所別のクリーニング料金を見る", "desc": "「浴室と換気扇をお願いしたい」など、気になる場所とご希望の時期をお知らせください。"};
  if (slug === "2026-12-01-okegawa-window-security") return {"url": "window-reform/#contents", "label": "面格子など窓まわりの工事を見る", "desc": "「道路に面した窓の防犯が気になる」など、窓の場所と気になることからご相談ください。"};
  if (slug === "2026-10-09-kitamoto-window-shutter-box") return {"url": "works/kitamoto-shutter-box/", "label": "北本市の取付費用と工期を見る", "desc": "入居前の取付けをご希望の方は、お引っ越しの時期と、何階の窓かをお聞かせください。"};
  if (slug === "2026-09-21-toilet-holder-iron-bar") return {"url": "small-repairs/#sr-inside", "label": "ホルダーや棚の取付けについて見る", "desc": "「購入したペーパーホルダーを取り付けたい」など、品物と取付けたい場所をお知らせください。"};
  if (slug === "2026-09-16-shoji-repapering") return {"url": "window-reform/#questions", "label": "障子1枚からの相談について見る", "desc": "「和室の障子が1枚だけ破れました」というご相談も承ります。まずは枚数と気になる箇所をお知らせください。"};
  if (slug === "2026-09-11-okegawa-inner-window-window-grille-installation") return {"url": "window-reform/#estimate", "label": "内窓と面格子の費用を見る", "desc": "寒さが気になる部屋と、防犯が気になる窓。どちらもまとめてご相談いただけます。まずは『寝室に内窓、浴室に面格子を考えています』のようにお聞かせください。"};
  if (slug === "2026-10-30-okegawa-shutters-inner-windows-kitamoto-screens") return {"url": "window-reform/#estimate", "label": "網戸と内窓の費用を見る", "desc": "網戸の破れや窓ぎわの寒さが気になるときは、気になる箇所をお知らせください。枚数がまだ分からなくてもご相談いただけます。"};
  if ([
    "2026-12-21-snowy-cold-inner-window-consultation",
    "2026-12-08-rainy-days-indoor-drying-condensation-mold",
    "2026-11-19-okegawa-window-condensation-inner-window",
    "2026-11-19-higashimatsuyama-high-window-inner-window",
    "2026-11-13-okegawa-inner-window-cost",
    "2026-09-04-kumagaya-inner-window-opening",
    "2026-09-01-inner-window-installation-ten-windows",
    "2026-08-30-shoji-style-inner-window-installation"
  ].includes(slug)) return {"url":"inner-window/#cases","label":"内窓の費用と施工写真を見る","desc":"窓ぎわの寒さや結露が気になるお部屋を教えてください。窓の寸法が分からなくてもご相談いただけます。"};
  if ([
    "2026-12-23-year-end-screen-repair",
    "2026-11-11-okegawa-screen-repair-price",
    "2026-11-10-screen-repair",
    "2026-10-21-screen-replacement-27",
    "2026-09-19-screen-replacement",
    "2026-06-10-screen-repair-1"
  ].includes(slug)) return {"url":"window-reform/#estimate","label":"網戸の張り替え料金を見る","desc":"網戸1枚からご相談いただけます。枚数と、網の破れや開け閉めの具合をお聞かせください。"};
  if ([
    "2026-12-20-ageo-window-grille-installation",
    "2026-08-28-window-grille-research"
  ].includes(slug)) return {"url":"window-reform/#estimate","label":"面格子の取り付け費用を見る","desc":"窓の横に配管や雨どいがある場合も、まずは窓まわりの様子をお聞かせください。写真はなくても大丈夫です。"};
  if ([
    "2026-12-10-okegawa-washitsu-kyokabe-painting-start",
    "2026-11-29-year-end-washitsu-wall-fusuma",
    "2026-12-13-washitsu-wall-topcoat-fusuma",
    "2026-12-14-okegawa-washitsu-kyokabe-fusuma-complete"
  ].includes(slug)) return {"url":"budget/#budget-interior","label":"京壁・ふすまの料金を見る","desc":"和室の壁やふすまのことで気になる箇所をお聞かせください。写真がなくてもご相談いただけます。"};
  const generalDesc = "写真を送ってのご相談、電話でのご相談、概算費用の確認に対応しています。";
  if ([
    "2026-12-22-astec-paint-direct-purchase",
    "2026-11-26-year-end-painting-still-in-time",
    "2026-11-13-okegawa-roof-painting-cost",
    "2026-11-12-okegawa-exterior-painting-cost",
    "2026-10-26-shop-scaffold-removal-final-check",
    "2026-10-24-okegawa-ageo-site-work",
    "2026-10-19-final-site-inspection-bridge",
    "2026-09-14-clear-sky",
    "2026-09-10-rainy-day-window-grille-installation",
    "2026-09-08-okegawa-factory-glass-replacement",
    "2026-08-26-thermoeye-si-roof-painting",
    "2026-08-25-ecocute-wall-touchup",
    "2026-08-21-line-photo-elevation-estimate",
    "2026-08-18-how-to-choose-an-exterior-painting-company",
    "2026-08-05-obon-free-inspection",
    "2026-08-03-l75-40b-textured-siding",
    "2026-08-02-color-simulation-navy",
    "2026-08-01-exterior-topcoat-1",
    "2026-07-31-color-selection-support-1",
    "2026-07-30-color-simulator-guide-1",
    "2026-07-29-exterior-sealer-primer-1",
    "2026-07-28-masking-complete-1",
    "2026-07-27-sudden-storm-1",
    "2026-07-26-sales-warning-1",
    "2026-07-25-roof-topcoat-1",
    "2026-07-24-roof-rustproofing-1",
    "2026-07-23-roof-primer-1",
    "2026-07-22-caulking-complete-1",
    "2026-07-20-ai-color-proposal-1",
    "2026-07-19-caulking-work-1",
    "2026-07-17-pressure-washing-1",
    "2026-07-16-exterior-painting-four-steps",
    "2026-07-15-okegawa-gion-festival",
    "2026-07-14-wall-crack-check",
    "2026-07-13-caulking-deterioration",
    "2026-07-12-chalking-check",
    "2026-07-06-estimate-simulator-ready-1",
    "2026-07-05-completed-wall-refresh-1",
    "2026-07-01-tobukuro-iron-1",
    "2026-06-30-amado-paint-1",
    "2026-06-29-notice-apology-1",
    "2026-06-28-simulator-launch-1",
    "2026-06-25-gutter-kiriyoke-1",
    "2026-06-24-topcoat-finish-gutter-1",
    "2026-06-23-topcoat-complete-1",
    "2026-06-20-topcoat-work-1",
    "2026-06-19-washing-midcoat-1",
    "2026-06-18-midcoat-work-1",
    "2026-06-15-undercoat-work-1",
    "2026-06-14-masking-work-1",
    "2026-06-13-before-after-1",
    "2026-06-11-leak-repair-resume-1"
  ].includes(slug)) return {url:"painting_simulator.html",label:"外壁・屋根塗装の概算を見る",desc:generalDesc};
  if ([
    "2026-11-14-rooftop-coping-middle-top-coat",
    "2026-11-13-okegawa-balcony-waterproofing-cost",
    "2026-11-12-rooftop-coping-dew-caulking",
    "2026-11-11-rooftop-coping-rust-prevention",
    "2026-10-23-okegawa-balcony-topcoat-shop-painting",
    "2026-09-05-okegawa-balcony-waterproofing-prep"
  ].includes(slug)) return {url:"budget/#budget-exterior",label:"外壁・屋根・ベランダの予算を見る",desc:generalDesc};
  if ([
    "2026-11-01-health-check-screen-disassembly",
    "2026-10-03-higashimatsuyama-inner-window-kitamoto-wave-plate-film",
    "2026-08-24-bay-window-security-consultation",
    "2026-08-23-glass-cutting-practice",
    "2026-08-07-inner-window-installation",
    "2026-07-02-cactus-flower-cleanup-1"
  ].includes(slug)) return {url:"window-reform/#contents",label:"窓まわりの工事を見る",desc:generalDesc};
  if ([
    "2026-11-23-new-house-nameplate-installation",
    "2026-11-22-apartment-wood-frame-putty-painting",
    "2026-11-06-okegawa-apartment-wood-frame-painting",
    "2026-09-03-kawagoe-wood-painting-finish",
    "2026-09-02-kawagoe-wood-painting",
    "2026-08-17-entrance-design-painting-first-project",
    "2026-08-16-entrance-design-painting",
    "2026-08-12-typhoon-strong-wind-home-check",
    "2026-08-09-balcony-handrail-eaves-01",
    "2026-08-04-wooden-balcony-handrail-01",
    "2026-07-08-room-cleanout-request-1",
    "2026-06-27-typhoon-check-cactus-1",
    "2026-06-26-typhoon-visit-sales-1",
    "2026-06-08-post-replacement-1",
    "2026-06-05-roof-sales-response-1",
    "2026-06-04-roof-inspection-scam-1"
  ].includes(slug)) return {url:"small-repairs/",label:"小さな修繕の相談例を見る",desc:generalDesc};
  return {url:"budget/",label:"工事別の予算を見る",desc:generalDesc};
}

function articlePage(post, older, newer) {
  const cta = articleContact(post.slug);
  const relativePath = "../../";
  const canonical = `${siteUrl}/blog/${post.slug}/`;
  const postImages = images(post);
  const blogPosting = {
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    headline: post.title, datePublished: `${post.date}T00:00:00+09:00`,
    image: postImages.map((image) => `${siteUrl}/${image.src.replace(/^\/+/, "")}`),
    author: { "@type": "Organization", name: "Real Make" },
    publisher: { "@type": "Organization", name: "Real Make", url: `${siteUrl}/` },
  };
  const data = { "@context": "https://schema.org", "@graph": [blogPosting, {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "ブログ", item: `${siteUrl}/blog/` },
      { "@type": "ListItem", position: 3, name: post.title, item: canonical },
    ],
  }] };
  const gallery = postImages.map((image) => `          <figure class="blog-article-image"><img src="${escapeHtml(sourceImage(relativePath, image.src))}" alt="${escapeHtml(image.alt)}" loading="${image.loading === "eager" ? "eager" : "lazy"}" decoding="async"></figure>`).join("\n");
  const olderLink = older ? `<a href="../${escapeHtml(older.slug)}/index.html" rel="prev">← 前の記事<br><strong>${escapeHtml(older.title)}</strong></a>` : "";
  const newerLink = newer ? `<a href="../${escapeHtml(newer.slug)}/index.html" rel="next">次の記事 →<br><strong>${escapeHtml(newer.title)}</strong></a>` : "";
  const related = relatedLinks(post.slug, post);
  const relatedNav = related.length ? `      <nav class="blog-related" aria-label="関連するページ" style="margin-top:36px"><p class="label">関連するページ</p><div class="section-links">${related.map(([href, label]) => `<a href="${relativePath}${escapeHtml(href)}">${escapeHtml(label)} →</a>`).join("")}</div></nav>\n` : "";
  return `<!doctype html>
<html lang="ja">
${head({ title: `${post.title}｜Real Make`, description: metaDescription(post), canonical, relativePath, data, ogImage: post.ogImage, type: "article" })}
<body>
${header(relativePath)}
  <main>
    <div class="wrap"><nav class="crumb" aria-label="パンくず"><a href="${relativePath}index.html">ホーム</a> ＞ <a href="../index.html">ブログ</a> ＞ <span aria-current="page">${escapeHtml(post.title)}</span></nav></div>
    <article class="blog-article"><div class="narrow">
      <div class="label">${escapeHtml(post.category || "お知らせ")}</div><time class="blog-article-date" datetime="${escapeHtml(post.date)}">${displayDate(post.date)}</time>
      <h1>${escapeHtml(post.title)}</h1>
      <div class="blog-article-body">
${indent(renderBody(post.body), 8)}
      </div>${consultBoxes[post.slug] ? `\n${consultBoxes[post.slug](relativePath)}` : ""}
${gallery}
${relatedNav}      <nav class="blog-adjacent" aria-label="前後の記事">${olderLink}${newerLink}</nav>
    </div></article>
    <section class="finalcta blog-article-cta"><div class="narrow"><h2>住まいのことで気になることがあれば、ご相談ください。</h2><p>${escapeHtml(cta.desc)}</p><div class="ctabtns"><a class="btn" href="${relativePath}${contactUrl}#contact-form-title">フォームで相談する</a><a class="btn line" href="${lineUrl}" target="_blank" rel="noopener">LINEで無料相談</a><a class="btn ghost" href="${phoneUrl}">電話で相談</a><a class="btn ghost" href="${relativePath}${escapeHtml(cta.url)}">${escapeHtml(cta.label)}</a></div></div></section>
  </main>
${footer(relativePath)}
</body>
</html>
`;
}

function indexCard(post) {
  const image = images(post)[0];
  return `        <article class="blog-index-card" data-blog-category="${escapeHtml(post.category || "お知らせ")}"><a href="${escapeHtml(post.slug)}/index.html">${image ? `<img src="../${escapeHtml(image.thumbnail)}" alt="${escapeHtml(image.alt)}" loading="lazy" decoding="async">` : ""}<div class="blog-index-card-body"><div class="blog-meta"><time datetime="${escapeHtml(post.date)}">${displayDate(post.date)}</time><span>${escapeHtml(post.category || "お知らせ")}</span></div><h2>${escapeHtml(post.title)}</h2><p>${escapeHtml(excerpt(post)).replaceAll("\n", "<br>")}</p><span>続きを読む</span></div></a></article>`;
}

function blogIndex(posts) {
  const relativePath = "../";
  const canonical = `${siteUrl}/blog/`;
  const categories = [...new Set(posts.map((post) => post.category || "お知らせ"))];
  const filters = ["すべて", ...categories].map((category, index) => `<button type="button" data-blog-filter="${escapeHtml(category === "すべて" ? "all" : category)}" aria-pressed="${index === 0}">${escapeHtml(category)}</button>`).join("");
  return `<!doctype html>
<html lang="ja">
${head({ title: "おしらせ・現場ブログ｜Real Make", description: "桶川市の塗装店 Real Make の現場記録と、住まいのメンテナンスに役立つ情報。", canonical, relativePath, data: { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "ホーム", item: `${siteUrl}/` }, { "@type": "ListItem", position: 2, name: "ブログ", item: canonical }] } })}
<body>
${header(relativePath)}
  <main><div class="wrap"><nav class="crumb" aria-label="パンくず"><a href="${relativePath}index.html">ホーム</a> ＞ <span aria-current="page">ブログ</span></nav></div>
    <section class="blog-index-page"><div class="wrap"><div class="label">Blog</div><h1>おしらせ・現場ブログ</h1><p class="lead">現場で見てきたことと、住まいのメンテナンスに役立つ情報を掲載しています。</p>
      <div class="blog-filter" aria-label="カテゴリで絞り込む">${filters}</div><p class="blog-result-count" aria-live="polite"></p>
      <div class="blog-index-grid">${posts.map(indexCard).join("\n")}</div>
      <nav class="blog-pagination" aria-label="記事一覧のページ送り"><button type="button" data-blog-prev>前へ</button><span data-blog-page></span><button type="button" data-blog-next>次へ</button></nav>
    </div></section>
  </main>
${footer(relativePath)}
  <script src="${relativePath}assets/js/blog-list.js" defer></script>
</body>
</html>
`;
}

function legacyRedirect(newSlug) {
  const relativePath = "../../";
  const target = `${siteUrl}/blog/${newSlug}/`;
  return `<!doctype html>
<html lang="ja"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0; url=${target}"><link rel="canonical" href="${target}"><title>記事のURLが変わりました｜Real Make</title><link rel="stylesheet" href="${relativePath}assets/css/site.css?v=20261024-fix"><script src="${relativePath}assets/js/nav.js" defer></script></head>
<body>${header(relativePath)}<main><section><div class="narrow"><h1>記事のURLが変わりました</h1><p>新しいページへ移動します。移動しない場合は、<a href="../${newSlug}/index.html">こちらを選択してください。</a></p></div></section></main>${footer(relativePath)}</body></html>
`;
}

function collectHtml(directory, files = []) {
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    if ([".git", "node_modules", "scripts", "docs", "_site", "_includes", "_layouts"].includes(item.name)) continue;
    const itemPath = path.join(directory, item.name);
    if (item.isDirectory()) collectHtml(itemPath, files);
    else if (item.name.endsWith(".html")) files.push(itemPath);
  }
  return files;
}

function sitemap(posts) {
  const postDates = new Map(posts.map((post) => [`blog/${post.slug}/index.html`, post.date]));
  const priorSitemap = fs.existsSync(path.join(root, "sitemap.xml"))
    ? fs.readFileSync(path.join(root, "sitemap.xml"), "utf8")
    : "";
  const existingDates = new Map([...priorSitemap.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod><\/url>/g)]
    .map(([, url, date]) => [url, date]));
  const legacy = new Set(legacyRedirects.map(([oldSlug]) => `blog/${oldSlug}/index.html`));
  const excluded = new Set([
    "contact/thanks/index.html",
    "google324b4de955c06238.html",
    "okegawa.html",
  ]);
  const urlFor = (file) => file === "index.html" ? `${siteUrl}/` : file.endsWith("/index.html") ? `${siteUrl}/${file.slice(0, -"index.html".length)}` : `${siteUrl}/${file}`;
  const urls = collectHtml(root).map((file) => path.relative(root, file).split(path.sep).join("/"))
    .filter((file) => !legacy.has(file) && file !== "takeoff.html" && !excluded.has(file) && !file.startsWith("design-proposals/"))
    .filter((file) => !sitemapExclusionReason(fs.readFileSync(path.join(root, file), "utf8"), urlFor(file))).sort();
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((file) => {
    const url = urlFor(file);
    const lastmod = postDates.get(file) || existingDates.get(url);
    return `  <url><loc>${escapeHtml(url)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;
  }).join("\n")}\n</urlset>\n`;
}

const sourcePosts = JSON.parse(fs.readFileSync(postsPath, "utf8"));
if (!Array.isArray(sourcePosts)) throw new Error("blog-posts.json must contain an array.");
if (sourcePosts.some((post) => post.slug === duplicateReminderSlug)) throw new Error("Remove the duplicate reminder article before rendering.");
if (sourcePosts.some((post) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug || ""))) throw new Error("Every post needs a lowercase ASCII slug.");
if (new Set(sourcePosts.map((post) => post.slug)).size !== sourcePosts.length) throw new Error("Blog post slugs must be unique.");

const posts = [...sourcePosts].sort((a, b) => String(b.date).localeCompare(String(a.date)));
await makeOgImage("assets/optimized/page/assets/img/works/okegawa-kamogawa-after-front.webp", defaultOgImage);
for (const post of posts) {
  const firstImage = images(post)[0];
  const output = `assets/og/blog/${post.slug}.webp`;
  post.ogImage = firstImage && await makeOgImage(firstImage.src, output) ? output : defaultOgImage;
}
const homeHtml = fs.readFileSync(homePath, "utf8");
const nextHomeHtml = homeHtml.replace(/          <!-- BLOG-POSTS START -->[\s\S]*?          <!-- BLOG-POSTS END -->/, `          <!-- BLOG-POSTS START -->\n${posts.slice(0, 3).map((post, index) => indent(homeCard(post, index === 0), 10)).join("\n")}\n          <!-- BLOG-POSTS END -->`);
if (homeHtml.includes("BLOG-POSTS START")) {
  fs.writeFileSync(homePath, nextHomeHtml);
} else {
  console.warn("BLOG-POSTS markers were not found; skipped updating the homepage blog cards.");
}
fs.writeFileSync(path.join(root, "blog", "index.html"), blogIndex(posts));
for (let index = 0; index < posts.length; index += 1) {
  const post = posts[index];
  const output = path.join(root, "blog", post.slug, "index.html");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, articlePage(post, posts[index + 1], posts[index - 1]));
}
for (const [oldSlug, newSlug] of legacyRedirects) {
  const output = path.join(root, "blog", oldSlug, "index.html");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, legacyRedirect(newSlug));
}
const sitemapXml = sitemap(posts);
fs.writeFileSync(path.join(root, "sitemap.xml"), sitemapXml);
fs.writeFileSync(path.join(root, "sitemap.txt"), [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url).join("\n") + "\n");
console.log(`Rendered ${posts.length} canonical blog posts, 3 legacy redirects, and sitemap.xml.`);
