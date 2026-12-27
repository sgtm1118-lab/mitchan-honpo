// メニューと料金（税込）。ここを書きかえると、両方のページの料金が変わります。
// max:"wall" は「壁掛けエアコンの台数まで」選べるもの
const SHOP = { name: "みっちゃん本舗", tel: "080-3531-5425" };
const MENU = {
  aircon: { name: "エアコン", groups: [
    { title: "エアコン本体", items: [
      { k: "wall",    name: "壁掛けエアコン",   price: 8800,  regular: 11000,  unit: "台", desc: "カバー・フィルター・本体内部の高圧洗浄・ドレンパン洗浄・簡易清掃", note: "※エアコンクリーニングをご依頼のお客様には、トイレ清掃（便器内のみ限定・ウォシュレットは対象外）を無料で行います！" },
      { k: "ceiling", name: "天井埋込エアコン", price: 22000, unit: "台", desc: "天井に埋め込まれたタイプ" }
    ]},
    { title: "壁掛けに追加するもの", items: [
      { k: "auto",    name: "お掃除機能付き",   price: 7700, unit: "台", max: "wall", add: true },
      { k: "bunkai",  name: "完全分解洗浄",     price: 6600, unit: "台", max: "wall", add: true, desc: "ドレンパン・送風ファンを取り外して洗浄" },
      { k: "set",     name: "消臭セット", price: 1100, unit: "台", max: "wall", add: true, desc: "消臭抗菌コート" },
      { k: "drainpan", name: "ドレンパン分解清掃", price: 3300, unit: "台", max: "wall", add: true }
    ]}
  ]},
  house: { name: "水回り", groups: [
    { title: "ハウスクリーニング", items: [
      { k: "bath",    name: "お風呂（浴室）",     price: 18700, regular: 19800, unit: "か所" },
      { k: "kitchen", name: "キッチン",           price: 17050, regular: 18700, unit: "か所" },
      { k: "hood",    name: "レンジフード（換気扇）", price: 15840, regular: 17600, unit: "か所" },
      { k: "furo",    name: "浴槽追い焚き配管洗浄", price: 14850, regular: 16500, unit: "か所", desc: "雑菌数値検査付き" },
      { k: "toilet",  name: "トイレ",             price: 8800,  regular: 9900,  unit: "か所" },
      { k: "senmen",  name: "洗面所",             price: 7700,  regular: 8800,  unit: "か所" },
      { k: "akishitsu", name: "空室・職場の清掃", price: 0, check: true, desc: "料金はご相談のうえお知らせします" }
    ]},
    { title: "浴室クリーニングオプション", items: [
      { k: "mirror",  name: "鏡水垢除去",           price: 5500, unit: "か所" },
      { k: "bathfan", name: "浴室換気扇分解清掃",   price: 7700, unit: "か所" },
      { k: "apron",   name: "エプロン内部洗浄",     price: 5500, unit: "か所" }
    ]}
  ]}
};
const yen = n => "¥" + Number(n).toLocaleString("ja-JP");
