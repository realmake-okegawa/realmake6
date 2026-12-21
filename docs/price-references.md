# 価格情報の参照一覧

価格を変更・追記する際は、先にこの一覧を確認し、同じ金額を表す掲載箇所をすべて更新する。
更新後は次を実施する。

- [ ] `rg -n --glob '*.html' '(880,000〜1,320,000円|385,000〜660,000円|1,100,000〜1,500,000円|1,300,000〜1,800,000円|1,500,000〜2,000,000円|110〜130万円|120〜150万円|130〜150万円)' .` で残存箇所を確認する
- [ ] 料金目安では、足場代の扱いを3項目とも同じ表記にする
- [ ] 施工事例本文・一覧・関連カード・メタディスクリプションの金額を照合する
- [ ] 施工事例の金額に税込表記が必要な箇所を確認する
- [ ] `price/` の施工事例直前の注記を、掲載内容と照合する

## 料金目安（正本: `budget/index.html`。2026年11月時点・税込）

| 内容 | 現在の表記 | 記載ファイル・行 | 備考 |
| --- | --- | --- | --- |
| 外壁塗装 | 880,000〜1,320,000円（税込） | `price/index.html:61` / `services/exterior-painting/index.html:133` / `faq/index.html:54` | 足場代を含む |
| 屋根塗装 | 385,000〜660,000円（税込） | `price/index.html:62` / `services/roof-painting/index.html:127` / `faq/index.html:55` | 足場代を含む |
| 外壁＋屋根（シリコン） | 1,100,000〜1,500,000円（税込・代表指定 2026-12-22） | `price/index.html` / `budget/index.html` / `area/ageo/index.html` / `blog-posts.json`（外壁塗装・屋根塗装の費用の記事） | 約30坪・足場代を含む |
| 外壁＋屋根（フッ素） | 1,300,000〜1,800,000円（税込・代表指定 2026-12-22） | `price/index.html` / `budget/index.html` / `area/ageo/index.html` / `blog-posts.json`（外壁塗装・屋根塗装の費用の記事） | 約30坪・足場代を含む |
| 外壁＋屋根（無機） | 1,500,000〜2,000,000円（税込・代表指定 2026-12-22） | `price/index.html` / `budget/index.html` / `area/ageo/index.html` / `blog-posts.json`（外壁塗装・屋根塗装の費用の記事） | 約30坪・足場代を含む |

外壁＋屋根の金額を変えるときは、`painting_simulator.html` の `PRICES.wall` / `PRICES.roof` も合わせて直す（30坪・外壁＋屋根・コーキング打ち替え・付帯部なしの税込合計が上の目安に合うこと）。

## 施工事例の金額

| 施工事例 | 金額 | 主な記載ファイル・行 |
| --- | --- | --- |
| 桶川市坂田 K様邸 | 110〜130万円 | `price/index.html:85` / `works/index.html:74` / `area/okegawa/index.html:73` / `works/okegawa-sakata-black/index.html:7,99` |
| 桶川市鴨川 F様邸 | 120〜150万円 | `price/index.html:86` / `works/index.html:85` / `area/okegawa/index.html:78` / `works/okegawa-kamogawa-bluegray/index.html:7,97` |
| 桶川市川田谷 K様邸 | 130〜150万円 | `price/index.html:87` / `works/index.html:96` / `area/okegawa/index.html:83` / `works/okegawa-kawatagaya-clear/index.html:7,97` |

## 関連カード

施工事例詳細ページの「他の施工事例」カードにも金額がある。変更時は3ページを相互に確認する。

| 表示先 | 金額の記載行 |
| --- | --- |
| `works/okegawa-sakata-black/index.html` | 176, 181 |
| `works/okegawa-kamogawa-bluegray/index.html` | 181, 186 |
| `works/okegawa-kawatagaya-clear/index.html` | 174, 179 |
