// 年末年始のお休みの案内。site-analytics.js から全ページで読み込む。
// ・1月4日まで：案内の帯がないページに帯を出す
// ・12月30日〜1月4日：電話の受付時間・LINEの返信・当日の訪問の文言を、お休み中の内容に置きかえる
// 1月5日になると何もしないので、通常の表示に戻る。来年使うときは下の日付と文言を直す。
(function () {
  var START = Date.parse('2026-12-30T00:00:00+09:00');
  var END = Date.parse('2027-01-05T00:00:00+09:00');
  var now = Date.now();
  if (now >= END) return;

  // 上から順に当てはめる（長い文を先に）。
  var RULES = [
    [/(?:お急ぎのご相談は、)?その日の状況によりますが、できる限り当日に伺います/g, '年末年始のお休み中のため、1月5日（火）以降に伺います'],
    [/お電話かLINEで/g, 'LINEで'],
    [/その日のうちに(、代表の大川が)?お返事/g, 'お休み中も$1お返事'],
    [/毎日 ?8:00〜18:00（日曜も受付）/g, '毎日 8:00〜18:00（日曜も受付）※12月30日〜1月4日はお休み'],
    [/お電話の受付は毎日8:00〜18:00で、/g, 'お電話の受付は1月5日（火）からで、'],
    [/受付は毎日8:00〜18:00です/g, 'お電話の受付は1月5日（火）からです'],
    [/受付時間[ \u3000]*毎日8:00〜18:00/g, 'お電話は1月5日（火）から'],
    [/受付 (?:毎日)?8:00〜18:00/g, '受付は1月5日から'],
    [/日曜も受付は1月5日から/g, '電話は1月5日から'],
    [/（8:00〜18:00）/g, '（1月5日から）'],
    [/^\s*毎日 8:00〜18:00\s*$/g, '1/5から受付'],
    [/^\s*8:00〜18:00\s*$/g, '8:00〜18:00（12月30日〜1月4日はお休み）']
  ];

  function addNotice() {
    if (document.getElementById('holiday-notice')) return;
    var box = document.createElement('div');
    box.id = 'holiday-notice';
    box.setAttribute('role', 'note');
    box.style.cssText = 'background:#fff6dc;color:#3a2f12;font-size:14px;line-height:1.7;text-align:center;padding:10px 16px;border-bottom:1px solid #ead9a4';
    box.innerHTML = '<strong style="display:block">年末年始のお休み：<span style="white-space:nowrap">12月30日（水）〜</span><span style="white-space:nowrap">1月4日（月）</span></strong>' +
      '<span style="display:block"><span style="display:inline-block">LINEはお休み中も受付。</span><span style="display:inline-block">お電話は1月5日（火）から。</span></span>';
    var header = document.querySelector('body > header') || document.querySelector('header');
    if (header && !header.closest('main')) header.insertAdjacentElement('afterend', box);
    else document.body.insertBefore(box, document.body.firstChild);
  }

  function replaceHours() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (!/8:00|その日のうちに|当日に伺います|お電話かLINEで/.test(node.nodeValue)) continue;
      if (/^(SCRIPT|STYLE)$/.test(node.parentNode.nodeName)) continue;
      var text = node.nodeValue;
      RULES.forEach(function (rule) { text = text.replace(rule[0], rule[1]); });
      if (text !== node.nodeValue) node.nodeValue = text;
    }
  }

  function run() {
    addNotice();
    if (now >= START) replaceHours();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
