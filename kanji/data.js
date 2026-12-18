// Kaynak: "Kanji listesi (1–3. sınıf)" tablosu
// Tavsiye: kanji|konu|tek başına / fiil (Türkçe anlamıyla)|birleşik kelimeler|anlam|sınıf
const TAVSIYE = `
一|Sayı/zaman|一つ（ひとつ）bir tane|一日（いちにち）, 一人（ひとり）|bir|1
二|Sayı/zaman|二つ（ふたつ）iki tane|二人（ふたり）|iki|1
三|Sayı/zaman|三つ（みっつ）üç tane|三月（さんがつ）|üç|1
十|Sayı/zaman|—|十分（じゅっぷん）, 十月（じゅうがつ）|on|1
百|Sayı/zaman|—|三百（さんびゃく）, 百円（ひゃくえん）|yüz|1
千|Sayı/zaman|—|千円（せんえん）|bin|1
万|Sayı/zaman|—|一万円（いちまんえん）|on bin|2
円|Sayı/zaman|—|百円（ひゃくえん）, 千円（せんえん）|yen|1
日|Sayı/zaman|日（ひ）gün, güneş|毎日（まいにち）, 日本（にほん）, 日曜日（にちようび）|gün, güneş|1
月|Sayı/zaman|月（つき）ay|今月（こんげつ）, 月曜日（げつようび）|ay|1
火|Sayı/zaman|火（ひ）ateş|火曜日（かようび）|ateş|1
水|Sayı/zaman|水（みず）su|水曜日（すいようび）|su|1
木|Sayı/zaman|木（き）ağaç|木曜日（もくようび）|ağaç|1
金|Sayı/zaman|お金（おかね）para|金曜日（きんようび）|para, altın|1
土|Sayı/zaman|土（つち）toprak|土曜日（どようび）|toprak|1
年|Sayı/zaman|—|毎年（まいとし）, 来年（らいねん）, 去年（きょねん）|yıl|1
時|Sayı/zaman|時（とき）zaman|時間（じかん）, 何時（なんじ）|zaman, saat|2
分|Sayı/zaman|分かる（わかる）anlamak|十分（じゅっぷん）, 自分（じぶん）|dakika, bölmek|2
間|Sayı/zaman|間（あいだ）ara|時間（じかん）, 人間（にんげん）|ara|2
今|Sayı/zaman|今（いま）şimdi|今日（きょう）, 今年（ことし）|şimdi|2
毎|Sayı/zaman|—|毎日（まいにち）, 毎週（まいしゅう）|her|2
週|Sayı/zaman|—|今週（こんしゅう）, 来週（らいしゅう）|hafta|2
朝|Sayı/zaman|朝（あさ）sabah|毎朝（まいあさ）, 朝ご飯（あさごはん）|sabah|2
昼|Sayı/zaman|昼（ひる）öğle|昼ご飯（ひるごはん）|öğle|2
夜|Sayı/zaman|夜（よる）gece|今夜（こんや）|gece|2
午|Sayı/zaman|—|午前（ごぜん）, 午後（ごご）|öğle (saat)|2
前|Sayı/zaman|前（まえ）ön, önce|午前（ごぜん）, 名前（なまえ）|ön, önce|2
後|Sayı/zaman|後（あと）sonra, 後ろ（うしろ）arka|午後（ごご）|sonra, arka|2
先|Sayı/zaman|先（さき）ileri|先生（せんせい）, 先週（せんしゅう）|önce, ileri|1
来|Sayı/zaman|来る（くる）gelmek|来週（らいしゅう）, 来年（らいねん）|gelmek|2
去|Sayı/zaman|—|去年（きょねん）|geçmiş|3
人|İnsanlar|人（ひと）kişi|日本人（にほんじん）, 一人（ひとり）|insan|1
子|İnsanlar|子ども（こども）çocuk|女の子（おんなのこ）|çocuk|1
女|İnsanlar|女（おんな）kadın|女の人（おんなのひと）, 長女（ちょうじょ）|kadın|1
男|İnsanlar|男（おとこ）erkek|男の人（おとこのひと）, 長男（ちょうなん）|erkek|1
父|İnsanlar|父（ちち）babam|お父さん（おとうさん）|baba|2
母|İnsanlar|母（はは）annem|お母さん（おかあさん）|anne|2
兄|İnsanlar|兄（あに）ağabeyim|お兄さん（おにいさん）, 兄弟（きょうだい）|ağabey|2
姉|İnsanlar|姉（あね）ablam|お姉さん（おねえさん）|abla|2
弟|İnsanlar|弟（おとうと）küçük erkek kardeş|兄弟（きょうだい）|küçük erkek kardeş|2
妹|İnsanlar|妹（いもうと）küçük kız kardeş|姉妹（しまい）|küçük kız kardeş|2
親|İnsanlar|親（おや）ebeveyn|両親（りょうしん）, 親切（しんせつ）|ebeveyn, yakın|2
友|İnsanlar|友だち（ともだち）arkadaş|友人（ゆうじん）|arkadaş|2
家|İnsanlar|家（いえ）ev|家族（かぞく）, 家事（かじ）|ev|2
族|İnsanlar|—|家族（かぞく）|aile|3
自|İnsanlar|—|自分（じぶん）, 自転車（じてんしゃ）|kendi|2
国|Yerler|国（くに）ülke|外国（がいこく）, 中国（ちゅうごく）|ülke|2
本|Yerler|本（ほん）kitap|日本（にほん）, 本当（ほんとう）|kitap, asıl|1
外|Yerler|外（そと）dışarı|外国（がいこく）, 外国人（がいこくじん）|dış|2
中|Yerler|中（なか）iç|中学校（ちゅうがっこう）, 中国（ちゅうごく）|iç, orta|1
市|Yerler|—|市役所（しやくしょ）, 福岡市（ふくおかし）|şehir|2
区|Yerler|—|区役所（くやくしょ）, 西区（にしく）|ilçe|3
県|Yerler|—|福岡県（ふくおかけん）|il|3
所|Yerler|所（ところ）yer|住所（じゅうしょ）, 台所（だいどころ）|yer|3
住|Yerler|住む（すむ）oturmak|住所（じゅうしょ）|oturmak|3
駅|Yerler|—|駅（えき）, 駅員（えきいん）|istasyon|3
道|Yerler|道（みち）yol|水道（すいどう）, 北海道（ほっかいどう）|yol|2
店|Yerler|店（みせ）dükkan|店員（てんいん）|dükkan|2
社|Yerler|—|会社（かいしゃ）, 社会（しゃかい）|şirket, toplum|2
校|Yerler|—|学校（がっこう）, 校長（こうちょう）|okul|1
院|Yerler|—|病院（びょういん）|kurum|3
館|Yerler|—|図書館（としょかん）, 大使館（たいしかん）|bina|3
役|Yerler|役に立つ（やくにたつ）işe yaramak|市役所（しやくしょ）|görev|3
銀|Yerler|—|銀行（ぎんこう）|gümüş|3
病|Yerler|—|病気（びょうき）, 病院（びょういん）|hastalık|3
医|Yerler|—|医者（いしゃ）, 歯医者（はいしゃ）|tıp|3
東|Yerler|東（ひがし）doğu|東京（とうきょう）|doğu|2
西|Yerler|西（にし）batı|西区（にしく）|batı|2
南|Yerler|南（みなみ）güney|南口（みなみぐち）|güney|2
北|Yerler|北（きた）kuzey|北九州（きたきゅうしゅう）, 北口（きたぐち）|kuzey|2
口|Yerler|口（くち）ağız|入口（いりぐち）, 出口（でぐち）|ağız, giriş|1
上|Yerler|上（うえ）üst|上手（じょうず）|üst|1
下|Yerler|下（した）alt|地下鉄（ちかてつ）|alt|1
右|Yerler|右（みぎ）sağ|右手（みぎて）|sağ|1
左|Yerler|左（ひだり）sol|左手（ひだりて）|sol|1
行|Fiiller|行く（いく）gitmek|銀行（ぎんこう）, 旅行（りょこう）|gitmek|2
帰|Fiiller|帰る（かえる）eve dönmek|帰国（きこく）, 帰化（きか）|dönmek|2
会|Fiiller|会う（あう）buluşmak|会社（かいしゃ）, 会話（かいわ）|buluşmak|2
見|Fiiller|見る（みる）görmek|見学（けんがく）|görmek|1
聞|Fiiller|聞く（きく）duymak, sormak|新聞（しんぶん）|duymak|2
話|Fiiller|話す（はなす）konuşmak|電話（でんわ）, 会話（かいわ）|konuşmak|2
読|Fiiller|読む（よむ）okumak|読書（どくしょ）|okumak|2
書|Fiiller|書く（かく）yazmak|図書館（としょかん）, 書道（しょどう）|yazmak|2
言|Fiiller|言う（いう）söylemek|言葉（ことば）|söylemek|2
食|Fiiller|食べる（たべる）yemek|食事（しょくじ）, 和食（わしょく）|yemek|2
飲|Fiiller|飲む（のむ）içmek|飲み物（のみもの）|içmek|3
買|Fiiller|買う（かう）satın almak|買い物（かいもの）|satın almak|2
売|Fiiller|売る（うる）satmak|売店（ばいてん）|satmak|2
入|Fiiller|入る（はいる）girmek|入口（いりぐち）, 入国（にゅうこく）|girmek|1
出|Fiiller|出る（でる）çıkmak, 出す（だす）çıkarmak|出口（でぐち）, 出発（しゅっぱつ）|çıkmak|1
休|Fiiller|休む（やすむ）dinlenmek|休日（きゅうじつ）, 夏休み（なつやすみ）|dinlenmek|1
立|Fiiller|立つ（たつ）ayakta durmak|国立（こくりつ）|kalkmak, durmak|1
待|Fiiller|待つ（まつ）beklemek|待合室（まちあいしつ）|beklemek|3
持|Fiiller|持つ（もつ）tutmak, sahip olmak|気持ち（きもち）|tutmak|3
使|Fiiller|使う（つかう）kullanmak|大使館（たいしかん）|kullanmak|3
作|Fiiller|作る（つくる）yapmak|作文（さくぶん）|yapmak|2
始|Fiiller|始まる（はじまる）başlamak|開始（かいし）|başlamak|3
終|Fiiller|終わる（おわる）bitmek|終点（しゅうてん）|bitmek|3
開|Fiiller|開ける（あける）açmak|開店（かいてん）|açmak|3
送|Fiiller|送る（おくる）göndermek|放送（ほうそう）|göndermek|3
乗|Fiiller|乗る（のる）binmek|乗車（じょうしゃ）|binmek|3
起|Fiiller|起きる（おきる）kalkmak|起立（きりつ）|uyanmak, kalkmak|3
思|Fiiller|思う（おもう）düşünmek|思い出（おもいで）|düşünmek|2
考|Fiiller|考える（かんがえる）düşünmek|考え（かんがえ）|düşünmek|2
知|Fiiller|知る（しる）bilmek|知人（ちじん）|bilmek|2
教|Fiiller|教える（おしえる）öğretmek|教室（きょうしつ）, 教育（きょういく）|öğretmek|2
習|Fiiller|習う（ならう）öğrenmek|練習（れんしゅう）|öğrenmek|3
勉|Fiiller|—|勉強（べんきょう）|ders çalışmak|3
学|Fiiller|学ぶ（まなぶ）öğrenmek|学校（がっこう）, 学生（がくせい）|öğrenmek|1
生|Fiiller|生きる（いきる）yaşamak, 生まれる（うまれる）doğmak|先生（せんせい）, 生活（せいかつ）|yaşam, doğmak|1
決|Fiiller|決める（きめる）karar vermek|決定（けってい）|karar|3
動|Fiiller|動く（うごく）hareket etmek|動物（どうぶつ）, 活動（かつどう）|hareket|3
大|Sıfatlar|大きい（おおきい）büyük|大学（だいがく）, 大切（たいせつ）|büyük|1
小|Sıfatlar|小さい（ちいさい）küçük|小学校（しょうがっこう）|küçük|1
高|Sıfatlar|高い（たかい）yüksek, pahalı|高校（こうこう）|yüksek|2
安|Sıfatlar|安い（やすい）ucuz|安心（あんしん）|ucuz, güvenli|3
新|Sıfatlar|新しい（あたらしい）yeni|新聞（しんぶん）|yeni|2
古|Sıfatlar|古い（ふるい）eski|中古（ちゅうこ）|eski|2
長|Sıfatlar|長い（ながい）uzun|校長（こうちょう）, 社長（しゃちょう）|uzun, başkan|2
多|Sıfatlar|多い（おおい）çok|多分（たぶん）|çok|2
少|Sıfatlar|少ない（すくない）az, 少し（すこし）biraz|少年（しょうねん）|az|2
早|Sıfatlar|早い（はやい）erken|早朝（そうちょう）|erken|1
近|Sıfatlar|近い（ちかい）yakın|近所（きんじょ）|yakın|2
遠|Sıfatlar|遠い（とおい）uzak|遠足（えんそく）|uzak|2
暑|Sıfatlar|暑い（あつい）sıcak|—|sıcak (hava)|3
寒|Sıfatlar|寒い（さむい）soğuk|—|soğuk (hava)|3
楽|Sıfatlar|楽しい（たのしい）eğlenceli|音楽（おんがく）|keyif, müzik|2
悪|Sıfatlar|悪い（わるい）kötü|—|kötü|3
強|Sıfatlar|強い（つよい）güçlü|勉強（べんきょう）|güçlü|2
明|Sıfatlar|明るい（あかるい）aydınlık|明日（あした）|aydınlık|2
重|Sıfatlar|重い（おもい）ağır|体重（たいじゅう）|ağır|3
何|Diğer|何（なに / なん）ne|何時（なんじ）, 何人（なんにん）|ne|2
気|Diğer|—|元気（げんき）, 天気（てんき）, 気持ち（きもち）|ruh, hava|1
元|Diğer|—|元気（げんき）, 地元（じもと）|kaynak|2
電|Diğer|—|電車（でんしゃ）, 電話（でんわ）|elektrik|2
車|Diğer|車（くるま）araba|電車（でんしゃ）, 自転車（じてんしゃ）|araba|1
語|Diğer|—|日本語（にほんご）, 英語（えいご）|dil|2
文|Diğer|—|文化（ぶんか）, 作文（さくぶん）|yazı|1
字|Diğer|—|漢字（かんじ）, 文字（もじ）|harf|1
漢|Diğer|—|漢字（かんじ）|Çin (kanji)|3
名|Diğer|名前（なまえ）isim|有名（ゆうめい）|isim|1
事|Diğer|事（こと）şey|仕事（しごと）, 大事（だいじ）|iş, şey|3
仕|Diğer|—|仕事（しごと）|hizmet|3
活|Diğer|—|生活（せいかつ）, 活動（かつどう）|faaliyet|2
物|Diğer|物（もの）şey|動物（どうぶつ）, 買い物（かいもの）|şey|3
世|Diğer|—|世界（せかい）|dünya|3
界|Diğer|—|世界（せかい）|alem|3
心|Diğer|心（こころ）kalp|安心（あんしん）|kalp|2
意|Diğer|—|意味（いみ）, 注意（ちゅうい）|anlam, niyet|3
味|Diğer|味（あじ）tat|意味（いみ）|tat|3
化|Diğer|—|文化（ぶんか）, 帰化（きか）|değişim|3
和|Diğer|—|平和（へいわ）, 和食（わしょく）|Japon, barış|3
写|Diğer|写す（うつす）kopyalamak|写真（しゃしん）|kopya|3
真|Diğer|—|写真（しゃしん）, 真ん中（まんなか）|gerçek|3
地|Diğer|—|地図（ちず）, 地下鉄（ちかてつ）|yer|2
手|Diğer|手（て）el|上手（じょうず）, 切手（きって）|el|1
体|Diğer|体（からだ）vücut|体育（たいいく）|vücut|2
私|Mektup için|私（わたし）ben|私立（しりつ）|ben|6
妻|Mektup için|妻（つま）eşim|—|eş (kadın)|5
娘|Mektup için|娘（むすめ）kızım|—|kız evlat|Ortaokul
籍|Mektup için|—|国籍（こくせき）|kayıt|Ortaokul
請|Mektup için|—|申請（しんせい）, 申請者（しんせいしゃ）|başvuru|Ortaokul
申|Mektup için|申す（もうす）söylemek (alçakgönüllü)|申請（しんせい）|bildirmek|3
結|Mektup için|結ぶ（むすぶ）bağlamak|結婚（けっこん）|bağlamak|4
婚|Mektup için|—|結婚（けっこん）|evlilik|Ortaokul
働|Mektup için|働く（はたらく）çalışmak|—|çalışmak|4
希|Mektup için|—|希望（きぼう）|umut|4
望|Mektup için|望む（のぞむ）istemek|希望（きぼう）|dilek|4
責|Mektup için|—|責任（せきにん）|sorumluluk|5
任|Mektup için|—|責任（せきにん）|görev|5
経|Mektup için|—|経験（けいけん）|geçmek|5
験|Mektup için|—|経験（けいけん）|deneyim|4
努|Mektup için|—|努力（どりょく）|çaba|4
参|Mektup için|—|参加（さんか）|katılmak|4
加|Mektup için|加える（くわえる）eklemek|参加（さんか）|eklemek|4
英|Mektup için|—|英語（えいご）|İngiliz|4
続|Mektup için|続ける（つづける）devam etmek|—|devam|4
`;

