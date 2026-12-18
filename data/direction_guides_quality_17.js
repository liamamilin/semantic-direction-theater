// Quality rebuild batch 17: learning and evaluation.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "学习": {
    "definition": "主体通过接触信息、练习、反馈和反思，逐渐形成知识、技能或稳定行为。学习既可以是系统性研究，也可以是通过训练、阅读或实践掌握某个领域。",
    "structure": "接触材料 / 任务 → 尝试理解与操作 → 获得反馈 → 修正表征和技能 → 形成可迁移能力",
    "focus": "study 系统学习或研究；train in 接受某领域训练；read up on 通过阅读补充知识；learn a subject 掌握一门学科或领域。",
    "context": "学校课程和系统研究用 study；职业或技能训练用 train in；临时补课、查资料用 read up on；强调学会某学科内容用 learn。",
    "contrast": "study 强调投入时间进行学习或研究；train in 强调经过训练形成能力；read up on 强调通过阅读补充背景；learn a subject 强调获得知识或掌握内容，learn 与 study 不能简单互换。",
    "examples": [
      {
        "en": "She studies applied statistics with a focus on causal inference.",
        "zh": "她学习应用统计学，重点研究因果推断。",
        "note": "study 强调系统投入和学科研究。 "
      },
      {
        "en": "Before the interview, he read up on the company's data governance policies.",
        "zh": "面试前，他查阅资料了解了公司的数据治理政策。",
        "note": "read up on 表示通过阅读快速补充相关知识。"
      }
    ],
    "forms": {
      "study": {
        "mechanism": "系统地投入时间学习某学科、主题或材料，也可表示开展学术研究。",
        "pattern": "study + 学科 / 主题 / 材料；study for + 考试",
        "en": "She studies applied statistics with a focus on causal inference.",
        "zh": "她学习应用统计学，重点研究因果推断。",
        "note": "强调持续投入、系统学习或研究；study for an exam 表示备考。"
      },
      "train in": {
        "mechanism": "通过课程、指导和实践，在某个领域接受专门训练。",
        "pattern": "train in + 技能 / 领域；be trained in",
        "en": "The new staff are trained in handling sensitive customer information.",
        "zh": "新员工接受了处理敏感客户信息的培训。",
        "note": "强调技能训练和实践能力，不只是阅读或理解理论。"
      },
      "read up on": {
        "mechanism": "通过集中阅读资料，补充某个主题的背景和知识。",
        "pattern": "read up on + 主题 / 领域",
        "en": "Before the interview, he read up on the company's data governance policies.",
        "zh": "面试前，他查阅资料了解了公司的数据治理政策。",
        "note": "常用于临时补充知识；语气较口语。"
      },
      "learn (a subject)": {
        "mechanism": "通过学习过程逐渐掌握某门学科的知识、概念或技能。",
        "pattern": "learn + 学科 / 内容；learn about + 主题",
        "en": "It took her two semesters to learn the foundations of econometrics.",
        "zh": "她花了两个学期才掌握计量经济学的基础。",
        "note": "强调获得知识或掌握结果；learn about 常表示了解某个主题。"
      }
    }
  },
  "评价": {
    "definition": "主体依据某个标准，对对象的质量、价值、表现或适用性作出判断。评价可以是主观态度，也可以是基于指标的等级评定或专业估值。",
    "structure": "确定评价对象 → 选择标准 / 指标 → 收集证据 → 比较判断 → 给出等级或结论",
    "focus": "regard as 把对象视为某种性质；rate 按等级或分数评定；deem 正式认定；appraise 专业评估价值或表现。",
    "context": "表达个人或群体看法用 regard as；打分或排名用 rate；正式判断某事为某状态用 deem；评估资产、绩效或专业价值用 appraise。",
    "contrast": "regard as 强调评价者如何看待对象；rate 常有等级、分数或比较尺度；deem 正式且常带判断权威；appraise 强调经过评估过程形成价值或表现判断。",
    "examples": [
      {
        "en": "Most users regard the export feature as essential for their workflow.",
        "zh": "大多数用户认为导出功能对他们的工作流程至关重要。",
        "note": "regard as 表达评价者对对象的看法。 "
      },
      {
        "en": "The independent assessor appraised the building before the insurance renewal.",
        "zh": "保险续期前，独立评估人员对这栋建筑进行了估价。",
        "note": "appraise 强调专业评估过程。"
      }
    ],
    "forms": {
      "regard as": {
        "mechanism": "把某人或某事看作具有某种性质、身份或价值。",
        "pattern": "regard + 对象 + as + 评价",
        "en": "Most users regard the export feature as essential for their workflow.",
        "zh": "大多数用户认为导出功能对他们的工作流程至关重要。",
        "note": "强调评价者的看法；被动结构 be regarded as 很常见。"
      },
      "rate": {
        "mechanism": "按照一定尺度给对象打分、分级或比较表现。",
        "pattern": "rate + 对象 + on / by + 标准；rate A above B",
        "en": "Users rated the new search function highly for speed and accuracy.",
        "zh": "用户对新搜索功能的速度和准确性给出了很高评价。",
        "note": "常涉及评分、等级和相对表现；rate highly/poorly 是常见搭配。"
      },
      "deem": {
        "mechanism": "经过判断后正式认定某人或某事具有某种状态或性质。",
        "pattern": "deem + 对象 + (to be) + 评价；be deemed + adj",
        "en": "The committee deemed the evidence insufficient for approval.",
        "zh": "委员会认定这些证据不足以获得批准。",
        "note": "正式用语，常见 deem sth necessary/unsafe/insufficient。"
      },
      "appraise": {
        "mechanism": "通过专业检查、标准或证据评估对象的价值、质量或表现。",
        "pattern": "appraise + 资产 / 表现 / 价值",
        "en": "The independent assessor appraised the building before the insurance renewal.",
        "zh": "保险续期前，独立评估人员对这栋建筑进行了估价。",
        "note": "常用于资产估价、绩效评估和专业评价，强调评估过程。"
      }
    }
  }
});
