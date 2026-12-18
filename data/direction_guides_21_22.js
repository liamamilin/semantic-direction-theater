// Batch 10B: Comparison directions — exceedance, shortfall and suitability rewritten.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "超过": {
    "definition": "对象 A 在明确尺度上高于对象 B，可能涉及数量、速度、能力、成绩或影响力。",
    "structure": "对象 A + 参照对象 B → 选定尺度 → A 高于 B / 超出边界",
    "focus": "exceed 超出限额或标准；surpass 超越水平或成就；outdo 在表现上胜过；outstrip 在速度或增长上甩开；go beyond 超出范围；top 超过纪录或排名。",
    "context": "数字和限制用 exceed；水平和成就用 surpass；竞争表现用 outdo；增长和发展速度用 outstrip；突破范围用 go beyond；纪录、榜单和数值用 top。",
    "contrast": "exceed 强调越过参照线；surpass 强调水平更高；outdo 常带竞争意味；outstrip 强调拉开差距；go beyond 可指抽象边界；top 常接纪录、排名或数值。",
    "examples": [
      {
        "en": "Demand exceeded supply for the third month in a row.",
        "zh": "需求连续第三个月超过供给。",
        "note": "exceed 常用于数值、限额和标准。"
      },
      {
        "en": "Online sales are growing so quickly that they are outstripping the company's forecasts.",
        "zh": "线上销售增长太快，已经超过了公司的预测。",
        "note": "outstrip 强调增长或进展上甩开参照对象。"
      }
    ],
    "forms": {
      "exceed": {
        "mechanism": "超过规定数量、限额、标准或预期边界。",
        "pattern": "A exceed(s) B (limit / amount / expectation)",
        "en": "Demand exceeded supply for the third month in a row.",
        "zh": "需求连续第三个月超过供给。",
        "note": "常接 limit、budget、capacity、expectations 等参照项。"
      },
      "surpass": {
        "mechanism": "在水平、成绩、能力或影响上超过既有对象。",
        "pattern": "A surpass(es) B / surpass expectations",
        "en": "Her latest results surpassed those of every other candidate.",
        "zh": "她最近的成绩超过了其他所有候选人。",
        "note": "常用于成就、表现、水平或期待。"
      },
      "outdo": {
        "mechanism": "在某项行动或表现上做得比另一个人更好。",
        "pattern": "A outdo(es) B (in + activity)",
        "en": "Neither team could outdo the other in the final round.",
        "zh": "最后一轮中，两支队伍谁也没能胜过对方。",
        "note": "常用于人与团队的表现比较，带竞争色彩。"
      },
      "outstrip": {
        "mechanism": "在速度、增长、规模或进展上迅速超过对手，使差距拉大。",
        "pattern": "A outstrip(s) B (in + speed / growth)",
        "en": "Online sales are outstripping the company's forecasts.",
        "zh": "线上销售正在超过公司的预测。",
        "note": "常见于增长率、需求、供给、竞争者和预测。"
      },
      "go beyond": {
        "mechanism": "越过既定范围、标准、角色或预期，不局限于数量比较。",
        "pattern": "A go(es) beyond B",
        "en": "The investigation went beyond the original question and uncovered a wider problem.",
        "zh": "调查超出了最初的问题范围，并发现了一个更广泛的问题。",
        "note": "强调边界被突破，不一定意味着数值更大。"
      },
      "top": {
        "mechanism": "达到或超过某个纪录、排名、数值或清单中的最高位置。",
        "pattern": "A top(s) + number / record / ranking",
        "en": "The video topped ten million views in its first week.",
        "zh": "这条视频在第一周的播放量就超过了一千万。",
        "note": "常接数字、榜单、纪录；也可表示位居榜首。"
      }
    }
  },
  "不及": {
    "definition": "对象 A 在某个尺度上低于对象 B，或没有达到预设目标，可描述进度落后、数量较少、质量不足或未达期待。",
    "structure": "对象 A + 参照对象 / 目标 B → 比较尺度 → A 低于 / 未达到 B",
    "focus": "fall short of 未达到目标；lag behind 在进度或发展上落后；trail behind 在竞赛中落后；be less than 直接表示数量较小；come short of 未达到要求。",
    "context": "目标标准没达成用 fall short of；发展进度落后用 lag behind；比赛排名落后用 trail behind；客观数值比较用 be less than；正式表达未满足要求用 come short of。",
    "contrast": "fall short of 与 come short of 都表示未达成，但 fall short of 更常见；lag behind 强调持续差距；trail behind 强调竞赛位置；be less than 是直接数量比较。",
    "examples": [
      {
        "en": "The proposal fell short of the safety standards required by the regulator.",
        "zh": "这项提案未达到监管机构要求的安全标准。",
        "note": "fall short of 强调未达到目标线。"
      },
      {
        "en": "The smaller team trailed behind by two points at halftime.",
        "zh": "人数较少的队伍在半场时落后两分。",
        "note": "trail behind 用于竞争或排名落后。"
      }
    ],
    "forms": {
      "fall short of": {
        "mechanism": "实际结果低于目标、标准或期待，突出未达标。",
        "pattern": "A fall(s) short of B (target / standard)",
        "en": "The proposal fell short of the safety standards required by the regulator.",
        "zh": "这项提案未达到监管机构要求的安全标准。",
        "note": "常接目标、标准、要求或期待。"
      },
      "lag behind": {
        "mechanism": "在进度、技术、发展或表现上落后于参照对象，强调差距持续存在。",
        "pattern": "A lag(s) behind B (in + aspect)",
        "en": "The rural network still lags behind urban areas in connection speed.",
        "zh": "农村网络在连接速度方面仍落后于城市地区。",
        "note": "常用于发展、进度、技术、薪资或表现差距。"
      },
      "trail behind": {
        "mechanism": "在比赛、竞选或排名中处于落后位置，通常可量化领先差距。",
        "pattern": "A trail(s) behind B (by + margin)",
        "en": "The smaller team trailed behind by two points at halftime.",
        "zh": "人数较少的队伍在半场时落后两分。",
        "note": "强调竞赛中的位置落后，比 lag behind 更有比赛感。"
      },
      "be less than": {
        "mechanism": "直接判断一个数值、数量或程度小于另一个数值或标准。",
        "pattern": "A be less than B",
        "en": "The actual cost was less than the original estimate.",
        "zh": "实际成本低于最初的估算。",
        "note": "适合客观比较；less than 也可表示少于某个数量。"
      },
      "come short of": {
        "mechanism": "未能达到某个要求、目标或期待，常见于正式或较书面语境。",
        "pattern": "A come(s) short of B",
        "en": "The evidence comes short of proving that the two events are connected.",
        "zh": "这些证据还不足以证明两个事件有关联。",
        "note": "固定搭配 come short of；现代英语中 fall short of 更常见。"
      }
    }
  },
  "适合": {
    "definition": "某人或某物与用途、条件、角色或对象之间具有匹配关系。适合不是单纯相似，而是特征能够满足特定要求。",
    "structure": "主体 / 事物 → 具备某些特征 → 与用途 / 人 / 条件匹配",
    "focus": "fit 强调尺寸、条件或要求吻合；suit 强调对人或用途合宜；befit 强调身份或场合相称；become (someone) 指衣着风格衬托某人；be suitable for 表示符合用途要求。",
    "context": "尺寸规格吻合用 fit；安排和风格合宜用 suit；身份场合相称用 befit；服装造型衬人用 become；用途和资格匹配用 be suitable for。",
    "contrast": "fit 关注是否装得下或满足条件；suit 关注是否对人或用途合宜；befit 偏正式；become 作“衬托”时通常以人为宾语，不能与 become=变成混淆。",
    "examples": [
      {
        "en": "These shoes fit me, but the style does not suit my needs.",
        "zh": "这双鞋尺寸合脚，但款式不适合我的需求。",
        "note": "fit 与 suit 区分尺寸匹配和用途合宜。"
      },
      {
        "en": "A quiet tone would befit the seriousness of the occasion.",
        "zh": "庄重的场合适合采用平静的语气。",
        "note": "befit 强调与场合或身份相称。"
      }
    ],
    "forms": {
      "fit": {
        "mechanism": "在尺寸、形状、条件或要求上吻合，重点是能否容纳或满足约束。",
        "pattern": "A fit(s) B；fit the requirements",
        "en": "The replacement part fits the slot exactly.",
        "zh": "替换零件与插槽完全吻合。",
        "note": "fit 可指尺寸合适，也可指满足要求。"
      },
      "suit": {
        "mechanism": "某种选择、风格或安排对特定的人、用途或情况合宜。",
        "pattern": "A suit(s) B",
        "en": "The flexible schedule suits employees who work across time zones.",
        "zh": "这种灵活的时间安排适合跨时区工作的员工。",
        "note": "常以人、用途、口味、条件作宾语，不强调物理尺寸。"
      },
      "befit": {
        "mechanism": "某种行为、语言或选择与一个人的身份、地位或场合相称。",
        "pattern": "A befit(s) B",
        "en": "Such a careful response befits the head of the department.",
        "zh": "如此审慎的回应符合部门负责人的身份。",
        "note": "正式用语，常用于身份、地位、场合与行为的匹配。"
      },
      "become (sb)": {
        "mechanism": "某种颜色、衣着或风格使某人显得好看、得体或更有魅力。",
        "pattern": "Clothing / color become(s) someone",
        "en": "That shade of blue really becomes you.",
        "zh": "那种蓝色真的很衬你。",
        "note": "这里 become 是“衬托、适合某人”，不是“变成”。"
      },
      "be suitable for": {
        "mechanism": "说明对象符合某用途、年龄、任务或环境的基本要求。",
        "pattern": "A be suitable for B / doing sth",
        "en": "This material is suitable for outdoor use because it resists moisture.",
        "zh": "这种材料适合户外使用，因为它能防潮。",
        "note": "常见 suitable for + 名词 / 动名词，强调客观适用性。"
      }
    }
  }
});
