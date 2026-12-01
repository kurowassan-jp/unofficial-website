/* =========================================================
   2026 ファン投票：設定と動画データ
   投票ページ（vote-2026.html）と結果ページ（vote-2026-results.html）の
   両方がこのファイルを読み込みます。直すのはここだけでOK。
   ========================================================= */

/* ① GAS をデプロイしたら、表示された「ウェブアプリのURL」を "" の中に貼る。
      空のままだと、投票は送信されず、結果ページはサンプル表示になります。 */
const VOTE_GAS_URL = "https://script.google.com/macros/s/AKfycbxJJ8M3QMxxVtT7cj5-zadkVxxnnzTpnxQT4wRwyg8S8gHmwqdVRULpyTO_Kew_F9L8dQ/exec";

/* ② 投票の締め切り（この日時を過ぎると投票ボタンが押せなくなる）。不要なら "" */
const VOTE_DEADLINE = "2026-12-31T23:59:59+09:00";

/* ③ 投票対象の動画（2026年公開・メンバー限定以外）。新しい順。
      id = YouTube の動画ID（watch?v= の後ろの11文字） */
const VOTE_VIDEOS = {
  overseas: [
    {id:"nM1knQFYKy0", place:"韓国", len:"20:44", title:"韓国の古都と伝統の村を旅する｜慶州・安東、幻想的な火祭りの夜"},
    {id:"g_tgj4HWYB8", place:"ポルトガル", len:"1:01:18", title:"ポルトガル縦断の旅🇵🇹北から南へ町を辿り、世界の果てを目指す１週間｜リスボン｜ポルト"},
    {id:"HHcS7msn2VQ", place:"スイス", len:"59:00", title:"スイスを巡る８日間、美しい街から湖を渡りアルプスへ｜チューリッヒ｜マッターホルン"},
    {id:"9q4vaFIf9Pw", place:"北欧", len:"53:43", title:"最高の北欧旅行｜７日間で巡るデンマーク・ノルウェー・スウェーデン｜童話の街からフィヨルドへ"},
    {id:"lDJ4_PsV03U", place:"ケニア", len:"52:32", title:"初めてのアフリカ旅行🇰🇪野生動物に出会えるホテルと人生を変えるサファリ7日間 ｜ケニア"},
  ],
  domestic: [
    {id:"tmFYb5O0a-k", place:"島根", len:"26:06", title:"どこか懐かしい日本へ｜港町・美保関から水の都・松江への旅｜島根"},
    {id:"HODdwJid6l0", place:"奈良", len:"28:45", title:"日本最古の道を旅する。世界遺産・飛鳥と江戸の町へ｜奈良｜山の辺の道"},
    {id:"E0ux_as0N-s", place:"長崎", len:"28:49", title:"長崎旅行｜列車でたどる日本の原風景、海辺の駅から棚田と温泉の町をめぐる2泊3日"},
    {id:"WNy-yJb632U", place:"鳥取", len:"28:17", title:"時が止まる夏、鳥取へ｜白壁の町・倉吉から、青い日本海と鳥取砂丘へ"},
    {id:"VtXBq71Cjbg", place:"滋賀", len:"29:54", title:"懐かしき水郷 🍃近江八幡から始まる、琵琶湖の歴史と自然を巡る滋賀旅｜彦根城｜竹生島"},
    {id:"EFn3dG6aIXw", place:"山形", len:"30:39", title:"美しい日本のふるさとへ。春の山形をローカル線で巡る｜味覚と原風景の旅"},
    {id:"hD2Ty6SL7wQ", place:"沖縄", len:"32:16", title:"最高の沖縄旅行！本島をのんびり巡る、ノスタルジックな2泊3日｜古宇利島｜今帰仁村｜南城市"},
    {id:"opxHyplduA4", place:"大分", len:"25:47", title:"豪華特急列車で行く別府温泉！湯の街で癒される極上の休日｜特急かんぱち｜大分県"},
    {id:"MWIhng67IjA", place:"秋田", len:"25:14", title:"冬の秋田❄️幻想的なかまくら祭りと憧れの秘湯「鶴の湯」を巡る旅"},
    {id:"t9U8QfOxMMw", place:"富山", len:"32:33", title:"美しき富山の冬、童話の世界へ❄️雪深い隠れ里と絶景を巡る旅｜雨晴海岸｜氷見｜相倉合掌造り集落｜高岡"},
    {id:"6fL9aDhAlzs", place:"北海道", len:"32:34", title:"冬の北海道｜富良野線で巡る、白銀の美瑛・富良野・旭川 2泊3日の旅"},
  ],
};

/* 部門の名前（表示用） */
const VOTE_CATEGORIES = [
  {key:"overseas", no:"01", en:"OVERSEAS", ja:"海外部門", q:"いちばん好きな海外の旅は？"},
  {key:"domestic", no:"02", en:"JAPAN",    ja:"国内部門", q:"いちばん好きな国内の旅は？"},
  {key:"thumb",    no:"03", en:"THUMBNAIL",ja:"サムネイル部門", q:"いちばん好きなサムネイルは？"},
];

/* サムネ部門は、上の全動画が対象 */
const VOTE_ALL = [...VOTE_VIDEOS.overseas, ...VOTE_VIDEOS.domestic];
const voteFind = id => VOTE_ALL.find(v => v.id === id);
const voteThumb = (id, size) => `https://i.ytimg.com/vi/${id}/${size || "mqdefault"}.jpg`;
const voteWatch = id => `https://www.youtube.com/watch?v=${id}`;
