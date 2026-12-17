// Batch 08: Transfer and exchange (subcategories 17-18).
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "给予": {
    "definition": "主体把某物、资源、权利或信息从自己一方转移给接收者。重点是转移方向从给予者流向接收者。",
    "structure": "给予者 → 转移对象 → 接收者获得对象",
    "focus": "区分一般给予、正式授予、作为礼物呈现、递送到指定地点、交接控制权和转交信息。",
    "context": "give 最通用；grant 常用于正式授予权利或许可；present 强调郑重赠予；deliver 强调送达；hand over 强调交出控制；turn over 可表示移交；pass on 强调继续传递。",
    "contrast": "give 最通用；grant 常用于正式授予权利或许可；present 强调郑重赠予；deliver 强调送达；hand over 强调交出控制；turn over 可表示移交；pass on 强调继续传递。",
    "examples": [
      {
        "en": "She gave me a copy of the report.",
        "zh": "她给了我一份报告副本。",
        "note": "give 是最通用的给予表达。"
      },
      {
        "en": "The agency granted the company a license.",
        "zh": "该机构向公司授予了许可证。",
        "note": "grant 常用于权利、许可和资金。"
      }
    ],
    "forms": {
      "give": {
        "mechanism": "把某物交给某人或使对方获得某物。",
        "pattern": "give + 接收者 + 物品；give sth to sb",
        "en": "Please give me the receipt.",
        "zh": "请把收据给我。",
        "note": "双宾语结构 give sb sth 与 give sth to sb 都常见。"
      },
      "grant": {
        "mechanism": "正式批准并授予权利、许可、资金或请求。",
        "pattern": "grant + sb + 权利/许可",
        "en": "The court granted her permission to appeal.",
        "zh": "法院准许她提出上诉。",
        "note": "常见于法律、机构、资助和正式审批。"
      },
      "present": {
        "mechanism": "以礼物、奖项或正式方式把某物交给某人。",
        "pattern": "present + sb + with + sth",
        "en": "They presented the winner with a medal.",
        "zh": "他们向获胜者颁发了奖牌。",
        "note": "比 give 更郑重，常用于颁奖、赠礼和正式场合。"
      },
      "deliver": {
        "mechanism": "把物品、信息或服务送到接收者或指定地点。",
        "pattern": "deliver + 物品 + to + 接收者",
        "en": "The courier delivered the package to our office.",
        "zh": "快递员把包裹送到了我们办公室。",
        "note": "强调送达结果，也可表示发表演讲或履行承诺。"
      },
      "hand over": {
        "mechanism": "把物品或控制权交给另一方，常带正式交接意味。",
        "pattern": "hand over + 物品/权力 + to",
        "en": "The manager handed over the keys to her successor.",
        "zh": "经理把钥匙交给了继任者。",
        "note": "突出从一方控制转到另一方。"
      },
      "turn over": {
        "mechanism": "把控制、管理权或物品移交给另一方。",
        "pattern": "turn over + 物品/职责 + to",
        "en": "The company turned over the records to the regulator.",
        "zh": "公司把记录移交给了监管机构。",
        "note": "也可表示翻转、营业额；需按语境区分。"
      },
      "pass on": {
        "mechanism": "把信息、物品或经验继续传递给下一个人。",
        "pattern": "pass on + 信息/物品 + to",
        "en": "Please pass this message on to the team.",
        "zh": "请把这条消息转告团队。",
        "note": "强调传递链条中的继续转交。"
      }
    }
  },
  "接受": {
    "definition": "接收者允许某物、信息、帮助或责任进入自己的范围。它既可以表示客观收到，也可以表示主观同意或认可。",
    "structure": "给予者 / 来源 → 对象转移 → 接收者获得或认可",
    "focus": "区分收到事实、主动接受、从某人处拿到、被给予，以及正式接收交付物。",
    "context": "receive 强调收到；accept 强调同意接受；take from 强调从来源处拿取；be given 是被给予；take delivery of 强调正式收货。",
    "contrast": "receive 强调收到；accept 强调同意接受；take from 强调从来源处拿取；be given 是被给予；take delivery of 强调正式收货。",
    "examples": [
      {
        "en": "We received your application yesterday.",
        "zh": "我们昨天收到了你的申请。",
        "note": "receive 描述收到这一事实。"
      },
      {
        "en": "She accepted the offer.",
        "zh": "她接受了这份录用邀请。",
        "note": "accept 突出主观同意。"
      }
    ],
    "forms": {
      "receive": {
        "mechanism": "表示收到物品、信息、款项或待遇，重点在接收结果。",
        "pattern": "receive + 名词 + from",
        "en": "We received the files this morning.",
        "zh": "我们今天早上收到了文件。",
        "note": "不一定表示主动同意；receive 与 accept 不可随意互换。"
      },
      "accept": {
        "mechanism": "表示同意接收、认可提议或承担责任。",
        "pattern": "accept + offer/invitation/responsibility",
        "en": "He accepted the invitation.",
        "zh": "他接受了邀请。",
        "note": "突出主观决定；accept an apology 表示接受道歉。"
      },
      "take (from)": {
        "mechanism": "表示主动从某人或某处拿取某物。",
        "pattern": "take + 物品 + from + 来源",
        "en": "She took the folder from the desk.",
        "zh": "她从桌上拿起文件夹。",
        "note": "强调动作和来源，不一定涉及对方主动给予。"
      },
      "be given": {
        "mechanism": "用被动结构说明某人获得了某物，弱化给予者。",
        "pattern": "be given + 物品 + (by)",
        "en": "Each participant was given a badge.",
        "zh": "每位参与者都领到了一张徽章。",
        "note": "突出接收者获得物品的事实。"
      },
      "take delivery of": {
        "mechanism": "正式表示接收订购、运输或交付的货物。",
        "pattern": "take delivery of + 货物",
        "en": "The buyer took delivery of the equipment on Friday.",
        "zh": "买方于周五接收了设备。",
        "note": "常见于物流、采购和合同语境。"
      }
    }
  },
  "夺取": {
    "definition": "主体通过突然、强力或未经许可的行动取得原本由他人控制的对象。重点是控制权被转移，常带有强制或非自愿色彩。",
    "structure": "原控制者 → 强行取得行动 → 新主体控制对象",
    "focus": "区分一般夺取、快速抓走、突然抢夺、从他人手中夺回，以及依法没收。",
    "context": "seize 强调强力控制；grab 强调迅速抓取；snatch 突然抢走；wrest 强调用力夺下；confiscate 是官方没收；take away 是带走或拿走。",
    "contrast": "seize 强调强力控制；grab 强调迅速抓取；snatch 突然抢走；wrest 强调用力夺下；confiscate 是官方没收；take away 是带走或拿走。",
    "examples": [
      {
        "en": "Police seized the counterfeit goods.",
        "zh": "警方查获并扣押了假冒商品。",
        "note": "seize 强调取得控制。"
      },
      {
        "en": "Someone snatched her phone on the street.",
        "zh": "有人在街上抢走了她的手机。",
        "note": "snatch 突出突然快速的抢夺动作。"
      }
    ],
    "forms": {
      "seize": {
        "mechanism": "迅速或强力地取得控制，也可指抓住机会或资产。",
        "pattern": "seize + 物品/机会/control",
        "en": "The authorities seized the illegal equipment.",
        "zh": "当局查扣了非法设备。",
        "note": "常用于执法、冲突和正式报道。"
      },
      "grab": {
        "mechanism": "快速伸手抓住或拿走某物，语气较口语。",
        "pattern": "grab + 物品",
        "en": "He grabbed my bag and ran.",
        "zh": "他抓起我的包就跑。",
        "note": "可中性表示迅速拿取，也可表示抢夺。"
      },
      "snatch": {
        "mechanism": "突然、迅速地从某人手中抢走某物。",
        "pattern": "snatch + 物品 + from",
        "en": "The thief snatched the wallet from his pocket.",
        "zh": "小偷从他口袋里抢走了钱包。",
        "note": "动作突然且通常未经许可。"
      },
      "wrest": {
        "mechanism": "经过拉扯或力量对抗，从他人手中夺下某物。",
        "pattern": "wrest + 物品 + from",
        "en": "She wrested the knife from his hand.",
        "zh": "她从他手中夺下了刀。",
        "note": "强调对抗和用力，不只是快速抓取。"
      },
      "confiscate": {
        "mechanism": "由有权机构依法没收或扣押物品。",
        "pattern": "confiscate + 物品 + from",
        "en": "Customs officers confiscated the undeclared goods.",
        "zh": "海关人员没收了未申报的货物。",
        "note": "主体通常是政府、学校或执法机构。"
      },
      "take away": {
        "mechanism": "把某物从原处或某人处拿走，也可表示剥夺。",
        "pattern": "take away + 物品 + from",
        "en": "The rules take away some of their privileges.",
        "zh": "这些规则剥夺了他们的一些特权。",
        "note": "语义比 seize 弱，可用于普通移走或抽象剥夺。"
      }
    }
  },
  "借出": {
    "definition": "所有者暂时把物品、资金或资源交给另一方使用，并预期之后归还。关键是所有权通常不转移。",
    "structure": "出借者 → 暂时交付 → 借用者使用 → 归还",
    "focus": "区分一般借给、正式贷款、预先垫付，以及强调把物品借出去。",
    "context": "lend 是通用借出；loan 较正式，常指资金或物品贷款；advance 强调提前垫付；lend out 突出将物品外借。",
    "contrast": "lend 是通用借出；loan 较正式，常指资金或物品贷款；advance 强调提前垫付；lend out 突出将物品外借。",
    "examples": [
      {
        "en": "Could you lend me your charger?",
        "zh": "你能把充电器借给我吗？",
        "note": "lend 表示把物品暂时交给别人。"
      },
      {
        "en": "The bank loaned the business $50,000.",
        "zh": "银行向这家企业提供了五万美元贷款。",
        "note": "loan 常用于资金借贷。"
      }
    ],
    "forms": {
      "lend": {
        "mechanism": "把自己的物品或钱暂时交给别人使用，之后通常归还。",
        "pattern": "lend + sb + sth；lend sth to sb",
        "en": "I can lend you my spare laptop.",
        "zh": "我可以把备用笔记本借给你。",
        "note": "lend 的过去式和过去分词是 lent；方向是从自己给出去。"
      },
      "loan": {
        "mechanism": "正式地借出资金或物品，尤其用于金融和合同语境。",
        "pattern": "loan + 金钱/物品 + to",
        "en": "The bank loaned money to the startup.",
        "zh": "银行向这家初创公司提供了贷款。",
        "note": "loan 可作名词和动词；日常物品借用通常用 lend。"
      },
      "advance": {
        "mechanism": "提前支付或垫付资金，以便后续结算或偿还。",
        "pattern": "advance + money/payment",
        "en": "The publisher advanced him part of the fee.",
        "zh": "出版商提前支付了他一部分费用。",
        "note": "强调时间上提前，不只是一般借出。"
      },
      "lend out": {
        "mechanism": "把物品借给外部使用者，常用于图书馆、设备或共享物品。",
        "pattern": "lend out + 物品",
        "en": "The library lends out laptops to students.",
        "zh": "图书馆向学生外借笔记本电脑。",
        "note": "突出物品被借出这一动作。"
      }
    }
  },
  "借入": {
    "definition": "主体从他人处暂时取得物品或资金，并承担之后归还的义务。重点是资源流向借用者，而非永久获得。",
    "structure": "出借者 → 暂时交付 → 借用者取得使用权 → 未来归还",
    "focus": "区分日常借用、正式贷款、从某来源借入，以及通过贷款取得资金。",
    "context": "borrow 是通用借入；take out a loan 是正式贷款；borrow from 明确出借来源；take a loan 表示取得一笔贷款。",
    "contrast": "borrow 是通用借入；take out a loan 是正式贷款；borrow from 明确出借来源；take a loan 表示取得一笔贷款。",
    "examples": [
      {
        "en": "I borrowed a book from the library.",
        "zh": "我从图书馆借了一本书。",
        "note": "borrow from 指明借入来源。"
      },
      {
        "en": "They took out a loan to buy the equipment.",
        "zh": "他们通过贷款购买了设备。",
        "note": "take out a loan 是正式借贷表达。"
      }
    ],
    "forms": {
      "borrow": {
        "mechanism": "暂时从别人那里取得物品或资金，之后通常需要归还。",
        "pattern": "borrow + 物品 + from + 来源",
        "en": "Can I borrow your umbrella?",
        "zh": "我能借用一下你的雨伞吗？",
        "note": "方向与 lend 相反：borrow 是拿进来，lend 是借出去。"
      },
      "take out a loan": {
        "mechanism": "通过银行或金融机构正式申请并取得贷款。",
        "pattern": "take out a loan + from",
        "en": "She took out a loan from the bank.",
        "zh": "她从银行申请了一笔贷款。",
        "note": "常用于住房、教育、企业和消费贷款。"
      },
      "borrow from": {
        "mechanism": "明确说明借入行为的来源或出借者。",
        "pattern": "borrow from + 人/机构",
        "en": "The company borrowed from several investors.",
        "zh": "公司向多位投资者借款。",
        "note": "也可比喻借鉴思想或风格，如 borrow from history。"
      },
      "take a loan": {
        "mechanism": "表示取得一笔贷款，常用于金融和商业语境。",
        "pattern": "take a loan + from",
        "en": "He took a loan to cover the tuition fees.",
        "zh": "他贷款支付学费。",
        "note": "与 take out a loan 接近；后者更固定、更常见。"
      }
    }
  },
  "交换": {
    "definition": "双方或多方把各自持有的物品、信息、位置或服务互相转换。交换通常具有双向性，不只是单方面给予。",
    "structure": "A 持有 X，B 持有 Y → 双向转移 / 替换 → 双方持有对象改变",
    "focus": "区分互换物品、非正式换用、以物易物、相互替代，以及切换位置或状态。",
    "context": "exchange 正式互换；swap 口语化互换；trade 强调交易或交换价值；barter 是不通过货币的物物交换；interchange 强调互换位置或角色；switch 强调切换。",
    "contrast": "exchange 正式互换；swap 口语化互换；trade 强调交易或交换价值；barter 是不通过货币的物物交换；interchange 强调互换位置或角色；switch 强调切换。",
    "examples": [
      {
        "en": "The two teams exchanged ideas.",
        "zh": "两个团队交换了想法。",
        "note": "exchange 可用于信息、意见和物品。"
      },
      {
        "en": "They bartered vegetables for tools.",
        "zh": "他们用蔬菜换取工具。",
        "note": "barter 突出以物易物。"
      }
    ],
    "forms": {
      "exchange": {
        "mechanism": "双方互相给予物品、信息或服务，通常有对应交换。",
        "pattern": "exchange A for B；exchange A with B",
        "en": "We exchanged contact details after the meeting.",
        "zh": "会议结束后我们交换了联系方式。",
        "note": "也可作名词表示交换、交流或交易场所。"
      },
      "swap": {
        "mechanism": "较口语地表示把双方的物品、位置或任务互换。",
        "pattern": "swap A for B；swap with sb",
        "en": "Can we swap seats?",
        "zh": "我们可以换一下座位吗？",
        "note": "常用于日常物品、座位、班次和角色互换。"
      },
      "trade": {
        "mechanism": "通过交换商品、服务或价值获得另一方的东西，也可泛指贸易。",
        "pattern": "trade A for B；trade with",
        "en": "They traded coffee for machinery.",
        "zh": "他们用咖啡换取机械设备。",
        "note": "比 swap 更强调价值、商业或持续交易。"
      },
      "barter": {
        "mechanism": "不使用货币，直接用商品或服务换取另一种商品或服务。",
        "pattern": "barter A for B",
        "en": "The communities bartered grain for livestock.",
        "zh": "这些社区用谷物交换牲畜。",
        "note": "强调物物交换，是一种特定交易方式。"
      },
      "interchange": {
        "mechanism": "使两种事物互换位置、角色或顺序，语气较正式。",
        "pattern": "interchange A and B",
        "en": "The labels can be interchanged without affecting the result.",
        "zh": "这些标签可以互换，而不会影响结果。",
        "note": "常用于位置、部件、术语或角色的可互换性。"
      },
      "switch": {
        "mechanism": "把某物换成另一物，或从一种状态、方案切换到另一种。",
        "pattern": "switch A for/to B",
        "en": "We switched to a cheaper supplier.",
        "zh": "我们换成了一家更便宜的供应商。",
        "note": "突出替换或切换，不一定是双方互相交换。"
      }
    }
  },
  "购买": {
    "definition": "买方通过支付货币或提供对价，取得商品、服务或资产。核心是资源从卖方转移给买方，同时发生价值支付。",
    "structure": "买方 → 提供对价 → 卖方交付商品 / 服务 → 买方取得",
    "focus": "区分日常购买、正式采购、为某目的付费、寻找购买对象，以及通过谈判争取交易条件。",
    "context": "buy 最通用；purchase 正式；pay for 突出支付；shop for 强调寻找和挑选；bargain for 强调谈判争取或预期得到。",
    "contrast": "buy 最通用；purchase 正式；pay for 突出支付；shop for 强调寻找和挑选；bargain for 强调谈判争取或预期得到。",
    "examples": [
      {
        "en": "We bought a new monitor yesterday.",
        "zh": "我们昨天买了一台新显示器。",
        "note": "buy 是最常见的购买表达。"
      },
      {
        "en": "The department purchased new laboratory equipment.",
        "zh": "部门采购了新的实验室设备。",
        "note": "purchase 更正式，常见于采购和财务文本。"
      }
    ],
    "forms": {
      "buy": {
        "mechanism": "通过支付价款取得商品或服务，是日常购买的基本表达。",
        "pattern": "buy + 物品 + from",
        "en": "I bought this keyboard online.",
        "zh": "我在网上买了这把键盘。",
        "note": "buy 的过去式和过去分词是 bought；buy A for B 表示为某人买 A。"
      },
      "purchase": {
        "mechanism": "正式地购买商品、资产或服务，常用于商业和书面语。",
        "pattern": "purchase + 商品/资产",
        "en": "The company purchased new servers.",
        "zh": "公司采购了新的服务器。",
        "note": "与 buy 基本同义，但语体更正式。"
      },
      "pay for": {
        "mechanism": "支付某物的费用，强调付款行为而不一定强调购买过程。",
        "pattern": "pay for + 商品/服务",
        "en": "Who paid for the tickets?",
        "zh": "票是谁付的钱？",
        "note": "pay for 可指承担费用；pay someone 表示付钱给某人。"
      },
      "shop for": {
        "mechanism": "为了购买某类商品而寻找、比较和挑选。",
        "pattern": "shop for + 商品",
        "en": "We're shopping for a new refrigerator.",
        "zh": "我们正在选购一台新冰箱。",
        "note": "突出挑选过程，不代表已经买下。"
      },
      "bargain for": {
        "mechanism": "通过谈判争取价格或条件；也可表示预料到某种结果。",
        "pattern": "bargain for + 价格/条件",
        "en": "They bargained for a lower price.",
        "zh": "他们通过谈判争取更低的价格。",
        "note": "常用 bargain for/about；not bargain for 可表示没预料到。"
      }
    }
  },
  "出售": {
    "definition": "卖方把商品、资产或服务转移给买方，并通常取得货币或其他对价。不同表达区分一般销售、零售、拍卖、挂牌待售和处置资产。",
    "structure": "卖方 → 提供商品 / 服务 → 买方支付对价 → 所有权或使用权转移",
    "focus": "区分一般卖出、正式售卖、零售、公开拍卖、挂牌出售，以及处置不再需要的资产。",
    "context": "sell 是通用出售；vend 较正式，常指自动售卖或零售；retail 强调面向消费者零售；auction off 通过拍卖出售；put up for sale 挂牌待售；dispose of 正式处置。",
    "contrast": "sell 是通用出售；vend 较正式，常指自动售卖或零售；retail 强调面向消费者零售；auction off 通过拍卖出售；put up for sale 挂牌待售；dispose of 正式处置。",
    "examples": [
      {
        "en": "They sold the old equipment to another company.",
        "zh": "他们把旧设备卖给了另一家公司。",
        "note": "sell 是一般出售。"
      },
      {
        "en": "The house was put up for sale last week.",
        "zh": "这栋房子上周挂牌出售。",
        "note": "put up for sale 表示进入待售状态。"
      }
    ],
    "forms": {
      "sell": {
        "mechanism": "把商品、资产或服务提供给买方以换取价款。",
        "pattern": "sell + 物品 + to + 买方",
        "en": "She sold her car to a colleague.",
        "zh": "她把车卖给了一位同事。",
        "note": "sell 的过去式和过去分词是 sold；sell out 表示售罄或背叛立场。"
      },
      "vend": {
        "mechanism": "出售商品，语气较正式，常见于自动售货或商业描述。",
        "pattern": "vend + 商品",
        "en": "The machine vends snacks and drinks.",
        "zh": "这台机器出售零食和饮料。",
        "note": "日常语境通常用 sell；vend 常见于 vending machine。"
      },
      "retail": {
        "mechanism": "以零售方式向最终消费者销售商品。",
        "pattern": "retail + 商品；retail at + 价格",
        "en": "The product retails at around $80.",
        "zh": "这款产品零售价约为 80 美元。",
        "note": "retail 可作名词、形容词和动词；突出销售渠道。"
      },
      "auction off": {
        "mechanism": "通过公开竞价把物品出售给出价者。",
        "pattern": "auction off + 物品",
        "en": "The museum auctioned off several duplicate items.",
        "zh": "博物馆拍卖了几件重复藏品。",
        "note": "突出拍卖这一销售机制。"
      },
      "put up for sale": {
        "mechanism": "将商品、房产或资产正式挂牌，使其进入待售状态。",
        "pattern": "put + 物品 + up for sale",
        "en": "They put the property up for sale.",
        "zh": "他们把这处房产挂牌出售。",
        "note": "强调开始出售，不表示已经成交。"
      },
      "dispose of": {
        "mechanism": "通过出售、转让或其他方式处置不再需要的资产或物品。",
        "pattern": "dispose of + 资产/物品",
        "en": "The company disposed of its unused vehicles.",
        "zh": "公司处置了不再使用的车辆。",
        "note": "语气正式；不一定是出售，也可能是清理或报废。"
      }
    }
  },
  "支付": {
    "definition": "付款方转移货币或其他价值，以履行购买、服务、债务或费用义务。重点是价值从付款方流向收款方。",
    "structure": "付款方 → 转移金钱 / 价值 → 收款方获得款项 → 义务得到履行",
    "focus": "区分一般付款、为某物花钱、向外支付款项，以及口语中强调不情愿或金额较大的掏钱。",
    "context": "pay 最通用；spend 强调花费者消耗资金；pay out 强调支付一笔款项；fork out 是口语化掏钱，常带不情愿意味。",
    "contrast": "pay 最通用；spend 强调花费者消耗资金；pay out 强调支付一笔款项；fork out 是口语化掏钱，常带不情愿意味。",
    "examples": [
      {
        "en": "You can pay by card or bank transfer.",
        "zh": "你可以用银行卡或银行转账付款。",
        "note": "pay 描述付款动作。"
      },
      {
        "en": "The company spent $2 million on research.",
        "zh": "公司在研究上花费了两百万美元。",
        "note": "spend 突出资金支出及用途。"
      }
    ],
    "forms": {
      "pay": {
        "mechanism": "把钱交给收款方，以购买商品、服务或履行义务。",
        "pattern": "pay + 人/账单/费用；pay for + 商品",
        "en": "I paid the invoice this morning.",
        "zh": "我今天早上付了发票款。",
        "note": "pay someone 与 pay for something 结构不同；过去式 paid。"
      },
      "spend": {
        "mechanism": "某人把资金用于某项商品、服务或活动，强调支出者和用途。",
        "pattern": "spend + 金钱 + on + 名词",
        "en": "We spent $500 on repairs.",
        "zh": "我们花了 500 美元维修。",
        "note": "spend time/money doing 也很常见；主语通常是花钱的人。"
      },
      "pay out": {
        "mechanism": "支付一笔款项，常指较大金额、赔偿或机构支出。",
        "pattern": "pay out + 金额/赔款",
        "en": "The insurer paid out after the claim was approved.",
        "zh": "索赔获批后，保险公司支付了赔款。",
        "note": "强调资金实际流出，也可指赌博或投资中的派彩。"
      },
      "fork out": {
        "mechanism": "口语中表示掏钱，常暗示金额较大或付款者不情愿。",
        "pattern": "fork out + 金额 + for",
        "en": "I had to fork out $300 for the repair.",
        "zh": "我不得不为这次维修掏出 300 美元。",
        "note": "非正式表达；正式文本用 pay 或 spend。"
      }
    }
  },
  "偷窃": {
    "definition": "行为人未经所有者同意，秘密或非法地取得他人财物。表达可区分一般盗取、以暴力或威胁抢劫、偷偷拿走小物件，以及携物逃离现场。",
    "structure": "所有者持有财物 → 未经同意取走 → 所有者失去财物，行为人取得",
    "focus": "区分一般偷窃、对人或场所实施抢劫、顺手牵羊、以及带着赃物逃走。",
    "context": "steal 是一般偷窃；rob 强调抢劫某人或某处；pilfer 指偷拿小物件；make off with 强调偷走后带着东西逃离。",
    "contrast": "steal 是一般偷窃；rob 强调抢劫某人或某处；pilfer 指偷拿小物件；make off with 强调偷走后带着东西逃离。",
    "examples": [
      {
        "en": "Someone stole my bicycle overnight.",
        "zh": "有人在夜里偷走了我的自行车。",
        "note": "steal 直接描述非法拿走财物。"
      },
      {
        "en": "The gang robbed the store.",
        "zh": "这伙人抢劫了商店。",
        "note": "rob 的宾语通常是人或地点，不是被偷的物品。"
      }
    ],
    "forms": {
      "steal": {
        "mechanism": "未经许可拿走他人财物，强调被偷的物品。",
        "pattern": "steal + 物品 + from + 人/地点",
        "en": "Someone stole my wallet.",
        "zh": "有人偷了我的钱包。",
        "note": "steal 的过去式 stole，过去分词 stolen；结构是 steal something from someone。"
      },
      "rob": {
        "mechanism": "通过威胁、暴力或非法手段抢劫某人或某处。",
        "pattern": "rob + 人/地点 + of + 财物",
        "en": "The thieves robbed the bank of cash.",
        "zh": "窃贼抢走了银行的现金。",
        "note": "rob 的宾语是受害者或地点；不能说 rob the money，应用 steal the money。"
      },
      "pilfer": {
        "mechanism": "偷偷拿走少量物品，常指小规模、零碎偷窃。",
        "pattern": "pilfer + 小物件/物资",
        "en": "Staff members were accused of pilfering supplies.",
        "zh": "员工被指控偷拿物资。",
        "note": "比 steal 更具体，常暗示小额、零散或内部偷拿。"
      },
      "make off with": {
        "mechanism": "偷走某物后带着它逃离现场。",
        "pattern": "make off with + 物品",
        "en": "The burglars made off with several computers.",
        "zh": "窃贼偷走了几台电脑后逃离。",
        "note": "强调带着赃物逃走的结果；make 的过去式 made。"
      }
    }
  },
  "租用": {
    "definition": "使用者在约定期限内支付费用，取得某物或空间的临时使用权，而通常不取得所有权。",
    "structure": "所有者 → 提供限期使用权 → 使用者支付租金 → 到期归还 / 续租",
    "focus": "区分日常租用、短期雇用设备或人员、长期租赁合同，以及包租交通工具或大型设备。",
    "context": "rent 常用于房屋和物品；hire 常用于短期租用设备或雇人，英美用法有差异；lease 强调正式长期合同；charter 指包租船舶、飞机或车辆。",
    "contrast": "rent 常用于房屋和物品；hire 常用于短期租用设备或雇人，英美用法有差异；lease 强调正式长期合同；charter 指包租船舶、飞机或车辆。",
    "examples": [
      {
        "en": "We rent an apartment near the university.",
        "zh": "我们在大学附近租了一套公寓。",
        "note": "rent 可表示出租或租入，需看主语和上下文。"
      },
      {
        "en": "The company leased the office for five years.",
        "zh": "公司租用了这间办公室，租期五年。",
        "note": "lease 突出正式合同和期限。"
      }
    ],
    "forms": {
      "rent": {
        "mechanism": "付费取得房屋、车辆或物品的临时使用权，也可表示把物品出租。",
        "pattern": "rent + 物品 + from；rent sth out",
        "en": "They rent a car for the weekend.",
        "zh": "他们租了一辆车过周末。",
        "note": "rent 可作租入或租出；rent out 明确表示出租。"
      },
      "hire": {
        "mechanism": "付费临时使用设备、车辆或雇用某人；英式英语常用 hire a car。",
        "pattern": "hire + 设备/车辆/人员",
        "en": "We hired a van to move the furniture.",
        "zh": "我们租了一辆货车搬家具。",
        "note": "美式英语中 hire a person 更常见，租车通常说 rent a car。"
      },
      "lease": {
        "mechanism": "通过正式合同取得房产、车辆或设备的长期使用权。",
        "pattern": "lease + 资产 + for + 期限",
        "en": "The firm leased the building for ten years.",
        "zh": "公司租用了这栋楼，租期十年。",
        "note": "强调合同、期限和持续性；也可指出租。"
      },
      "charter": {
        "mechanism": "按约定时间或行程包租船、飞机、车辆等交通工具。",
        "pattern": "charter + 船/飞机/车辆",
        "en": "They chartered a boat for the crossing.",
        "zh": "他们包租了一艘船完成渡航。",
        "note": "常用于交通、旅游和商业运输，不是普通租赁的首选词。"
      }
    }
  },
  "归还": {
    "definition": "主体把先前借入、拿走或暂时持有的对象交回原所有者或指定接收者。也可通过退款或偿还履行金钱义务。",
    "structure": "暂时持有者 → 交回 / 偿还 → 原所有者或债权人重新获得对象 / 价值",
    "focus": "区分归还原物、把物品交回、偿还债务、归还资金，以及退还已支付款项。",
    "context": "return 是通用归还；give back 强调把东西还给原主；pay back 是偿还借款或报复；repay 正式偿还债务；hand back 强调亲手交回；refund 是退款。",
    "contrast": "return 是通用归还；give back 强调把东西还给原主；pay back 是偿还借款或报复；repay 正式偿还债务；hand back 强调亲手交回；refund 是退款。",
    "examples": [
      {
        "en": "Please return the keys before you leave.",
        "zh": "离开前请归还钥匙。",
        "note": "return 可直接接归还的物品。"
      },
      {
        "en": "The store refunded the purchase price.",
        "zh": "商店退还了购买款。",
        "note": "refund 专指退还款项。"
      }
    ],
    "forms": {
      "return (sth)": {
        "mechanism": "把物品送回原处、原所有者或指定地点。",
        "pattern": "return + 物品 + to + 人/地点",
        "en": "Please return the equipment to the front desk.",
        "zh": "请把设备归还前台。",
        "note": "return 也可表示返回某地；此处是及物的归还义。"
      },
      "give back": {
        "mechanism": "把先前拿走或借来的物品还给原主。",
        "pattern": "give + 物品 + back；give sth back to sb",
        "en": "I gave the book back to the library.",
        "zh": "我把书还给了图书馆。",
        "note": "更口语，突出恢复原有占有关系。"
      },
      "pay back": {
        "mechanism": "偿还借来的钱，也可表示报复。",
        "pattern": "pay + 人 + back；pay back + 借款",
        "en": "I'll pay you back next week.",
        "zh": "我下周把钱还给你。",
        "note": "常用于个人借款；pay someone back 与 pay back a loan 都可用。"
      },
      "repay": {
        "mechanism": "偿还债务、贷款或他人的帮助，语气较正式。",
        "pattern": "repay + loan/debt/person",
        "en": "She repaid the loan ahead of schedule.",
        "zh": "她提前偿还了贷款。",
        "note": "repay 的过去式 repaid；也可表示回报帮助。"
      },
      "hand back": {
        "mechanism": "把物品亲手交还给原持有人或交付者。",
        "pattern": "hand back + 物品 + to",
        "en": "He handed the passport back to its owner.",
        "zh": "他把护照交还给了失主。",
        "note": "强调交还动作，常用于证件、钥匙和文件。"
      },
      "refund": {
        "mechanism": "把已收取的款项退还给付款者。",
        "pattern": "refund + 人 + 金额；refund + 购买款",
        "en": "The airline refunded the full ticket price.",
        "zh": "航空公司退还了全部票款。",
        "note": "refund 可作名词或动词；通常不用于归还实体商品本身。"
      }
    }
  }
});
