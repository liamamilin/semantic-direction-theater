// Batch 10: Comparison and measurement (11 directions).
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "相似": {
    "definition": "两个对象在某些特征、结构或表现上具有共同点，但不必完全相同。",
    "structure": "对象 A ↔ 对象 B → 比较特征 → 发现共同点或近似关系",
    "focus": "区分客观相似、外观像、行为像、家族式相像，以及带有某种相似意味。",
    "context": "resemble 直接表示相像；be like 较宽泛；be similar to 强调相似性；take after 指像家人；look like 偏外观；smack of 带有某种迹象或味道。",
    "contrast": "resemble 直接表示相像；be like 较宽泛；be similar to 强调相似性；take after 指像家人；look like 偏外观；smack of 带有某种迹象或味道。",
    "examples": [
      {
        "en": "The two systems resemble each other in structure.",
        "zh": "这两个系统在结构上很相似。",
        "note": "resemble 直接建立相似关系。"
      },
      {
        "en": "The child takes after her mother.",
        "zh": "这个孩子长得像她母亲。",
        "note": "take after 常指外貌或性格遗传相似。"
      }
    ],
    "forms": {
      "resemble": {
        "mechanism": "直接把两个对象放在相似关系中；动词后直接接名词，不用 like 或 to。",
        "pattern": "resemble + 对象 / 数值",
        "en": "The two systems resemble each other in structure.",
        "zh": "这两个系统在结构上很相似。",
        "note": "直接把两个对象放在相似关系中；动词后直接接名词，不用 like 或 to。"
      },
      "be like": {
        "mechanism": "宽泛地说某人或某物像什么，也可比较性格、行为和体验。",
        "pattern": "be like + 比较对象 / 数值 / 范围",
        "en": "The two systems resemble each other in structure.",
        "zh": "这两个系统在结构上很相似。",
        "note": "宽泛地说某人或某物像什么，也可比较性格、行为和体验。"
      },
      "be similar to": {
        "mechanism": "明确指出与某对象相似，通常暗示仍存在差异。",
        "pattern": "be similar to + 比较对象 / 数值 / 范围",
        "en": "The two systems resemble each other in structure.",
        "zh": "这两个系统在结构上很相似。",
        "note": "明确指出与某对象相似，通常暗示仍存在差异。"
      },
      "take after": {
        "mechanism": "常指外貌、性格或特征像家庭成员，带有遗传或家族相似意味。",
        "pattern": "take after + 比较对象 / 数值 / 范围",
        "en": "The two systems resemble each other in structure.",
        "zh": "这两个系统在结构上很相似。",
        "note": "常指外貌、性格或特征像家庭成员，带有遗传或家族相似意味。"
      },
      "look like": {
        "mechanism": "主要描述外观相像，也可表示看起来像某种情况。",
        "pattern": "look like + 比较对象 / 数值 / 范围",
        "en": "The two systems resemble each other in structure.",
        "zh": "这两个系统在结构上很相似。",
        "note": "主要描述外观相像，也可表示看起来像某种情况。"
      },
      "smack of": {
        "mechanism": "带有某种令人不快或可疑的意味，常用于评价性判断。",
        "pattern": "smack of + 比较对象 / 数值 / 范围",
        "en": "The two systems resemble each other in structure.",
        "zh": "这两个系统在结构上很相似。",
        "note": "带有某种令人不快或可疑的意味，常用于评价性判断。"
      }
    }
  },
  "相异": {
    "definition": "两个对象在特征、行为、结果或性质上不相同。差异可以是一般区别、变化幅度、方向分歧，或通过对照凸显。",
    "structure": "对象 A ↔ 对象 B → 比较维度 → 识别差别 / 偏离",
    "focus": "区分一般不同、程度或形式变化、方向分歧、对照差异，以及明确不相像。",
    "context": "differ from 是一般不同；vary 表示存在变化；diverge 强调逐渐偏离；contrast with 通过对照凸显；be unlike 表示不像。",
    "contrast": "differ from 是一般不同；vary 表示存在变化；diverge 强调逐渐偏离；contrast with 通过对照凸显；be unlike 表示不像。",
    "examples": [
      {
        "en": "The two versions differ from each other in several ways.",
        "zh": "两个版本在几个方面有所不同。",
        "note": "differ from 直接表示差异。"
      },
      {
        "en": "Their views diverged over time.",
        "zh": "随着时间推移，他们的观点逐渐出现分歧。",
        "note": "diverge 突出方向逐渐分开。"
      }
    ],
    "forms": {
      "differ from": {
        "mechanism": "指出与某对象不同，后接比较对象。",
        "pattern": "differ from + 对象 / 数值",
        "en": "The two versions differ from each other in several ways.",
        "zh": "两个版本在几个方面有所不同。",
        "note": "指出与某对象不同，后接比较对象。"
      },
      "vary": {
        "mechanism": "表示同一类事物之间存在差异，或某属性随条件变化。",
        "pattern": "vary + 对象 / 数值",
        "en": "The two versions differ from each other in several ways.",
        "zh": "两个版本在几个方面有所不同。",
        "note": "表示同一类事物之间存在差异，或某属性随条件变化。"
      },
      "diverge": {
        "mechanism": "强调方向、观点或路径逐渐分开。",
        "pattern": "diverge + 对象 / 数值",
        "en": "The two versions differ from each other in several ways.",
        "zh": "两个版本在几个方面有所不同。",
        "note": "强调方向、观点或路径逐渐分开。"
      },
      "contrast with": {
        "mechanism": "把两个对象并置对照，突出差异。",
        "pattern": "contrast with + 比较对象 / 数值 / 范围",
        "en": "The two versions differ from each other in several ways.",
        "zh": "两个版本在几个方面有所不同。",
        "note": "把两个对象并置对照，突出差异。"
      },
      "be unlike": {
        "mechanism": "直接表示不像某对象，语义较宽泛。",
        "pattern": "be unlike + 比较对象 / 数值 / 范围",
        "en": "The two versions differ from each other in several ways.",
        "zh": "两个版本在几个方面有所不同。",
        "note": "直接表示不像某对象，语义较宽泛。"
      }
    }
  },
  "相等": {
    "definition": "两个数量、价值、地位或效果在指定维度上相同或对应。相等不一定意味着对象本身相同。",
    "structure": "对象 A ↔ 对象 B → 选定维度 → 数值 / 价值 / 效果相同",
    "focus": "区分数值相等、达到匹配、功能等价、结果一致，以及与事实或标准吻合。",
    "context": "equal 表示相等；be equal to 是明确等于；match 表示匹配；be equivalent to 强调功能或价值等价；tally with 表示吻合；square with 表示与事实或逻辑一致。",
    "contrast": "equal 表示相等；be equal to 是明确等于；match 表示匹配；be equivalent to 强调功能或价值等价；tally with 表示吻合；square with 表示与事实或逻辑一致。",
    "examples": [
      {
        "en": "Two plus two equals four.",
        "zh": "二加二等于四。",
        "note": "equal 表示数值相等。"
      },
      {
        "en": "The figures do not tally with the report.",
        "zh": "这些数字与报告对不上。",
        "note": "tally with 强调数据或说法吻合。"
      }
    ],
    "forms": {
      "equal": {
        "mechanism": "表示数值、程度或地位相等，也可作动词。",
        "pattern": "equal + 对象 / 数值",
        "en": "Two plus two equals four.",
        "zh": "二加二等于四。",
        "note": "表示数值、程度或地位相等，也可作动词。"
      },
      "be equal to": {
        "mechanism": "明确说明与某数值或标准相等。",
        "pattern": "be equal to + 比较对象 / 数值 / 范围",
        "en": "Two plus two equals four.",
        "zh": "二加二等于四。",
        "note": "明确说明与某数值或标准相等。"
      },
      "match": {
        "mechanism": "强调对应、匹配或达到同一水平，不一定是数学相等。",
        "pattern": "match + 比较对象 / 数值 / 范围",
        "en": "Two plus two equals four.",
        "zh": "二加二等于四。",
        "note": "强调对应、匹配或达到同一水平，不一定是数学相等。"
      },
      "be equivalent to": {
        "mechanism": "表示功能、价值或效果等价，不要求形式相同。",
        "pattern": "be equivalent to + 比较对象 / 数值 / 范围",
        "en": "Two plus two equals four.",
        "zh": "二加二等于四。",
        "note": "表示功能、价值或效果等价，不要求形式相同。"
      },
      "tally with": {
        "mechanism": "表示数据、事实或说法相吻合。",
        "pattern": "tally with + 比较对象 / 数值 / 范围",
        "en": "Two plus two equals four.",
        "zh": "二加二等于四。",
        "note": "表示数据、事实或说法相吻合。"
      },
      "square with": {
        "mechanism": "表示与事实、逻辑或既有说法一致。",
        "pattern": "square with + 比较对象 / 数值 / 范围",
        "en": "Two plus two equals four.",
        "zh": "二加二等于四。",
        "note": "表示与事实、逻辑或既有说法一致。"
      }
    }
  },
  "超过": {
    "definition": "某对象在数量、程度、质量或表现上高于比较基准。可强调越过阈值、胜过对手或达到更高水平。",
    "structure": "比较对象 → 共同尺度 → 主体数值 / 表现高于基准",
    "focus": "区分数值超出、表现胜过、竞争中压倒、增长幅度超过、越过界限，以及口语中的胜过。",
    "context": "exceed 超出数值或限额；surpass 胜过标准或成绩；outdo 在表现上做得更好；outstrip 增长或发展速度超过；go beyond 越过范围；top 超过纪录或最好成绩。",
    "contrast": "exceed 超出数值或限额；surpass 胜过标准或成绩；outdo 在表现上做得更好；outstrip 增长或发展速度超过；go beyond 越过范围；top 超过纪录或最好成绩。",
    "examples": [
      {
        "en": "Demand exceeded supply.",
        "zh": "需求超过了供给。",
        "note": "exceed 常用于数量和限制。"
      },
      {
        "en": "Her latest result surpassed the previous record.",
        "zh": "她最新的成绩超过了此前纪录。",
        "note": "surpass 突出超越既有水平。"
      }
    ],
    "forms": {
      "exceed": {
        "mechanism": "超出数量、限制、能力或预期范围。",
        "pattern": "exceed + 对象 / 数值",
        "en": "Demand exceeded supply.",
        "zh": "需求超过了供给。",
        "note": "超出数量、限制、能力或预期范围。"
      },
      "surpass": {
        "mechanism": "超过既有标准、成绩或其他对象的水平。",
        "pattern": "surpass + 对象 / 数值",
        "en": "Demand exceeded supply.",
        "zh": "需求超过了供给。",
        "note": "超过既有标准、成绩或其他对象的水平。"
      },
      "outdo": {
        "mechanism": "在表现、成就或行动上做得比别人更好。",
        "pattern": "outdo + 对象 / 数值",
        "en": "Demand exceeded supply.",
        "zh": "需求超过了供给。",
        "note": "在表现、成就或行动上做得比别人更好。"
      },
      "outstrip": {
        "mechanism": "在速度、增长或发展程度上甩开比较对象。",
        "pattern": "outstrip + 对象 / 数值",
        "en": "Demand exceeded supply.",
        "zh": "需求超过了供给。",
        "note": "在速度、增长或发展程度上甩开比较对象。"
      },
      "go beyond": {
        "mechanism": "越过既定界限、范围或通常水平。",
        "pattern": "go beyond + 比较对象 / 数值 / 范围",
        "en": "Demand exceeded supply.",
        "zh": "需求超过了供给。",
        "note": "越过既定界限、范围或通常水平。"
      },
      "top": {
        "mechanism": "超过纪录、排名或某个已知最高水平。",
        "pattern": "top + 比较对象 / 数值 / 范围",
        "en": "Demand exceeded supply.",
        "zh": "需求超过了供给。",
        "note": "超过纪录、排名或某个已知最高水平。"
      }
    }
  },
  "不及": {
    "definition": "某对象在数量、速度、质量或表现上低于比较基准，或未达到预期标准。",
    "structure": "比较对象 → 共同尺度 → 主体低于基准 / 未达标准",
    "focus": "区分未达预期、发展落后、排名落后、数量更少，以及努力后仍未达到要求。",
    "context": "fall short of 未达到标准；lag behind 进度或发展落后；trail behind 排名或竞赛落后；be less than 数量更少；come short of 未能达到。",
    "contrast": "fall short of 未达到标准；lag behind 进度或发展落后；trail behind 排名或竞赛落后；be less than 数量更少；come short of 未能达到。",
    "examples": [
      {
        "en": "The results fell short of expectations.",
        "zh": "结果未达到预期。",
        "note": "fall short of 突出未达目标。"
      },
      {
        "en": "The region lags behind in digital infrastructure.",
        "zh": "该地区的数字基础设施发展滞后。",
        "note": "lag behind 强调进度或发展落后。"
      }
    ],
    "forms": {
      "fall short of": {
        "mechanism": "没有达到目标、标准或预期。",
        "pattern": "fall short of + 比较对象 / 数值 / 范围",
        "en": "The results fell short of expectations.",
        "zh": "结果未达到预期。",
        "note": "没有达到目标、标准或预期。"
      },
      "lag behind": {
        "mechanism": "在进度、发展或能力上落后于他人或基准。",
        "pattern": "lag behind + 比较对象 / 数值 / 范围",
        "en": "The results fell short of expectations.",
        "zh": "结果未达到预期。",
        "note": "在进度、发展或能力上落后于他人或基准。"
      },
      "trail behind": {
        "mechanism": "在比赛、排名或竞争中落在后面。",
        "pattern": "trail behind + 比较对象 / 数值 / 范围",
        "en": "The results fell short of expectations.",
        "zh": "结果未达到预期。",
        "note": "在比赛、排名或竞争中落在后面。"
      },
      "be less than": {
        "mechanism": "直接说明数值或程度低于某个比较值。",
        "pattern": "be less than + 比较对象 / 数值 / 范围",
        "en": "The results fell short of expectations.",
        "zh": "结果未达到预期。",
        "note": "直接说明数值或程度低于某个比较值。"
      },
      "come short of": {
        "mechanism": "未能达到某个目标或要求，语气略正式。",
        "pattern": "come short of + 比较对象 / 数值 / 范围",
        "en": "The results fell short of expectations.",
        "zh": "结果未达到预期。",
        "note": "未能达到某个目标或要求，语气略正式。"
      }
    }
  },
  "适合": {
    "definition": "某对象与人、用途、环境、标准或场合相匹配。适合可以是尺寸合身、用途合宜、身份得体或正式意义上的适任。",
    "structure": "对象 → 需求 / 场景 / 标准 → 匹配程度 → 适用或合宜",
    "focus": "区分尺寸合身、用途适用、行为得体、某物适合某人，以及正式资格上的适任。",
    "context": "fit 强调尺寸或条件吻合；suit 强调对人或场景合宜；befit 强调身份或地位相称；become 表示穿着或行为得体；be suitable for 表示适用于某目的。",
    "contrast": "fit 强调尺寸或条件吻合；suit 强调对人或场景合宜；befit 强调身份或地位相称；become 表示穿着或行为得体；be suitable for 表示适用于某目的。",
    "examples": [
      {
        "en": "This role suits someone with strong analytical skills.",
        "zh": "这个职位适合分析能力强的人。",
        "note": "suit 强调人与职位的匹配。"
      },
      {
        "en": "The jacket fits him perfectly.",
        "zh": "这件夹克非常合身。",
        "note": "fit 常指尺寸或形状合适。"
      }
    ],
    "forms": {
      "fit": {
        "mechanism": "尺寸、形状或条件恰好吻合，也可表示适合进入某位置。",
        "pattern": "fit + 比较对象 / 数值 / 范围",
        "en": "This role suits someone with strong analytical skills.",
        "zh": "这个职位适合分析能力强的人。",
        "note": "尺寸、形状或条件恰好吻合，也可表示适合进入某位置。"
      },
      "suit": {
        "mechanism": "对某个人、用途或场景合宜，强调匹配关系。",
        "pattern": "suit + 比较对象 / 数值 / 范围",
        "en": "This role suits someone with strong analytical skills.",
        "zh": "这个职位适合分析能力强的人。",
        "note": "对某个人、用途或场景合宜，强调匹配关系。"
      },
      "befit": {
        "mechanism": "与身份、地位或场合相称，语体正式。",
        "pattern": "befit + 比较对象 / 数值 / 范围",
        "en": "This role suits someone with strong analytical skills.",
        "zh": "这个职位适合分析能力强的人。",
        "note": "与身份、地位或场合相称，语体正式。"
      },
      "become (sb)": {
        "mechanism": "某种服饰或行为穿在某人身上显得好看、得体。",
        "pattern": "become (sb) + 比较对象 / 数值 / 范围",
        "en": "This role suits someone with strong analytical skills.",
        "zh": "这个职位适合分析能力强的人。",
        "note": "某种服饰或行为穿在某人身上显得好看、得体。"
      },
      "be suitable for": {
        "mechanism": "明确说明某物适用于某人、用途或场景。",
        "pattern": "be suitable for + 比较对象 / 数值 / 范围",
        "en": "This role suits someone with strong analytical skills.",
        "zh": "这个职位适合分析能力强的人。",
        "note": "明确说明某物适用于某人、用途或场景。"
      }
    }
  },
  "价值": {
    "definition": "某物在交易、评价或用途上的价值，可以是市场价格、主观价值、标价或实际成交价。",
    "structure": "对象 → 估值标准 / 市场交换 → 价值或价格",
    "focus": "区分购买成本、内在价值、成交价、标示价格、实际卖得的金额，以及市场上通常的售价。",
    "context": "cost 表示花费；be worth 表示价值；sell for 表示以某价格售出；be priced at 表示标价；fetch 表示实际卖得；go for 表示通常售价或市场价格。",
    "contrast": "cost 表示花费；be worth 表示价值；sell for 表示以某价格售出；be priced at 表示标价；fetch 表示实际卖得；go for 表示通常售价或市场价格。",
    "examples": [
      {
        "en": "The repair will cost about $200.",
        "zh": "维修大约要花 200 美元。",
        "note": "cost 从支出角度描述价格。"
      },
      {
        "en": "The painting is worth much more than its original price.",
        "zh": "这幅画的价值远高于原价。",
        "note": "be worth 表示价值判断，不等于实际售价。"
      }
    ],
    "forms": {
      "cost": {
        "mechanism": "从购买者支出角度表示价格或代价。",
        "pattern": "cost + 对象 / 数值",
        "en": "The repair will cost about $200.",
        "zh": "维修大约要花 200 美元。",
        "note": "从购买者支出角度表示价格或代价。"
      },
      "be worth": {
        "mechanism": "说明对象具有多少价值，或某事值得付出多少。",
        "pattern": "be worth + 比较对象 / 数值 / 范围",
        "en": "The repair will cost about $200.",
        "zh": "维修大约要花 200 美元。",
        "note": "说明对象具有多少价值，或某事值得付出多少。"
      },
      "sell for": {
        "mechanism": "说明商品实际以什么价格售出。",
        "pattern": "sell for + 比较对象 / 数值 / 范围",
        "en": "The repair will cost about $200.",
        "zh": "维修大约要花 200 美元。",
        "note": "说明商品实际以什么价格售出。"
      },
      "be priced at": {
        "mechanism": "说明卖方或市场给出的标价。",
        "pattern": "be priced at + 比较对象 / 数值 / 范围",
        "en": "The repair will cost about $200.",
        "zh": "维修大约要花 200 美元。",
        "note": "说明卖方或市场给出的标价。"
      },
      "fetch": {
        "mechanism": "强调商品在市场上实际卖得的价格。",
        "pattern": "fetch + 比较对象 / 数值 / 范围",
        "en": "The repair will cost about $200.",
        "zh": "维修大约要花 200 美元。",
        "note": "强调商品在市场上实际卖得的价格。"
      },
      "go for": {
        "mechanism": "口语化表示通常售价、市场行情或成交价。",
        "pattern": "go for + 比较对象 / 数值 / 范围",
        "en": "The repair will cost about $200.",
        "zh": "维修大约要花 200 美元。",
        "note": "口语化表示通常售价、市场行情或成交价。"
      }
    }
  },
  "重量": {
    "definition": "物体受到重力作用的重量或测得的质量数值。英语表达常通过动词直接报告测量值，也可用固定短语报告称重结果。",
    "structure": "物体 → 称量 / 测量 → 得到重量数值",
    "focus": "区分直接称重、用磅秤读数、报告最终称重结果，以及名词式重量描述。",
    "context": "weigh 是直接称重；tip the scales at 常用于报告体重或重量；weigh in at 常用于称重结果；have a weight of 是较正式的名词结构。",
    "contrast": "weigh 是直接称重；tip the scales at 常用于报告体重或重量；weigh in at 常用于称重结果；have a weight of 是较正式的名词结构。",
    "examples": [
      {
        "en": "The package weighs three kilograms.",
        "zh": "这个包裹重三公斤。",
        "note": "weigh 直接报告重量。"
      },
      {
        "en": "The athlete weighed in at 72 kilos.",
        "zh": "这名运动员称重为 72 公斤。",
        "note": "weigh in at 常用于正式称重场景。"
      }
    ],
    "forms": {
      "weigh": {
        "mechanism": "直接测量或报告物体重量。",
        "pattern": "weigh + 对象 / 数值",
        "en": "The package weighs three kilograms.",
        "zh": "这个包裹重三公斤。",
        "note": "直接测量或报告物体重量。"
      },
      "tip the scales at": {
        "mechanism": "常用于报告某人或某物的称重数值。",
        "pattern": "tip the scales at + 比较对象 / 数值 / 范围",
        "en": "The package weighs three kilograms.",
        "zh": "这个包裹重三公斤。",
        "note": "常用于报告某人或某物的称重数值。"
      },
      "weigh in at": {
        "mechanism": "在称重或测量场景中报告最终重量。",
        "pattern": "weigh in at + 比较对象 / 数值 / 范围",
        "en": "The package weighs three kilograms.",
        "zh": "这个包裹重三公斤。",
        "note": "在称重或测量场景中报告最终重量。"
      },
      "have a weight of": {
        "mechanism": "用名词结构正式说明重量数值。",
        "pattern": "have a weight of + 比较对象 / 数值 / 范围",
        "en": "The package weighs three kilograms.",
        "zh": "这个包裹重三公斤。",
        "note": "用名词结构正式说明重量数值。"
      }
    }
  },
  "尺度": {
    "definition": "对象在空间、时间、范围或程度上延伸的大小。重点是测量覆盖范围，而不一定是单一数量。",
    "structure": "对象 → 选定维度 → 测量起点与终点 / 覆盖范围 → 尺度",
    "focus": "区分测量某个维度、跨越某段距离或时间、延伸至某范围、持续扩展，以及最终达到某个规模。",
    "context": "measure 测量尺寸或程度；span 覆盖一段范围；stretch 强调延伸；extend 强调延展范围；run to 表示总量或长度达到某数值。",
    "contrast": "measure 测量尺寸或程度；span 覆盖一段范围；stretch 强调延伸；extend 强调延展范围；run to 表示总量或长度达到某数值。",
    "examples": [
      {
        "en": "The bridge measures 800 meters in length.",
        "zh": "这座桥长 800 米。",
        "note": "measure 报告测量维度。"
      },
      {
        "en": "The forest stretches for miles.",
        "zh": "这片森林绵延数英里。",
        "note": "stretch 突出连续延伸。"
      }
    ],
    "forms": {
      "measure": {
        "mechanism": "测量或报告长度、宽度、高度、规模等数值。",
        "pattern": "measure + 对象 / 数值",
        "en": "The bridge measures 800 meters in length.",
        "zh": "这座桥长 800 米。",
        "note": "测量或报告长度、宽度、高度、规模等数值。"
      },
      "span": {
        "mechanism": "覆盖从起点到终点的一段范围、时间或区域。",
        "pattern": "span + 比较对象 / 数值 / 范围",
        "en": "The bridge measures 800 meters in length.",
        "zh": "这座桥长 800 米。",
        "note": "覆盖从起点到终点的一段范围、时间或区域。"
      },
      "stretch": {
        "mechanism": "强调连续延伸，常用于空间、时间和范围。",
        "pattern": "stretch + 比较对象 / 数值 / 范围",
        "en": "The bridge measures 800 meters in length.",
        "zh": "这座桥长 800 米。",
        "note": "强调连续延伸，常用于空间、时间和范围。"
      },
      "extend": {
        "mechanism": "强调范围、长度或影响向外延展。",
        "pattern": "extend + 比较对象 / 数值 / 范围",
        "en": "The bridge measures 800 meters in length.",
        "zh": "这座桥长 800 米。",
        "note": "强调范围、长度或影响向外延展。"
      },
      "run to": {
        "mechanism": "表示长度、总量或规模达到某个数值。",
        "pattern": "run to + 比较对象 / 数值 / 范围",
        "en": "The bridge measures 800 meters in length.",
        "zh": "这座桥长 800 米。",
        "note": "表示长度、总量或规模达到某个数值。"
      }
    }
  },
  "数量": {
    "definition": "一组对象的数目或总量，可以是精确计数、合计值或由多个部分累加得到的结果。",
    "structure": "多个对象 / 数值 → 计数或汇总 → 数量 / 总数",
    "focus": "区分可数对象的个数、整体总量、逐项相加的结果，以及最终合计数。",
    "context": "number 常用于可数对象数量；total 是总数或总量；add up to 强调累加结果；come to 表示合计达到某数值。",
    "contrast": "number 常用于可数对象数量；total 是总数或总量；add up to 强调累加结果；come to 表示合计达到某数值。",
    "examples": [
      {
        "en": "The number of applications increased this year.",
        "zh": "今年申请数量增加了。",
        "note": "number 常搭配可数名词。"
      },
      {
        "en": "The costs add up to $1,500.",
        "zh": "费用合计为 1,500 美元。",
        "note": "add up to 强调各项累加后的总额。"
      }
    ],
    "forms": {
      "number": {
        "mechanism": "强调可数对象的个数。",
        "pattern": "number + 对象 / 数值",
        "en": "The number of applications increased this year.",
        "zh": "今年申请数量增加了。",
        "note": "强调可数对象的个数。"
      },
      "total": {
        "mechanism": "强调合计后的整体数值或总量。",
        "pattern": "total + 对象 / 数值",
        "en": "The number of applications increased this year.",
        "zh": "今年申请数量增加了。",
        "note": "强调合计后的整体数值或总量。"
      },
      "add up to": {
        "mechanism": "把多个项目相加后得到某个总数或结果。",
        "pattern": "add up to + 比较对象 / 数值 / 范围",
        "en": "The number of applications increased this year.",
        "zh": "今年申请数量增加了。",
        "note": "把多个项目相加后得到某个总数或结果。"
      },
      "come to": {
        "mechanism": "表示最终合计达到某个金额或数量。",
        "pattern": "come to + 比较对象 / 数值 / 范围",
        "en": "The number of applications increased this year.",
        "zh": "今年申请数量增加了。",
        "note": "表示最终合计达到某个金额或数量。"
      }
    }
  },
  "耗时": {
    "definition": "某项活动从开始到结束占用的时间长度。表达可以强调所需时间、持续时长、连续进行多久，或占用某人的时间资源。",
    "structure": "活动开始 → 时间流逝 → 活动结束 / 持续状态 → 时间长度",
    "focus": "区分完成任务所需时间、事件持续多久、活动连续进行时长，以及某事占用时间资源。",
    "context": "take 表示完成所需时间；last 表示持续时长；run for 表示连续运行；go on for 表示持续一段时间；take up 表示占用时间或空间。",
    "contrast": "take 表示完成所需时间；last 表示持续时长；run for 表示连续运行；go on for 表示持续一段时间；take up 表示占用时间或空间。",
    "examples": [
      {
        "en": "The task takes about two hours.",
        "zh": "这项任务大约需要两小时。",
        "note": "take 表示完成任务所需时间。"
      },
      {
        "en": "The meeting lasted three hours.",
        "zh": "会议持续了三个小时。",
        "note": "last 描述事件持续时长。"
      }
    ],
    "forms": {
      "take (time)": {
        "mechanism": "说明完成一项任务或活动需要多少时间。",
        "pattern": "take (time) + 比较对象 / 数值 / 范围",
        "en": "The task takes about two hours.",
        "zh": "这项任务大约需要两小时。",
        "note": "说明完成一项任务或活动需要多少时间。"
      },
      "last": {
        "mechanism": "说明事件或状态从开始到结束持续多久。",
        "pattern": "last + 对象 / 数值",
        "en": "The task takes about two hours.",
        "zh": "这项任务大约需要两小时。",
        "note": "说明事件或状态从开始到结束持续多久。"
      },
      "run (for)": {
        "mechanism": "强调活动、节目、系统或流程连续运行的时长。",
        "pattern": "run (for) + 比较对象 / 数值 / 范围",
        "en": "The task takes about two hours.",
        "zh": "这项任务大约需要两小时。",
        "note": "强调活动、节目、系统或流程连续运行的时长。"
      },
      "go on for": {
        "mechanism": "强调某事件持续了一段时间，常用于较长或超预期时长。",
        "pattern": "go on for + 比较对象 / 数值 / 范围",
        "en": "The task takes about two hours.",
        "zh": "这项任务大约需要两小时。",
        "note": "强调某事件持续了一段时间，常用于较长或超预期时长。"
      },
      "take up": {
        "mechanism": "表示某活动占用了时间、空间或资源。",
        "pattern": "take up + 比较对象 / 数值 / 范围",
        "en": "The task takes about two hours.",
        "zh": "这项任务大约需要两小时。",
        "note": "表示某活动占用了时间、空间或资源。"
      }
    }
  }
});
