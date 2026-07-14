"use client";

import { useMemo, useState } from "react";

type Role = "战士" | "刺客" | "射手" | "法师" | "坦克" | "辅助";
type Damage = "物理" | "法术" | "混合";
type Threat = "爆发" | "持续输出" | "控制" | "坦度" | "机动性" | "消耗";

type Champion = {
  id: string;
  name: string;
  role: Role;
  damage: Damage;
  tags: string[];
  coreAugments: string[];
  flexAugments: string[];
  starter: string[];
  coreItems: string[];
  situational: Record<Threat, string[]>;
  tips: string[];
};

const champions: Champion[] = [
  {
    id: "aatrox",
    name: "亚托克斯",
    role: "战士",
    damage: "物理",
    tags: ["吸血", "技能急速", "拉扯"],
    coreAugments: ["珠光护手", "歌利亚巨人", "急速巫术"],
    flexAugments: ["法术苏醒", "愿者上钩", "残暴之力"],
    starter: ["守护者战锤", "铁刺鞭"],
    coreItems: ["焚天", "黑色切割者", "死亡之舞"],
    situational: {
      爆发: ["斯特拉克的挑战护手", "守护天使"],
      持续输出: ["朔极之矛", "贪欲九头蛇"],
      控制: ["水银之靴", "夜之锋刃"],
      坦度: ["黑色切割者", "多米尼克领主的致意"],
      机动性: ["挺进破坏者", "赛瑞尔达的怨恨"],
      消耗: ["振奋盔甲", "玛莫提乌斯之噬"],
    },
    tips: ["优先保证第一段 Q 命中，别急着交 E。", "对面爆发高时先做容错装，再追伤害。"],
  },
  {
    id: "yasuo",
    name: "亚索",
    role: "战士",
    damage: "物理",
    tags: ["暴击", "机动性", "持续输出"],
    coreAugments: ["神射手", "闪电打击", "利刃华尔兹"],
    flexAugments: ["收割者", "灵魂链接", "处刑时间"],
    starter: ["守护者短匕", "狂战士胫甲"],
    coreItems: ["海妖杀手", "无尽之刃", "不朽盾弓"],
    situational: {
      爆发: ["不朽盾弓", "守护天使"],
      持续输出: ["破败王者之刃", "饮血剑"],
      控制: ["水银弯刀", "水银之靴"],
      坦度: ["凡性的提醒", "多米尼克领主的致意"],
      机动性: ["疾射火炮", "幻影之舞"],
      消耗: ["饮血剑", "不朽盾弓"],
    },
    tips: ["风墙留给关键技能，不要只挡小消耗。", "需要队友或地形给你制造接近角度。"],
  },
  {
    id: "kaisa",
    name: "卡莎",
    role: "射手",
    damage: "混合",
    tags: ["进化", "爆发", "收割"],
    coreAugments: ["神射手", "泰坦之力", "双重打击"],
    flexAugments: ["穿针引线", "收割者", "炽热黎明"],
    starter: ["守护者短匕", "十字镐"],
    coreItems: ["海妖杀手", "纳什之牙", "鬼索的狂暴之刃"],
    situational: {
      爆发: ["中娅沙漏", "守护天使"],
      持续输出: ["鬼索的狂暴之刃", "破败王者之刃"],
      控制: ["水银弯刀", "女妖面纱"],
      坦度: ["多米尼克领主的致意", "虚空之杖"],
      机动性: ["疾射火炮", "幻影之舞"],
      消耗: ["饮血剑", "峡谷制造者"],
    },
    tips: ["先看能否安全触发被动，再决定 R 进场。", "对面双前排时优先做持续输出，不要纯爆发。"],
  },
  {
    id: "jinx",
    name: "金克丝",
    role: "射手",
    damage: "物理",
    tags: ["攻速", "暴击", "收割"],
    coreAugments: ["神射手", "闪电打击", "战争交响曲"],
    flexAugments: ["巨人杀手", "远程火力", "灵巧身法"],
    starter: ["守护者短匕", "狂战士胫甲"],
    coreItems: ["无尽之刃", "卢安娜的飓风", "海妖杀手"],
    situational: {
      爆发: ["不朽盾弓", "守护天使"],
      持续输出: ["饮血剑", "鬼索的狂暴之刃"],
      控制: ["水银弯刀", "水银之靴"],
      坦度: ["多米尼克领主的致意", "凡性的提醒"],
      机动性: ["疾射火炮", "幻影之舞"],
      消耗: ["饮血剑", "不朽盾弓"],
    },
    tips: ["没有被动前别站太前，先用炮形态处理距离。", "夹子用于封走位，比单纯追求命中更稳定。"],
  },
  {
    id: "ahri",
    name: "阿狸",
    role: "法师",
    damage: "法术",
    tags: ["机动性", "控制", "爆发"],
    coreAugments: ["珠光护手", "急速巫术", "法术苏醒"],
    flexAugments: ["魔法飞弹", "冰冷血脉", "处刑时间"],
    starter: ["守护者法球", "遗失的章节"],
    coreItems: ["卢登的激荡", "影焰", "灭世者的死亡之帽"],
    situational: {
      爆发: ["中娅沙漏", "女妖面纱"],
      持续输出: ["兰德里的折磨", "视界专注"],
      控制: ["女妖面纱", "水银之靴"],
      坦度: ["虚空之杖", "兰德里的折磨"],
      机动性: ["瑞莱的冰晶节杖", "风暴狂涌"],
      消耗: ["炽天使之拥", "峡谷制造者"],
    },
    tips: ["魅惑命中前不要把三段 R 全交完。", "打刺客时中娅优先级通常高于帽子。"],
  },
  {
    id: "lux",
    name: "拉克丝",
    role: "法师",
    damage: "法术",
    tags: ["消耗", "控制", "护盾"],
    coreAugments: ["珠光护手", "魔法飞弹", "急速巫术"],
    flexAugments: ["寒冰轨迹", "灭绝者", "法术苏醒"],
    starter: ["守护者法球", "女神之泪"],
    coreItems: ["卢登的激荡", "影焰", "灭世者的死亡之帽"],
    situational: {
      爆发: ["女妖面纱", "中娅沙漏"],
      持续输出: ["兰德里的折磨", "视界专注"],
      控制: ["女妖面纱", "水银之靴"],
      坦度: ["虚空之杖", "兰德里的折磨"],
      机动性: ["瑞莱的冰晶节杖", "星界驱驰"],
      消耗: ["炽天使之拥", "莫雷洛秘典"],
    },
    tips: ["Q 不要裸交，等对面突进或被迫走直线。", "护盾给队友和自己双段收益，别只当自保技能。"],
  },
  {
    id: "zed",
    name: "劫",
    role: "刺客",
    damage: "物理",
    tags: ["爆发", "机动性", "收割"],
    coreAugments: ["暗影疾行", "处刑时间", "残暴之力"],
    flexAugments: ["利刃华尔兹", "愿者上钩", "急速巫术"],
    starter: ["守护者长剑", "锯齿短匕"],
    coreItems: ["亵渎九头蛇", "赛瑞尔达的怨恨", "夜之锋刃"],
    situational: {
      爆发: ["夜之锋刃", "守护天使"],
      持续输出: ["黑色切割者", "焚天"],
      控制: ["夜之锋刃", "水银之靴"],
      坦度: ["赛瑞尔达的怨恨", "黑色切割者"],
      机动性: ["幽梦之灵", "机会"],
      消耗: ["玛莫提乌斯之噬", "死亡之舞"],
    },
    tips: ["先用影子骗关键控制，再用大招收尾。", "对面护甲早成型时，不要拖穿甲件。"],
  },
  {
    id: "vi",
    name: "蔚",
    role: "战士",
    damage: "物理",
    tags: ["开团", "控制", "爆发"],
    coreAugments: ["歌利亚巨人", "残暴之力", "愿者上钩"],
    flexAugments: ["泰坦之力", "法术苏醒", "急速巫术"],
    starter: ["守护者战锤", "耀光"],
    coreItems: ["三相之力", "黑色切割者", "死亡之舞"],
    situational: {
      爆发: ["斯特拉克的挑战护手", "守护天使"],
      持续输出: ["焚天", "朔极之矛"],
      控制: ["水银之靴", "夜之锋刃"],
      坦度: ["黑色切割者", "多米尼克领主的致意"],
      机动性: ["挺进破坏者", "亡者的板甲"],
      消耗: ["振奋盔甲", "玛莫提乌斯之噬"],
    },
    tips: ["R 可以锁核心位，但开之前先确认队友跟得上。", "Q 蓄力角度比距离更重要。"],
  },
  {
    id: "malphite",
    name: "墨菲特",
    role: "坦克",
    damage: "法术",
    tags: ["开团", "护甲", "爆发"],
    coreAugments: ["歌利亚巨人", "重型打手", "坚不可摧"],
    flexAugments: ["珠光护手", "法术苏醒", "巨像勇气"],
    starter: ["守护者号角", "斑比的熔渣"],
    coreItems: ["日炎圣盾", "荆棘之甲", "千变者贾修"],
    situational: {
      爆发: ["自然之力", "中娅沙漏"],
      持续输出: ["冰霜之心", "兰顿之兆"],
      控制: ["水银之靴", "自然之力"],
      坦度: ["黑色切割者", "虚空之杖"],
      机动性: ["冰脉护手", "亡者的板甲"],
      消耗: ["振奋盔甲", "自然之力"],
    },
    tips: ["大招不要只看一个人，优先打断对面输出节奏。", "物理阵容多时护甲收益非常高。"],
  },
  {
    id: "thresh",
    name: "锤石",
    role: "辅助",
    damage: "混合",
    tags: ["控制", "保护", "开团"],
    coreAugments: ["巨像勇气", "愿者上钩", "坚不可摧"],
    flexAugments: ["灵魂链接", "急救包", "寒冰轨迹"],
    starter: ["守护者号角", "燃烧宝石"],
    coreItems: ["骑士之誓", "钢铁烈阳之匣", "冰霜之心"],
    situational: {
      爆发: ["钢铁烈阳之匣", "救赎"],
      持续输出: ["冰霜之心", "荆棘之甲"],
      控制: ["米凯尔的祝福", "水银之靴"],
      坦度: ["兰顿之兆", "深渊面具"],
      机动性: ["舒瑞娅的战歌", "亡者的板甲"],
      消耗: ["救赎", "振奋盔甲"],
    },
    tips: ["灯笼优先给被集火队友，不一定要配合进攻。", "E 可以打断突进，是对刺客的关键技能。"],
  },
  {
    id: "garen",
    name: "盖伦",
    role: "战士",
    damage: "物理",
    tags: ["坦度", "爆发", "沉默"],
    coreAugments: ["歌利亚巨人", "残暴之力", "重型打手"],
    flexAugments: ["泰坦之力", "处刑时间", "坚不可摧"],
    starter: ["守护者战锤", "铁刺鞭"],
    coreItems: ["挺进破坏者", "黑色切割者", "斯特拉克的挑战护手"],
    situational: {
      爆发: ["死亡之舞", "守护天使"],
      持续输出: ["焚天", "贪欲九头蛇"],
      控制: ["水银之靴", "自然之力"],
      坦度: ["黑色切割者", "赛瑞尔达的怨恨"],
      机动性: ["亡者的板甲", "挺进破坏者"],
      消耗: ["振奋盔甲", "自然之力"],
    },
    tips: ["沉默给关键施法英雄，别只用来起手补伤害。", "对面风筝强时，移速和减速比纯伤害更关键。"],
  },
  {
    id: "darius",
    name: "德莱厄斯",
    role: "战士",
    damage: "物理",
    tags: ["持续输出", "收割", "坦度"],
    coreAugments: ["歌利亚巨人", "泰坦之力", "残暴之力"],
    flexAugments: ["灵魂链接", "处刑时间", "重型打手"],
    starter: ["守护者战锤", "铁刺鞭"],
    coreItems: ["挺进破坏者", "焚天", "斯特拉克的挑战护手"],
    situational: {
      爆发: ["死亡之舞", "守护天使"],
      持续输出: ["黑色切割者", "贪欲九头蛇"],
      控制: ["水银之靴", "自然之力"],
      坦度: ["黑色切割者", "多米尼克领主的致意"],
      机动性: ["亡者的板甲", "挺进破坏者"],
      消耗: ["振奋盔甲", "自然之力"],
    },
    tips: ["外圈 Q 是续航核心，别为了追击放弃命中质量。", "先叠血怒再斩杀，容错率比强行 R 高。"],
  },
];

