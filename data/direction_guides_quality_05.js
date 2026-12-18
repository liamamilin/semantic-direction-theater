// Quality rebuild batch 05: requests, advice, warnings, invitations and complaints.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "请求": {
    "definition": "说话者希望接收者提供物品、信息、帮助或采取某项行动。表达差异主要在礼貌程度、紧迫感、权力关系和情绪强度。",
    "structure": "请求者 → 表达需要 / 目标 → 向接收者提出行动要求 → 对方决定是否满足",
    "focus": "request 正式请求；ask for 日常索取；beg 急切恳求；plead 强烈请求或申辩；appeal for 面向权威或公众呼吁。",
    "context": "工作和正式沟通用 request；日常索取用 ask for；处境迫切用 beg；情绪强烈或关系紧张时用 plead；寻求机构、公众或权威支持用 appeal for。",
    "contrast": "request 正式、中性；ask for 更日常；beg 强调迫切或低姿态；plead 情绪和理由更强；appeal for 常指向更广泛的对象或有权决策者。请求不等于命令，接收者仍有拒绝空间。",
    "examples": [
      {
        "en": "We request access to the archived records for research purposes.",
        "zh": "我们请求为研究目的查阅归档记录。",
        "note": "request 适合正式申请和书面沟通。 "
      },
      {
        "en": "Residents appealed for emergency shelter after the storm.",
        "zh": "风暴过后，居民呼吁提供紧急避难所。",
        "note": "appeal for 面向有关方面提出公共诉求。"
      }
    ],
    "forms": {
      "request": {
        "mechanism": "以正式或礼貌方式提出希望获得某物或某项行动。",
        "pattern": "request + 名词；request that + 主语 + (should) do",
        "en": "We request access to the archived records for research purposes.",
        "zh": "我们请求为研究目的查阅归档记录。",
        "note": "可作动词或名词；正式语境常用 request that...，不必使用 request for sb to...。"
      },
      "ask for": {
        "mechanism": "直接表达希望得到某物、帮助或机会，是日常请求的常用方式。",
        "pattern": "ask for + 名词；ask sb for + 名词",
        "en": "She asked the technician for a copy of the diagnostic log.",
        "zh": "她向技术人员索要了一份诊断日志。",
        "note": "ask for 后接所求之物；ask sb for sth 同时说明请求对象。"
      },
      "beg": {
        "mechanism": "在迫切或困难情境中强烈请求，常暗示请求者处于弱势或非常需要。",
        "pattern": "beg + 人 + to do；beg for + 名词",
        "en": "The stranded hikers begged for drinking water.",
        "zh": "被困的徒步者急切地请求提供饮用水。",
        "note": "情绪强度高，可表示恳求，也可能显得卑微或绝望。"
      },
      "plead": {
        "mechanism": "带着强烈情绪或理由向某人请求，也可在法律语境中提出答辩。",
        "pattern": "plead with + 人 + to do；plead for + 名词",
        "en": "She pleaded with the landlord to delay the eviction.",
        "zh": "她恳求房东推迟驱逐。",
        "note": "常用 plead with sb to do / plead for sth；比 ask 更有情绪和压力。"
      },
      "appeal for": {
        "mechanism": "向公众、机构或有权者发出呼吁，希望获得帮助、支持或行动。",
        "pattern": "appeal for + 援助 / 信息 / 支持；appeal to sb for sth",
        "en": "Residents appealed for emergency shelter after the storm.",
        "zh": "风暴过后，居民呼吁提供紧急避难所。",
        "note": "常用于公共事件、募捐、政策和社会倡议。"
      }
    }
  },
  "建议": {
    "definition": "说话者提出一条可能的行动路径，希望接收者考虑、采纳或立即采取。表达差异涉及提出想法、基于专业经验给意见、正式推荐、提出方案和强烈敦促。",
    "structure": "观察问题 / 目标 → 形成可选行动 → 提供建议 → 接收者评估并决定",
    "focus": "suggest 提出可考虑的做法；advise 基于判断给某人意见；recommend 正式推荐；propose 提出方案；urge 强烈敦促采取行动。",
    "context": "一般提出想法用 suggest；对具体的人给指导用 advise；推荐选项或做法用 recommend；会议或制度中提出方案用 propose；风险或紧迫情境中强烈劝促用 urge。",
    "contrast": "suggest 可接 doing 或 that 从句，通常不说 suggest sb to do；advise 常用 advise sb to do；recommend 常强调值得选择；propose 偏向提出方案；urge 强调紧迫和说服压力。",
    "examples": [
      {
        "en": "I suggest testing the backup process before the next release.",
        "zh": "我建议在下一次发布前测试备份流程。",
        "note": "suggest + doing 是常见结构。 "
      },
      {
        "en": "The security team urged customers to reset their passwords immediately.",
        "zh": "安全团队敦促客户立即重置密码。",
        "note": "urge 表示强烈劝促，通常有紧迫性。"
      }
    ],
    "forms": {
      "suggest": {
        "mechanism": "提出一个可供考虑的想法或行动方案，不直接要求对方照做。",
        "pattern": "suggest + doing；suggest that + 主语 + (should) do",
        "en": "I suggest testing the backup process before the next release.",
        "zh": "我建议在下一次发布前测试备份流程。",
        "note": "常见 suggest doing / suggest that...；不说 suggest sb to do。"
      },
      "advise": {
        "mechanism": "基于经验、知识或判断向某人提供行动意见。",
        "pattern": "advise + 人 + to do；advise against doing",
        "en": "The doctor advised him to reduce his caffeine intake.",
        "zh": "医生建议他减少咖啡因摄入。",
        "note": "通常明确建议对象；advise sb against doing 表示劝阻。"
      },
      "recommend": {
        "mechanism": "认为某选项或做法值得采用，并将其推荐给他人。",
        "pattern": "recommend + 名词 / doing / that-clause；recommend sth to sb",
        "en": "The review recommends using a smaller validation set for the initial experiment.",
        "zh": "评审建议在初始实验中使用更小的验证集。",
        "note": "常用于产品、方法、候选人和政策；不说 recommend sb to do。"
      },
      "propose": {
        "mechanism": "提出一个具体方案、计划或正式建议，供讨论和决定。",
        "pattern": "propose + 名词 / doing / that-clause",
        "en": "The committee proposed a phased migration to reduce operational risk.",
        "zh": "委员会提出分阶段迁移方案，以降低运营风险。",
        "note": "比 suggest 更像正式提出一个方案；也可表示求婚，需看语境。"
      },
      "urge": {
        "mechanism": "以强烈语气劝促某人采取行动，常因为认为事情紧迫或重要。",
        "pattern": "urge + 人 + to do；urge that + 主语 + (should) do",
        "en": "The security team urged customers to reset their passwords immediately.",
        "zh": "安全团队敦促客户立即重置密码。",
        "note": "强调紧迫性和说服压力；常见 urge action / urge sb to act。"
      }
    }
  },
  "警告": {
    "definition": "向接收者指出潜在危险、风险或不利后果，目的是促使其提高警惕或改变行为。",
    "structure": "发现风险 / 危险 → 识别可能后果 → 向相关对象发出警示 → 对方采取预防行动",
    "focus": "warn 直接警告；caution 提醒谨慎；alert 使某人注意到风险或异常；forewarn 提前告知即将发生的困难。",
    "context": "一般风险提示用 warn；提醒操作谨慎用 caution；告知突发情况或异常用 alert；提前预告可能的问题用 forewarn。",
    "contrast": "warn 既可告知危险也可劝阻行为；caution 更强调小心；alert 强调及时引起注意；forewarn 强调事先预告。警告的内容可以是风险，也可以是可能出现的后果。",
    "examples": [
      {
        "en": "The label warns users not to mix the cleaner with bleach.",
        "zh": "标签警告用户不要将这种清洁剂与漂白剂混合。",
        "note": "warn 可直接给出危险行为禁令。 "
      },
      {
        "en": "The project manager forewarned the team that the data migration might take longer than planned.",
        "zh": "项目经理提前告知团队，数据迁移可能比计划耗时更长。",
        "note": "forewarn 突出提前预告。"
      }
    ],
    "forms": {
      "warn": {
        "mechanism": "明确告知某人存在危险、风险或不利后果，也可劝阻某项行为。",
        "pattern": "warn + 人 + about/of + 风险；warn sb not to do",
        "en": "The label warns users not to mix the cleaner with bleach.",
        "zh": "标签警告用户不要将这种清洁剂与漂白剂混合。",
        "note": "常见 warn sb about sth / warn sb not to do；warning 可作名词。"
      },
      "caution": {
        "mechanism": "提醒某人保持谨慎，避免因疏忽而遇到风险。",
        "pattern": "caution + 人 + against doing；caution sb that...",
        "en": "The guide cautions visitors against walking on the unstable rocks.",
        "zh": "指南提醒游客不要在不稳固的岩石上行走。",
        "note": "语气通常比 warn 温和，强调谨慎而非强烈危险信号。"
      },
      "alert": {
        "mechanism": "及时使某人注意到危险、异常或需要立即处理的信息。",
        "pattern": "alert + 人 + to + 风险 / 情况；alert sb that...",
        "en": "The monitoring system alerted engineers to an unusual rise in temperature.",
        "zh": "监控系统提醒工程师注意到温度异常升高。",
        "note": "强调让接收者及时注意到某事；常见 alert sb to sth。"
      },
      "forewarn": {
        "mechanism": "在某个问题或困难发生之前提前提醒，使对方有所准备。",
        "pattern": "forewarn + 人 + of + 风险；forewarn sb that...",
        "en": "The project manager forewarned the team that the migration might overrun.",
        "zh": "项目经理提前告知团队，迁移工作可能超时。",
        "note": "重点是提前预告；较正式，常搭配 of 或 that 从句。"
      }
    }
  },
  "邀请": {
    "definition": "邀请者向某人发出参与活动、到访或共同做某事的提议。表达差异涉及正式邀请、到家做客和非正式邀约。",
    "structure": "邀请者 → 提出共同活动 / 到访 → 接收者接受或婉拒",
    "focus": "invite 是通用邀请；ask over / ask round 邀请某人到家里；have over 表示招待某人到访。",
    "context": "正式活动、会议或加入活动用 invite；非正式请朋友到家用 ask over / ask round / have over。",
    "contrast": "invite 用途最广，可用于活动、地点和参与；ask over / ask round 明确是请到家中；have someone over 强调主人接待来访者。ask round 更常见于英式英语。",
    "examples": [
      {
        "en": "The lab invited external reviewers to assess the replication results.",
        "zh": "实验室邀请外部评审人员评估复现结果。",
        "note": "invite 可用于正式活动和专业参与。 "
      },
      {
        "en": "We're having a few neighbors over for dinner on Friday.",
        "zh": "周五我们请几位邻居来家里吃晚饭。",
        "note": "have people over 强调在家中招待。"
      }
    ],
    "forms": {
      "invite": {
        "mechanism": "向某人发出参与活动、到访或共同做事的正式或非正式邀请。",
        "pattern": "invite + 人 + to + 活动 / 地点；invite sb to do",
        "en": "The lab invited external reviewers to assess the replication results.",
        "zh": "实验室邀请外部评审人员评估复现结果。",
        "note": "常见 invite sb to an event / invite sb to do sth。"
      },
      "ask over": {
        "mechanism": "邀请某人到自己家中或所在处短暂做客，语气随意。",
        "pattern": "ask + 人 + over",
        "en": "I asked two colleagues over to see the prototype.",
        "zh": "我请两位同事到家里看看原型。",
        "note": "over 表示到说话者所在处，通常是家中。"
      },
      "ask round": {
        "mechanism": "邀请某人到家里来，常用于英式英语的非正式场景。",
        "pattern": "ask + 人 + round",
        "en": "We asked the new neighbors round for tea.",
        "zh": "我们邀请新邻居到家里喝茶。",
        "note": "与 ask over 接近，round 在英式英语中更常见。"
      },
      "have over": {
        "mechanism": "作为主人邀请并接待某人到家中或某处做客。",
        "pattern": "have + 人 + over",
        "en": "We're having a few neighbors over for dinner on Friday.",
        "zh": "周五我们请几位邻居来家里吃晚饭。",
        "note": "强调主人接待来访者；have sb over for dinner 是常见搭配。"
      }
    }
  },
  "抱怨": {
    "definition": "说话者表达对某个情况、行为或结果的不满，可能只是发泄，也可能希望对方纠正问题。",
    "structure": "不满意的情况 → 评价为不合理 / 不舒服 → 表达不满或要求改变",
    "focus": "complain 中性表达不满或投诉；grumble 低声嘟囔；moan about 反复抱怨；grouse 口语化地发牢骚。",
    "context": "正式投诉和一般不满用 complain；小声不满用 grumble；持续抱怨某事用 moan about；非正式聊天中发牢骚用 grouse。",
    "contrast": "complain 可用于正式投诉并可能寻求解决；grumble 常暗示不满但不一定采取行动；moan about 常有重复、令人厌烦的意味；grouse 较口语，常见于英式英语。",
    "examples": [
      {
        "en": "Several customers complained about the delay in receiving their refunds.",
        "zh": "几位顾客投诉退款到账延迟。",
        "note": "complain about 可用于正式提出不满。 "
      },
      {
        "en": "He kept grumbling about the early start, even though he had agreed to it.",
        "zh": "尽管他已经同意了，他还是一直嘟囔着抱怨出发太早。",
        "note": "grumble 暗示低声、持续的不满。"
      }
    ],
    "forms": {
      "complain": {
        "mechanism": "明确表达不满，也可向负责方提出正式投诉。",
        "pattern": "complain about + 事；complain to + 人；complain that...",
        "en": "Several customers complained about the delay in receiving their refunds.",
        "zh": "几位顾客投诉退款到账延迟。",
        "note": "complain about 说明不满事项，complain to 指向投诉对象。"
      },
      "grumble": {
        "mechanism": "以低声、嘟囔或不太公开的方式表达不满。",
        "pattern": "grumble about + 事；grumble that...",
        "en": "He kept grumbling about the early start, even though he had agreed to it.",
        "zh": "尽管他已经同意了，他还是一直嘟囔着抱怨出发太早。",
        "note": "常带不情愿、碎碎念的语气，不一定正式要求解决。"
      },
      "moan about": {
        "mechanism": "反复或夸张地抱怨某件令人不满的事，常带负面评价。",
        "pattern": "moan about + 事；moan that...",
        "en": "The staff moaned about the outdated booking system throughout the week.",
        "zh": "员工整整一周都在抱怨过时的预约系统。",
        "note": "常暗示反复抱怨；在英式口语中常见。"
      },
      "grouse": {
        "mechanism": "以非正式方式发牢骚或抱怨，通常围绕日常不便或不公平。",
        "pattern": "grouse about + 事；grouse that...",
        "en": "Local residents groused about the lack of late-night buses.",
        "zh": "当地居民抱怨夜间公交班次不足。",
        "note": "口语化，英式英语较常见；不适合正式投诉信。"
      }
    }
  }
});
