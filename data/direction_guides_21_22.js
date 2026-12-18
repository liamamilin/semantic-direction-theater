// Batch 10: Comparison and measurement — all 11 directions rewritten with expression-specific content.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "相似": {
    "definition": "两个对象在选定特征上相同或接近，但并不因此成为同一个对象。判断相似必须说明比较维度。",
    "structure": "对象 A + 对象 B → 选定特征 → 发现共同点 / 相近程度",
    "focus": "resemble 直接说明相像；be like 作宽泛类比；be similar to 明示相似关系；take after 描述亲属间特征传承；look like 聚焦外观；smack of 指带有某种意味。",
    "context": "比较一般特征用 resemble / be similar to；类比性质用 be like；谈亲属相似用 take after；谈外观用 look like；表达令人联想到某种性质时用 smack of。",
    "contrast": "resemble 是及物动词，后面直接接对象；be similar to 用 to；take after 通常用于亲属；look like 侧重视觉；smack of 常带评价或怀疑意味。",
    "examples": [
      {
        "en": "The two algorithms resemble each other in how they handle missing data.",
        "zh": "这两种算法在处理缺失数据的方式上很相似。",
        "note": "resemble 直接连接比较对象。"
      },
      {
        "en": "Maya takes after her mother, especially in the way she laughs.",
        "zh": "玛雅很像她母亲，尤其是笑起来的样子。",
        "note": "take after 常描述亲属间继承来的特征。"
      }
    ],
    "forms": {
      "resemble": {
        "mechanism": "指出两个对象在某些特征上相像。",
        "pattern": "A resemble(s) B (in + aspect)",
        "en": "The two algorithms resemble each other in how they handle missing data.",
        "zh": "这两种算法在处理缺失数据的方式上很相似。",
        "note": "resemble 后直接接宾语，不加 to。"
      },
      "be like": {
        "mechanism": "把对象放在另一对象旁边作宽泛类比，可比较性质、行为或感觉。",
        "pattern": "A be like B",
        "en": "Working with this team is like solving a puzzle together.",
        "zh": "和这个团队一起工作，就像共同解一道谜题。",
        "note": "be like 可作类比；What is it like? 是询问特征。"
      },
      "be similar to": {
        "mechanism": "明确说明两个对象在某些方面相似，同时允许其他方面不同。",
        "pattern": "A be similar to B (in + aspect)",
        "en": "This year's model is similar to last year's in size, but its battery lasts longer.",
        "zh": "今年的型号在尺寸上与去年的相似，但电池续航更长。",
        "note": "固定结构 similar to；用 in 指明相似维度。"
      },
      "take after": {
        "mechanism": "表示某人的外貌、性格或行为像家庭成员，暗含特征传承。",
        "pattern": "person take(s) after family member",
        "en": "Leo takes after his grandfather in both patience and humor.",
        "zh": "利奥在耐心和幽默感上都像他的祖父。",
        "note": "通常用于亲属间，不用于产品之间。"
      },
      "look like": {
        "mechanism": "依据可见外观判断相像，也可表示某事看起来可能发生。",
        "pattern": "A look(s) like B",
        "en": "From a distance, the new building looks like a ship.",
        "zh": "从远处看，这座新建筑像一艘船。",
        "note": "主要强调视觉外观；look like it will rain 则表示看起来似乎要下雨。"
      },
      "smack of": {
        "mechanism": "某事带有令人联想到某种性质的迹象，常含批评或怀疑意味。",
        "pattern": "A smack(s) of + abstract noun",
        "en": "His sudden generosity smacks of an attempt to win approval.",
        "zh": "他突然表现出的慷慨带有试图博取认可的意味。",
        "note": "常用于带评价的判断，不是中性的外貌相似。"
      }
    }
  },
  "相异": {
    "definition": "两个对象在选定维度上不相同。差异可以是数值变化、性质分歧、发展方向分叉，也可以是整体上不像。",
    "structure": "对象 A + 对象 B → 选定比较维度 → 识别不一致 / 偏离 / 对照",
    "focus": "differ from 表示一般差异；vary 表示对象或条件间有变化；diverge 强调方向逐渐分开；contrast with 通过并置凸显差异；be unlike 表示不像。",
    "context": "一般差异用 differ from；数值或情况不一用 vary；路线、观点分叉用 diverge；突出对照用 contrast with；直说性质不像用 be unlike。",
    "contrast": "differ from 是中性差异；vary 可表示范围内变化；diverge 强调从共同起点分开；contrast with 强调对照效果；unlike 可作介词直接引出比较对象。",
    "examples": [
      {
        "en": "The revised protocol differs from the original in one important step.",
        "zh": "修订后的流程与原流程有一个重要步骤不同。",
        "note": "differ from 指明两个对象的差异。"
      },
      {
        "en": "Their career paths diverged after university.",
        "zh": "大学毕业后，他们的职业道路逐渐分岔。",
        "note": "diverge 突出方向逐渐分开。"
      }
    ],
    "forms": {
      "differ from": {
        "mechanism": "指出两个对象在一个或多个方面不相同。",
        "pattern": "A differ(s) from B (in + aspect)",
        "en": "The revised protocol differs from the original in one important step.",
        "zh": "修订后的流程与原流程有一个重要步骤不同。",
        "note": "常用 differ from；差异维度可用 in 引出。"
      },
      "vary": {
        "mechanism": "表示数值、形式或情况并非固定一致，会随对象、时间或条件变化。",
        "pattern": "A vary(s)；vary from X to Y；vary with + condition",
        "en": "Response times vary with network traffic.",
        "zh": "响应时间会随网络流量变化。",
        "note": "vary 不一定表示对立，常表示波动或差异范围。"
      },
      "diverge": {
        "mechanism": "表示原本接近或共享起点的路线、观点或趋势逐渐分开。",
        "pattern": "A diverge(s) from B",
        "en": "The two research teams diverged on how to interpret the results.",
        "zh": "两个研究团队在如何解释结果的问题上出现了分歧。",
        "note": "比 differ 更强调方向分离或观点分歧的过程。"
      },
      "contrast with": {
        "mechanism": "把两个对象并置，使其差异变得明显。",
        "pattern": "A contrast(s) with B",
        "en": "The quiet village contrasts with the busy city nearby.",
        "zh": "这个安静的村庄与附近繁忙的城市形成对照。",
        "note": "contrast A with B 是主动进行对照；A contrasts with B 描述对照关系。"
      },
      "be unlike": {
        "mechanism": "直接判断一个对象不像另一个对象。",
        "pattern": "A be unlike B",
        "en": "Unlike her earlier novels, this book has no first-person narrator.",
        "zh": "与她早期的小说不同，这本书没有第一人称叙述者。",
        "note": "unlike 可作介词放在名词前，也可作 be unlike 的表语。"
      }
    }
  },
  "相等": {
    "definition": "两个对象在数量、价值、程度、地位或效果上达到相同水平。某一维度相等，不代表所有属性都相同。",
    "structure": "对象 A + 对象 B → 选定尺度 / 标准 → 数值或效力相同",
    "focus": "equal 表示数值相等；be equal to 是系表结构；match 表示匹配或相当；be equivalent to 强调功能或效力等价；tally with 表示信息相符；square with 表示逻辑或事实吻合。",
    "context": "数学数值用 equal；一般水平比较用 be equal to；数量、表现相当用 match；功能等价用 equivalent to；数据核对用 tally with；解释与证据相符用 square with。",
    "contrast": "equal 可作动词或形容词；be equal to 表示同一尺度相等；equivalent 不要求形式相同；match 强调对应或匹配；tally with / square with 常用于信息或证据一致。",
    "examples": [
      {
        "en": "The total cost equals the sum of the three invoices.",
        "zh": "总成本等于这三张发票金额之和。",
        "note": "equal 作动词直接连接两个数值。"
      },
      {
        "en": "The witness's account tallies with the video evidence.",
        "zh": "证人的陈述与视频证据相符。",
        "note": "tally with 强调信息之间吻合。"
      }
    ],
    "forms": {
      "equal": {
        "mechanism": "把两个数值、数量或程度判断为相同。",
        "pattern": "A equal(s) B",
        "en": "The total cost equals the sum of the three invoices.",
        "zh": "总成本等于这三张发票金额之和。",
        "note": "equal 作动词直接接比较项，不加 to。"
      },
      "be equal to": {
        "mechanism": "说明对象在数量、价值、权利或程度上与另一对象相同。",
        "pattern": "A be equal to B",
        "en": "One liter of water is equal to one thousand milliliters.",
        "zh": "一升水等于一千毫升。",
        "note": "be + equal + to；不要与动词 equal 混淆。"
      },
      "match": {
        "mechanism": "表示数量、质量、颜色、表现或需求相配、相当。",
        "pattern": "A match(es) B",
        "en": "The funds raised matched the amount promised by the sponsor.",
        "zh": "筹集到的资金与赞助方承诺的金额相当。",
        "note": "match 常表示匹配或达到同等水平，不限于严格数学相等。"
      },
      "be equivalent to": {
        "mechanism": "表示形式不同但功能、价值、意义或效果等价。",
        "pattern": "A be equivalent to B",
        "en": "A four-year degree is not always equivalent to four years of relevant work experience.",
        "zh": "四年制学位并不总是等同于四年的相关工作经验。",
        "note": "equivalent 强调可替代或效力相当，不表示所有属性相同。"
      },
      "tally with": {
        "mechanism": "表示记录、数字或说法与另一项信息吻合。",
        "pattern": "A tally / tallies with B",
        "en": "The sales figures tally with the numbers in the audited report.",
        "zh": "销售数据与审计报告中的数字吻合。",
        "note": "常用于数据、账目、证词等相互核对。"
      },
      "square with": {
        "mechanism": "表示解释、行为或事实与原则、证据或说法一致。",
        "pattern": "A square(s) with B",
        "en": "His explanation does not square with the timestamps in the log.",
        "zh": "他的解释与日志中的时间戳对不上。",
        "note": "常用于逻辑、事实或证据一致性。"
      }
    }
  },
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
  },
  "价值": {
    "definition": "描述物品的购买成本、实际售价、市场价格或内在价值。价格是交易中的金额，价值还可能涉及用途、重要性或可交换性。",
    "structure": "对象 → 交易 / 评估 → 价格金额 / 价值判断",
    "focus": "cost 从支付者角度表示花费；be worth 表示价值或值得；sell for 表示售价；be priced at 表示标价；fetch 表示实际卖得；go for 表示市场常见售价。",
    "context": "说明花费用 cost；评价价值用 be worth；报告售价用 sell for；说明标价用 be priced at；拍卖成交用 fetch；市场行情用 go for。",
    "contrast": "cost 关注花出去的钱；worth 关注价值或是否值得；priced at 是卖方标价；sell for / fetch 是实际成交价；go for 是常见市场价格。",
    "examples": [
      {
        "en": "The repair cost us nearly $200.",
        "zh": "这次维修花了我们将近 200 美元。",
        "note": "cost 从支付者角度说明花费。"
      },
      {
        "en": "The first edition fetched $8,000 at auction.",
        "zh": "这本初版书在拍卖会上拍出了 8000 美元。",
        "note": "fetch 强调实际卖出的价格。"
      }
    ],
    "forms": {
      "cost": {
        "mechanism": "表示购买、使用或完成某事需要付出的金额，也可指时间或代价。",
        "pattern": "物 cost(s) + 人 + 金额；物 cost(s) + 金额",
        "en": "The repair cost us nearly $200.",
        "zh": "这次维修花了我们将近 200 美元。",
        "note": "商品或事项作主语；人作宾语表示谁承担费用。"
      },
      "be worth": {
        "mechanism": "评价某物的价值、价格或投入是否值得，未必等于实际售价。",
        "pattern": "A be worth + 金额 / 名词 / doing",
        "en": "The old camera is worth more than I expected.",
        "zh": "这台旧相机比我预想的更值钱。",
        "note": "worth 是形容词，常用 be worth；后接名词、金额或动名词。"
      },
      "sell for": {
        "mechanism": "说明商品实际以某个金额出售，关注交易成交价格。",
        "pattern": "A sell(s) for + amount",
        "en": "The same model now sells for about $450.",
        "zh": "同一型号现在售价约为 450 美元。",
        "note": "强调商品卖出的价格；主动结构中商品作主语。"
      },
      "be priced at": {
        "mechanism": "说明商家为商品设定的标价或定价。",
        "pattern": "A be priced at + amount",
        "en": "The entry-level version is priced at $299.",
        "zh": "入门版本定价为 299 美元。",
        "note": "表示标价，不保证最终成交价与之相同。"
      },
      "fetch": {
        "mechanism": "表示某物在销售或拍卖中实际换得某个金额，常暗示价格值得关注。",
        "pattern": "A fetch(es) + amount",
        "en": "The rare painting fetched a record price at the auction.",
        "zh": "这幅稀有画作在拍卖会上拍出了创纪录的价格。",
        "note": "常用于商品、收藏品、房产等实际售出所得。"
      },
      "go for": {
        "mechanism": "表示商品在某个市场或场景中通常以某价格出售。",
        "pattern": "A go(es) for + amount",
        "en": "Fresh strawberries go for twice that price in winter.",
        "zh": "冬天新鲜草莓的售价是那个价格的两倍。",
        "note": "口语常见，描述市场价或常见售价。"
      }
    }
  },
  "重量": {
    "definition": "描述物体称量得到的重量数值。表达差异主要在于日常称重、正式称量、报道语气和说明文体。",
    "structure": "物体 → 称量 / 估算 → 重量数值 + 单位",
    "focus": "weigh 是普通称重动词；tip the scales at 生动报出重量；weigh in at 常用于比赛或最终称量；have a weight of 是显式名词结构。",
    "context": "日常称重用 weigh；报道体重可用 tip the scales at；比赛或官方数据用 weigh in at；技术说明可用 have a weight of。",
    "contrast": "weigh 直接接数值；tip the scales at 较生动；weigh in at 常见于体育和正式称量；have a weight of 较冗长。",
    "examples": [
      {
        "en": "The parcel weighs 2.4 kilograms without the packaging.",
        "zh": "这个包裹不含包装重 2.4 千克。",
        "note": "weigh 直接接重量数值。"
      },
      {
        "en": "The boxer weighed in at 72 kilograms before the match.",
        "zh": "这名拳击手赛前称重为 72 千克。",
        "note": "weigh in at 常用于比赛称重或正式数据。"
      }
    ],
    "forms": {
      "weigh": {
        "mechanism": "通过称量或估算给出物体重量，动词直接承接数值。",
        "pattern": "物 weigh(s) + amount + unit",
        "en": "The parcel weighs 2.4 kilograms without the packaging.",
        "zh": "这个包裹不含包装重 2.4 千克。",
        "note": "称重动词直接接数值，不说 weighs at 2.4 kg。"
      },
      "tip the scales at": {
        "mechanism": "以较有画面感的方式报出某人或某物的体重或重量。",
        "pattern": "person / object tip(s) the scales at + amount",
        "en": "At the final check, the young elephant tipped the scales at 1.8 tonnes.",
        "zh": "最后一次称量时，这头小象重达 1.8 吨。",
        "note": "固定表达，常用于人物体重或大型物体重量报道。"
      },
      "weigh in at": {
        "mechanism": "在称重、比赛或最终统计中得到某个重量数值。",
        "pattern": "person / object weigh(s) in at + amount",
        "en": "The boxer weighed in at 72 kilograms before the match.",
        "zh": "这名拳击手赛前称重为 72 千克。",
        "note": "常用于拳击、体育赛事、官方称量或报告数据。"
      },
      "have a weight of": {
        "mechanism": "用名词 weight 明确说明某物的重量。",
        "pattern": "object have(s) a weight of + amount",
        "en": "Each steel panel has a weight of approximately 18 kilograms.",
        "zh": "每块钢板的重量约为 18 千克。",
        "note": "较正式且冗长；日常通常优先用 weigh。"
      }
    }
  },
  "尺度": {
    "definition": "描述对象在长度、高度、宽度或延伸范围上的尺寸。尺度可以是单一线性长度，也可以是跨越、延展或覆盖的范围。",
    "structure": "对象 → 选定空间维度 → 测量 / 延伸 → 尺寸或范围",
    "focus": "measure 报告测量值；span 强调跨越两端；stretch 强调连续延伸；extend 强调范围或边界延展；run to 表示长度、数量或规模达到某值。",
    "context": "说明尺寸用 measure；桥梁跨度用 span；海岸线等连续延伸用 stretch；设施范围用 extend；报告总长度、页数或规模用 run to。",
    "contrast": "measure 是测量或尺寸描述；span 强调横跨两点；stretch 强调连续延展；extend 强调范围延伸；run to 常用于数量、长度、金额和总量。",
    "examples": [
      {
        "en": "The tunnel measures 3.2 kilometers from end to end.",
        "zh": "这条隧道从一端到另一端长 3.2 千米。",
        "note": "measure 可直接报告尺寸。"
      },
      {
        "en": "The bridge spans the river at its narrowest point.",
        "zh": "这座桥横跨河流最窄的地方。",
        "note": "span 突出跨越两个边界。"
      }
    ],
    "forms": {
      "measure": {
        "mechanism": "测量或报告对象在某个维度上的具体尺寸。",
        "pattern": "object measure(s) + amount + unit",
        "en": "The tunnel measures 3.2 kilometers from end to end.",
        "zh": "这条隧道从一端到另一端长 3.2 千米。",
        "note": "measure 可作及物测量，也可作不及物尺寸描述。"
      },
      "span": {
        "mechanism": "描述对象横跨两个地点、边界或支点的距离。",
        "pattern": "object span(s) + distance / area",
        "en": "The bridge spans the river at its narrowest point.",
        "zh": "这座桥横跨河流最窄的地方。",
        "note": "常用于桥梁、跨度、翅展、年龄范围或覆盖区间。"
      },
      "stretch": {
        "mechanism": "描述某物沿一个方向连续延伸，强调延展长度或区域。",
        "pattern": "object stretch(es) for + distance / from A to B",
        "en": "A narrow beach stretches for nearly five kilometers along the coast.",
        "zh": "一片狭长的海滩沿海岸延伸近五千米。",
        "note": "常与 for + 距离或 from...to... 连用。"
      },
      "extend": {
        "mechanism": "说明某物的范围、长度或边界延伸到某处。",
        "pattern": "object extend(s) from A to B",
        "en": "The protected area extends from the foothills to the northern lake.",
        "zh": "保护区从山麓一直延伸到北边的湖泊。",
        "note": "常描述范围、线路、期限或权限的延伸。"
      },
      "run to": {
        "mechanism": "报告某项长度、总量、费用或规模最终达到某个数值。",
        "pattern": "length / amount run(s) to + amount",
        "en": "The footnotes run to more than forty pages in the printed edition.",
        "zh": "印刷版的脚注超过了四十页。",
        "note": "常用于总量、页数、费用或长度，不是一般测量动词。"
      }
    }
  },
  "数量": {
    "definition": "对对象进行计数或汇总，说明有多少个、总共多少，或若干部分相加后达到的数量。",
    "structure": "可计数对象 / 多个部分 → 计数或加总 → 数量 / 总数",
    "focus": "number 作名词表示数量；total 表示总量或合计；add up to 表示各部分相加的结果；come to 表示计算后合计为某数。",
    "context": "谈人数或项目数量用 number；报告最终合计用 total；强调多个部分相加用 add up to；账单和统计结果用 come to。",
    "contrast": "number 常指可数对象的数目；total 是合计结果；add up to 强调组成部分加总；come to 常用于金额、总数或计算结果。",
    "examples": [
      {
        "en": "The number of active users doubled in six months.",
        "zh": "活跃用户数量在六个月内翻了一倍。",
        "note": "the number of + 复数名词表示某类对象的数量。"
      },
      {
        "en": "The three invoices add up to $4,750.",
        "zh": "这三张发票的金额合计为 4750 美元。",
        "note": "add up to 强调多个数额相加。"
      }
    ],
    "forms": {
      "number": {
        "mechanism": "用名词 number 表示某类可数对象的数量。",
        "pattern": "the number of + plural noun + singular verb",
        "en": "The number of active users doubled in six months.",
        "zh": "活跃用户数量在六个月内翻了一倍。",
        "note": "the number of 的中心词是 number，通常接单数谓语；a number of 则表示许多。"
      },
      "total": {
        "mechanism": "表示所有部分汇总后的总量，也可作动词表示合计达到某数。",
        "pattern": "the total (of) + noun；A total(s) + amount",
        "en": "The total for accommodation and transport came to $860.",
        "zh": "住宿和交通的总费用为 860 美元。",
        "note": "total 可作名词、形容词或动词。"
      },
      "add up to": {
        "mechanism": "把多个组成部分相加，结果达到某个总数或总额。",
        "pattern": "A + B + ... add(s) up to + total",
        "en": "The three invoices add up to $4,750.",
        "zh": "这三张发票的金额合计为 4750 美元。",
        "note": "主语通常是多个数额或组成部分；也可比喻表示累计造成某结果。"
      },
      "come to": {
        "mechanism": "经过计算、结算或统计后，最终总计为某个数额或数量。",
        "pattern": "bill / total come(s) to + amount",
        "en": "After tax and delivery, the bill came to $126.",
        "zh": "加上税费和配送费后，账单总计 126 美元。",
        "note": "常用于账单、费用、总数和计算结果。"
      }
    }
  },
  "耗时": {
    "definition": "描述一项活动持续多久，或完成它需要多少时间。活动本身的持续长度，与主体完成任务所花费的时间并不完全相同。",
    "structure": "活动 / 任务 → 时间过程 → 持续时长 / 完成所需时间",
    "focus": "take (time) 表示完成任务所需时间；last 表示事件持续多久；run (for) 常用于节目、会议或合同期限；go on for 表示活动持续一段时间；take up 表示占用可用时间。",
    "context": "任务需要多久用 take；会议或演出持续多久用 last；有计划的项目周期用 run for；强调持续过程用 go on for；说明占用多少时间用 take up。",
    "contrast": "take 的主语常是任务、宾语是时间；last 的主语是活动本身；run for 常描述有计划的期限；go on for 突出持续过程；take up 强调资源被占用。",
    "examples": [
      {
        "en": "It took the team three weeks to migrate the database.",
        "zh": "团队花了三周时间迁移数据库。",
        "note": "take 表示完成任务所需的时间。"
      },
      {
        "en": "The conference lasted for two full days.",
        "zh": "会议持续了整整两天。",
        "note": "last 描述活动本身持续多久。"
      }
    ],
    "forms": {
      "take (time)": {
        "mechanism": "从完成任务的主体角度说明需要付出多少时间。",
        "pattern": "It take(s) + person + time + to do；task take(s) + time",
        "en": "It took the team three weeks to migrate the database.",
        "zh": "团队花了三周时间迁移数据库。",
        "note": "常见 It takes + 人 + 时间 + to do；也可说 The task takes two hours。"
      },
      "last": {
        "mechanism": "说明一个事件、状态或活动从开始到结束持续的时间。",
        "pattern": "event last(s) + time / last for + time",
        "en": "The conference lasted for two full days.",
        "zh": "会议持续了整整两天。",
        "note": "主语通常是活动、事件或状态，而不是执行任务的人。"
      },
      "run (for)": {
        "mechanism": "描述有安排、有期限的活动、节目、课程、合同或服务持续多久。",
        "pattern": "program / course run(s) for + period",
        "en": "The training program runs for twelve weeks.",
        "zh": "这个培训项目为期十二周。",
        "note": "常用于有计划的周期；也可说 run from A to B。"
      },
      "go on for": {
        "mechanism": "强调某个事件或过程持续了一段时间，常带有持续较久的语感。",
        "pattern": "event go(es) on for + time",
        "en": "The debate went on for nearly four hours.",
        "zh": "这场辩论持续了将近四个小时。",
        "note": "常用于谈话、争论、会议或事件；可暗示过程较长。"
      },
      "take up": {
        "mechanism": "表示某项活动占据可用时间、空间或注意力，关注资源被占用。",
        "pattern": "activity take(s) up + time / space",
        "en": "Preparing the monthly report takes up most of Friday afternoon.",
        "zh": "准备月度报告占去了周五下午的大部分时间。",
        "note": "take up time 强调占用时间；不同于 take two hours 所说的任务所需时长。"
      }
    }
  }
});