// Tüm liste: kanji|sınıf|anlam|örnek kelime
const TUM = `
一|1|bir|一つ（ひとつ）
右|1|sağ|右（みぎ）
雨|1|yağmur|雨（あめ）
円|1|yen, daire|百円（ひゃくえん）
王|1|kral|王様（おうさま）
音|1|ses|音楽（おんがく）
下|1|alt|下（した）
火|1|ateş|火曜日（かようび）
花|1|çiçek|花（はな）
貝|1|deniz kabuğu|貝（かい）
学|1|öğrenmek|学校（がっこう）
気|1|ruh, hava|元気（げんき）
九|1|dokuz|九つ（ここのつ）
休|1|dinlenmek|休む（やすむ）
玉|1|top, boncuk|玉ねぎ（たまねぎ）
金|1|para, altın|お金（おかね）
空|1|gökyüzü, boş|空（そら）
月|1|ay|月曜日（げつようび）
犬|1|köpek|犬（いぬ）
見|1|görmek|見る（みる）
五|1|beş|五つ（いつつ）
口|1|ağız|入口（いりぐち）
校|1|okul|学校（がっこう）
左|1|sol|左（ひだり）
三|1|üç|三つ（みっつ）
山|1|dağ|山（やま）
子|1|çocuk|子ども（こども）
四|1|dört|四つ（よっつ）
糸|1|iplik|糸（いと）
字|1|harf|漢字（かんじ）
耳|1|kulak|耳（みみ）
七|1|yedi|七つ（ななつ）
車|1|araba|車（くるま）
手|1|el|手（て）
十|1|on|十（じゅう）
出|1|çıkmak|出口（でぐち）
女|1|kadın|女の子（おんなのこ）
小|1|küçük|小さい（ちいさい）
上|1|üst|上（うえ）
森|1|orman|森（もり）
人|1|insan|日本人（にほんじん）
水|1|su|水（みず）
正|1|doğru|正しい（ただしい）
生|1|yaşam, doğmak|先生（せんせい）
青|1|mavi|青い（あおい）
夕|1|akşam|夕方（ゆうがた）
石|1|taş|石（いし）
赤|1|kırmızı|赤い（あかい）
千|1|bin|千円（せんえん）
川|1|nehir|川（かわ）
先|1|önce, ileri|先週（せんしゅう）
早|1|erken|早い（はやい）
草|1|ot|草（くさ）
足|1|ayak|足（あし）
村|1|köy|村（むら）
大|1|büyük|大きい（おおきい）
男|1|erkek|男の人（おとこのひと）
竹|1|bambu|竹（たけ）
中|1|iç, orta|中（なか）
虫|1|böcek|虫（むし）
町|1|kasaba|町（まち）
天|1|gök|天気（てんき）
田|1|pirinç tarlası|田んぼ（たんぼ）
土|1|toprak|土曜日（どようび）
二|1|iki|二つ（ふたつ）
日|1|gün, güneş|毎日（まいにち）
入|1|girmek|入る（はいる）
年|1|yıl|来年（らいねん）
白|1|beyaz|白い（しろい）
八|1|sekiz|八つ（やっつ）
百|1|yüz|百円（ひゃくえん）
文|1|yazı, cümle|文化（ぶんか）
木|1|ağaç|木（き）
本|1|kitap, asıl|日本（にほん）
名|1|isim|名前（なまえ）
目|1|göz|目（め）
立|1|kalkmak, durmak|立つ（たつ）
力|1|güç|力（ちから）
林|1|koru|林（はやし）
六|1|altı|六つ（むっつ）
引|2|çekmek|引っ越し（ひっこし）
羽|2|kanat, tüy|羽（はね）
雲|2|bulut|雲（くも）
園|2|bahçe, park|公園（こうえん）
遠|2|uzak|遠い（とおい）
何|2|ne|何（なに）
科|2|bölüm, ders|理科（りか）
夏|2|yaz|夏休み（なつやすみ）
家|2|ev|家族（かぞく）
歌|2|şarkı|歌う（うたう）
画|2|resim|映画（えいが）
回|2|dönmek, kez|一回（いっかい）
会|2|buluşmak|会社（かいしゃ）
海|2|deniz|海（うみ）
絵|2|resim|絵（え）
外|2|dış|外国（がいこく）
角|2|köşe|角（かど）
楽|2|keyif, müzik|楽しい（たのしい）
活|2|canlılık, faaliyet|生活（せいかつ）
間|2|ara|時間（じかん）
丸|2|yuvarlak|丸い（まるい）
岩|2|kaya|岩（いわ）
顔|2|yüz (surat)|顔（かお）
汽|2|buhar|汽車（きしゃ）
記|2|kaydetmek|日記（にっき）
帰|2|dönmek|帰る（かえる）
弓|2|yay|弓（ゆみ）
牛|2|inek|牛乳（ぎゅうにゅう）
魚|2|balık|魚（さかな）
京|2|başkent|東京（とうきょう）
強|2|güçlü|勉強（べんきょう）
教|2|öğretmek|教える（おしえる）
近|2|yakın|近い（ちかい）
兄|2|ağabey|兄（あに）
形|2|şekil|形（かたち）
計|2|ölçmek|時計（とけい）
元|2|kaynak, öz|元気（げんき）
言|2|söylemek|言う（いう）
原|2|ova, köken|野原（のはら）
戸|2|kapı|戸（と）
古|2|eski|古い（ふるい）
午|2|öğle|午後（ごご）
後|2|sonra, arka|後ろ（うしろ）
語|2|dil, kelime|日本語（にほんご）
工|2|imalat|工場（こうじょう）
公|2|kamu|公園（こうえん）
広|2|geniş|広い（ひろい）
交|2|kesişmek|交番（こうばん）
光|2|ışık|光（ひかり）
考|2|düşünmek|考える（かんがえる）
行|2|gitmek|行く（いく）
高|2|yüksek, pahalı|高い（たかい）
黄|2|sarı|黄色（きいろ）
合|2|uymak|合う（あう）
谷|2|vadi|谷（たに）
国|2|ülke|外国（がいこく）
黒|2|siyah|黒い（くろい）
今|2|şimdi|今日（きょう）
才|2|yetenek, yaş|天才（てんさい）
細|2|ince|細い（ほそい）
作|2|yapmak|作る（つくる）
算|2|hesap|算数（さんすう）
止|2|durmak|止まる（とまる）
市|2|şehir|市役所（しやくしょ）
矢|2|ok|矢印（やじるし）
姉|2|abla|姉（あね）
思|2|düşünmek|思う（おもう）
紙|2|kağıt|手紙（てがみ）
寺|2|tapınak|お寺（おてら）
自|2|kendi|自分（じぶん）
時|2|zaman, saat|時間（じかん）
室|2|oda|教室（きょうしつ）
社|2|şirket, toplum|会社（かいしゃ）
弱|2|zayıf|弱い（よわい）
首|2|boyun|首（くび）
秋|2|sonbahar|秋（あき）
週|2|hafta|毎週（まいしゅう）
春|2|ilkbahar|春（はる）
書|2|yazmak|書く（かく）
少|2|az|少し（すこし）
場|2|yer|場所（ばしょ）
色|2|renk|色（いろ）
食|2|yemek|食べる（たべる）
心|2|kalp|安心（あんしん）
新|2|yeni|新しい（あたらしい）
親|2|ebeveyn|両親（りょうしん）
図|2|şekil, plan|地図（ちず）
数|2|sayı|数字（すうじ）
西|2|batı|西（にし）
声|2|ses (insan)|声（こえ）
星|2|yıldız|星（ほし）
晴|2|açık hava|晴れ（はれ）
切|2|kesmek|大切（たいせつ）
雪|2|kar|雪（ゆき）
船|2|gemi|船（ふね）
線|2|çizgi, hat|線（せん）
前|2|ön, önce|名前（なまえ）
組|2|grup, sınıf|一組（いちくみ）
走|2|koşmak|走る（はしる）
多|2|çok|多い（おおい）
太|2|kalın, şişman|太い（ふとい）
体|2|vücut|体（からだ）
台|2|platform, sayaç|台所（だいどころ）
地|2|yer|地下鉄（ちかてつ）
池|2|gölet|池（いけ）
知|2|bilmek|知る（しる）
茶|2|çay|お茶（おちゃ）
昼|2|öğle|昼ご飯（ひるごはん）
長|2|uzun, başkan|長い（ながい）
鳥|2|kuş|鳥（とり）
朝|2|sabah|朝（あさ）
直|2|düz, düzeltmek|直す（なおす）
通|2|geçmek|通う（かよう）
弟|2|küçük erkek kardeş|弟（おとうと）
店|2|dükkan|店（みせ）
点|2|nokta, puan|点（てん）
電|2|elektrik|電話（でんわ）
刀|2|kılıç|刀（かたな）
冬|2|kış|冬（ふゆ）
当|2|isabet|本当（ほんとう）
東|2|doğu|東京（とうきょう）
答|2|cevap|答え（こたえ）
頭|2|baş|頭（あたま）
同|2|aynı|同じ（おなじ）
道|2|yol|道（みち）
読|2|okumak|読む（よむ）
内|2|iç|案内（あんない）
南|2|güney|南（みなみ）
肉|2|et|肉（にく）
馬|2|at|馬（うま）
売|2|satmak|売る（うる）
買|2|satın almak|買う（かう）
麦|2|buğday, arpa|麦茶（むぎちゃ）
半|2|yarım|半分（はんぶん）
番|2|sıra, numara|一番（いちばん）
父|2|baba|お父さん（おとうさん）
風|2|rüzgar|風（かぜ）
分|2|dakika, bölmek|分かる（わかる）
聞|2|duymak|聞く（きく）
米|2|pirinç|米（こめ）
歩|2|yürümek|歩く（あるく）
母|2|anne|お母さん（おかあさん）
方|2|yön, taraf|夕方（ゆうがた）
北|2|kuzey|北（きた）
毎|2|her|毎日（まいにち）
妹|2|küçük kız kardeş|妹（いもうと）
万|2|on bin|一万円（いちまんえん）
明|2|aydınlık|明るい（あかるい）
鳴|2|ötmek, çalmak|鳴る（なる）
毛|2|tüy, kıl|毛（け）
門|2|kapı (büyük)|校門（こうもん）
夜|2|gece|夜（よる）
野|2|tarla|野菜（やさい）
友|2|arkadaş|友だち（ともだち）
用|2|kullanım|用事（ようじ）
曜|2|haftanın günü|日曜日（にちようび）
来|2|gelmek|来る（くる）
里|2|köy, memleket|里帰り（さとがえり）
理|2|mantık|料理（りょうり）
話|2|konuşmak|話す（はなす）
悪|3|kötü|悪い（わるい）
安|3|ucuz, güvenli|安い（やすい）
暗|3|karanlık|暗い（くらい）
医|3|tıp|医者（いしゃ）
委|3|emanet etmek|委員（いいん）
意|3|anlam, niyet|意味（いみ）
育|3|yetiştirmek|育てる（そだてる）
員|3|üye, personel|会社員（かいしゃいん）
院|3|kurum|病院（びょういん）
飲|3|içmek|飲む（のむ）
運|3|taşımak, şans|運動（うんどう）
泳|3|yüzmek|泳ぐ（およぐ）
駅|3|istasyon|駅（えき）
央|3|merkez|中央（ちゅうおう）
横|3|yan|横（よこ）
屋|3|dükkan, çatı|部屋（へや）
温|3|ılık|温泉（おんせん）
化|3|değişmek|文化（ぶんか）
荷|3|yük|荷物（にもつ）
界|3|alem|世界（せかい）
開|3|açmak|開ける（あける）
階|3|kat|二階（にかい）
寒|3|soğuk|寒い（さむい）
感|3|his|感じる（かんじる）
漢|3|Çin|漢字（かんじ）
館|3|bina|図書館（としょかん）
岸|3|kıyı|海岸（かいがん）
起|3|kalkmak|起きる（おきる）
期|3|dönem|学期（がっき）
客|3|misafir, müşteri|お客さん（おきゃくさん）
究|3|araştırmak|研究（けんきゅう）
急|3|acele|急ぐ（いそぐ）
級|3|derece, sınıf|同級生（どうきゅうせい）
宮|3|saray, tapınak|宮崎（みやざき）
球|3|küre, top|野球（やきゅう）
去|3|gitmek, geçmiş|去年（きょねん）
橋|3|köprü|橋（はし）
業|3|iş, sektör|授業（じゅぎょう）
曲|3|eğri, şarkı|曲（きょく）
局|3|büro|郵便局（ゆうびんきょく）
銀|3|gümüş|銀行（ぎんこう）
区|3|ilçe|区役所（くやくしょ）
苦|3|acı, zor|苦手（にがて）
具|3|araç|道具（どうぐ）
君|3|sen (erkeklere)|〜君（くん）
係|3|ilgili, görevli|係（かかり）
軽|3|hafif|軽い（かるい）
血|3|kan|血（ち）
決|3|karar|決める（きめる）
研|3|bilemek, araştırma|研究（けんきゅう）
県|3|il|福岡県（ふくおかけん）
庫|3|depo|冷蔵庫（れいぞうこ）
湖|3|göl|湖（みずうみ）
向|3|yönelmek|向こう（むこう）
幸|3|mutluluk|幸せ（しあわせ）
港|3|liman|空港（くうこう）
号|3|numara|番号（ばんごう）
根|3|kök|大根（だいこん）
祭|3|festival|お祭り（おまつり）
皿|3|tabak|お皿（おさら）
仕|3|hizmet etmek|仕事（しごと）
死|3|ölmek|死ぬ（しぬ）
使|3|kullanmak|使う（つかう）
始|3|başlamak|始まる（はじまる）
指|3|parmak|指（ゆび）
歯|3|diş|歯（は）
詩|3|şiir|詩（し）
次|3|sonraki|次（つぎ）
事|3|iş, olay|仕事（しごと）
持|3|tutmak|持つ（もつ）
式|3|tören, biçim|入学式（にゅうがくしき）
実|3|gerçek, meyve|実は（じつは）
写|3|kopyalamak|写真（しゃしん）
者|3|kişi|医者（いしゃ）
主|3|ana, sahip|主人（しゅじん）
守|3|korumak|守る（まもる）
取|3|almak|取る（とる）
酒|3|içki|お酒（おさけ）
受|3|almak (kabul)|受ける（うける）
州|3|eyalet|九州（きゅうしゅう）
拾|3|yerden almak|拾う（ひろう）
終|3|bitmek|終わる（おわる）
習|3|öğrenmek|習う（ならう）
集|3|toplamak|集める（あつめる）
住|3|oturmak|住む（すむ）
重|3|ağır|重い（おもい）
宿|3|konaklama|宿題（しゅくだい）
所|3|yer|住所（じゅうしょ）
暑|3|sıcak (hava)|暑い（あつい）
助|3|yardım|助ける（たすける）
昭|3|parlak (Şowa)|昭和（しょうわ）
消|3|söndürmek, silmek|消す（けす）
商|3|ticaret|商店（しょうてん）
章|3|bölüm|文章（ぶんしょう）
勝|3|kazanmak|勝つ（かつ）
乗|3|binmek|乗る（のる）
植|3|dikmek|植物（しょくぶつ）
申|3|bildirmek|申し込み（もうしこみ）
身|3|beden|出身（しゅっしん）
神|3|tanrı|神社（じんじゃ）
真|3|gerçek|写真（しゃしん）
深|3|derin|深い（ふかい）
進|3|ilerlemek|進む（すすむ）
世|3|dünya, kuşak|世界（せかい）
整|3|düzenlemek|整理（せいり）
昔|3|eskiden|昔（むかし）
全|3|tüm|全部（ぜんぶ）
相|3|karşılıklı|相談（そうだん）
送|3|göndermek|送る（おくる）
想|3|hayal etmek|感想（かんそう）
息|3|nefes|息子（むすこ）
速|3|hızlı|速い（はやい）
族|3|aile, boy|家族（かぞく）
他|3|diğer|他（ほか）
打|3|vurmak|打つ（うつ）
対|3|karşı|反対（はんたい）
待|3|beklemek|待つ（まつ）
代|3|nesil, ücret|時代（じだい）
第|3|sıra eki|第一（だいいち）
題|3|konu, başlık|問題（もんだい）
炭|3|kömür|炭（すみ）
短|3|kısa|短い（みじかい）
談|3|sohbet|相談（そうだん）
着|3|giymek, varmak|着る（きる）
注|3|dökmek, dikkat|注意（ちゅうい）
柱|3|sütun|柱（はしら）
丁|3|blok, adet|一丁目（いっちょうめ）
帳|3|defter|手帳（てちょう）
調|3|araştırmak|調べる（しらべる）
追|3|kovalamak|追う（おう）
定|3|belirlemek|予定（よてい）
庭|3|bahçe|庭（にわ）
笛|3|düdük|笛（ふえ）
鉄|3|demir|地下鉄（ちかてつ）
転|3|dönmek|自転車（じてんしゃ）
都|3|başkent, şehir|京都（きょうと）
度|3|derece, kez|今度（こんど）
投|3|atmak|投げる（なげる）
豆|3|fasulye|豆（まめ）
島|3|ada|島（しま）
湯|3|sıcak su|お湯（おゆ）
登|3|tırmanmak|登る（のぼる）
等|3|eşit, sınıf|平等（びょうどう）
動|3|hareket|動く（うごく）
童|3|çocuk|童話（どうわ）
農|3|tarım|農業（のうぎょう）
波|3|dalga|波（なみ）
配|3|dağıtmak|心配（しんぱい）
倍|3|kat (misli)|二倍（にばい）
箱|3|kutu|箱（はこ）
畑|3|tarla|畑（はたけ）
発|3|çıkmak, başlamak|出発（しゅっぱつ）
反|3|karşı|反対（はんたい）
坂|3|yokuş|坂（さか）
板|3|tahta|黒板（こくばん）
皮|3|deri, kabuk|皮（かわ）
悲|3|üzgün|悲しい（かなしい）
美|3|güzel|美しい（うつくしい）
鼻|3|burun|鼻（はな）
筆|3|fırça, kalem|鉛筆（えんぴつ）
氷|3|buz|氷（こおり）
表|3|yüzey, ifade|発表（はっぴょう）
秒|3|saniye|一秒（いちびょう）
病|3|hastalık|病気（びょうき）
品|3|ürün|品物（しなもの）
負|3|kaybetmek|負ける（まける）
部|3|bölüm|部屋（へや）
服|3|elbise|服（ふく）
福|3|şans, bereket|福岡（ふくおか）
物|3|şey|買い物（かいもの）
平|3|düz|平和（へいわ）
返|3|geri vermek|返す（かえす）
勉|3|gayret|勉強（べんきょう）
放|3|bırakmak|放送（ほうそう）
味|3|tat|意味（いみ）
命|3|hayat|命（いのち）
面|3|yüz, yüzey|面白い（おもしろい）
問|3|soru|問題（もんだい）
役|3|görev|役に立つ（やくにたつ）
薬|3|ilaç|薬（くすり）
由|3|sebep|自由（じゆう）
油|3|yağ|油（あぶら）
有|3|var olmak|有名（ゆうめい）
遊|3|oynamak|遊ぶ（あそぶ）
予|3|önceden|予定（よてい）
羊|3|koyun|羊（ひつじ）
洋|3|okyanus, Batı|洋服（ようふく）
葉|3|yaprak|言葉（ことば）
陽|3|güneş|太陽（たいよう）
様|3|hal; Bay/Bayan|〜様（さま）
落|3|düşmek|落ちる（おちる）
流|3|akmak|流れる（ながれる）
旅|3|yolculuk|旅行（りょこう）
両|3|iki taraf|両親（りょうしん）
緑|3|yeşil|緑（みどり）
礼|3|nezaket|失礼（しつれい）
列|3|sıra|列（れつ）
練|3|alıştırma|練習（れんしゅう）
路|3|yol|道路（どうろ）
和|3|Japon, barış|和食（わしょく）
`;
