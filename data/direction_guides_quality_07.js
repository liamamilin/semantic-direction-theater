// Quality rebuild batch 07: praise, blame and social courtesies.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "称赞": {
    "definition": "对某人的行为、能力、成果或品质作出正面评价，表达认可、赞许或欣赏。表达差异涉及一般赞扬、正式嘉许、公开鼓掌、广泛赞誉、正面评价和直接夸奖。",
    "structure": "评价者 → 识别值得肯定的表现 / 品质 → 表达正面判断 → 被评价者获得认可",
    "focus": "praise 一般称赞；commend 正式嘉许；applaud 公开赞同或鼓掌；acclaim 广泛赞誉；speak well of 说某人好话；compliment 当面夸奖。",
    "context": "一般称赞用 praise；正式表彰用 commend；赞同决策或公开鼓掌用 applaud；公众或媒体高度赞誉用 acclaim；背后评价某人用 speak well of；当面夸外表或表现用 compliment。",
    "contrast": "praise 可直接评价人或成果；commend 更正式并常指值得表扬的行为；applaud 可是实际鼓掌，也可比喻赞同；acclaim 强调广泛公开认可；speak well of 是谈论某人时给予好评；compliment 常直接对人说。",
    "examples": [
      {
        "en": "The manager praised the analyst for identifying the data leak.",
        "zh": "经理称赞分析师及时发现了数据泄露。",
        "note": "praise for 指明被称赞的原因。 "
      },
      {
        "en": "The committee commended the volunteers for their work during the flood.",
        "zh": "委员会嘉许了志愿者在洪灾期间所做的工作。",
        "note": "commend 常用于正式表扬。"
      }
    ],
    "forms": {
      "praise": {
        "mechanism": "明确表达对某人、行为或成果的正面评价。",
        "pattern": "praise + 人 / 行为 / 成果；praise sb for sth",
        "en": "The manager praised the analyst for identifying the data leak.",
        "zh": "经理称赞分析师及时发现了数据泄露。",
        "note": "常用 praise sb for sth；既可表扬人，也可称赞作品或表现。"
      },
      "commend": {
        "mechanism": "以正式或权威方式表扬某人的行为、品质或贡献。",
        "pattern": "commend + 人 + for + 事；commend sth",
        "en": "The committee commended the volunteers for their work during the flood.",
        "zh": "委员会嘉许了志愿者在洪灾期间所做的工作。",
        "note": "比 praise 正式，常用于机构、评审、官方表彰。"
      },
      "applaud": {
        "mechanism": "通过鼓掌或公开表达赞同来肯定某人的表现、决定或行动。",
        "pattern": "applaud + 人 / 行为 / 决定",
        "en": "Investors applauded the company's decision to publish the safety data.",
        "zh": "投资者赞同公司公开安全数据的决定。",
        "note": "可指实际鼓掌，也可比喻公开赞同某项行动。"
      },
      "acclaim": {
        "mechanism": "以广泛、公开的方式给予高度赞誉，常来自媒体、公众或专业群体。",
        "pattern": "acclaim + 人 / 作品 / 成就；be acclaimed as",
        "en": "The novel was acclaimed as one of the year's most original works.",
        "zh": "这部小说被誉为当年最具原创性的作品之一。",
        "note": "比 praise 更强，常见于作品、艺术家、成就和公共评价。"
      },
      "speak well of": {
        "mechanism": "在谈论某人时给予正面评价，通常不是直接对本人说。",
        "pattern": "speak well of + 人 / 组织",
        "en": "Even after leaving the company, she continued to speak well of her former team.",
        "zh": "即使离开公司后，她仍然对前团队评价很好。",
        "note": "强调谈论时说好话；反义表达为 speak ill of。"
      },
      "compliment": {
        "mechanism": "直接向某人表达欣赏，常针对外表、能力、选择或具体表现。",
        "pattern": "compliment + 人 + on + 事；compliment sb",
        "en": "A client complimented the designer on the clarity of the presentation.",
        "zh": "一位客户称赞设计师的演示清晰易懂。",
        "note": "常用 compliment sb on sth；比 praise 更像直接说给对方听的赞美。"
      }
    }
  },
  "责备": {
    "definition": "把某个问题、损失或不良结果归因于某人的行为或责任，并表达负面评价。表达差异涉及归责、指出缺点、道德谴责、认定过错和正式斥责。",
    "structure": "不良行为 / 结果 → 追溯责任主体 → 作出负面评价 / 归责 → 要求解释或改正",
    "focus": "blame 归咎责任；criticize 指出缺点；condemn 强烈谴责；fault 认定某人有错；censure 正式谴责；reproach 表达失望或责备。",
    "context": "追究原因和责任用 blame；评价做法有问题用 criticize；严重道德或公共行为谴责用 condemn；说明某人有过错用 fault；机构正式谴责用 censure；因失望而责备某人用 reproach。",
    "contrast": "blame 关注谁该负责；criticize 可针对作品、方法或表现，不一定归责；condemn 强度高且常带道德判断；fault 常见 find fault with；censure 正式制度化；reproach 常带关系中的失望意味。",
    "examples": [
      {
        "en": "The review blamed the outage on an overlooked configuration change.",
        "zh": "评审将这次服务中断归咎于一次被忽略的配置变更。",
        "note": "blame on 把结果归因于某个原因。 "
      },
      {
        "en": "The regulator censured the bank for failing to protect customer records.",
        "zh": "监管机构因银行未能保护客户记录而对其提出正式谴责。",
        "note": "censure 是正式的机构性谴责。"
      }
    ],
    "forms": {
      "blame": {
        "mechanism": "把不良结果或责任归到某个人、行为或原因身上。",
        "pattern": "blame + 人 + for + 事；blame + 事 + on + 人 / 原因",
        "en": "The review blamed the outage on an overlooked configuration change.",
        "zh": "评审将这次服务中断归咎于一次被忽略的配置变更。",
        "note": "区分 blame sb for sth 与 blame sth on sb/sth。"
      },
      "criticize": {
        "mechanism": "指出某人的行为、作品或方案存在缺点，表达负面评价。",
        "pattern": "criticize + 人 / 事；criticize sb for doing",
        "en": "The reviewers criticized the paper for making unsupported causal claims.",
        "zh": "评审批评这篇论文提出了缺乏依据的因果主张。",
        "note": "可针对方法和成果提出具体批评，不一定意味着道德谴责。"
      },
      "condemn": {
        "mechanism": "以强烈态度公开谴责某种行为、政策或做法，认为其不可接受。",
        "pattern": "condemn + 行为 / 政策 / 人",
        "en": "Human rights groups condemned the forced displacement of civilians.",
        "zh": "人权组织谴责了强迫平民迁离的行为。",
        "note": "语气强烈，常见于公共、政治、法律和道德评价。"
      },
      "fault": {
        "mechanism": "认定某人应为错误或问题负责，也可表示挑剔某人的缺点。",
        "pattern": "fault + 人 + for + 事；find fault with + 人 / 事",
        "en": "I cannot fault the team for asking for more time to test the release.",
        "zh": "我不能因为团队要求更多时间测试发布版本而责怪他们。",
        "note": "常见 find fault with；fault sb for 表示认为某人有错。"
      },
      "censure": {
        "mechanism": "由机构、组织或权威主体正式表达谴责，常带纪律或制度后果。",
        "pattern": "censure + 人 / 机构 + for + 行为",
        "en": "The regulator censured the bank for failing to protect customer records.",
        "zh": "监管机构因银行未能保护客户记录而对其提出正式谴责。",
        "note": "比 criticize 正式，常见于监管、议会、组织纪律。"
      },
      "reproach": {
        "mechanism": "因某人的行为感到失望或受伤，并以言语表达责备。",
        "pattern": "reproach + 人 + for + 事；reproach sb with sth",
        "en": "She reproached him for making the decision without consulting the team.",
        "zh": "她责备他没有征求团队意见就作出了决定。",
        "note": "常带人际关系中的失望或道德期待；语气较书面。"
      }
    }
  },
  "致意": {
    "definition": "通过语言或行为向他人表达礼貌、感谢、歉意、祝贺或问候。这里的致意不是单一情绪，而是根据互动事件选择合适的社会性表达。",
    "structure": "发生某种互动事件 → 识别对方的付出 / 不便 / 成就 / 到来 → 选择礼貌回应 → 维持社会关系",
    "focus": "thank 表达感谢；apologize 承认过失并道歉；congratulate 对成就表示祝贺；greet 在见面时向对方问候。",
    "context": "感谢帮助用 thank；为错误或不便道歉用 apologize；庆祝他人成功用 congratulate；见面或正式场合打招呼用 greet。",
    "contrast": "thank 针对他人给予的好处；apologize 针对自己造成的过失或不便；congratulate 针对对方的成就或喜事；greet 是建立接触时的问候，不等于感谢或祝贺。",
    "examples": [
      {
        "en": "I thanked the technician for staying late to restore the service.",
        "zh": "我感谢技术人员加班恢复服务。",
        "note": "thank for 指明感谢的原因。 "
      },
      {
        "en": "The dean congratulated the graduates on completing their degrees.",
        "zh": "院长祝贺毕业生顺利完成学业。",
        "note": "congratulate sb on sth 是固定搭配。"
      }
    ],
    "forms": {
      "thank": {
        "mechanism": "向他人表达感谢，承认对方提供的帮助、资源或善意。",
        "pattern": "thank + 人 + for + 名词 / doing",
        "en": "I thanked the technician for staying late to restore the service.",
        "zh": "我感谢技术人员加班恢复服务。",
        "note": "常用 thank sb for sth / doing；thank you for...。"
      },
      "apologize": {
        "mechanism": "承认自己造成的错误或不便，并向受影响的人表达歉意。",
        "pattern": "apologize to + 人 + for + 事 / doing",
        "en": "The vendor apologized to customers for the delay in processing refunds.",
        "zh": "供应商因退款处理延迟向客户道歉。",
        "note": "常用 apologize to sb for sth；apologize 是动词，apology 是名词。"
      },
      "congratulate": {
        "mechanism": "对他人的成就、好消息或重要节点表达祝贺。",
        "pattern": "congratulate + 人 + on + 事",
        "en": "The dean congratulated the graduates on completing their degrees.",
        "zh": "院长祝贺毕业生顺利完成学业。",
        "note": "固定搭配 congratulate sb on sth，不用 congratulate for。"
      },
      "greet": {
        "mechanism": "在见面、接待或通信开始时向对方表达问候。",
        "pattern": "greet + 人 + with + 问候 / 微笑",
        "en": "The host greeted each guest at the entrance.",
        "zh": "主人在入口处迎接并问候每一位客人。",
        "note": "可用于正式迎接或日常打招呼；greet 不需要介词 to。"
      }
    }
  }
});
