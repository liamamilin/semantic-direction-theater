// Batch 11: Communication and speech acts — first three directions rewritten with independent examples and patterns.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "陈述": {
    "definition": "说话者把命题、信息或观察用语言呈现给听者。陈述的核心是提供内容，不自动意味着内容已被证实，也不必然要求听者接受。",
    "structure": "说话者 → 组织命题 / 信息 → 听者获得可判断的内容",
    "focus": "say 通用地说出内容；state 正式明确陈述；tell 把信息传给接收者；remark 顺带评论；note 指出或记录值得注意的事实。",
    "context": "普通转述用 say；正式声明用 state；明确接收者用 tell；插入评论用 remark；报告或说明中指出事实用 note。",
    "contrast": "say 关注说出的内容，tell 通常需要接收者；state 更正式；remark 往往是补充评论；note 常带记录、提醒或指出事实的功能。",
    "examples": [
      {
        "en": "She said that the meeting had been postponed.",
        "zh": "她说会议已经延期。",
        "note": "say 可直接接 that 从句。"
      },
      {
        "en": "The report notes a sharp decline in revenue.",
        "zh": "报告指出收入大幅下降。",
        "note": "note 常用于书面材料中记录或指出事实。"
      }
    ],
    "forms": {
      "say": {
        "mechanism": "把话语内容表达出来，通常关注说了什么，而非听者是谁。",
        "pattern": "say + words / that-clause; say sth to sb",
        "en": "She said that the meeting had been postponed.",
        "zh": "她说会议已经延期。",
        "note": "say 后可接内容；若指出听者，用 say sth to sb。"
      },
      "state": {
        "mechanism": "以明确、正式的方式陈述事实、立场、规则或结论。",
        "pattern": "state + fact / position / that-clause",
        "en": "The contract states that payment is due within thirty days.",
        "zh": "合同规定款项应在三十天内支付。",
        "note": "state 常用于文件、声明和正式场合，语气比 say 更正式。"
      },
      "tell": {
        "mechanism": "把信息传达给特定接收者，突出信息到达谁那里。",
        "pattern": "tell + person + sth / tell + person + that-clause",
        "en": "Please tell the team that the deadline has changed.",
        "zh": "请告诉团队截止日期已经改变。",
        "note": "tell 通常要有接收者；不能照搬 say 的结构说 tell that...。"
      },
      "remark": {
        "mechanism": "在谈话中插入简短观察或评论，通常不是系统性陈述。",
        "pattern": "remark + that-clause; remark on / about sth",
        "en": "He remarked that the room seemed unusually quiet.",
        "zh": "他评论说房间似乎异常安静。",
        "note": "常用于顺带发表观察；可用 remark on/about 引出评论主题。"
      },
      "note": {
        "mechanism": "指出、记录或提醒读者注意某项事实，常见于报告、说明和学术文本。",
        "pattern": "note + noun / that-clause",
        "en": "The report notes a sharp decline in revenue.",
        "zh": "报告指出收入大幅下降。",
        "note": "note 常带记录或提示意味，不等同于一般口头说话。"
      }
    }
  },
  "断言": {
    "definition": "说话者提出一个命题，并把它作为真实或成立的主张。不同表达体现确定程度、论证立场、持续坚持或证据状态。",
    "structure": "说话者 → 提出命题 → 对命题真实性或立场承担不同程度的承诺",
    "focus": "claim 提出主张；assert 坚定断言；maintain 在质疑中坚持；contend 提出论辩性观点；allege 提出未证实指控；affirm 肯定确认。",
    "context": "中性转述主张用 claim；强调坚定立场用 assert；强调持续坚持用 maintain；正式论证用 contend；法律或争议中未证实指控用 allege；确认事实或承诺用 affirm。",
    "contrast": "claim 不保证主张属实；assert 强调说话者确信；maintain 有持续坚持意味；contend 常带论证；allege 明示尚未证实；affirm 是肯定确认而非提出指控。",
    "examples": [
      {
        "en": "The company claims that the device uses less energy.",
        "zh": "公司声称这款设备耗能更低。",
        "note": "claim 转述主张，但不替其真实性背书。"
      },
      {
        "en": "The researchers maintain that the effect is reproducible.",
        "zh": "研究人员坚持认为这一效应可以复现。",
        "note": "maintain 突出面对质疑仍持续坚持。"
      }
    ],
    "forms": {
      "claim": {
        "mechanism": "提出一个有待核实的主张，表达者与命题真实性之间保留一定距离。",
        "pattern": "claim + that-clause / claim to do / claim sth",
        "en": "The company claims that the device uses less energy.",
        "zh": "公司声称这款设备耗能更低。",
        "note": "claim 常用于转述主张，不暗示主张已经被证明。"
      },
      "assert": {
        "mechanism": "明确而有力地断言某事成立，强调说话者的确定立场。",
        "pattern": "assert + that-clause / assert sth",
        "en": "The report asserts that the policy caused the decline.",
        "zh": "报告断言这项政策导致了下降。",
        "note": "assert 比 claim 更强调坚定表达，但仍不代表事实必然正确。"
      },
      "maintain": {
        "mechanism": "在争论或质疑中持续坚持某个说法或立场。",
        "pattern": "maintain + that-clause",
        "en": "The researchers maintain that the effect is reproducible.",
        "zh": "研究人员坚持认为这一效应可以复现。",
        "note": "突出立场持续不变，常用于争议语境。"
      },
      "contend": {
        "mechanism": "提出需要论证的观点，常见于学术、法律或正式辩论。",
        "pattern": "contend + that-clause / contend that...",
        "en": "The authors contend that existing metrics overlook long-term costs.",
        "zh": "作者认为现有指标忽略了长期成本。",
        "note": "比 claim 更具论辩性，常隐含需要理由或证据支持。"
      },
      "allege": {
        "mechanism": "提出尚未证实的指控或不利说法，常涉及争议或法律事件。",
        "pattern": "allege + that-clause / allege sth against sb",
        "en": "Prosecutors allege that the records were altered before the audit.",
        "zh": "检方指称这些记录在审计前遭到篡改。",
        "note": "allege 特别提示这是指称，不应写成已证实事实。"
      },
      "affirm": {
        "mechanism": "明确肯定或确认某项事实、立场、权利或承诺。",
        "pattern": "affirm + noun / that-clause",
        "en": "The court affirmed that the original ruling would stand.",
        "zh": "法院确认原判继续有效。",
        "note": "affirm 是肯定确认，语义方向不同于 allegation。"
      }
    }
  },
  "描述": {
    "definition": "通过语言选择对象的特征、细节、结构或形象，使听者形成关于对象的表征。不同动词决定呈现角度和细节密度。",
    "structure": "对象 → 选择特征 / 细节 / 视角 → 语言呈现 → 听者形成表征",
    "focus": "describe 通用描述；portray 刻画人物或情境；depict 具体描绘；characterize 概括性质；outline 勾勒主要结构；sketch 简略勾画。",
    "context": "日常或客观描述用 describe；呈现人物形象或社会情境用 portray；绘画、图像或文字呈现用 depict；归纳典型特征用 characterize；概述结构用 outline；快速简述用 sketch。",
    "contrast": "describe 范围最广；portray 带有视角和塑造；depict 强调呈现画面；characterize 回答“有什么特征”；outline 只给骨架；sketch 强调简略、不展开。",
    "examples": [
      {
        "en": "The witness described the vehicle in detail.",
        "zh": "目击者详细描述了那辆车。",
        "note": "describe 可中性地呈现具体特征。"
      },
      {
        "en": "The documentary portrays life in a remote fishing village.",
        "zh": "这部纪录片描绘了偏远渔村的生活。",
        "note": "portray 强调通过选择的视角塑造整体形象。"
      }
    ],
    "forms": {
      "describe": {
        "mechanism": "用语言呈现对象的特征、细节或经历，范围最通用。",
        "pattern": "describe + person / thing; describe sth to sb",
        "en": "The witness described the vehicle in detail.",
        "zh": "目击者详细描述了那辆车。",
        "note": "describe 可接对象；不要说 describe about。"
      },
      "portray": {
        "mechanism": "通过特定视角和细节塑造人物、群体或情境的形象。",
        "pattern": "portray + person / situation / life as...",
        "en": "The documentary portrays life in a remote fishing village.",
        "zh": "这部纪录片描绘了偏远渔村的生活。",
        "note": "portray 常涉及呈现者的视角，不是完全无立场的罗列。"
      },
      "depict": {
        "mechanism": "把对象以视觉图像或具体文字场景呈现出来。",
        "pattern": "depict + scene / person / event",
        "en": "The mural depicts workers rebuilding the city after the flood.",
        "zh": "这幅壁画描绘了洪水后工人重建城市的场景。",
        "note": "常见于绘画、照片、电影或生动的文字呈现。"
      },
      "characterize": {
        "mechanism": "指出某人或某事具有哪些典型性质，强调归纳其特征。",
        "pattern": "characterize A as B; A be characterized by B",
        "en": "The study characterizes the region as economically diverse.",
        "zh": "这项研究将该地区描述为经济结构多样。",
        "note": "常用 characterize A as B 或 be characterized by。"
      },
      "outline": {
        "mechanism": "只呈现主要部分、步骤或论点的框架，不展开全部细节。",
        "pattern": "outline + plan / argument / process",
        "en": "The proposal outlines three stages of implementation.",
        "zh": "这份提案概述了实施的三个阶段。",
        "note": "outline 强调结构骨架和重点，细节通常留待后文。"
      },
      "sketch": {
        "mechanism": "用少量笔墨快速勾勒对象或观点，提供初步轮廓而非完整描述。",
        "pattern": "sketch + outline / profile / idea",
        "en": "In the introduction, the author sketches the history of the debate.",
        "zh": "作者在引言中简要勾勒了这场争论的历史。",
        "note": "sketch 可指绘制草图，也可比喻简略概述。"
      }
    }
  },
  "解释": {
    "definition": "把不清楚的内容、原因或机制转化为可理解的说明。",
    "structure": "待理解问题 → 补充原因 / 关系 / 步骤 → 形成可理解解释",
    "focus": "区分说明含义、消除歧义、逐项讲清、说明原因、正式阐明和使内容变清楚。",
    "context": "explain 通用解释；clarify 消除不清楚；spell out 详细讲明；account for 说明原因；elucidate 正式阐明；make clear 使清楚。",
    "contrast": "explain 通用解释；clarify 消除不清楚；spell out 详细讲明；account for 说明原因；elucidate 正式阐明；make clear 使清楚。",
    "examples": [
      {
        "en": "Could you explain how the system works?",
        "zh": "你能解释一下系统如何工作吗？",
        "note": "explain 聚焦让机制或含义可理解。"
      },
      {
        "en": "The note clarifies the difference between the two terms.",
        "zh": "这条注释澄清了两个术语之间的区别。",
        "note": "clarify 突出消除原有模糊。"
      }
    ],
    "forms": {
      "explain": {
        "mechanism": "说明原因、机制或含义，使其可理解。",
        "pattern": "explain + 内容 / 接收者 / 言语对象",
        "en": "Could you explain how the system works?",
        "zh": "你能解释一下系统如何工作吗？",
        "note": "explain 聚焦让机制或含义可理解。"
      },
      "clarify": {
        "mechanism": "消除已有信息中的模糊、歧义或误解。",
        "pattern": "clarify + 内容 / 接收者 / 言语对象",
        "en": "Could you explain how the system works?",
        "zh": "你能解释一下系统如何工作吗？",
        "note": "explain 聚焦让机制或含义可理解。"
      },
      "spell out": {
        "mechanism": "把隐含或复杂内容逐项说清楚。",
        "pattern": "spell out + 内容 / 接收者 / 言语对象",
        "en": "Could you explain how the system works?",
        "zh": "你能解释一下系统如何工作吗？",
        "note": "explain 聚焦让机制或含义可理解。"
      },
      "account for": {
        "mechanism": "解释某结果为何发生，也可表示占比。",
        "pattern": "account for + 内容 / 接收者 / 言语对象",
        "en": "Could you explain how the system works?",
        "zh": "你能解释一下系统如何工作吗？",
        "note": "explain 聚焦让机制或含义可理解。"
      },
      "elucidate": {
        "mechanism": "正式、深入地阐明复杂概念或关系。",
        "pattern": "elucidate + 内容 / 接收者 / 言语对象",
        "en": "Could you explain how the system works?",
        "zh": "你能解释一下系统如何工作吗？",
        "note": "explain 聚焦让机制或含义可理解。"
      },
      "make clear": {
        "mechanism": "使某点清楚明白，表达直接。",
        "pattern": "make clear + 内容 / 接收者 / 言语对象",
        "en": "Could you explain how the system works?",
        "zh": "你能解释一下系统如何工作吗？",
        "note": "explain 聚焦让机制或含义可理解。"
      }
    }
  },
  "告知": {
    "definition": "把信息有目的地传递给特定接收者，使对方知道某项事实或变化。",
    "structure": "信息来源 → 选择接收者 → 传递信息 → 接收者知情",
    "focus": "区分一般通知、正式告知、让某人知道、正式通报、补充背景，以及向团队做简报。",
    "context": "inform 通知并使知情；notify 正式通知；let know 口语告知；apprise 正式使了解；fill in 补充情况；brief 提供简明情况说明。",
    "contrast": "inform 通知并使知情；notify 正式通知；let know 口语告知；apprise 正式使了解；fill in 补充情况；brief 提供简明情况说明。",
    "examples": [
      {
        "en": "Please inform us of any changes.",
        "zh": "如有任何变化，请通知我们。",
        "note": "inform 常用于正式信息传达。"
      },
      {
        "en": "I'll let you know when the results arrive.",
        "zh": "结果出来后我会告诉你。",
        "note": "let someone know 是自然口语表达。"
      }
    ],
    "forms": {
      "inform": {
        "mechanism": "向某人提供信息，使其知情。",
        "pattern": "inform + 内容 / 接收者 / 言语对象",
        "en": "Please inform us of any changes.",
        "zh": "如有任何变化，请通知我们。",
        "note": "inform 常用于正式信息传达。"
      },
      "notify": {
        "mechanism": "正式通知某人某事，常用于机构和程序。",
        "pattern": "notify + 内容 / 接收者 / 言语对象",
        "en": "Please inform us of any changes.",
        "zh": "如有任何变化，请通知我们。",
        "note": "inform 常用于正式信息传达。"
      },
      "let know": {
        "mechanism": "自然口语中告诉某人信息。",
        "pattern": "let know + 内容 / 接收者 / 言语对象",
        "en": "Please inform us of any changes.",
        "zh": "如有任何变化，请通知我们。",
        "note": "inform 常用于正式信息传达。"
      },
      "apprise": {
        "mechanism": "正式使某人了解最新情况。",
        "pattern": "apprise + 内容 / 接收者 / 言语对象",
        "en": "Please inform us of any changes.",
        "zh": "如有任何变化，请通知我们。",
        "note": "inform 常用于正式信息传达。"
      },
      "fill in": {
        "mechanism": "向某人补充其尚不知道的背景或进展。",
        "pattern": "fill in + 内容 / 接收者 / 言语对象",
        "en": "Please inform us of any changes.",
        "zh": "如有任何变化，请通知我们。",
        "note": "inform 常用于正式信息传达。"
      },
      "brief": {
        "mechanism": "向某人提供简明、重点明确的情况说明。",
        "pattern": "brief + 内容 / 接收者 / 言语对象",
        "en": "Please inform us of any changes.",
        "zh": "如有任何变化，请通知我们。",
        "note": "inform 常用于正式信息传达。"
      }
    }
  },
  "命名": {
    "definition": "给对象指定名称、称呼或标签，使其可被识别和指称。",
    "structure": "对象 → 选择名称 / 标签 → 建立称谓 → 便于识别",
    "focus": "区分正式命名、日常称呼、赋予术语、起绰号、贴标签，以及为新生儿或新事物取名。",
    "context": "name 直接命名；call 称作；term 用某术语称呼；dub 起绰号或冠以称号；label 贴标签分类；christen 正式命名或为新事物命名。",
    "contrast": "name 直接命名；call 称作；term 用某术语称呼；dub 起绰号或冠以称号；label 贴标签分类；christen 正式命名或为新事物命名。",
    "examples": [
      {
        "en": "They named the project Aurora.",
        "zh": "他们把这个项目命名为 Aurora。",
        "note": "name 直接给出名称。"
      },
      {
        "en": "Critics dubbed the proposal a failure.",
        "zh": "批评者把这项提案称为失败之作。",
        "note": "dub 常带外界赋予称号的意味。"
      }
    ],
    "forms": {
      "name": {
        "mechanism": "直接给人、物或项目指定名称。",
        "pattern": "name + 内容 / 接收者 / 言语对象",
        "en": "They named the project Aurora.",
        "zh": "他们把这个项目命名为 Aurora。",
        "note": "name 直接给出名称。"
      },
      "call": {
        "mechanism": "用某个名称称呼对象，结构常为 call A B。",
        "pattern": "call + 内容 / 接收者 / 言语对象",
        "en": "They named the project Aurora.",
        "zh": "他们把这个项目命名为 Aurora。",
        "note": "name 直接给出名称。"
      },
      "term": {
        "mechanism": "用特定术语或类别名称指称某对象。",
        "pattern": "term + 内容 / 接收者 / 言语对象",
        "en": "They named the project Aurora.",
        "zh": "他们把这个项目命名为 Aurora。",
        "note": "name 直接给出名称。"
      },
      "dub": {
        "mechanism": "由外界赋予绰号、称号或评价性名称。",
        "pattern": "dub + 内容 / 接收者 / 言语对象",
        "en": "They named the project Aurora.",
        "zh": "他们把这个项目命名为 Aurora。",
        "note": "name 直接给出名称。"
      },
      "label": {
        "mechanism": "给对象贴上分类或评价标签。",
        "pattern": "label + 内容 / 接收者 / 言语对象",
        "en": "They named the project Aurora.",
        "zh": "他们把这个项目命名为 Aurora。",
        "note": "name 直接给出名称。"
      },
      "christen": {
        "mechanism": "为新生儿、船只或新事物正式命名。",
        "pattern": "christen + 内容 / 接收者 / 言语对象",
        "en": "They named the project Aurora.",
        "zh": "他们把这个项目命名为 Aurora。",
        "note": "name 直接给出名称。"
      }
    }
  },
  "否认": {
    "definition": "说话者拒绝承认某命题、行为或事实成立。否认可以针对事实本身，也可以针对他人提出的指控或论证。",
    "structure": "待确认命题 → 说话者拒绝承认 → 命题被否定 / 真实性受挑战",
    "focus": "区分否认做过某事、驳斥论点、指出矛盾、正式反驳以及否认指控。",
    "context": "deny 否认；refute 用证据驳倒；contradict 与说法相矛盾；gainsay 正式否认；rebut 针对论点作出反驳。",
    "contrast": "deny 否认；refute 用证据驳倒；contradict 与说法相矛盾；gainsay 正式否认；rebut 针对论点作出反驳。",
    "examples": [
      {
        "en": "He denied taking the documents.",
        "zh": "他否认拿走了文件。",
        "note": "deny 可以否认行为或事实。"
      },
      {
        "en": "The data refute the original hypothesis.",
        "zh": "数据驳斥了最初的假设。",
        "note": "refute 强调用证据证明论点不成立。"
      }
    ],
    "forms": {
      "deny": {
        "mechanism": "拒绝承认某行为、事实或指控。",
        "pattern": "deny + 内容 / 接收者 / 言语对象",
        "en": "He denied taking the documents.",
        "zh": "他否认拿走了文件。",
        "note": "deny 可以否认行为或事实。"
      },
      "refute": {
        "mechanism": "用证据或论证证明某主张错误。",
        "pattern": "refute + 内容 / 接收者 / 言语对象",
        "en": "He denied taking the documents.",
        "zh": "他否认拿走了文件。",
        "note": "deny 可以否认行为或事实。"
      },
      "contradict": {
        "mechanism": "与另一说法直接矛盾，也可指出其不一致。",
        "pattern": "contradict + 内容 / 接收者 / 言语对象",
        "en": "He denied taking the documents.",
        "zh": "他否认拿走了文件。",
        "note": "deny 可以否认行为或事实。"
      },
      "gainsay": {
        "mechanism": "正式或文学化地否认、反驳。",
        "pattern": "gainsay + 内容 / 接收者 / 言语对象",
        "en": "He denied taking the documents.",
        "zh": "他否认拿走了文件。",
        "note": "deny 可以否认行为或事实。"
      },
      "rebut": {
        "mechanism": "针对对方论点或指控提出反驳。",
        "pattern": "rebut + 内容 / 接收者 / 言语对象",
        "en": "He denied taking the documents.",
        "zh": "他否认拿走了文件。",
        "note": "deny 可以否认行为或事实。"
      }
    }
  },
  "宣告": {
    "definition": "以公开、正式或权威的方式宣布某项决定、状态或事实，使其进入公共认知或生效。",
    "structure": "宣告者 → 公开表达 → 听众知悉 / 制度状态改变",
    "focus": "区分一般宣布、正式声明、公开宣示、权威裁定，以及郑重宣布某种身份或结果。",
    "context": "announce 一般宣布；declare 正式声明或宣布；proclaim 公开郑重宣告；pronounce 权威宣布或作出判定。",
    "contrast": "announce 一般宣布；declare 正式声明或宣布；proclaim 公开郑重宣告；pronounce 权威宣布或作出判定。",
    "examples": [
      {
        "en": "The university announced the new policy.",
        "zh": "大学宣布了新政策。",
        "note": "announce 是一般公开发布信息。"
      },
      {
        "en": "The court declared the contract invalid.",
        "zh": "法院宣告合同无效。",
        "note": "declare 常带正式裁定或明确宣布状态的意味。"
      }
    ],
    "forms": {
      "announce": {
        "mechanism": "向公众或相关群体发布新消息。",
        "pattern": "announce + 内容 / 接收者 / 言语对象",
        "en": "The university announced the new policy.",
        "zh": "大学宣布了新政策。",
        "note": "announce 是一般公开发布信息。"
      },
      "declare": {
        "mechanism": "正式宣布某状态、决定或判断。",
        "pattern": "declare + 内容 / 接收者 / 言语对象",
        "en": "The university announced the new policy.",
        "zh": "大学宣布了新政策。",
        "note": "announce 是一般公开发布信息。"
      },
      "proclaim": {
        "mechanism": "公开、郑重地宣告，语气更强。",
        "pattern": "proclaim + 内容 / 接收者 / 言语对象",
        "en": "The university announced the new policy.",
        "zh": "大学宣布了新政策。",
        "note": "announce 是一般公开发布信息。"
      },
      "pronounce": {
        "mechanism": "由有权者作出正式判定或宣布。",
        "pattern": "pronounce + 内容 / 接收者 / 言语对象",
        "en": "The university announced the new policy.",
        "zh": "大学宣布了新政策。",
        "note": "announce 是一般公开发布信息。"
      }
    }
  },
  "教授": {
    "definition": "有组织地传授知识、技能或方法，使学习者形成理解和操作能力。",
    "structure": "教师 / 教学者 → 组织内容与练习 → 学习者理解 / 掌握",
    "focus": "区分课堂教学、技能训练、一对一辅导、全面教育，以及围绕某门课程进行指导。",
    "context": "teach 通用教学；train 强调技能训练；tutor 一对一或小组辅导；educate 强调系统培养。",
    "contrast": "teach 通用教学；train 强调技能训练；tutor 一对一或小组辅导；educate 强调系统培养。",
    "examples": [
      {
        "en": "She teaches mathematics at a local school.",
        "zh": "她在当地一所学校教数学。",
        "note": "teach 直接说明教学内容或对象。"
      },
      {
        "en": "The program trains technicians to maintain the equipment.",
        "zh": "该项目培训技术人员维护设备。",
        "note": "train 突出可执行技能和训练过程。"
      }
    ],
    "forms": {
      "teach": {
        "mechanism": "传授知识或课程内容。",
        "pattern": "teach + 内容 / 接收者 / 言语对象",
        "en": "She teaches mathematics at a local school.",
        "zh": "她在当地一所学校教数学。",
        "note": "teach 直接说明教学内容或对象。"
      },
      "train": {
        "mechanism": "通过练习培养可执行技能。",
        "pattern": "train + 内容 / 接收者 / 言语对象",
        "en": "She teaches mathematics at a local school.",
        "zh": "她在当地一所学校教数学。",
        "note": "teach 直接说明教学内容或对象。"
      },
      "tutor": {
        "mechanism": "对个人或小组进行针对性辅导。",
        "pattern": "tutor + 内容 / 接收者 / 言语对象",
        "en": "She teaches mathematics at a local school.",
        "zh": "她在当地一所学校教数学。",
        "note": "teach 直接说明教学内容或对象。"
      },
      "educate": {
        "mechanism": "系统培养知识、能力和判断力。",
        "pattern": "educate + 内容 / 接收者 / 言语对象",
        "en": "She teaches mathematics at a local school.",
        "zh": "她在当地一所学校教数学。",
        "note": "teach 直接说明教学内容或对象。"
      }
    }
  },
  "询问": {
    "definition": "说话者提出问题，以获得信息、确认事实或了解某人的情况。",
    "structure": "信息缺口 → 提出问题 → 对方提供回答 / 信息",
    "focus": "区分日常提问、正式调查、质疑某说法、正式查询，以及询问某人的近况。",
    "context": "ask 最通用；inquire 较正式地询问；question 质疑或盘问；query 正式提出疑问；ask after 询问某人近况。",
    "contrast": "ask 最通用；inquire 较正式地询问；question 质疑或盘问；query 正式提出疑问；ask after 询问某人近况。",
    "examples": [
      {
        "en": "She asked where the station was.",
        "zh": "她问车站在哪里。",
        "note": "ask 是最通用的提问动词。"
      },
      {
        "en": "The auditor queried the accuracy of the figures.",
        "zh": "审计人员质疑了这些数字的准确性。",
        "note": "query 在此表示对准确性提出疑问。"
      }
    ],
    "forms": {
      "ask": {
        "mechanism": "提出问题以获得信息。",
        "pattern": "ask + 内容 / 接收者 / 言语对象",
        "en": "She asked where the station was.",
        "zh": "她问车站在哪里。",
        "note": "ask 是最通用的提问动词。"
      },
      "inquire": {
        "mechanism": "较正式地询问或调查情况。",
        "pattern": "inquire + 内容 / 接收者 / 言语对象",
        "en": "She asked where the station was.",
        "zh": "她问车站在哪里。",
        "note": "ask 是最通用的提问动词。"
      },
      "question": {
        "mechanism": "提出问题，也可表示质疑某事的真实性。",
        "pattern": "question + 内容 / 接收者 / 言语对象",
        "en": "She asked where the station was.",
        "zh": "她问车站在哪里。",
        "note": "ask 是最通用的提问动词。"
      },
      "query": {
        "mechanism": "对信息、数据或决定提出正式疑问。",
        "pattern": "query + 内容 / 接收者 / 言语对象",
        "en": "She asked where the station was.",
        "zh": "她问车站在哪里。",
        "note": "ask 是最通用的提问动词。"
      },
      "ask after": {
        "mechanism": "询问某人的健康或近况。",
        "pattern": "ask after + 内容 / 接收者 / 言语对象",
        "en": "She asked where the station was.",
        "zh": "她问车站在哪里。",
        "note": "ask 是最通用的提问动词。"
      }
    }
  },
  "应答": {
    "definition": "接收问题、请求或言语行为后，作出相应回应。回应可以提供答案、表达立场、反击或接续对话。",
    "structure": "收到问题 / 言语 → 形成回应 → 将回应传回对方",
    "focus": "区分回答问题、一般回复、对事件作出反应、尖锐回嘴，以及在对话中接着回应。",
    "context": "answer 提供答案；reply 一般回复；respond 对情况作出回应；retort 尖锐回嘴；rejoin 接着反驳或回应。",
    "contrast": "answer 提供答案；reply 一般回复；respond 对情况作出回应；retort 尖锐回嘴；rejoin 接着反驳或回应。",
    "examples": [
      {
        "en": "He answered all the questions.",
        "zh": "他回答了所有问题。",
        "note": "answer 强调问题得到答案。"
      },
      {
        "en": "The company responded to the complaint within a day.",
        "zh": "公司在一天内回应了投诉。",
        "note": "respond 范围更广，可回应事件或情况。"
      }
    ],
    "forms": {
      "answer": {
        "mechanism": "针对问题给出答案或解决回应。",
        "pattern": "answer + 内容 / 接收者 / 言语对象",
        "en": "He answered all the questions.",
        "zh": "他回答了所有问题。",
        "note": "answer 强调问题得到答案。"
      },
      "reply": {
        "mechanism": "对信息或言语作出回复。",
        "pattern": "reply + 内容 / 接收者 / 言语对象",
        "en": "He answered all the questions.",
        "zh": "他回答了所有问题。",
        "note": "answer 强调问题得到答案。"
      },
      "respond": {
        "mechanism": "对问题、事件或情况作出反应。",
        "pattern": "respond + 内容 / 接收者 / 言语对象",
        "en": "He answered all the questions.",
        "zh": "他回答了所有问题。",
        "note": "answer 强调问题得到答案。"
      },
      "retort": {
        "mechanism": "迅速而尖锐地回嘴。",
        "pattern": "retort + 内容 / 接收者 / 言语对象",
        "en": "He answered all the questions.",
        "zh": "他回答了所有问题。",
        "note": "answer 强调问题得到答案。"
      },
      "rejoin": {
        "mechanism": "在对话或争论中接着回应，常带反驳。",
        "pattern": "rejoin + 内容 / 接收者 / 言语对象",
        "en": "He answered all the questions.",
        "zh": "他回答了所有问题。",
        "note": "answer 强调问题得到答案。"
      }
    }
  },
  "指令": {
    "definition": "说话者通过命令、要求或操作说明，规定接收者应执行的动作。",
    "structure": "发出者 → 表达行动要求 → 接收者执行 / 遵循",
    "focus": "区分权威命令、正式指挥、操作说明、安排方向，以及较旧或正式的命令表达。",
    "context": "order 命令；command 强调权威；instruct 提供具体操作指示；direct 指挥或指定行动；bid 较正式或文学化地命令。",
    "contrast": "order 命令；command 强调权威；instruct 提供具体操作指示；direct 指挥或指定行动；bid 较正式或文学化地命令。",
    "examples": [
      {
        "en": "The supervisor ordered everyone to leave.",
        "zh": "主管命令所有人离开。",
        "note": "order 直接表达命令。"
      },
      {
        "en": "The manual instructs users to restart the device.",
        "zh": "手册指示用户重新启动设备。",
        "note": "instruct 常用于步骤和操作说明。"
      }
    ],
    "forms": {
      "order": {
        "mechanism": "以命令方式要求执行某动作。",
        "pattern": "order + 内容 / 接收者 / 言语对象",
        "en": "The supervisor ordered everyone to leave.",
        "zh": "主管命令所有人离开。",
        "note": "order 直接表达命令。"
      },
      "command": {
        "mechanism": "以权威身份发出命令或指挥。",
        "pattern": "command + 内容 / 接收者 / 言语对象",
        "en": "The supervisor ordered everyone to leave.",
        "zh": "主管命令所有人离开。",
        "note": "order 直接表达命令。"
      },
      "instruct": {
        "mechanism": "说明应如何操作或执行步骤。",
        "pattern": "instruct + 内容 / 接收者 / 言语对象",
        "en": "The supervisor ordered everyone to leave.",
        "zh": "主管命令所有人离开。",
        "note": "order 直接表达命令。"
      },
      "direct": {
        "mechanism": "指示某人采取行动或指挥其方向。",
        "pattern": "direct + 内容 / 接收者 / 言语对象",
        "en": "The supervisor ordered everyone to leave.",
        "zh": "主管命令所有人离开。",
        "note": "order 直接表达命令。"
      },
      "bid": {
        "mechanism": "较正式或文学化地命令、要求。",
        "pattern": "bid + 内容 / 接收者 / 言语对象",
        "en": "The supervisor ordered everyone to leave.",
        "zh": "主管命令所有人离开。",
        "note": "order 直接表达命令。"
      }
    }
  },
  "请求": {
    "definition": "说话者向对方表达希望对方提供某物、采取行动或给予帮助。请求强度从礼貌询问到迫切恳求不等。",
    "structure": "请求者 → 表达所需行动 / 资源 → 接收者决定是否满足",
    "focus": "区分礼貌请求、索取某物、恳求、强烈哀求，以及向机构或公众呼吁。",
    "context": "request 较正式；ask for 日常索取；beg 迫切请求；plead 强烈恳求；appeal for 公开呼吁。",
    "contrast": "request 较正式；ask for 日常索取；beg 迫切请求；plead 强烈恳求；appeal for 公开呼吁。",
    "examples": [
      {
        "en": "She requested an extension.",
        "zh": "她请求延期。",
        "note": "request 语气较正式。"
      },
      {
        "en": "Residents appealed for emergency assistance.",
        "zh": "居民呼吁提供紧急援助。",
        "note": "appeal for 常面向机构或公众提出呼吁。"
      }
    ],
    "forms": {
      "request": {
        "mechanism": "礼貌或正式地提出请求。",
        "pattern": "request + 内容 / 接收者 / 言语对象",
        "en": "She requested an extension.",
        "zh": "她请求延期。",
        "note": "request 语气较正式。"
      },
      "ask for": {
        "mechanism": "日常表达索取某物或某种帮助。",
        "pattern": "ask for + 内容 / 接收者 / 言语对象",
        "en": "She requested an extension.",
        "zh": "她请求延期。",
        "note": "request 语气较正式。"
      },
      "beg": {
        "mechanism": "迫切、恳切地请求，常暗示弱势或急切。",
        "pattern": "beg + 内容 / 接收者 / 言语对象",
        "en": "She requested an extension.",
        "zh": "她请求延期。",
        "note": "request 语气较正式。"
      },
      "plead": {
        "mechanism": "强烈恳求，突出情感和紧迫性。",
        "pattern": "plead + 内容 / 接收者 / 言语对象",
        "en": "She requested an extension.",
        "zh": "她请求延期。",
        "note": "request 语气较正式。"
      },
      "appeal for": {
        "mechanism": "向公众或机构呼吁提供帮助或支持。",
        "pattern": "appeal for + 内容 / 接收者 / 言语对象",
        "en": "She requested an extension.",
        "zh": "她请求延期。",
        "note": "request 语气较正式。"
      }
    }
  },
  "建议": {
    "definition": "说话者提出一条行动路径或判断，供对方考虑，而非直接强制执行。",
    "structure": "问题 / 目标 → 提出可选方案 → 接收者评估是否采纳",
    "focus": "区分提出想法、提供个人建议、正式推荐、提出计划，以及强烈敦促。",
    "context": "suggest 提出想法；advise 提供建议；recommend 推荐方案；propose 正式提出计划；urge 强烈敦促。",
    "contrast": "suggest 提出想法；advise 提供建议；recommend 推荐方案；propose 正式提出计划；urge 强烈敦促。",
    "examples": [
      {
        "en": "I suggest taking a short break.",
        "zh": "我建议休息一会儿。",
        "note": "suggest 提出可考虑的想法。"
      },
      {
        "en": "Doctors advise patients to exercise regularly.",
        "zh": "医生建议患者定期锻炼。",
        "note": "advise 常由具备经验或专业知识者给出建议。"
      }
    ],
    "forms": {
      "suggest": {
        "mechanism": "提出可考虑的想法或行动方案。",
        "pattern": "suggest + 内容 / 接收者 / 言语对象",
        "en": "I suggest taking a short break.",
        "zh": "我建议休息一会儿。",
        "note": "suggest 提出可考虑的想法。"
      },
      "advise": {
        "mechanism": "基于经验或专业判断向某人提供建议。",
        "pattern": "advise + 内容 / 接收者 / 言语对象",
        "en": "I suggest taking a short break.",
        "zh": "我建议休息一会儿。",
        "note": "suggest 提出可考虑的想法。"
      },
      "recommend": {
        "mechanism": "明确推荐某方案或选项。",
        "pattern": "recommend + 内容 / 接收者 / 言语对象",
        "en": "I suggest taking a short break.",
        "zh": "我建议休息一会儿。",
        "note": "suggest 提出可考虑的想法。"
      },
      "propose": {
        "mechanism": "正式提出计划、安排或解决方案。",
        "pattern": "propose + 内容 / 接收者 / 言语对象",
        "en": "I suggest taking a short break.",
        "zh": "我建议休息一会儿。",
        "note": "suggest 提出可考虑的想法。"
      },
      "urge": {
        "mechanism": "强烈敦促某人采取行动。",
        "pattern": "urge + 内容 / 接收者 / 言语对象",
        "en": "I suggest taking a short break.",
        "zh": "我建议休息一会儿。",
        "note": "suggest 提出可考虑的想法。"
      }
    }
  },
  "警告": {
    "definition": "说话者向接收者指出潜在危险、风险或不良后果，促使对方提高警惕或改变行为。",
    "structure": "风险 / 危险 → 发出警示 → 接收者注意 / 采取防范",
    "focus": "区分一般警告、谨慎提醒、发出即时警报，以及提前预警。",
    "context": "warn 通用警告；caution 提醒谨慎；alert 使人注意紧急风险；forewarn 提前告知风险。",
    "contrast": "warn 通用警告；caution 提醒谨慎；alert 使人注意紧急风险；forewarn 提前告知风险。",
    "examples": [
      {
        "en": "They warned us about the storm.",
        "zh": "他们警告我们注意暴风雨。",
        "note": "warn 直接传达危险或后果。"
      },
      {
        "en": "The label cautions users against mixing the chemicals.",
        "zh": "标签提醒用户不要混合这些化学品。",
        "note": "caution 常强调谨慎避免某行为。"
      }
    ],
    "forms": {
      "warn": {
        "mechanism": "提醒某人注意危险或不良后果。",
        "pattern": "warn + 内容 / 接收者 / 言语对象",
        "en": "They warned us about the storm.",
        "zh": "他们警告我们注意暴风雨。",
        "note": "warn 直接传达危险或后果。"
      },
      "caution": {
        "mechanism": "提醒谨慎，避免特定行为或风险。",
        "pattern": "caution + 内容 / 接收者 / 言语对象",
        "en": "They warned us about the storm.",
        "zh": "他们警告我们注意暴风雨。",
        "note": "warn 直接传达危险或后果。"
      },
      "alert": {
        "mechanism": "使某人立即注意到紧急情况或风险。",
        "pattern": "alert + 内容 / 接收者 / 言语对象",
        "en": "They warned us about the storm.",
        "zh": "他们警告我们注意暴风雨。",
        "note": "warn 直接传达危险或后果。"
      },
      "forewarn": {
        "mechanism": "提前告知可能出现的危险或困难。",
        "pattern": "forewarn + 内容 / 接收者 / 言语对象",
        "en": "They warned us about the storm.",
        "zh": "他们警告我们注意暴风雨。",
        "note": "warn 直接传达危险或后果。"
      }
    }
  },
  "邀请": {
    "definition": "说话者邀请某人参与活动、到某处或加入某种安排，给予对方接受或拒绝的选择。",
    "structure": "邀请者 → 提出参与机会 → 被邀请者决定是否参加",
    "focus": "区分正式邀请、请某人来家中、非正式邀请到访，以及招待来宾。",
    "context": "invite 通用邀请；ask over/round 口语化请人到家；have over 表示邀请并接待。",
    "contrast": "invite 通用邀请；ask over/round 口语化请人到家；have over 表示邀请并接待。",
    "examples": [
      {
        "en": "We invited them to the conference.",
        "zh": "我们邀请他们参加会议。",
        "note": "invite 可用于活动、场合和参与。"
      },
      {
        "en": "Why don't you ask her over for dinner?",
        "zh": "你为什么不邀请她来家里吃晚饭？",
        "note": "ask over 强调到自己所在的地方。"
      }
    ],
    "forms": {
      "invite": {
        "mechanism": "邀请某人参与活动或到某处。",
        "pattern": "invite + 内容 / 接收者 / 言语对象",
        "en": "We invited them to the conference.",
        "zh": "我们邀请他们参加会议。",
        "note": "invite 可用于活动、场合和参与。"
      },
      "ask over": {
        "mechanism": "口语化地邀请某人到自己家或所在处。",
        "pattern": "ask over + 内容 / 接收者 / 言语对象",
        "en": "We invited them to the conference.",
        "zh": "我们邀请他们参加会议。",
        "note": "invite 可用于活动、场合和参与。"
      },
      "ask round": {
        "mechanism": "英式口语，邀请某人到家中或聚会。",
        "pattern": "ask round + 内容 / 接收者 / 言语对象",
        "en": "We invited them to the conference.",
        "zh": "我们邀请他们参加会议。",
        "note": "invite 可用于活动、场合和参与。"
      },
      "have over": {
        "mechanism": "邀请并接待某人到家中或某场合。",
        "pattern": "have over + 内容 / 接收者 / 言语对象",
        "en": "We invited them to the conference.",
        "zh": "我们邀请他们参加会议。",
        "note": "invite 可用于活动、场合和参与。"
      }
    }
  },
  "抱怨": {
    "definition": "说话者表达对某种情况、行为或服务的不满，希望对方注意、解释或改正。",
    "structure": "不满意 → 语言表达不满 → 对方知悉 / 可能采取行动",
    "focus": "区分正式投诉、低声抱怨、口语牢骚，以及持续挑剔或发牢骚。",
    "context": "complain 通用抱怨；grumble 低声不满；moan about 口语抱怨；grouse 非正式牢骚。",
    "contrast": "complain 通用抱怨；grumble 低声不满；moan about 口语抱怨；grouse 非正式牢骚。",
    "examples": [
      {
        "en": "Customers complained about the poor service.",
        "zh": "顾客抱怨服务质量差。",
        "note": "complain 是一般投诉或表达不满。"
      },
      {
        "en": "He kept grumbling about the delay.",
        "zh": "他一直在嘟囔延误的事。",
        "note": "grumble 常带低声、反复的不满。"
      }
    ],
    "forms": {
      "complain": {
        "mechanism": "表达不满或提出正式投诉。",
        "pattern": "complain + 内容 / 接收者 / 言语对象",
        "en": "Customers complained about the poor service.",
        "zh": "顾客抱怨服务质量差。",
        "note": "complain 是一般投诉或表达不满。"
      },
      "grumble": {
        "mechanism": "低声、反复地表达不满。",
        "pattern": "grumble + 内容 / 接收者 / 言语对象",
        "en": "Customers complained about the poor service.",
        "zh": "顾客抱怨服务质量差。",
        "note": "complain 是一般投诉或表达不满。"
      },
      "moan about": {
        "mechanism": "口语化地抱怨某事，常带反复牢骚。",
        "pattern": "moan about + 内容 / 接收者 / 言语对象",
        "en": "Customers complained about the poor service.",
        "zh": "顾客抱怨服务质量差。",
        "note": "complain 是一般投诉或表达不满。"
      },
      "grouse": {
        "mechanism": "非正式地抱怨或发牢骚。",
        "pattern": "grouse + 内容 / 接收者 / 言语对象",
        "en": "Customers complained about the poor service.",
        "zh": "顾客抱怨服务质量差。",
        "note": "complain 是一般投诉或表达不满。"
      }
    }
  },
  "承诺": {
    "definition": "说话者公开或明确表示未来会履行某项行动、义务或保证。承诺会让说话者承担一定责任。",
    "structure": "承诺者 → 表达未来行动 / 结果 → 形成责任预期",
    "focus": "区分一般承诺、公开誓言、郑重发誓、承担任务，以及对结果作出保证。",
    "context": "promise 通用承诺；pledge 公开郑重承诺；vow 强烈誓言；swear 发誓保证；undertake 正式承担；guarantee 保证结果或质量。",
    "contrast": "promise 通用承诺；pledge 公开郑重承诺；vow 强烈誓言；swear 发誓保证；undertake 正式承担；guarantee 保证结果或质量。",
    "examples": [
      {
        "en": "I promise to send the report tomorrow.",
        "zh": "我承诺明天发送报告。",
        "note": "promise 是最常用承诺表达。"
      },
      {
        "en": "The company pledged to reduce emissions.",
        "zh": "公司承诺减少排放。",
        "note": "pledge 常用于公开或机构承诺。"
      }
    ],
    "forms": {
      "promise": {
        "mechanism": "表示未来会做某事或保证某结果。",
        "pattern": "promise + 内容 / 接收者 / 言语对象",
        "en": "I promise to send the report tomorrow.",
        "zh": "我承诺明天发送报告。",
        "note": "promise 是最常用承诺表达。"
      },
      "pledge": {
        "mechanism": "公开、郑重地作出承诺。",
        "pattern": "pledge + 内容 / 接收者 / 言语对象",
        "en": "I promise to send the report tomorrow.",
        "zh": "我承诺明天发送报告。",
        "note": "promise 是最常用承诺表达。"
      },
      "vow": {
        "mechanism": "以强烈情感或郑重态度发誓。",
        "pattern": "vow + 内容 / 接收者 / 言语对象",
        "en": "I promise to send the report tomorrow.",
        "zh": "我承诺明天发送报告。",
        "note": "promise 是最常用承诺表达。"
      },
      "swear": {
        "mechanism": "发誓保证某事属实或一定会做。",
        "pattern": "swear + 内容 / 接收者 / 言语对象",
        "en": "I promise to send the report tomorrow.",
        "zh": "我承诺明天发送报告。",
        "note": "promise 是最常用承诺表达。"
      },
      "undertake": {
        "mechanism": "正式承担某任务或义务。",
        "pattern": "undertake + 内容 / 接收者 / 言语对象",
        "en": "I promise to send the report tomorrow.",
        "zh": "我承诺明天发送报告。",
        "note": "promise 是最常用承诺表达。"
      },
      "guarantee": {
        "mechanism": "对结果、质量或履行作出保证。",
        "pattern": "guarantee + 内容 / 接收者 / 言语对象",
        "en": "I promise to send the report tomorrow.",
        "zh": "我承诺明天发送报告。",
        "note": "promise 是最常用承诺表达。"
      }
    }
  },
  "同意": {
    "definition": "说话者接受他人观点、提议或安排，表达立场一致或许可。",
    "structure": "提议 / 观点 → 接收者认可 → 形成一致立场 / 安排",
    "focus": "区分一般赞同、观点一致、正式认可，以及非正式地配合某安排。",
    "context": "agree 通用同意；concur 较正式地意见一致；assent 正式表示赞同或许可；go along with 表示接受并配合。",
    "contrast": "agree 通用同意；concur 较正式地意见一致；assent 正式表示赞同或许可；go along with 表示接受并配合。",
    "examples": [
      {
        "en": "I agree with your assessment.",
        "zh": "我同意你的判断。",
        "note": "agree 是最通用表达。"
      },
      {
        "en": "The committee assented to the proposal.",
        "zh": "委员会同意了这项提案。",
        "note": "assent 较正式，常用于程序或机构决议。"
      }
    ],
    "forms": {
      "agree": {
        "mechanism": "表达观点一致或接受某提议。",
        "pattern": "agree + 内容 / 接收者 / 言语对象",
        "en": "I agree with your assessment.",
        "zh": "我同意你的判断。",
        "note": "agree 是最通用表达。"
      },
      "concur": {
        "mechanism": "较正式地表示意见一致。",
        "pattern": "concur + 内容 / 接收者 / 言语对象",
        "en": "I agree with your assessment.",
        "zh": "我同意你的判断。",
        "note": "agree 是最通用表达。"
      },
      "assent": {
        "mechanism": "正式给予同意或认可。",
        "pattern": "assent + 内容 / 接收者 / 言语对象",
        "en": "I agree with your assessment.",
        "zh": "我同意你的判断。",
        "note": "agree 是最通用表达。"
      },
      "go along with": {
        "mechanism": "接受某安排并配合执行，不一定完全赞同。",
        "pattern": "go along with + 内容 / 接收者 / 言语对象",
        "en": "I agree with your assessment.",
        "zh": "我同意你的判断。",
        "note": "agree 是最通用表达。"
      }
    }
  },
  "反对": {
    "definition": "说话者表达不同意见、不接受某主张或阻止某行动，反对可以是观点分歧也可以是公开抗议。",
    "structure": "他人主张 / 行动 → 形成不同立场 → 表达异议 / 采取反对行动",
    "focus": "区分一般不同意、正式提出异议、公开持异议、针对某点提出问题，以及直接反对某行动。",
    "context": "disagree 表示意见不同；object 正式提出异议；dissent 表示持不同意见；take issue with 针对某点提出异议；protest 公开抗议；oppose 主动反对。",
    "contrast": "disagree 表示意见不同；object 正式提出异议；dissent 表示持不同意见；take issue with 针对某点提出异议；protest 公开抗议；oppose 主动反对。",
    "examples": [
      {
        "en": "Several members disagreed with the decision.",
        "zh": "几名成员不同意这项决定。",
        "note": "disagree 表达观点不一致。"
      },
      {
        "en": "Residents protested against the construction plan.",
        "zh": "居民抗议这项建设计划。",
        "note": "protest 强调公开表达反对。"
      }
    ],
    "forms": {
      "disagree": {
        "mechanism": "表达观点或判断不一致。",
        "pattern": "disagree + 内容 / 接收者 / 言语对象",
        "en": "Several members disagreed with the decision.",
        "zh": "几名成员不同意这项决定。",
        "note": "disagree 表达观点不一致。"
      },
      "object": {
        "mechanism": "正式提出异议，常用 object to。",
        "pattern": "object + 内容 / 接收者 / 言语对象",
        "en": "Several members disagreed with the decision.",
        "zh": "几名成员不同意这项决定。",
        "note": "disagree 表达观点不一致。"
      },
      "dissent": {
        "mechanism": "公开表达不同意见，常见于集体决策。",
        "pattern": "dissent + 内容 / 接收者 / 言语对象",
        "en": "Several members disagreed with the decision.",
        "zh": "几名成员不同意这项决定。",
        "note": "disagree 表达观点不一致。"
      },
      "take issue": {
        "mechanism": "针对某个说法或做法提出异议。",
        "pattern": "take issue + 内容 / 接收者 / 言语对象",
        "en": "Several members disagreed with the decision.",
        "zh": "几名成员不同意这项决定。",
        "note": "disagree 表达观点不一致。"
      },
      "protest": {
        "mechanism": "公开、强烈地表达反对。",
        "pattern": "protest + 内容 / 接收者 / 言语对象",
        "en": "Several members disagreed with the decision.",
        "zh": "几名成员不同意这项决定。",
        "note": "disagree 表达观点不一致。"
      },
      "oppose": {
        "mechanism": "主动反对某政策、行动或方案。",
        "pattern": "oppose + 内容 / 接收者 / 言语对象",
        "en": "Several members disagreed with the decision.",
        "zh": "几名成员不同意这项决定。",
        "note": "disagree 表达观点不一致。"
      }
    }
  },
  "讨论": {
    "definition": "多方围绕某主题交换信息、观点和理由，以理解问题或形成判断。",
    "structure": "共同主题 → 多方表达观点 / 证据 → 比较与回应 → 形成理解或决定",
    "focus": "区分一般讨论、共同商议、正式辩论，以及围绕某话题交谈。",
    "context": "discuss 通用讨论；talk over 商议并权衡；debate 有对立论点；talk about 日常谈论。",
    "contrast": "discuss 通用讨论；talk over 商议并权衡；debate 有对立论点；talk about 日常谈论。",
    "examples": [
      {
        "en": "We discussed the proposal in detail.",
        "zh": "我们详细讨论了这项提案。",
        "note": "discuss 直接以讨论主题作宾语。"
      },
      {
        "en": "The board debated whether to expand overseas.",
        "zh": "董事会辩论了是否要向海外扩张。",
        "note": "debate 突出不同立场之间的论证。"
      }
    ],
    "forms": {
      "discuss": {
        "mechanism": "围绕主题交换观点和信息。",
        "pattern": "discuss + 内容 / 接收者 / 言语对象",
        "en": "We discussed the proposal in detail.",
        "zh": "我们详细讨论了这项提案。",
        "note": "discuss 直接以讨论主题作宾语。"
      },
      "talk over": {
        "mechanism": "共同商量并权衡方案。",
        "pattern": "talk over + 内容 / 接收者 / 言语对象",
        "en": "We discussed the proposal in detail.",
        "zh": "我们详细讨论了这项提案。",
        "note": "discuss 直接以讨论主题作宾语。"
      },
      "debate": {
        "mechanism": "围绕有分歧的议题展开论证。",
        "pattern": "debate + 内容 / 接收者 / 言语对象",
        "en": "We discussed the proposal in detail.",
        "zh": "我们详细讨论了这项提案。",
        "note": "discuss 直接以讨论主题作宾语。"
      },
      "talk about": {
        "mechanism": "日常谈论某个主题。",
        "pattern": "talk about + 内容 / 接收者 / 言语对象",
        "en": "We discussed the proposal in detail.",
        "zh": "我们详细讨论了这项提案。",
        "note": "discuss 直接以讨论主题作宾语。"
      }
    }
  },
  "称赞": {
    "definition": "说话者对某人的行为、能力或成果作出正面评价，表达认可或赞赏。",
    "structure": "对象 / 行为 → 正面评价 → 接收者获得认可",
    "focus": "区分一般赞扬、正式表彰、公开喝彩、广泛赞誉、说某人好话，以及具体赞美某项表现。",
    "context": "praise 通用称赞；commend 正式表扬；applaud 公开赞许；acclaim 高度赞誉；speak well of 说某人好话；compliment 给予具体赞美。",
    "contrast": "praise 通用称赞；commend 正式表扬；applaud 公开赞许；acclaim 高度赞誉；speak well of 说某人好话；compliment 给予具体赞美。",
    "examples": [
      {
        "en": "The manager praised her work.",
        "zh": "经理称赞了她的工作。",
        "note": "praise 可直接评价人或成果。"
      },
      {
        "en": "Critics acclaimed the film as a masterpiece.",
        "zh": "评论家盛赞这部电影是杰作。",
        "note": "acclaim 强度较高，常用于公众评价。"
      }
    ],
    "forms": {
      "praise": {
        "mechanism": "正面评价某人或成果。",
        "pattern": "praise + 内容 / 接收者 / 言语对象",
        "en": "The manager praised her work.",
        "zh": "经理称赞了她的工作。",
        "note": "praise 可直接评价人或成果。"
      },
      "commend": {
        "mechanism": "正式表扬某人的行为或表现。",
        "pattern": "commend + 内容 / 接收者 / 言语对象",
        "en": "The manager praised her work.",
        "zh": "经理称赞了她的工作。",
        "note": "praise 可直接评价人或成果。"
      },
      "applaud": {
        "mechanism": "公开赞许某行动或成就。",
        "pattern": "applaud + 内容 / 接收者 / 言语对象",
        "en": "The manager praised her work.",
        "zh": "经理称赞了她的工作。",
        "note": "praise 可直接评价人或成果。"
      },
      "acclaim": {
        "mechanism": "高度赞誉，常见于公众或媒体评价。",
        "pattern": "acclaim + 内容 / 接收者 / 言语对象",
        "en": "The manager praised her work.",
        "zh": "经理称赞了她的工作。",
        "note": "praise 可直接评价人或成果。"
      },
      "speak well of": {
        "mechanism": "在他人面前说某人的好话。",
        "pattern": "speak well of + 内容 / 接收者 / 言语对象",
        "en": "The manager praised her work.",
        "zh": "经理称赞了她的工作。",
        "note": "praise 可直接评价人或成果。"
      },
      "compliment": {
        "mechanism": "针对外貌、表现或具体特征给予赞美。",
        "pattern": "compliment + 内容 / 接收者 / 言语对象",
        "en": "The manager praised her work.",
        "zh": "经理称赞了她的工作。",
        "note": "praise 可直接评价人或成果。"
      }
    }
  },
  "责备": {
    "definition": "说话者把错误、过失或不良结果归因于某人，并表达批评或谴责。",
    "structure": "负面结果 / 违规 → 归因于责任主体 → 表达责备 / 批评",
    "focus": "区分归咎责任、一般批评、强烈谴责、指出过错、正式审查，以及当面责难。",
    "context": "blame 归咎责任；criticize 批评；condemn 强烈谴责；fault 指责过错；censure 正式谴责；reproach 带失望地责备。",
    "contrast": "blame 归咎责任；criticize 批评；condemn 强烈谴责；fault 指责过错；censure 正式谴责；reproach 带失望地责备。",
    "examples": [
      {
        "en": "They blamed the delay on poor planning.",
        "zh": "他们把延误归咎于规划不当。",
        "note": "blame 突出责任归属。"
      },
      {
        "en": "The report criticized the agency's response.",
        "zh": "报告批评了该机构的应对。",
        "note": "criticize 可针对质量或做法，不一定归责。"
      }
    ],
    "forms": {
      "blame": {
        "mechanism": "把错误或不良结果归咎于某人。",
        "pattern": "blame + 内容 / 接收者 / 言语对象",
        "en": "They blamed the delay on poor planning.",
        "zh": "他们把延误归咎于规划不当。",
        "note": "blame 突出责任归属。"
      },
      "criticize": {
        "mechanism": "指出缺点或问题，不一定认定责任。",
        "pattern": "criticize + 内容 / 接收者 / 言语对象",
        "en": "They blamed the delay on poor planning.",
        "zh": "他们把延误归咎于规划不当。",
        "note": "blame 突出责任归属。"
      },
      "condemn": {
        "mechanism": "强烈谴责某行为或决定。",
        "pattern": "condemn + 内容 / 接收者 / 言语对象",
        "en": "They blamed the delay on poor planning.",
        "zh": "他们把延误归咎于规划不当。",
        "note": "blame 突出责任归属。"
      },
      "fault": {
        "mechanism": "认为某人有过错，常见 find fault with。",
        "pattern": "fault + 内容 / 接收者 / 言语对象",
        "en": "They blamed the delay on poor planning.",
        "zh": "他们把延误归咎于规划不当。",
        "note": "blame 突出责任归属。"
      },
      "censure": {
        "mechanism": "正式、严厉地谴责或处分。",
        "pattern": "censure + 内容 / 接收者 / 言语对象",
        "en": "They blamed the delay on poor planning.",
        "zh": "他们把延误归咎于规划不当。",
        "note": "blame 突出责任归属。"
      },
      "reproach": {
        "mechanism": "带着失望或不满责备某人。",
        "pattern": "reproach + 内容 / 接收者 / 言语对象",
        "en": "They blamed the delay on poor planning.",
        "zh": "他们把延误归咎于规划不当。",
        "note": "blame 突出责任归属。"
      }
    }
  },
  "致意": {
    "definition": "通过语言表达感谢、歉意、祝贺或问候，以维护关系、回应善意或承认对方的重要时刻。",
    "structure": "社会情境 → 识别礼貌 / 情感需要 → 表达感谢、歉意、祝贺或问候",
    "focus": "区分感谢帮助、为过失道歉、祝贺成就，以及日常问候。",
    "context": "thank 表达感谢；apologize 承认过失并道歉；congratulate 祝贺成就；greet 表示问候。",
    "contrast": "thank 表达感谢；apologize 承认过失并道歉；congratulate 祝贺成就；greet 表示问候。",
    "examples": [
      {
        "en": "I thanked her for the support.",
        "zh": "我感谢了她的支持。",
        "note": "thank 直接表达感激。"
      },
      {
        "en": "We congratulated him on his promotion.",
        "zh": "我们祝贺他升职。",
        "note": "congratulate 常用 congratulate sb on sth。"
      }
    ],
    "forms": {
      "thank": {
        "mechanism": "表达对帮助、礼物或善意的感谢。",
        "pattern": "thank + 内容 / 接收者 / 言语对象",
        "en": "I thanked her for the support.",
        "zh": "我感谢了她的支持。",
        "note": "thank 直接表达感激。"
      },
      "apologize": {
        "mechanism": "承认过失并表达歉意。",
        "pattern": "apologize + 内容 / 接收者 / 言语对象",
        "en": "I thanked her for the support.",
        "zh": "我感谢了她的支持。",
        "note": "thank 直接表达感激。"
      },
      "congratulate": {
        "mechanism": "对他人的成就或好消息表示祝贺。",
        "pattern": "congratulate + 内容 / 接收者 / 言语对象",
        "en": "I thanked her for the support.",
        "zh": "我感谢了她的支持。",
        "note": "thank 直接表达感激。"
      },
      "greet": {
        "mechanism": "向某人打招呼或表示问候。",
        "pattern": "greet + 内容 / 接收者 / 言语对象",
        "en": "I thanked her for the support.",
        "zh": "我感谢了她的支持。",
        "note": "thank 直接表达感激。"
      }
    }
  }
});
