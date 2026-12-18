// Quality rebuild batch 16: doubt, expectation, deliberation and recognition.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "怀疑": {
    "definition": "主体对某个命题的真实性、可靠性或动机缺乏充分确信，因而保留判断或提出质疑。怀疑可以是暂时不确定，也可以是基于线索形成的负面推测。",
    "structure": "接收主张 / 证据 → 评估可信度 → 发现不确定或矛盾 → 暂缓接受 / 提出质疑",
    "focus": "doubt 不相信或不确定；suspect 根据迹象推测；be skeptical of 对可靠性持怀疑态度；have doubts about 对某事心存疑虑；question 对事实或假设提出质疑。",
    "context": "不确定某事实用 doubt；根据迹象怀疑某事发生用 suspect；对来源或说法保持审慎用 be skeptical of；表达尚未消除的顾虑用 have doubts about；质疑某个前提或决定用 question。",
    "contrast": "doubt 常表示不确信；suspect 是带方向的推测，常认为某事可能为真；skeptical 强调审慎、不轻信；have doubts about 表示顾虑；question 可主动检验或挑战前提，不一定已形成否定判断。",
    "examples": [
      {
        "en": "I doubt that the sample is large enough to support this conclusion.",
        "zh": "我怀疑这个样本量不足以支持这一结论。",
        "note": "doubt that 表示对命题真实性缺乏确信。 "
      },
      {
        "en": "Investigators suspect that the records were altered after the audit began.",
        "zh": "调查人员怀疑审计开始后有人修改了记录。",
        "note": "suspect 根据线索形成有方向的推测。"
      }
    ],
    "forms": {
      "doubt": {
        "mechanism": "对某个事实、说法或结果是否成立缺乏确信。",
        "pattern": "doubt + 名词 / that-clause；there is no doubt that...",
        "en": "I doubt that the sample is large enough to support this conclusion.",
        "zh": "我怀疑这个样本量不足以支持这一结论。",
        "note": "doubt 可表示不确定或不相信；I doubt that... 常暗示说话者认为不太可能。"
      },
      "suspect": {
        "mechanism": "根据迹象推测某事可能发生或某人可能涉及其中。",
        "pattern": "suspect + that-clause；suspect sb of doing",
        "en": "Investigators suspect that the records were altered after the audit began.",
        "zh": "调查人员怀疑审计开始后有人修改了记录。",
        "note": "比 doubt 更有方向性，常暗示某个解释或嫌疑可能为真。"
      },
      "be skeptical of": {
        "mechanism": "对某个说法、来源或承诺保持审慎，不轻易接受。",
        "pattern": "be skeptical of + 人 / 说法 / 证据",
        "en": "Reviewers were skeptical of the performance claims because no independent tests were provided.",
        "zh": "评审人员对性能声明持怀疑态度，因为没有提供独立测试。",
        "note": "强调审慎态度，通常等待更多证据，而非直接断定其为假。"
      },
      "have doubts about": {
        "mechanism": "对某个计划、判断或结果存在尚未解决的疑虑。",
        "pattern": "have doubts about + 名词 / doing",
        "en": "I have doubts about deploying the update before the rollback process is tested.",
        "zh": "我对回滚流程尚未测试就部署更新这件事存有疑虑。",
        "note": "常用于表达顾虑或信心不足；语气比 accuse 或 reject 温和。"
      },
      "question (= doubt)": {
        "mechanism": "对某项说法、决定或假设的有效性提出质疑，要求重新检验。",
        "pattern": "question + 名词 / whether-clause",
        "en": "The researchers questioned whether the metric captured long-term user value.",
        "zh": "研究人员质疑这个指标是否真正反映了用户的长期价值。",
        "note": "question 可表示质疑，也可表示提问；此义强调挑战其可靠性。"
      }
    }
  },
  "预期": {
    "definition": "主体根据已有信息，对未来事件、结果或趋势形成事先判断。预期可以是心理期待、对规律的预测，也可以是对某人行为或结果的合理估计。",
    "structure": "已有信息 / 模式 → 建立未来模型 → 估计可能结果 → 形成预期并据此准备",
    "focus": "expect 一般预期；anticipate 提前预料并作准备；foresee 预见可能后果；predict 基于证据作预测；reckon on 把某事视为很可能发生；look ahead to 期待未来事件。",
    "context": "一般预期用 expect；提前考虑并准备后果用 anticipate；预见风险或长远影响用 foresee；正式预测用 predict；预料某事会发生并据此安排用 reckon on；期待已知未来事件用 look ahead to。",
    "contrast": "expect 是通用预期；anticipate 常带提前准备；foresee 强调预见后果；predict 强调给出预测判断；reckon on 强调把某事计入计划；look ahead to 是面向未来的期待，不等于概率预测。",
    "examples": [
      {
        "en": "We expect demand to rise after the service becomes available nationwide.",
        "zh": "我们预计这项服务在全国开放后需求会增加。",
        "note": "expect 表达一般的未来预期。 "
      },
      {
        "en": "The safety team anticipated a surge in support requests and increased staffing.",
        "zh": "安全团队预料支持请求会激增，因此增加了人员配置。",
        "note": "anticipate 常包含提前准备的意味。"
      }
    ],
    "forms": {
      "expect": {
        "mechanism": "根据当前情况认为某事很可能发生，或认为某人应该采取某行动。",
        "pattern": "expect + 名词 / to do / that-clause；expect sb to do",
        "en": "We expect demand to rise after the service becomes available nationwide.",
        "zh": "我们预计这项服务在全国开放后需求会增加。",
        "note": "可表达预测、要求或认为理所当然；expect sb to do 常表示对他人行为的期待。"
      },
      "anticipate": {
        "mechanism": "提前预料某个结果或困难，并常据此提前准备。",
        "pattern": "anticipate + 名词 / doing / that-clause",
        "en": "The safety team anticipated a surge in support requests and increased staffing.",
        "zh": "安全团队预料支持请求会激增，因此增加了人员配置。",
        "note": "比 expect 更突出提前考虑和准备；anticipate doing 后接动名词。"
      },
      "foresee": {
        "mechanism": "根据现有迹象预见未来可能发生的情况或后果。",
        "pattern": "foresee + 名词 / that-clause / doing",
        "en": "Few people foresaw how quickly the new standard would reshape the market.",
        "zh": "很少有人预见到新标准会如此迅速地重塑市场。",
        "note": "常用于风险、趋势和长远后果；强调预见能力。"
      },
      "predict": {
        "mechanism": "根据数据、理论或经验对未来结果作出明确预测。",
        "pattern": "predict + 名词 / that-clause；predict what/how...",
        "en": "The model predicts a gradual decline in error rates as the dataset grows.",
        "zh": "模型预测随着数据集扩大，错误率会逐渐下降。",
        "note": "常用于科学、统计和分析语境，强调预测结果或预测过程。"
      },
      "reckon on": {
        "mechanism": "把某事视为很可能发生，并在计划或安排中将其考虑进去。",
        "pattern": "reckon on + 名词 / doing",
        "en": "We had reckoned on receiving approval by Friday, but the review took longer.",
        "zh": "我们原以为周五前能获得批准，但审核花了更长时间。",
        "note": "常见于英式口语；含有把某事计入预期或安排的意味。"
      },
      "look ahead to": {
        "mechanism": "把注意力转向未来即将发生的事件，并对此作期待或准备。",
        "pattern": "look ahead to + 名词 / doing",
        "en": "The department is looking ahead to the next funding cycle.",
        "zh": "该部门正在展望下一轮资助周期。",
        "note": "强调面向未来；to 是介词，后接名词或动名词。"
      }
    }
  },
  "思考": {
    "definition": "主体围绕某个对象、问题或选择进行心理操作，包括分析、权衡、反省、推敲和评估。思考不是单一动作，而是由问题驱动的信息加工过程。",
    "structure": "提出问题 / 目标 → 激活相关信息 → 分析关系 / 权衡选项 → 形成判断或下一步行动",
    "focus": "consider 考虑并权衡；think about 思考某事；ponder 深思；reflect on 回顾反思；contemplate 深入思索或认真考虑；weigh up 权衡利弊。",
    "context": "决策前考虑用 consider；一般思考用 think about；复杂问题深思用 ponder；回顾经验或行为用 reflect on；严肃考虑重大选择用 contemplate；比较利弊用 weigh up。",
    "contrast": "consider 常用于决策评估；think about 最宽泛；ponder 强调持续深思；reflect on 强调回顾并从经验中提炼认识；contemplate 可指沉思或认真考虑行动；weigh up 明确比较多个选项的利弊。",
    "examples": [
      {
        "en": "We should consider the maintenance cost before choosing the cheaper option.",
        "zh": "选择更便宜的方案之前，我们应该考虑维护成本。",
        "note": "consider 强调把因素纳入决策评估。 "
      },
      {
        "en": "She reflected on the failed launch and identified three assumptions that had gone untested.",
        "zh": "她反思了失败的发布，并找出了三个未经检验的假设。",
        "note": "reflect on 强调回顾经历并提炼教训。"
      }
    ],
    "forms": {
      "consider": {
        "mechanism": "把某因素纳入判断或决策，认真评估其影响。",
        "pattern": "consider + 名词 / doing / wh-clause",
        "en": "We should consider the maintenance cost before choosing the cheaper option.",
        "zh": "选择更便宜的方案之前，我们应该考虑维护成本。",
        "note": "consider 后接名词或 doing；不说 consider about。"
      },
      "think about": {
        "mechanism": "把注意力放在某个主题、问题或可能方案上进行思考。",
        "pattern": "think about + 名词 / doing / wh-clause",
        "en": "I've been thinking about how to make the onboarding process less confusing.",
        "zh": "我一直在思考如何让新用户引导流程不那么令人困惑。",
        "note": "最宽泛的思考表达；不一定意味着已经作出分析或决定。"
      },
      "ponder": {
        "mechanism": "对复杂、重要或难以回答的问题持续深入思索。",
        "pattern": "ponder + 名词 / wh-clause；ponder over + 事",
        "en": "The team pondered whether the short-term gain justified the long-term risk.",
        "zh": "团队深思短期收益是否值得承担长期风险。",
        "note": "较书面，强调持续思索；常用于重大或抽象问题。"
      },
      "reflect on": {
        "mechanism": "回顾过去的经历、行为或结果，并从中形成新的认识。",
        "pattern": "reflect on + 经历 / 决定 / doing",
        "en": "She reflected on the failed launch and identified three assumptions that had gone untested.",
        "zh": "她反思了失败的发布，并找出了三个未经检验的假设。",
        "note": "强调回顾和反省，不只是当下考虑一个选项。"
      },
      "contemplate": {
        "mechanism": "认真、深入地思考某个抽象问题或可能采取的行动。",
        "pattern": "contemplate + 名词 / doing",
        "en": "The board is contemplating a major change to the company's ownership structure.",
        "zh": "董事会正在认真考虑对公司的所有权结构作重大调整。",
        "note": "正式程度较高，可表示沉思或认真考虑实施某行动。"
      },
      "weigh up": {
        "mechanism": "把多个选项的优点、缺点、成本和风险放在一起比较。",
        "pattern": "weigh up + 选项 / 利弊；weigh up whether...",
        "en": "Before accepting the offer, he weighed up the salary against the cost of relocating.",
        "zh": "接受这份工作邀请前，他权衡了薪水与搬迁成本。",
        "note": "强调比较权衡；英式英语常见，美式英语常用 weigh。"
      }
    }
  },
  "辨识": {
    "definition": "主体把当前对象与已有类别、记忆或标准进行比较，判断它是谁、属于哪类，或与其他对象有何区别。辨识包含身份识别和差异区分两种任务。",
    "structure": "接收对象特征 → 与记忆 / 类别标准比较 → 匹配身份或发现差异 → 给出识别判断",
    "focus": "recognize 认出熟悉对象或事实；identify 确定身份或具体类别；distinguish 区分不同对象；tell apart 辨别两个相似对象。",
    "context": "再次看到熟人或熟悉模式用 recognize；查明具体身份或类别用 identify；说明两者区别用 distinguish；日常表达分辨相似物用 tell apart。",
    "contrast": "recognize 强调认出曾经见过或知道的对象；identify 强调确定具体身份或属性；distinguish 强调建立差别；tell apart 更口语，常用于两个或多个相似对象。",
    "examples": [
      {
        "en": "The software recognized the handwritten address with 96 percent accuracy.",
        "zh": "软件以 96% 的准确率识别出了手写地址。",
        "note": "recognize 强调识别出已知模式或对象。 "
      },
      {
        "en": "The lab identified the contaminant as a trace of industrial solvent.",
        "zh": "实验室确认污染物是一种微量工业溶剂。",
        "note": "identify 强调确定对象的具体身份。"
      }
    ],
    "forms": {
      "recognize": {
        "mechanism": "根据已有记忆或模式匹配，认出熟悉的人、物或事实。",
        "pattern": "recognize + 人 / 物 / 模式；recognize that...",
        "en": "The software recognized the handwritten address with 96 percent accuracy.",
        "zh": "软件以 96% 的准确率识别出了手写地址。",
        "note": "强调认出熟悉或已知对象；也可表示承认某事实。"
      },
      "identify": {
        "mechanism": "通过特征、证据或检查确定对象的具体身份、类别或来源。",
        "pattern": "identify + 人 / 物 + as + 类别；identify the cause/source",
        "en": "The lab identified the contaminant as a trace of industrial solvent.",
        "zh": "实验室确认污染物是一种微量工业溶剂。",
        "note": "强调确定身份或来源；常用于调查、检测和分类。"
      },
      "distinguish": {
        "mechanism": "识别两个或多个对象之间的差异，或说明某对象的独特特征。",
        "pattern": "distinguish A from B；distinguish between A and B",
        "en": "The test must distinguish genuine improvement from random fluctuation.",
        "zh": "这项测试必须区分真正的改进与随机波动。",
        "note": "强调差异判断；常用 distinguish A from B 或 distinguish between A and B。"
      },
      "tell apart": {
        "mechanism": "通过可见或可听特征把相似的人、物或选项区分开。",
        "pattern": "tell + A + and B + apart；tell A from B",
        "en": "The twins dress alike, so even their teachers sometimes struggle to tell them apart.",
        "zh": "这对双胞胎穿着相似，因此连老师有时也很难分辨他们。",
        "note": "口语表达，常用于外观或特征相近的对象。"
      }
    }
  }
});
