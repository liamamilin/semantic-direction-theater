// Quality rebuild batch 01: comparison directions, all expression entries independently authored.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "相似": {
    "definition": "比较对象时，发现它们在外形、性质、行为或结构上存在共同点。相似不等于完全相同；共同点可以只落在某一个维度。",
    "structure": "对象 A + 对照维度 + 对象 B → 识别共同特征 → 判断相似程度",
    "focus": "resemble 直接说对象相像；be like 作宽泛类比；be similar to 明确比较相似性；take after 指像亲属；look like 侧重外观；smack of 指带有某种意味。",
    "context": "外观用 look like；整体性质用 resemble / be similar to；亲属相似用 take after；口语类比用 be like；带有可疑意味用 smack of。",
    "contrast": "resemble 是及物动词，直接接对象；be similar to 是形容词结构；look like 多指外观；take after 用于亲属；smack of 带评价色彩。相似只说明某些维度重合，不推出对象相同。",
    "examples": [
      {
        "en": "The two algorithms resemble each other in the way they handle missing values.",
        "zh": "这两种算法在处理缺失值的方式上很相似。",
        "note": "resemble 直接连接两个比较对象。 "
      },
      {
        "en": "Her writing style is similar to her mentor's, but her arguments are more concise.",
        "zh": "她的写作风格与导师相似，但论证更加简洁。",
        "note": "similar to 比较某一方面，同时允许其他方面不同。"
      }
    ],
    "forms": {
      "resemble": {
        "mechanism": "把两个对象直接放在同一比较关系中，指出它们共享某些特征。",
        "pattern": "resemble + 名词；不说 resemble to",
        "en": "The new interface resembles the older version, but it is easier to navigate.",
        "zh": "新界面与旧版本相似，但更容易操作。",
        "note": "resemble 是及物动词，后面直接接对象，不加 to。"
      },
      "be like": {
        "mechanism": "用熟悉对象作参照，宽泛说明另一个对象在某方面像它。",
        "pattern": "be like + 名词 / 代词；What is ... like?",
        "en": "Working with the new editor is like having a second pair of hands.",
        "zh": "使用这个新编辑器就像多了一双手。",
        "note": "可作比喻或询问特征，范围宽，不限于外观。"
      },
      "be similar to": {
        "mechanism": "判定对象的某些性质相近，但不声称完全一致。",
        "pattern": "A + be similar to + B；similar in + 维度",
        "en": "The two contracts are similar in structure but differ in their termination clauses.",
        "zh": "这两份合同结构相似，但终止条款不同。",
        "note": "similar 后接 to；说明相似维度时用 similar in。"
      },
      "take after": {
        "mechanism": "指出一个人的外貌、性格或行为像其家庭成员。",
        "pattern": "take after + 家庭成员",
        "en": "Maya takes after her mother in both appearance and temperament.",
        "zh": "玛雅的外貌和性情都像她母亲。",
        "note": "主要用于人及其亲属，不用于一般物体或方案。"
      },
      "look like": {
        "mechanism": "根据可见外观判断对象像什么，也可表示某事看起来可能发生。",
        "pattern": "look like + 名词；look like + 从句",
        "en": "From a distance, the stone looks like a sleeping fox.",
        "zh": "从远处看，这块石头像一只睡着的狐狸。",
        "note": "强调视觉印象；look like rain 表示看起来要下雨。"
      },
      "smack of": {
        "mechanism": "某事显露出令人联想到某种性质的迹象，常带批评或怀疑意味。",
        "pattern": "smack of + 名词",
        "en": "The sudden change of rules smacks of favoritism.",
        "zh": "规则突然改变，带有偏袒的嫌疑。",
        "note": "常搭配 dishonesty、desperation 等负面名词，不是中性外观相似。"
      }
    }
  },
  "相异": {
    "definition": "比较对象时，发现它们在某个维度上不一致或朝不同方向发展。差异可以是程度不同，也可以是性质、结构或立场上的分歧。",
    "structure": "对象 A + 比较维度 + 对象 B → 找出不一致处 → 描述差异类型与程度",
    "focus": "differ from 指明与谁不同；vary 表示数值或情况变化；diverge 强调逐渐分开；contrast with 通过并置突出反差；be unlike 直接判定不像。",
    "context": "客观比较用 differ from；条件差异用 vary；趋势或观点分岔用 diverge；写作对照用 contrast with；直接判断不像用 be unlike。",
    "contrast": "differ from 是通用差异关系；vary 可表示变化；diverge 常暗示从共同点分开；contrast with 强调并置反差；unlike 后直接接名词，不用 to。",
    "examples": [
      {
        "en": "The two versions differ in how they store user preferences.",
        "zh": "两个版本在存储用户偏好的方式上不同。",
        "note": "differ in 指差异所在的维度。 "
      },
      {
        "en": "Their estimates diverged as the forecast period became longer.",
        "zh": "随着预测周期拉长，他们的估计逐渐出现分歧。",
        "note": "diverge 强调逐渐偏离，而非单纯不同。"
      }
    ],
    "forms": {
      "differ from": {
        "mechanism": "指出两个对象在特征、结果或做法上不相同。",
        "pattern": "A + differ from + B；differ in + 维度",
        "en": "The revised model differs from the original in its treatment of uncertainty.",
        "zh": "修订后的模型在处理不确定性的方式上不同于原模型。",
        "note": "from 引出比较对象，in 引出差异维度。"
      },
      "vary": {
        "mechanism": "表示同类对象之间存在变化，或某个量随条件改变。",
        "pattern": "vary (from A to B)；vary with + 条件",
        "en": "Response times vary with network traffic and server load.",
        "zh": "响应时间会随网络流量和服务器负载而变化。",
        "note": "强调范围或条件导致的变化；vary from...to... 可给出区间。"
      },
      "diverge": {
        "mechanism": "表示路径、观点、数据或趋势从共同点逐渐分开。",
        "pattern": "A and B diverge；diverge from + 路径 / 观点",
        "en": "The two research teams diverged on how the results should be interpreted.",
        "zh": "两个研究团队在如何解释结果的问题上产生了分歧。",
        "note": "可指物理分岔，也可指观点、趋势和数据逐渐偏离。"
      },
      "contrast with": {
        "mechanism": "把两个对象并置，使它们的不同特征更加明显。",
        "pattern": "A contrast(s) with B；in contrast to/with",
        "en": "The quiet rural campus contrasts with the crowded city center.",
        "zh": "安静的乡村校园与拥挤的市中心形成鲜明对比。",
        "note": "强调有意识的对照；也可用 contrast A with B。"
      },
      "be unlike": {
        "mechanism": "直接判定两个对象不像，突出性质或特征不相似。",
        "pattern": "A + be unlike + B",
        "en": "Unlike its predecessor, the device has no physical buttons.",
        "zh": "与前代产品不同，这台设备没有实体按键。",
        "note": "unlike 后直接接名词；句首 Unlike... 常用于对照。"
      }
    }
  },
  "相等": {
    "definition": "两个数量、价值、程度或地位在指定标准下相同。相等必须说明比较维度；某一维度相等不意味着对象整体相同。",
    "structure": "对象 A + 统一衡量标准 + 对象 B → 比较数值 / 价值 / 地位 → 判断是否相等",
    "focus": "equal 表示数值或地位相等；be equal to 是系表结构；match 表示对应或吻合；be equivalent to 强调功能或价值等效；tally with 表示记录吻合；square with 表示逻辑相符。",
    "context": "数学比较用 equal；数值相同用 be equal to；配对或数据相符用 match；功能可替代用 equivalent to；账目吻合用 tally with；解释与证据相容用 square with。",
    "contrast": "equal 可作动词或形容词；be equal to 常比较数值/地位；match 不一定要求所有属性相同；equivalent 强调标准下可替代；tally with 多用于记录和数字；square with 常表示逻辑或证据相容。",
    "examples": [
      {
        "en": "The two sides of the equation are equal for every value of x.",
        "zh": "对于 x 的每一个取值，等式两边都相等。",
        "note": "equal 在数学语境中表示数值相同。 "
      },
      {
        "en": "The witness's account does not square with the video evidence.",
        "zh": "证人的说法与视频证据不符。",
        "note": "square with 表示信息之间逻辑相符。"
      }
    ],
    "forms": {
      "equal": {
        "mechanism": "把两个数量、价值或地位判定为相等。",
        "pattern": "A equal(s) B；equal + 数量 / value",
        "en": "The annual costs of the two plans equal $1,200.",
        "zh": "两种方案的年度成本相等，都是 1,200 美元。",
        "note": "equal 作动词时直接接比较对象；作形容词时用 be equal to。"
      },
      "be equal to": {
        "mechanism": "说明对象在数值、价值、能力或地位上与另一对象相同。",
        "pattern": "A + be equal to + B",
        "en": "One mile is equal to approximately 1.609 kilometers.",
        "zh": "一英里约等于 1.609 公里。",
        "note": "to 是固定介词；不要写成 equal with。"
      },
      "match": {
        "mechanism": "表示两个对象相对应、相配，或数据与另一来源吻合。",
        "pattern": "A match(es) B；match A to/with B",
        "en": "The figures in the invoice match the accounting records.",
        "zh": "发票上的数字与会计记录一致。",
        "note": "强调对应或吻合；不一定表示对象所有属性完全相同。"
      },
      "be equivalent to": {
        "mechanism": "表示两个对象在某个功能、效果、价值或意义标准下可视为等效。",
        "pattern": "A + be equivalent to + B",
        "en": "For this task, one hour of manual review is equivalent to ten minutes of automated checking.",
        "zh": "对于这项任务，一小时人工审查的工作量相当于十分钟自动检查。",
        "note": "equivalent 强调标准下的等效，不必形式或数值完全相同。"
      },
      "tally with": {
        "mechanism": "表示一组数字、记录或信息与另一组相吻合。",
        "pattern": "A + tally with + B",
        "en": "The inventory count tallies with the warehouse records.",
        "zh": "库存盘点数量与仓库记录相符。",
        "note": "常用于数字、账目和记录；英式英语中更常见。"
      },
      "square with": {
        "mechanism": "表示某事实、解释或行为与另一信息在逻辑上相容。",
        "pattern": "A + square with + B",
        "en": "His explanation does not square with the timeline in the report.",
        "zh": "他的解释与报告中的时间线对不上。",
        "note": "常用于否定或质疑语境，强调逻辑一致性。"
      }
    }
  },
  "超过": {
    "definition": "一个对象在数量、程度、能力或表现上高于比较对象或跨过既定界限。超过可以是客观数值，也可以是竞争中的优势。",
    "structure": "比较对象 / 阈值 → 测量同一维度 → A 高于 B 或越过界限",
    "focus": "exceed 超出数值或限制；surpass 在程度或表现上胜过；outdo 做得比别人更好；outstrip 增长或发展领先；go beyond 越过范围或要求；top 超过记录或排名。",
    "context": "数值和限额用 exceed；成绩和预期用 surpass；竞争表现用 outdo；增长速度用 outstrip；超出职责/范围用 go beyond；榜单或记录用 top。",
    "contrast": "exceed 常接数字、限额和标准；surpass 常接 expectations、performance、record；outdo 常与竞争者比较；outstrip 常用于增长、需求和供给差距；go beyond 强调跨边界；top 常用于数字、榜单或纪录。",
    "examples": [
      {
        "en": "Demand for the service exceeded the team's available capacity.",
        "zh": "这项服务的需求超过了团队现有的承载能力。",
        "note": "exceed 把实际需求与容量上限比较。 "
      },
      {
        "en": "Revenue growth outstripped the increase in operating costs.",
        "zh": "收入增长速度超过了运营成本的增幅。",
        "note": "outstrip 突出两种变化速度之间的领先。"
      }
    ],
    "forms": {
      "exceed": {
        "mechanism": "数值、程度或行为超出某个标准、限额或预期范围。",
        "pattern": "exceed + limit / budget / expectation / number",
        "en": "The project exceeded its original budget by twelve percent.",
        "zh": "项目支出超出了原预算的百分之十二。",
        "note": "常接可量化的限制、预算、预期或标准；后面直接接宾语。"
      },
      "surpass": {
        "mechanism": "在质量、成绩、程度或成就上超过既有水平或比较对象。",
        "pattern": "surpass + expectations / record / performance",
        "en": "The latest results surpassed even the most optimistic forecasts.",
        "zh": "最新结果甚至超过了最乐观的预测。",
        "note": "常用于表现、成就和预期上的胜出。"
      },
      "outdo": {
        "mechanism": "在行动、努力或表现上做得比另一人更好。",
        "pattern": "outdo + 人 / 对手 / 自己",
        "en": "Each team tried to outdo the other in the final round.",
        "zh": "最后一轮中，每支队伍都试图胜过对方。",
        "note": "常带竞争意味；outdo oneself 表示超越自己。"
      },
      "outstrip": {
        "mechanism": "在增长、速度、规模或能力上明显领先另一对象。",
        "pattern": "outstrip + growth / demand / supply / competitor",
        "en": "Demand for electric vehicles is outstripping the growth of charging infrastructure.",
        "zh": "电动汽车需求的增长速度超过了充电基础设施的扩张速度。",
        "note": "常用于宏观趋势和两种变化之间的速度差。"
      },
      "go beyond": {
        "mechanism": "越过原有范围、职责、要求或可接受界限。",
        "pattern": "go beyond + scope / requirement / limit",
        "en": "The discussion went beyond technical details and addressed the social impact.",
        "zh": "讨论不再局限于技术细节，还涉及社会影响。",
        "note": "强调跨越范围或边界，不一定表示数量更大。"
      },
      "top": {
        "mechanism": "超过一个数字、排名或既有纪录，也可表示登上榜首。",
        "pattern": "top + number / list / record",
        "en": "The film topped the domestic box office for three consecutive weeks.",
        "zh": "这部电影连续三周位居国内票房榜首。",
        "note": "常用于销量、票房、榜单和纪录；注意 top 也有“居首”义。"
      }
    }
  },
  "不及": {
    "definition": "一个对象在数量、程度、能力或表现上低于比较对象，或没有达到预设标准。可以描述客观差距，也可以评价目标未实现。",
    "structure": "比较对象 / 目标标准 → 测量同一维度 → A 低于 B 或未达到目标",
    "focus": "fall short of 未达到标准；lag behind 进度或发展落后；trail behind 比赛中落后；be less than 直接比较数量；come short of 未达到要求或期望。",
    "context": "目标或预期未达用 fall short of；项目进度和发展落后用 lag behind；竞赛排名用 trail behind；数学数量比较用 be less than；正式说明未达标准可用 come short of。",
    "contrast": "fall short of 聚焦目标差距；lag behind 暗示进度或发展滞后；trail behind 常用于竞争排名；be less than 是中性数量比较；come short of 与 fall short of 接近，但较少用于日常口语。",
    "examples": [
      {
        "en": "The prototype fell short of the reliability target during stress testing.",
        "zh": "原型在压力测试中未达到可靠性目标。",
        "note": "fall short of 明确有一个未达到的目标标准。 "
      },
      {
        "en": "Our deployment schedule is lagging behind the revised plan.",
        "zh": "我们的部署进度落后于修订后的计划。",
        "note": "lag behind 描述进度相对滞后。"
      }
    ],
    "forms": {
      "fall short of": {
        "mechanism": "结果或表现没有达到既定目标、标准或期望。",
        "pattern": "fall short of + target / standard / expectation",
        "en": "The prototype fell short of the reliability target during stress testing.",
        "zh": "原型在压力测试中未达到可靠性目标。",
        "note": "后接目标或标准；重点是未达标，不只是比别人少。"
      },
      "lag behind": {
        "mechanism": "在进度、发展、知识或表现上落后于参照对象。",
        "pattern": "lag behind + person / schedule / trend",
        "en": "Our deployment schedule is lagging behind the revised plan.",
        "zh": "我们的部署进度落后于修订后的计划。",
        "note": "常用于进度、技术、经济和学习发展；暗示滞后状态。"
      },
      "trail behind": {
        "mechanism": "在比赛、排名或竞争中处于对手之后。",
        "pattern": "trail behind + competitor / leader",
        "en": "At halftime, the visitors were trailing by two goals.",
        "zh": "半场结束时，客队落后两球。",
        "note": "常用于竞赛或排名；trail 可直接接差距，也可接对手。"
      },
      "be less than": {
        "mechanism": "直接说明数量、程度或价值低于另一个数值或对象。",
        "pattern": "A + be less than + B",
        "en": "The measured error was less than one millimeter.",
        "zh": "测得的误差小于一毫米。",
        "note": "中性、可量化；less than 后可接数字、名词或数量短语。"
      },
      "come short of": {
        "mechanism": "未能达到某个要求、目标或预期，语气较正式。",
        "pattern": "come short of + goal / requirement / expectation",
        "en": "The proposal came short of the standards required for certification.",
        "zh": "这份提案未达到认证所要求的标准。",
        "note": "含义接近 fall short of；现代英语中 fall short of 更常见。"
      }
    }
  },
  "适合": {
    "definition": "某对象与某人、目的、环境或条件之间具有良好匹配关系。适合可以来自尺寸吻合、功能匹配、资格相称或场合得体，必须明确匹配的依据。",
    "structure": "对象 / 人 + 需求 / 目的 / 条件 → 比较属性与要求 → 判断匹配程度",
    "focus": "fit 强调尺寸、形状或条件吻合；suit 强调对人、用途或场合合宜；befit 表示与身份或情境相称；become sb 表示外观衬托某人；be suitable for 表示符合某用途或人群要求。",
    "context": "衣服尺寸、空间和部件用 fit；安排、口味和场合用 suit；身份礼仪相称用 befit；服饰衬托某人用 become；用途和适用人群用 be suitable for。",
    "contrast": "fit 回答能否装得下或匹配条件；suit 回答是否合需要或偏好；befit 带身份/礼仪上的相称判断；become sb 在此义是“穿在某人身上好看”；suitable for 常说明用途、对象或条件。",
    "examples": [
      {
        "en": "These shoes fit me, but the style does not suit the occasion.",
        "zh": "这双鞋尺码合我脚，但款式不适合这个场合。",
        "note": "fit 讲尺寸吻合，suit 讲场合是否合宜。 "
      },
      {
        "en": "A brief, factual response would be more suitable for this formal inquiry.",
        "zh": "对于这项正式询问，简短而客观的答复会更合适。",
        "note": "suitable for 说明方案符合特定用途。"
      }
    ],
    "forms": {
      "fit": {
        "mechanism": "表示尺寸、形状、空间或条件能够吻合，强调客观匹配。",
        "pattern": "fit + 人 / 物；fit into + 空间 / 体系",
        "en": "The replacement part does not fit the older machine.",
        "zh": "这个替换零件不适配旧机器。",
        "note": "常涉及尺寸、形状、空间或资格；fit sb 也可表示衣物合身。"
      },
      "suit": {
        "mechanism": "表示某事物适合某人的需要、偏好、条件或特定场合。",
        "pattern": "suit + 人 / 目的 / 场合",
        "en": "The flexible schedule suits employees who work across time zones.",
        "zh": "这种灵活的时间安排适合跨时区工作的员工。",
        "note": "强调适配需求或情境，不是物理尺寸是否放得下。"
      },
      "befit": {
        "mechanism": "表示某行为、身份或品质与某人的地位、角色或情境相称。",
        "pattern": "befit + 人 / 身份；be fitting for",
        "en": "The chairperson responded with the calmness that befitted the role.",
        "zh": "主席以符合其身份的沉着态度作出了回应。",
        "note": "正式用语，常用于行为、尊严、地位和场合是否相称。"
      },
      "become (sb)": {
        "mechanism": "表示衣服、颜色或外观衬托某人，使其显得好看或得体。",
        "pattern": "颜色 / 衣物 + become + 人",
        "en": "That deep blue jacket becomes you.",
        "zh": "那件深蓝色夹克很衬你。",
        "note": "此义较传统或文学化；这里不是 become = 变成。"
      },
      "be suitable for": {
        "mechanism": "表示某物符合特定用途、人群或条件的要求。",
        "pattern": "be suitable for + 人 / 用途 / doing",
        "en": "This dataset is suitable for testing models with limited context windows.",
        "zh": "这份数据集适合用于测试上下文窗口有限的模型。",
        "note": "for 后可接名词或动名词，说明适用对象或用途。"
      }
    }
  }
});
