// Quality rebuild batch 08: emotional response directions — affection, aversion, fear, joy and sadness.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "喜爱": {
    "definition": "主体对某人、事物或活动产生正面情感，愿意接近、欣赏、投入或持续体验。不同表达的强度、对象关系和体验方式并不相同。",
    "structure": "主体接触对象 → 形成正面评价 / 情感 → 产生亲近、享受或投入倾向",
    "focus": "like 一般喜欢；love 强烈喜爱或深厚感情；enjoy 从体验中获得乐趣；be fond of 带稳定偏好或亲切感；care for 表示喜欢/关爱，也可表示照料；delight in 表示从某事中获得明显愉悦。",
    "context": "一般偏好用 like；强烈感情用 love；喜欢某项体验或活动用 enjoy；温和而稳定的偏好用 be fond of；喜欢某人或关心某人用 care for；强调从某事中获得乐趣用 delight in。",
    "contrast": "like 是宽泛偏好；love 强度和情感投入更高；enjoy 强调体验本身令人愉快，后接名词或 doing；be fond of 后接名词或 doing；care for 可表示喜欢、关心或照料，语境决定；delight in 常强调乐于做某事。",
    "examples": [
      {
        "en": "I like the new layout because the most important controls are easier to find.",
        "zh": "我喜欢新的布局，因为最重要的控件更容易找到。",
        "note": "like 表达一般偏好，并给出原因。 "
      },
      {
        "en": "She enjoys solving problems that require careful statistical reasoning.",
        "zh": "她喜欢解决需要严谨统计推理的问题。",
        "note": "enjoy 强调从活动本身获得乐趣。"
      }
    ],
    "forms": {
      "like": {
        "mechanism": "表达对某对象的正面偏好，强度通常中等且适用范围广。",
        "pattern": "like + 名词 / doing / to do",
        "en": "I like the new layout because the most important controls are easier to find.",
        "zh": "我喜欢新的布局，因为最重要的控件更容易找到。",
        "note": "like 可接名词、动名词或不定式；doing 常指一般体验，to do 可强调习惯或选择。"
      },
      "love": {
        "mechanism": "表达强烈喜爱、深厚感情或对某事的高度热衷。",
        "pattern": "love + 人 / 物 / doing / to do",
        "en": "They love spending weekends hiking in the mountains.",
        "zh": "他们很喜欢周末去山里徒步。",
        "note": "比 like 强；既可指人际感情，也可夸张表达强烈偏好。"
      },
      "enjoy": {
        "mechanism": "强调主体从某个活动、过程或体验中获得愉悦。",
        "pattern": "enjoy + 名词 / doing",
        "en": "She enjoys solving problems that require careful statistical reasoning.",
        "zh": "她喜欢解决需要严谨统计推理的问题。",
        "note": "enjoy 后接名词或动名词，不接 to do。"
      },
      "be fond of": {
        "mechanism": "表示对某人或某物有温和、稳定的喜爱或偏好。",
        "pattern": "be fond of + 名词 / doing",
        "en": "My grandfather is fond of old maps and often collects them.",
        "zh": "我祖父很喜欢老地图，经常收藏。",
        "note": "比 love 温和，常表达长期兴趣或亲切感；of 后接名词或动名词。"
      },
      "care for": {
        "mechanism": "表示对某人或某物有好感、关爱，也可表示愿意照料或负责。",
        "pattern": "care for + 人 / 物；care for doing（较少）",
        "en": "She cares for her elderly neighbor while his family is away.",
        "zh": "邻居家人不在时，她会照料那位年长的邻居。",
        "note": "care for 可表示喜欢、关心或照顾；否定句 I don't care for... 常表示不喜欢。"
      },
      "delight in": {
        "mechanism": "表示从某种活动、细节或体验中获得明显的愉悦，常带主动享受意味。",
        "pattern": "delight in + 名词 / doing",
        "en": "The children delighted in discovering tiny creatures under the rocks.",
        "zh": "孩子们很享受在岩石下发现小生物的过程。",
        "note": "较书面，强调乐于从某事中获得快乐。"
      }
    }
  },
  "厌恶": {
    "definition": "主体对某人、事物或行为产生强烈负面情感，倾向于排斥、拒绝接触或认为其令人反感。不同表达强度和情绪色彩有差异。",
    "structure": "主体接触对象 → 形成负面评价 / 情感 → 产生排斥、回避或反感",
    "focus": "dislike 一般不喜欢；hate 强烈讨厌；detest 强烈厌恶；loathe 极度厌恶；abhor 带道德或原则性憎恶；abominate 极度厌恶，较正式或文学化。",
    "context": "轻度负面偏好用 dislike；强烈讨厌用 hate；正式表达强烈厌恶用 detest；情绪强烈的憎恶用 loathe；谴责令人憎恶的行为或观念用 abhor；文学或强烈修辞用 abominate。",
    "contrast": "dislike 强度最低；hate 最常见且可强可弱；detest / loathe 更强烈，常显得正式或情绪浓；abhor 常带道德判断；abominate 更少见，修辞色彩较强。",
    "examples": [
      {
        "en": "I dislike meetings that have no clear agenda or decision.",
        "zh": "我不喜欢没有明确议程或决策目标的会议。",
        "note": "dislike 表示明确但不一定极端的反感。 "
      },
      {
        "en": "Many people abhor the deliberate exploitation of vulnerable workers.",
        "zh": "许多人憎恶蓄意剥削弱势劳动者的行为。",
        "note": "abhor 常带有道德层面的强烈否定。"
      }
    ],
    "forms": {
      "dislike": {
        "mechanism": "表达对某对象缺乏好感或不愿意接触，强度通常低于 hate。",
        "pattern": "dislike + 名词 / doing",
        "en": "I dislike meetings that have no clear agenda or decision.",
        "zh": "我不喜欢没有明确议程或决策目标的会议。",
        "note": "可作动词或名词；dislike doing 常描述一般性反感。"
      },
      "hate": {
        "mechanism": "表达强烈负面情感，也可在口语中夸张表示不喜欢。",
        "pattern": "hate + 名词 / doing / to do",
        "en": "He hates being interrupted while he is explaining a technical point.",
        "zh": "他讨厌在解释技术问题时被打断。",
        "note": "强度取决于语境；hate doing 常指一般厌恶，hate to do 可指不愿做某事。"
      },
      "detest": {
        "mechanism": "以较强烈、明确的态度表示极不喜欢某人或某事。",
        "pattern": "detest + 名词 / doing",
        "en": "She detests the practice of hiding fees in complicated contracts.",
        "zh": "她非常厌恶在复杂合同中隐藏费用的做法。",
        "note": "比 dislike 正式且强烈，常用于行为、习惯和制度。"
      },
      "loathe": {
        "mechanism": "表达非常强烈的厌恶，情绪色彩通常比 detest 更浓。",
        "pattern": "loathe + 名词 / doing",
        "en": "He loathes the feeling of being treated as if his time has no value.",
        "zh": "他极其厌恶那种自己的时间仿佛毫无价值的感觉。",
        "note": "强烈情感表达，常见于个人感受和文学叙述。"
      },
      "abhor": {
        "mechanism": "对某种行为、观念或现象产生强烈的道德性憎恶。",
        "pattern": "abhor + 名词 / doing",
        "en": "The organization abhors discrimination in every form.",
        "zh": "该组织憎恶一切形式的歧视。",
        "note": "常带价值判断，适用于原则、行为和社会现象。"
      },
      "abominate": {
        "mechanism": "以极强烈、较正式或文学化的方式表示厌恶。",
        "pattern": "abominate + 名词 / doing",
        "en": "The narrator abominates cruelty disguised as discipline.",
        "zh": "叙述者极度厌恶被伪装成纪律的残酷行为。",
        "note": "低频且修辞色彩强；日常英语通常用 hate 或 detest。"
      }
    }
  },
  "恐惧": {
    "definition": "主体预期某种危险、损失或不利结果，并产生不安、回避或防御反应。恐惧可以是对现实威胁的即时反应，也可以是对未来事件的预期。",
    "structure": "感知威胁 / 预期风险 → 评估潜在伤害 → 产生害怕 / 担忧 → 回避或防御",
    "focus": "fear 表示害怕或担忧；dread 强调对未来不愉快事件的强烈预期；be afraid of 通用表达害怕；be scared of 口语且情绪更直接；be frightened of 强调受到惊吓或恐惧。",
    "context": "一般恐惧用 fear / be afraid of；想到即将发生的难事就害怕用 dread；口语表达害怕用 be scared of；强调受到惊吓或明显恐惧用 be frightened of。",
    "contrast": "fear 可作名词和动词；dread 常指对未来事件的强烈畏惧；be afraid of 语气中性；scared 更口语；frightened 常强调恐惧反应，可由突发刺激引起。be afraid to do 表示因害怕而不敢做，be afraid of doing 侧重害怕某事发生或做某事。",
    "examples": [
      {
        "en": "She fears that the investigation will damage the team's reputation.",
        "zh": "她担心这项调查会损害团队声誉。",
        "note": "fear that 可表达对未来不利结果的担忧。 "
      },
      {
        "en": "He dreaded telling his manager that the backup had failed.",
        "zh": "他一想到要告诉经理备份失败就感到害怕。",
        "note": "dread 强调对即将面对的不愉快事情的预期。"
      }
    ],
    "forms": {
      "fear": {
        "mechanism": "对危险、损失或不利结果产生害怕，也可表达对某事可能发生的担忧。",
        "pattern": "fear + 名词；fear that + 从句",
        "en": "She fears that the investigation will damage the team's reputation.",
        "zh": "她担心这项调查会损害团队声誉。",
        "note": "fear 可作动词或名词；fear that 常表达预期性担忧。"
      },
      "dread": {
        "mechanism": "强烈害怕某件预期会发生、令人不愉快的事情。",
        "pattern": "dread + 名词 / doing / to do",
        "en": "He dreaded telling his manager that the backup had failed.",
        "zh": "他一想到要告诉经理备份失败就感到害怕。",
        "note": "常指对未来事件的预期性恐惧；dread doing 很常见。"
      },
      "be afraid of": {
        "mechanism": "用中性常见结构表达对某人、某事或某种情况感到害怕。",
        "pattern": "be afraid of + 名词 / doing；be afraid that...",
        "en": "The child is afraid of large dogs after being bitten once.",
        "zh": "那个孩子被咬过一次后就害怕大型犬。",
        "note": "of 后接名词或动名词；be afraid to do 常强调不敢采取行动。"
      },
      "be scared of": {
        "mechanism": "以较口语、直接的方式表达害怕某对象或情境。",
        "pattern": "be scared of + 名词 / doing",
        "en": "I'm scared of driving on icy roads at night.",
        "zh": "我害怕夜间在结冰的道路上开车。",
        "note": "比 afraid 更口语、情绪更鲜明；常用于日常对话。"
      },
      "be frightened of": {
        "mechanism": "强调因威胁、惊吓或强烈不安而感到恐惧。",
        "pattern": "be frightened of + 名词 / doing；be frightened by + 刺激",
        "en": "The hikers were frightened by the sudden movement in the bushes.",
        "zh": "徒步者被灌木丛中突然的动静吓到了。",
        "note": "frightened by 强调引发恐惧的刺激；of 表示害怕某对象。"
      }
    }
  },
  "喜悦": {
    "definition": "主体因获得好结果、实现愿望或体验愉快事件而产生正面情绪。表达差异涉及一般高兴、满足、强烈欢欣和明显惊喜。",
    "structure": "积极事件 / 目标实现 → 形成正面评价 → 产生愉悦 / 满足 / 欢欣",
    "focus": "rejoice 强烈欢欣；be glad 表示高兴或庆幸；be pleased 表示满意；exult 表示兴高采烈、得意欢欣；be delighted 表示非常高兴；be happy 表示一般幸福或高兴。",
    "context": "庆祝好消息或重大成果用 rejoice；日常高兴或庆幸用 be glad；对结果满意用 be pleased；胜利后兴高采烈用 exult；表达强烈开心用 be delighted；描述一般幸福状态用 be happy。",
    "contrast": "glad 常回应具体好消息或庆幸；pleased 强调满意；happy 范围最广；delighted 强度高；rejoice 常带公开或庄重欢欣；exult 带胜利、成功后的兴奋或得意。",
    "examples": [
      {
        "en": "We were glad to hear that the missing files had been recovered.",
        "zh": "听说丢失的文件已经找回，我们感到很高兴。",
        "note": "glad 常表达对某个好消息的高兴或庆幸。 "
      },
      {
        "en": "The research team rejoiced when the independent replication confirmed the result.",
        "zh": "独立复现确认了结果，研究团队欣喜不已。",
        "note": "rejoice 强调强烈而明显的欢欣。"
      }
    ],
    "forms": {
      "rejoice": {
        "mechanism": "因好消息、成功或值得庆祝的事情而明显欢欣，语气较正式。",
        "pattern": "rejoice at/in + 事；rejoice that...",
        "en": "The research team rejoiced when the independent replication confirmed the result.",
        "zh": "独立复现确认了结果，研究团队欣喜不已。",
        "note": "较正式，常用于重要成果、庆典或公共事件。"
      },
      "be glad": {
        "mechanism": "对某个结果、消息或情况感到高兴，也可表达庆幸。",
        "pattern": "be glad + to do / that-clause / about + 名词",
        "en": "I'm glad you checked the figures before sending the report.",
        "zh": "我很高兴你在发送报告前核对了数字。",
        "note": "常用于具体情境的反应；glad to hear/see/know 是常见搭配。"
      },
      "be pleased": {
        "mechanism": "对结果、表现或安排感到满意，也可表示礼貌的高兴。",
        "pattern": "be pleased with + 事；be pleased to do / that...",
        "en": "The client was pleased with the clarity of the final proposal.",
        "zh": "客户对最终提案的清晰程度很满意。",
        "note": "更突出满意和认可；常见 pleased with。"
      },
      "exult": {
        "mechanism": "因胜利、成功或摆脱困难而兴高采烈，常带得意或欢腾意味。",
        "pattern": "exult in + 成就；exult over + 对手 / 胜利",
        "en": "The players exulted in their unexpected victory.",
        "zh": "球员们为这场意外的胜利欢欣鼓舞。",
        "note": "较书面，常用于胜利和重大成功；有时带得意意味。"
      },
      "be delighted": {
        "mechanism": "表达程度很高的开心或欣喜，常回应好消息、邀请或结果。",
        "pattern": "be delighted with / by / to do / that...",
        "en": "We were delighted to receive such detailed feedback from the reviewers.",
        "zh": "收到评审如此详细的反馈，我们感到非常高兴。",
        "note": "比 pleased 更强；be delighted to do 常用于礼貌表达。"
      },
      "be happy": {
        "mechanism": "表达一般的高兴、幸福或对某种状态感到满足。",
        "pattern": "be happy + to do / with + 名词 / that...",
        "en": "She is happy with the balance between independent work and collaboration.",
        "zh": "她对独立工作与团队协作之间的平衡感到满意。",
        "note": "范围最广，可描述短暂情绪或较长期的幸福状态。"
      }
    }
  },
  "悲伤": {
    "definition": "主体因失去、挫折、遗憾或他人遭遇而产生负面情绪。表达差异涉及悲痛程度、哀悼对象、正式表达悲伤、一般难过和哭泣行为。",
    "structure": "损失 / 不幸事件 → 认识到其负面意义 → 产生悲伤 / 哀悼 / 哭泣",
    "focus": "grieve 因重大损失悲痛；mourn 哀悼逝者或失去之物；lament 对不幸或遗憾表示悲叹；be sad 一般难过；sorrow 作较正式的悲伤表达；weep for 为某人或某事哭泣。",
    "context": "亲人离世或重大损失用 grieve；公开或仪式性哀悼用 mourn；对局势或遗憾表达悲叹用 lament；日常难过用 be sad；书面表达深切悲伤用 sorrow；描述哭泣用 weep for。",
    "contrast": "grieve 强调内在悲痛过程；mourn 常包含哀悼仪式或公开纪念；lament 既可表达悲伤也可表达遗憾；sad 最日常；sorrow 较正式、文学化；weep 是哭泣行为，不等同于悲伤情绪本身。",
    "examples": [
      {
        "en": "The family is still grieving the loss of their youngest son.",
        "zh": "这个家庭仍在为幼子离世而悲痛。",
        "note": "grieve 强调经历重大损失后的悲痛过程。 "
      },
      {
        "en": "Residents gathered to mourn those who died in the accident.",
        "zh": "居民聚集起来哀悼事故中的遇难者。",
        "note": "mourn 常指对逝者进行公开或集体哀悼。"
      }
    ],
    "forms": {
      "grieve": {
        "mechanism": "因亲人离世、重大损失或深刻打击而经历悲痛。",
        "pattern": "grieve over / for + 事；grieve that...",
        "en": "The family is still grieving the loss of their youngest son.",
        "zh": "这个家庭仍在为幼子离世而悲痛。",
        "note": "强调悲痛过程；grieve for the dead / grieve over a loss。"
      },
      "mourn": {
        "mechanism": "为逝者或失去的重要事物表达哀悼，常含纪念或仪式意味。",
        "pattern": "mourn + 人 / 事；mourn for + 人",
        "en": "Residents gathered to mourn those who died in the accident.",
        "zh": "居民聚集起来哀悼事故中的遇难者。",
        "note": "可用于个人或集体哀悼；也可比喻哀悼某种传统或时代的消逝。"
      },
      "lament": {
        "mechanism": "对不幸、损失或令人遗憾的情况公开表达悲叹。",
        "pattern": "lament + 名词 / that-clause / over + 事",
        "en": "The report laments the decline of small independent bookstores.",
        "zh": "报告对小型独立书店的衰落表示惋惜。",
        "note": "较正式，可表达悲伤或遗憾；不一定涉及死亡。"
      },
      "be sad": {
        "mechanism": "以最常见、直接的方式描述难过或悲伤状态。",
        "pattern": "be sad + about / that / to do",
        "en": "He was sad that the project had to be cancelled.",
        "zh": "项目不得不取消，他感到很难过。",
        "note": "日常表达，强度和原因由语境决定。"
      },
      "sorrow": {
        "mechanism": "以较正式或文学化方式表达深切悲伤，也可作名词表示悲痛。",
        "pattern": "sorrow over / for + 事；sorrow that...",
        "en": "She sorrowed over the destruction of the historic neighborhood.",
        "zh": "她为这个历史街区遭到破坏而悲伤。",
        "note": "作动词较书面，日常通常用 grieve 或 be sad；名词 sorrow 更常见。"
      },
      "weep for": {
        "mechanism": "因悲伤、同情或失去而哭泣，强调外在的哭泣行为。",
        "pattern": "weep for + 人 / 事；weep over + 事",
        "en": "He wept for the friend he had lost touch with years earlier.",
        "zh": "他为那位多年前失去联系的朋友流泪。",
        "note": "weep 比 cry 更书面；强调哭泣动作，未必说明悲伤持续多久。"
      }
    }
  }
});