const enemyProfiles: Record<string, { label: string; threats: Threat[]; plan: string }> = {
  burst: {
    label: "爆发刺客",
    threats: ["爆发", "机动性"],
    plan: "先补保命与反打窗口，等对面关键位移或爆发交掉后再进场。",
  },
  poke: {
    label: "远程消耗",
    threats: ["消耗", "控制"],
    plan: "用续航、护盾或强开缩短拉扯时间，避免被白白磨血。",
  },
  tank: {
    label: "双前排/高坦度",
    threats: ["坦度", "持续输出"],
    plan: "优先穿透和持续伤害，别把全部资源押在第一轮爆发。",
  },
  kite: {
    label: "高机动风筝",
    threats: ["机动性", "消耗"],
    plan: "提高移速、减速和留人能力，等对面位移冷却再打完整一套。",
  },
  cc: {
    label: "强控制阵容",
    threats: ["控制", "爆发"],
    plan: "准备韧性或免控道具，关键技能留到控制链结束后反打。",
  },
};

const roleCounters: Record<Role, string[]> = {
  战士: ["抗压装不要太晚", "第二件通常要补韧性、护盾或吸血中的一种"],
  刺客: ["第一轮没秒掉就撤", "优先找没有保命技能的目标"],
  射手: ["生存装不等于伤害低", "站位比多一件输出装更值钱"],
  法师: ["技能急速和法穿通常比裸法强更稳定", "中娅或女妖可以让你多打一轮技能"],
  坦克: ["先让对面交技能，再决定是开团还是保护", "抗性要按对面主要伤害类型调整"],
  辅助: ["你的价值在于让队友多打一轮", "保护技能别只留给自己"],
};

