// Quality rebuild batch 04: teaching, inquiry, response and instruction guides.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "教授": {
    "definition": "通过系统讲解、示范、训练和反馈，使学习者获得知识、技能或判断能力。表达差异涉及知识传授、技能训练、一对一辅导和广义教育。",
    "structure": "教学者 → 组织知识 / 示范技能 / 提供练习反馈 → 学习者形成知识或能力",
    "focus": "teach 教授具体知识或技能；train 训练可操作能力；tutor 一对一或小组辅导；educate 通过教育发展知识、判断或人格。",
    "context": "学校课程和具体学科用 teach；职业技能和操作流程用 train；个别辅导用 tutor；强调长期教育与培养用 educate。",
    "contrast": "teach 关注教什么；train 关注练到能做；tutor 强调针对个体的辅导；educate 范围更广，涉及知识、判断和发展。teach sb sth / teach sb to do；train sb to do；tutor sb in sth。",
    "examples": [
      {
        "en": "She teaches statistics to postgraduate students.",
        "zh": "她给研究生教授统计学。",
        "note": "teach 可直接说明教学内容和对象。 "
      },
      {
        "en": "The hospital trains new nurses to use the monitoring equipment.",
        "zh": "医院培训新护士使用监护设备。",
        "note": "train 突出通过训练形成可执行技能。"
      }
    ],
    "forms": {
      "teach": {
        "mechanism": "把知识、规则或技能讲授给学习者，使其理解并能运用。",
        "pattern": "teach + 人 + 学科 / 技能；teach sb to do",
        "en": "He teaches introductory programming at the community college.",
        "zh": "他在社区学院教授编程入门课程。",
        "note": "可用 teach sb sth 或 teach sb to do；teach 不等于单纯提供训练。"
      },
      "train": {
        "mechanism": "通过反复练习、示范和纠正，使人获得特定操作能力。",
        "pattern": "train + 人 + to do；train sb in + 技能",
        "en": "The company trained its staff to handle customer data securely.",
        "zh": "公司培训员工安全处理客户数据。",
        "note": "强调能力形成和实际表现；常用于职业、体育和操作技能。"
      },
      "tutor": {
        "mechanism": "针对个人或小组提供较个别化的教学和学习指导。",
        "pattern": "tutor + 人 + in + 学科；tutor sb",
        "en": "A graduate student tutors first-year students in calculus twice a week.",
        "zh": "一名研究生每周两次辅导一年级学生学习微积分。",
        "note": "常用于私人辅导、大学辅导或小班教学。"
      },
      "educate": {
        "mechanism": "通过较长期的教育过程发展一个人的知识、判断力和社会能力。",
        "pattern": "educate + 人；educate sb about/in + 主题",
        "en": "The program aims to educate consumers about online privacy.",
        "zh": "该项目旨在让消费者了解网络隐私。",
        "note": "范围比 teach 广，可强调意识、判断和社会教育。"
      }
    }
  },
  "询问": {
    "definition": "说话者通过问题索取信息、确认事实或探查某人的情况。表达差异涉及日常提问、正式查询、质疑真实性、提出正式问题和询问近况。",
    "structure": "信息缺口 / 不确定性 → 提出问题 → 对方提供信息或确认",
    "focus": "ask 最通用；inquire 正式查询；question 盘问或质疑；query 对信息或决定提出疑问；ask after 询问某人的近况。",
    "context": "日常提问用 ask；正式咨询或查询用 inquire；质询某人或质疑说法用 question；对账单、数据或决定提出疑问用 query；打听朋友身体或近况用 ask after。",
    "contrast": "ask 可直接接人、问题或从句；inquire 常用 inquire about / into；question 可表示盘问或质疑，不只是问一个问题；query 常用于正式质疑信息；ask after 专指打听某人的情况。",
    "examples": [
      {
        "en": "I asked the receptionist whether the clinic accepted walk-in patients.",
        "zh": "我问前台诊所是否接待未预约的患者。",
        "note": "ask 是日常提问的通用动词。 "
      },
      {
        "en": "The auditor queried several entries in the expense report.",
        "zh": "审计人员对费用报告中的几项记录提出了疑问。",
        "note": "query 在此表示对记录的正确性提出质疑。"
      }
    ],
    "forms": {
      "ask": {
        "mechanism": "通过直接提问获取信息、请求或确认。",
        "pattern": "ask + 问题 / 人；ask sb whether/what/if...",
        "en": "I asked the receptionist whether the clinic accepted walk-in patients.",
        "zh": "我问前台诊所是否接待未预约的患者。",
        "note": "最通用；ask sb a question，ask sb about sth，ask whether...。"
      },
      "inquire": {
        "mechanism": "以较正式的方式查询信息、规则或情况。",
        "pattern": "inquire about + 事；inquire whether...；inquire into + 事件",
        "en": "Several applicants inquired about the scholarship requirements.",
        "zh": "几名申请者询问了奖学金的申请要求。",
        "note": "较正式；inquire into 常表示调查某事，而非简单问一句。"
      },
      "question": {
        "mechanism": "向某人连续提问以核实信息，也可对某说法或决定的真实性提出质疑。",
        "pattern": "question + 人 / 说法；question sb about sth",
        "en": "Investigators questioned the witness about the missing documents.",
        "zh": "调查人员就文件失踪一事询问了证人。",
        "note": "question a person 可表示盘问；question a claim 表示质疑主张。"
      },
      "query": {
        "mechanism": "对数据、账目、信息或决定提出疑问，要求核实或解释。",
        "pattern": "query + 记录 / 费用 / 决定；query whether...",
        "en": "The client queried the additional charge on the invoice.",
        "zh": "客户对发票上的额外收费提出了疑问。",
        "note": "常见于商务、行政和技术场景；也可作名词 query。"
      },
      "ask after": {
        "mechanism": "询问某人的健康、近况或情况，通常表示关心或打听。",
        "pattern": "ask after + 人",
        "en": "When I spoke to Daniel, he asked after your family.",
        "zh": "我和丹尼尔交谈时，他问起了你家人的近况。",
        "note": "固定短语，后接人；不是 ask about a person 的完全通用替代。"
      }
    }
  },
  "应答": {
    "definition": "在收到问题、请求、言语或刺激后作出回应。回应可以提供答案、回信、采取行动，也可能以尖锐或补充的言语回击。",
    "structure": "接收到问题 / 言语 / 刺激 → 形成回应 → 传回信息或行动",
    "focus": "answer 提供答案；reply 对话语或消息作答；respond 对请求、事件或刺激作出回应；retort 尖锐回嘴；rejoin 在对话中接着回应或反驳。",
    "context": "回答问题用 answer；回复邮件、消息或话语用 reply；回应请求或事件用 respond；带怒气或机锋的回嘴用 retort；较文学或辩论语境的接话反驳用 rejoin。",
    "contrast": "answer 常强调问题得到答案；reply 强调轮到对方回应；respond 范围最广，可回应事件或请求；retort 带尖锐、快速反击；rejoin 较少见，常用于对话中的反驳性接话。",
    "examples": [
      {
        "en": "The support team answered every question in the public FAQ.",
        "zh": "支持团队回答了公开常见问题中的每一个问题。",
        "note": "answer 直接指问题获得答案。 "
      },
      {
        "en": "She responded to the complaint by offering a full refund.",
        "zh": "她通过提供全额退款回应了投诉。",
        "note": "respond to 可接投诉或事件，回应不一定是言语。"
      }
    ],
    "forms": {
      "answer": {
        "mechanism": "针对问题给出答案，使信息缺口得到填补。",
        "pattern": "answer + question / person；answer + that-clause",
        "en": "The technician answered the customer's question about data recovery.",
        "zh": "技术人员回答了客户关于数据恢复的问题。",
        "note": "answer a question 不用 answer to；但 answer to a person 可表示向某人作交代。"
      },
      "reply": {
        "mechanism": "对他人的话语、信息或来信作出相应回应。",
        "pattern": "reply to + 人 / 消息；reply that...",
        "en": "She replied to the invitation the following morning.",
        "zh": "她第二天早上回复了邀请。",
        "note": "通常用 reply to；可用于口头、书面或电子消息。"
      },
      "respond": {
        "mechanism": "对请求、事件、刺激或言语作出回应，范围广且不限定回应形式。",
        "pattern": "respond to + 事 / 人；respond by doing",
        "en": "The agency responded to the outage by publishing hourly updates.",
        "zh": "该机构通过每小时发布更新来回应服务中断。",
        "note": "可用行动、语言或措施回应；respond to 是常见搭配。"
      },
      "retort": {
        "mechanism": "在受到批评或挑衅后迅速作出尖锐、带反击意味的回答。",
        "pattern": "retort + that-clause；retort to sb",
        "en": "'That is not what the data show,' he retorted.",
        "zh": "“数据并不是这么显示的，”他反驳道。",
        "note": "带有机锋或对抗色彩，不适合中性回答。"
      },
      "rejoin": {
        "mechanism": "在对话中接着对方的话作出回应，常带反驳、补充或机敏接话意味。",
        "pattern": "rejoin + that-clause；rejoin to sb",
        "en": "'Then we should change the test,' she rejoined.",
        "zh": "“那我们就应该改变测试方式，”她接着反驳道。",
        "note": "较文学化、低频；不可与 rejoin a group（重新加入）混淆。"
      }
    }
  },
  "指令": {
    "definition": "说话者试图让接收者执行某个动作、遵循某个程序或改变行为。表达差异来自权威强度、任务说明、直接性和正式程度。",
    "structure": "发出者 → 提出行动要求 → 接收者执行 / 拒绝 / 协商",
    "focus": "order 命令；command 强势指挥；instruct 给出明确操作指示；direct 指示行动方向或安排；bid 是较旧式或正式的命令/要求表达。",
    "context": "一般命令用 order；权威强制指挥用 command；说明操作步骤用 instruct；安排某人去做某事用 direct；bid 多见于文学、正式或固定表达。",
    "contrast": "order 强调要求服从；command 权威和强制感更强；instruct 重在说明怎样做；direct 强调指向或安排；bid 在现代日常指令语境中较少见，常见于 bid someone do something 的正式/文学结构。",
    "examples": [
      {
        "en": "The supervisor ordered the site to be evacuated immediately.",
        "zh": "主管下令立即疏散现场。",
        "note": "order 明确要求执行行动。 "
      },
      {
        "en": "The manual instructs users to disconnect the power before cleaning.",
        "zh": "手册指示用户清洁前先断开电源。",
        "note": "instruct 侧重操作说明和步骤。"
      }
    ],
    "forms": {
      "order": {
        "mechanism": "以权威身份要求某人执行某事，通常带有必须服从的意味。",
        "pattern": "order + 人 + to do；order that + 从句",
        "en": "The supervisor ordered the site to be evacuated immediately.",
        "zh": "主管下令立即疏散现场。",
        "note": "常用 order sb to do；被动结构 be ordered to do。"
      },
      "command": {
        "mechanism": "以较强权威或控制地位发出必须执行的命令。",
        "pattern": "command + 人 + to do；command + 名词",
        "en": "The officer commanded the soldiers to hold their positions.",
        "zh": "军官命令士兵坚守阵地。",
        "note": "比 order 更突出权威和控制，也可指掌握、控制某资源。"
      },
      "instruct": {
        "mechanism": "向某人给出明确的任务要求或操作步骤，使其知道如何执行。",
        "pattern": "instruct + 人 + to do；instruct sb in + 技能",
        "en": "The manual instructs users to disconnect the power before cleaning.",
        "zh": "手册指示用户清洁前先断开电源。",
        "note": "常见于说明书、培训和正式工作安排；重在指示内容。"
      },
      "direct": {
        "mechanism": "指示某人采取某行动，或安排人员、资源朝某方向行动。",
        "pattern": "direct + 人 + to do；direct sb to + 地点 / 资源",
        "en": "The judge directed the jury to disregard the statement.",
        "zh": "法官指示陪审团不要理会这段陈述。",
        "note": "比 command 弱，常用于程序性指示或正式安排。"
      },
      "bid": {
        "mechanism": "以正式、文学化或旧式方式命令、要求或邀请某人做某事。",
        "pattern": "bid + 人 + do；bid sb farewell",
        "en": "The old captain bade the crew remain below deck.",
        "zh": "老船长命令船员留在甲板下方。",
        "note": "现代日常英语中低频；注意 bid 还有出价、投标之义。"
      }
    }
  }
});
