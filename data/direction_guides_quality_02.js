// Quality rebuild batch 02: measurement directions with distinct contextualized examples and syntax.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "价值": {
    "definition": "衡量某物在交换、使用、市场或个人判断中的重要程度与可换取的代价。价值不是单一数值：价格、实际用途、主观评价和市场成交额可能不同。",
    "structure": "对象 → 选定价值标准（成本 / 效用 / 市场交易 / 主观评价）→ 给出价值判断",
    "focus": "cost 表示需要付出的成本；be worth 表示价值相当于；sell for 表示以某价格售出；be priced at 表示标价为；fetch 表示实际卖得某价；go for 表示通常售价或当前行情。",
    "context": "谈成本用 cost；评价价值用 be worth；叙述成交价用 sell for / fetch；介绍标价用 be priced at；描述市场常见价格用 go for。",
    "contrast": "cost 从购买者支出角度看；be worth 从价值判断角度看；be priced at 是卖方标价；sell for / fetch 是实际成交；go for 常指市场行情或某物通常卖多少钱。标价、成交价和价值判断不能混为一谈。",
    "examples": [
      {
        "en": "The repair will cost about $200, but the laptop is worth much more than that.",
        "zh": "维修大约要花 200 美元，但这台笔记本电脑的价值远高于这个数。",
        "note": "cost 表示支出，worth 表示价值判断。 "
      },
      {
        "en": "The rare first edition fetched nearly $8,000 at auction.",
        "zh": "这本稀有初版书在拍卖会上拍出了近 8,000 美元。",
        "note": "fetch 强调实际成交价。"
      }
    ],
    "forms": {
      "cost": {
        "mechanism": "从付出方角度说明取得、制作或完成某事需要付出多少金钱、时间或代价。",
        "pattern": "cost + 人 + 金钱 / cost + 金钱",
        "en": "The replacement battery costs $65, including installation.",
        "zh": "更换电池需要 65 美元，包含安装费。",
        "note": "cost 的主语通常是商品或活动；可表示金钱、时间或抽象代价。"
      },
      "be worth": {
        "mechanism": "评价对象具有多少价值，或某项行动是否值得投入。",
        "pattern": "be worth + 金额 / 名词 / doing",
        "en": "The old camera is worth repairing because its lens is still excellent.",
        "zh": "这台旧相机值得维修，因为它的镜头仍然很好。",
        "note": "worth 后接名词、金额或动名词，不接 to do。"
      },
      "sell for": {
        "mechanism": "说明商品实际以某个价格出售，强调交易结果。",
        "pattern": "sell for + 价格",
        "en": "The used bicycle sold for $180 after two days online.",
        "zh": "这辆二手自行车在网上挂了两天后以 180 美元售出。",
        "note": "描述实际售价；与卖方设定的标价 be priced at 不同。"
      },
      "be priced at": {
        "mechanism": "说明卖方或市场给某商品设定的标价。",
        "pattern": "be priced at + 价格",
        "en": "The entry-level model is priced at $499.",
        "zh": "入门款的标价为 499 美元。",
        "note": "强调标价，不保证最终成交价就是这个数。"
      },
      "fetch": {
        "mechanism": "表示商品在出售或拍卖时实际卖得某个价格，常暗示价格较高或值得关注。",
        "pattern": "fetch + 价格",
        "en": "The signed poster fetched $2,400 at the charity auction.",
        "zh": "这张签名海报在慈善拍卖会上拍出了 2,400 美元。",
        "note": "常用于拍卖、收藏品和二手市场的实际成交价。"
      },
      "go for": {
        "mechanism": "表示某商品通常卖多少钱，或在当前市场以什么价格出售。",
        "pattern": "go for + 价格",
        "en": "Similar apartments in this neighborhood go for around $2,500 a month.",
        "zh": "这个街区类似的公寓月租通常在 2,500 美元左右。",
        "note": "口语化，常用于市场行情；可指售价、租金或竞拍价。"
      }
    }
  },
  "重量": {
    "definition": "描述物体在重力场中的重量，或用重量作为运输、计费、比较和规格判断的指标。不同表达的重点可能是精确称量、约数报告或正式说明。",
    "structure": "物体 → 称量 / 读数 → 以质量单位表达重量",
    "focus": "weigh 是最常用称重动词；tip the scales at 常以醒目方式报告某人或动物的体重；weigh in at 常报告测得重量或最终重量；have a weight of 是较正式、说明书式表达。",
    "context": "日常称重用 weigh；报道运动员、婴儿或动物体重时可用 tip the scales at；比赛称重、货物统计和最终读数常用 weigh in at；规格说明可用 have a weight of。",
    "contrast": "weigh 最自然、最通用；tip the scales at 常带报道语气，尤其用于人的体重；weigh in at 强调称重结果或最终数字；have a weight of 是名词结构，正式但通常更冗长。科学语境要区分质量 mass 与重量 weight。",
    "examples": [
      {
        "en": "The parcel weighs just under two kilograms.",
        "zh": "这个包裹重量不到两公斤。",
        "note": "weigh 是报告物体重量最直接的表达。 "
      },
      {
        "en": "The boxer weighed in at 72.4 kilograms before the match.",
        "zh": "这名拳击手赛前称重为 72.4 公斤。",
        "note": "weigh in at 常用于正式称重或最终读数。"
      }
    ],
    "forms": {
      "weigh": {
        "mechanism": "直接报告物体或人的重量，也可表示称量某物。",
        "pattern": "物体 + weigh + 数值；weigh + 物体",
        "en": "The empty suitcase weighs 3.2 kilograms.",
        "zh": "这个空行李箱重 3.2 公斤。",
        "note": "weigh 作系动词时后接重量数值，不用被动语态说 is weighed 3 kg。"
      },
      "tip the scales at": {
        "mechanism": "用带画面感的说法报告某人或动物的体重，常见于新闻和叙述。",
        "pattern": "tip the scales at + 重量",
        "en": "The newborn tipped the scales at 3.6 kilograms.",
        "zh": "这个新生儿出生时体重为 3.6 公斤。",
        "note": "比 weigh 更修辞化，常用于人的体重或动物体重报道。"
      },
      "weigh in at": {
        "mechanism": "报告称重时得到的数字，常强调正式称量或最终测量结果。",
        "pattern": "weigh in at + 重量",
        "en": "The shipment weighed in at 840 kilograms at the depot.",
        "zh": "这批货物在仓库称重为 840 公斤。",
        "note": "常见于拳击、赛事、物流和称重记录。"
      },
      "have a weight of": {
        "mechanism": "以名词结构正式说明某物的重量，常见于技术规格或说明文本。",
        "pattern": "have a weight of + 数值",
        "en": "Each panel has a weight of approximately 14 kilograms.",
        "zh": "每块面板的重量约为 14 公斤。",
        "note": "表达清楚但较冗长；一般口语优先用 weigh。"
      }
    }
  },
  "尺度": {
    "definition": "描述对象在长度、宽度、高度、跨度或延展范围上的量值。测量维度不同，所选动词也不同；不能把长度、覆盖范围和空间跨度混为一谈。",
    "structure": "对象 → 选择尺度维度 → 测量端点 / 延伸范围 → 用单位或范围表达",
    "focus": "measure 报告测量尺寸；span 强调跨越两端的跨度；stretch 强调连续延伸；extend 强调范围、长度或时间向外延展；run to 表示总长度、数量或规模达到某数值。",
    "context": "一般尺寸用 measure；桥梁、河流或跨距用 span；道路、海岸线或区域连续延伸用 stretch；范围、权限、期限或边界扩展用 extend；统计总量达到某数值可用 run to。",
    "contrast": "measure 关注测得的尺寸；span 关注两端之间的跨距；stretch 关注连续延伸的空间或时间；extend 常突出延伸到某处或扩大范围；run to 常报告最终累计长度、金额或数量。",
    "examples": [
      {
        "en": "The bridge measures 800 meters from end to end.",
        "zh": "这座桥从一端到另一端长 800 米。",
        "note": "measure 直接报告测得长度。 "
      },
      {
        "en": "The coastal road stretches for more than 40 kilometers.",
        "zh": "这条沿海公路绵延四十多公里。",
        "note": "stretch 强调连续延展的路线。"
      }
    ],
    "forms": {
      "measure": {
        "mechanism": "说明对象经测量得到的尺寸或长度，也可指测量行为。",
        "pattern": "物体 + measure(s) + 数值；measure + 物体",
        "en": "The corridor measures 18 meters in length and 2 meters in width.",
        "zh": "这条走廊长 18 米、宽 2 米。",
        "note": "measure 可直接引出尺寸数值；常见 measure X meters long/wide。"
      },
      "span": {
        "mechanism": "强调对象从一个端点跨到另一个端点的距离或覆盖跨度。",
        "pattern": "span + 距离 / 区域 / 时期",
        "en": "The cable spans 120 meters between the two towers.",
        "zh": "这根电缆在两座塔之间跨越 120 米。",
        "note": "常用于桥梁、电缆、河谷、区域和时间跨度。"
      },
      "stretch": {
        "mechanism": "强调某物沿空间或时间连续延伸，常给人一段展开的范围感。",
        "pattern": "stretch + 距离；stretch from A to B；stretch for + 距离",
        "en": "A narrow beach stretches for several miles along the bay.",
        "zh": "沿着海湾有一条绵延数英里的狭长海滩。",
        "note": "常搭配道路、海岸、土地、手臂和时间段；突出连续延展。"
      },
      "extend": {
        "mechanism": "表示长度、范围、权限或期限向某方向延伸或扩大。",
        "pattern": "extend from A to B；extend for + 距离 / 时间",
        "en": "The protected area extends from the river to the northern ridge.",
        "zh": "保护区从河流一直延伸到北部山脊。",
        "note": "可表示空间范围，也可表示期限、权限和影响范围扩大。"
      },
      "run to": {
        "mechanism": "表示累计长度、金额、页数或数量达到某个数字。",
        "pattern": "run to + 数量 / 金额 / 页数",
        "en": "The final report runs to more than 300 pages.",
        "zh": "最终报告超过 300 页。",
        "note": "常用于总量或规模，语气偏书面；不适合代替所有尺寸测量。"
      }
    }
  },
  "数量": {
    "definition": "对可计数对象进行计数或汇总，得到具体数目或总量。表达时要区分对象个数、合计数值和通过计算得出的结果。",
    "structure": "一组对象 → 计数 / 汇总 → 得到数目或总计",
    "focus": "number 作名词表示数量或数目；total 表示总数或总额；add up to 表示加总后得到某数值；come to 表示账单、总量或计算结果达到某数值。",
    "context": "讨论对象个数用 number；报告汇总结果用 total；强调加法累计用 add up to；报告账单、费用或最终总额用 come to。",
    "contrast": "number 通常指可数对象的数量，常用 the number of + 复数名词；total 可作名词、形容词或动词；add up to 强调各部分相加；come to 常报告计算或结算后的总额。",
    "examples": [
      {
        "en": "The number of applications doubled after the deadline was extended.",
        "zh": "截止日期延长后，申请数量翻了一倍。",
        "note": "the number of + 复数名词，谓语通常用单数。 "
      },
      {
        "en": "The three invoices add up to $4,750.",
        "zh": "这三张发票合计 4,750 美元。",
        "note": "add up to 强调分项相加后的总额。"
      }
    ],
    "forms": {
      "number": {
        "mechanism": "用名词表达可数对象的数量，常将一组对象作为统计对象。",
        "pattern": "the number of + 复数名词 + 单数谓语；a number of + 复数名词 + 复数谓语",
        "en": "The number of registered users has increased steadily this year.",
        "zh": "今年注册用户数量稳步增长。",
        "note": "注意 the number of 与 a number of 的主谓一致不同。"
      },
      "total": {
        "mechanism": "表示全部项目合并后的总数或总额，也可强调整体规模。",
        "pattern": "the total (of) + 数值；total + 名词",
        "en": "The total number of valid responses was 1,284.",
        "zh": "有效答复总数为 1,284 份。",
        "note": "total 可作名词或形容词；the total number of 后通常接单数谓语。"
      },
      "add up to": {
        "mechanism": "把多个分项相加，得到一个总数或总额。",
        "pattern": "A + add(s) up to + 总数",
        "en": "The three invoices add up to $4,750.",
        "zh": "这三张发票合计 4,750 美元。",
        "note": "主语通常是多个分项；可用于金额、数量和抽象结果。"
      },
      "come to": {
        "mechanism": "表示计算、结算或汇总后的结果达到某个数值。",
        "pattern": "总额 / 账单 / 数量 + come(s) to + 数值",
        "en": "After tax and delivery, the order came to $286.",
        "zh": "加上税费和配送费后，这笔订单总计 286 美元。",
        "note": "常用于账单、费用、总额；比 add up to 更突出结算结果。"
      }
    }
  },
  "耗时": {
    "definition": "描述一项活动从开始到结束所占用的时间。要区分任务本身需要的时间、事件持续的时间、某阶段占用的时间，以及一段过程实际运行了多久。",
    "structure": "活动 / 事件 → 开始与结束边界 → 计算时间长度 → 报告耗时",
    "focus": "take 表示完成任务所需时间；last 表示事件持续；run for 表示节目、活动或过程运行一段时间；go on for 表示持续了某段时间；take up 表示占用某人的时间或日程。",
    "context": "完成任务需要多久用 take；会议、停电、演出持续多久用 last；课程或节目播出时长用 run for；强调持续一段时间用 go on for；强调挤占日程或资源用 take up。",
    "contrast": "take 的主语通常是任务或活动，结构为 It takes sb time to do；last 描述事件本身持续多久；run for 常用于节目、课程、活动周期；go on for 强调持续过程；take up 强调占用某人可用时间，不只是客观持续时间。",
    "examples": [
      {
        "en": "It took the team three days to migrate the database.",
        "zh": "团队花了三天时间迁移数据库。",
        "note": "take 表示完成一项任务所需的时间。 "
      },
      {
        "en": "The meeting lasted for nearly two hours and took up the entire afternoon.",
        "zh": "会议持续了近两个小时，占掉了整个下午。",
        "note": "last 讲事件持续时长，take up 讲占用日程。"
      }
    ],
    "forms": {
      "take (time)": {
        "mechanism": "说明完成某项任务或达到某结果需要多少时间。",
        "pattern": "It takes + 人 + 时间 + to do；任务 + take + 时间",
        "en": "It took the team three days to migrate the database.",
        "zh": "团队花了三天时间迁移数据库。",
        "note": "常用 It takes sb time to do；过去式 took，疑问句 How long does it take...?。"
      },
      "last": {
        "mechanism": "描述事件、状态或活动从开始到结束持续了多长时间。",
        "pattern": "last + 时间段",
        "en": "The power outage lasted for forty minutes.",
        "zh": "停电持续了四十分钟。",
        "note": "主语通常是事件或状态；last 不直接表示某人完成任务所花的努力。"
      },
      "run (for)": {
        "mechanism": "说明节目、课程、展览或活动安排持续运行的时长。",
        "pattern": "run for + 时间段；run from A to B",
        "en": "The training course runs for six weeks.",
        "zh": "这门培训课程持续六周。",
        "note": "常用于课程、节目、展览、活动周期；run 也可表示机器运行。"
      },
      "go on for": {
        "mechanism": "强调某个事件或过程持续了指定时间，常带时间长短的叙述意味。",
        "pattern": "go on for + 时间段",
        "en": "The negotiations went on for several months without a final agreement.",
        "zh": "谈判持续了好几个月，仍未达成最终协议。",
        "note": "常用于谈判、争论、活动等持续过程；可暗示时间较长。"
      },
      "take up": {
        "mechanism": "表示某事占用了某人的时间、空间或日程安排。",
        "pattern": "take up + 时间 / 空间；take up + 人的时间",
        "en": "Weekly reporting takes up half a day for each project lead.",
        "zh": "每周汇报会占用每位项目负责人大半天时间。",
        "note": "强调资源被占用；take up time 不等同于活动客观持续多久。"
      }
    }
  }
});