function unique<T>(items: T[]) {
  return Array.from(new Set(items));
}

export default function Home() {
  const [allyId, setAllyId] = useState(champions[0].id);
  const [enemyId, setEnemyId] = useState(champions[4].id);
  const [profileKey, setProfileKey] = useState("burst");

  const ally = champions.find((champion) => champion.id === allyId) ?? champions[0];
  const enemy = champions.find((champion) => champion.id === enemyId) ?? champions[4];
  const profile = enemyProfiles[profileKey];

  const recommendation = useMemo(() => {
    const threats = unique([...profile.threats, ...enemy.tags.filter((tag): tag is Threat =>
      ["爆发", "持续输出", "控制", "坦度", "机动性", "消耗"].includes(tag),
    )]);
    const situationalItems = unique(threats.flatMap((threat) => ally.situational[threat] ?? []));
    const augmentBoost = ally.damage === enemy.damage ? ["灵魂链接", "巨像勇气"] : [];
    const augments = unique([...ally.coreAugments, ...augmentBoost, ...ally.flexAugments]).slice(0, 6);
    return { threats, situationalItems, augments };
  }, [ally, enemy, profile]);

  return (
    <main className="min-h-screen bg-[#f4f1ea] text-[#161616]">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">英雄联盟海克斯与出装助手</p>
          <h1>选英雄，看对位，直接拿推荐。</h1>
          <p className="hero-text">
            根据你的英雄、对面英雄和阵容类型，生成海克斯优先级、出装路线和对局打法。当前是本地策略库，适合先搭框架，后续可以继续接版本数据。
          </p>
        </div>
        <div className="match-panel" aria-label="选择对局信息">
          <label>
            <span>我方英雄</span>
            <select value={allyId} onChange={(event) => setAllyId(event.target.value)}>
              {champions.map((champion) => (
                <option key={champion.id} value={champion.id}>
                  {champion.name} · {champion.role}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>对面核心英雄</span>
            <select value={enemyId} onChange={(event) => setEnemyId(event.target.value)}>
              {champions.map((champion) => (
                <option key={champion.id} value={champion.id}>
                  {champion.name} · {champion.role}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend>对面阵容倾向</legend>
            <div className="segments">
              {Object.entries(enemyProfiles).map(([key, value]) => (
                <button
                  className={profileKey === key ? "active" : ""}
                  key={key}
                  onClick={() => setProfileKey(key)}
                  type="button"
                >
                  {value.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </section>

      <section className="summary-strip" aria-label="对局摘要">
        <div>
          <span>我方</span>
          <strong>{ally.name}</strong>
          <p>{ally.role} · {ally.damage} · {ally.tags.join(" / ")}</p>
        </div>
        <div>
          <span>对面</span>
          <strong>{enemy.name}</strong>
          <p>{enemy.role} · {enemy.damage} · {enemy.tags.join(" / ")}</p>
        </div>
        <div>
          <span>主要威胁</span>
          <strong>{recommendation.threats.join("、")}</strong>
          <p>{profile.plan}</p>
        </div>
      </section>

      <section className="recommendation-grid">
        <article className="panel primary-panel">
          <div className="panel-heading">
            <p>海克斯优先级</p>
            <h2>优先拿这些</h2>
          </div>
          <ol className="augment-list">
            {recommendation.augments.map((augment, index) => (
              <li key={augment}>
                <span>{index + 1}</span>
                <div>
                  <strong>{augment}</strong>
                  <p>{index < 3 ? "高优先级，直接强化英雄核心打法。" : "可选项，根据当局装备和队友补强。"}</p>
                </div>
              </li>
            ))}
          </ol>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <p>推荐出装</p>
            <h2>从开局到成型</h2>
          </div>
          <div className="item-lane">
            <span>起手</span>
            {ally.starter.map((item) => <b key={item}>{item}</b>)}
          </div>
          <div className="item-lane">
            <span>核心</span>
            {ally.coreItems.map((item) => <b key={item}>{item}</b>)}
          </div>
          <div className="item-lane">
            <span>针对</span>
            {recommendation.situationalItems.slice(0, 5).map((item) => <b key={item}>{item}</b>)}
          </div>
        </article>

        <article className="panel">
          <div className="panel-heading">
            <p>打法建议</p>
            <h2>这一局怎么打</h2>
          </div>
          <ul className="tips">
            {ally.tips.map((tip) => <li key={tip}>{tip}</li>)}
            {roleCounters[ally.role].map((tip) => <li key={tip}>{tip}</li>)}
            <li>{profile.plan}</li>
          </ul>
        </article>
      </section>

      <section className="data-note">
        <h2>后续可以继续加的能力</h2>
        <div>
          <p>加入更多英雄、海克斯和装备。</p>
          <p>按版本号维护数据，避免推荐过期。</p>
          <p>记录胜率和你的偏好，让推荐越来越贴近你的打法。</p>
        </div>
      </section>
    </main>
  );
}
