// Quality rebuild batch 15: forgetting, learning facts, inference and imagination.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "遗忘": {
    "definition": "信息曾经进入记忆，但主体无法在当前情境中提取，或信息随时间逐渐衰退。遗忘可能是主动放下、记忆线索不足，也可能是暂时想不起来。",
    "structure": "信息曾被编码 → 保存或线索发生变化 → 检索失败 / 记忆衰退 → 无法提取",
    "focus": "forget 忘记；lose track of 失去对进度或信息的掌握；let slip 无意间忘记或泄露；draw a blank 脑中一片空白；fail to recall 未能回忆起来。",
    "context": "一般忘记用 forget；跟不上变化或失去记录用 lose track of；无意漏掉或说漏嘴用 let slip；临场想不起用 draw a blank；正式说明无法回忆用 fail to recall。",
    "contrast": "forget 可表示遗忘事实或忘记去做；forget to do 是忘记做，forget doing 是不记得做过；lose track of 是失去跟踪；let slip 常指无意透露信息或漏做；draw a blank 是检索瞬间失败；fail to recall 较正式。",
    "examples": [
      {
        "en": "I forgot to attach the updated spreadsheet to the email.",
        "zh": "我忘了把更新后的电子表格附在邮件里。",
        "note": "forget to do 表示忘记去做某件事。 "
      },
      {
        "en": "When asked for the exact date, the witness drew a blank.",
        "zh": "被问到确切日期时，证人脑中一片空白。",
        "note": "draw a blank 描述当下无法提取记忆。"
      }
    ],
    "forms": {
      "forget": {
        "mechanism": "未能保留或提取某项信息，也可表示忘记执行某个计划中的动作。",
        "pattern": "forget + 名词 / to do / doing / that-clause",
        "en": "I forgot to attach the updated spreadsheet to the email.",
        "zh": "我忘了把更新后的电子表格附在邮件里。",
        "note": "forget to do 是忘记去做；forget doing 是不记得做过，二者不同。"
      },
      "lose track of": {
        "mechanism": "失去对某个过程、数量、时间或信息变化的持续跟踪。",
        "pattern": "lose track of + 人 / 事 / 数量 / 时间",
        "en": "We lost track of how many versions had been sent to the client.",
        "zh": "我们已经弄不清发给客户的版本到底有多少个了。",
        "note": "不一定是记忆消失，而是未能持续记录或跟踪。"
      },
      "let slip": {
        "mechanism": "无意间忘记某事，或在不经意间透露本不该说出的信息。",
        "pattern": "let + 信息 / 细节 + slip；let slip that...",
        "en": "He let slip that the company was preparing a second round of layoffs.",
        "zh": "他无意中透露公司正在准备第二轮裁员。",
        "note": "常见 let slip a detail / let slip that...，也可表示疏忽漏掉。"
      },
      "draw a blank": {
        "mechanism": "努力回忆或回答时，脑中突然没有任何可提取的信息。",
        "pattern": "draw a blank；draw a blank on + 问题",
        "en": "When asked for the exact date, the witness drew a blank.",
        "zh": "被问到确切日期时，证人脑中一片空白。",
        "note": "固定表达，强调当下检索失败，不一定代表永久遗忘。"
      },
      "fail to recall": {
        "mechanism": "未能回忆起某个事实、细节或经历，语气较正式、客观。",
        "pattern": "fail to recall + 名词 / doing / that-clause",
        "en": "The participant failed to recall the sequence of images shown earlier.",
        "zh": "参与者未能回忆起此前展示的图像顺序。",
        "note": "常用于实验、访谈和正式记录；描述回忆任务未成功。"
      }
    }
  },
  "得知": {
    "definition": "主体原本不知道某事实，后来通过观察、调查、他人告知或推理获得信息。得知强调知识状态从未知转为知晓。",
    "structure": "原本未知 → 接触信息 / 证据 / 线索 → 识别并接受事实 → 进入知晓状态",
    "focus": "find out 通过查询或发现得知；discover 发现此前未知的事实；come to know 逐渐得知或认识到；hear of 听说过某人/某事；ascertain 经调查确认；realize 意识到某个事实或含义。",
    "context": "查证后得知用 find out；发现新事实用 discover；逐渐了解到用 come to know；仅听说过用 hear of；正式查明事实用 ascertain；突然意识到含义用 realize。",
    "contrast": "find out 强调获取信息的过程；discover 强调发现新事实；come to know 常强调逐渐形成认识；hear of 只说明听说过，不一定掌握细节；ascertain 强调核实；realize 是意识到某事实或意义，不只是收到消息。",
    "examples": [
      {
        "en": "We found out that the backup job had been failing for three nights.",
        "zh": "我们查明备份任务已经连续三晚失败。",
        "note": "find out 强调通过检查获得信息。 "
      },
      {
        "en": "The audit team ascertained the source of the duplicate transactions.",
        "zh": "审计团队查明了重复交易的来源。",
        "note": "ascertain 强调调查后确认事实。"
      }
    ],
    "forms": {
      "find out": {
        "mechanism": "通过询问、检查或搜索获得此前不知道的信息。",
        "pattern": "find out + 名词 / that-clause / wh-clause；find out about",
        "en": "We found out that the backup job had been failing for three nights.",
        "zh": "我们查明备份任务已经连续三晚失败。",
        "note": "强调获取信息的过程；find out why/how/what 是常见结构。"
      },
      "discover": {
        "mechanism": "发现此前未知或未被注意到的事实、规律或对象。",
        "pattern": "discover + 名词 / that-clause / wh-clause",
        "en": "Researchers discovered that the treatment effect disappeared in the larger sample.",
        "zh": "研究人员发现，在更大的样本中，治疗效果消失了。",
        "note": "常强调新发现，可由研究、观察或偶然事件触发。"
      },
      "come to know": {
        "mechanism": "经过一段时间或多个经历，逐渐了解到某人、某事或某种事实。",
        "pattern": "come to know + 人 / 事实 / that-clause",
        "en": "Over several months, the team came to know which customers needed additional support.",
        "zh": "几个月下来，团队逐渐了解到哪些客户需要额外支持。",
        "note": "强调逐步形成认识，不是瞬间收到一条消息。"
      },
      "hear of": {
        "mechanism": "通过他人提及而听说某人或某事存在，未必了解具体内容。",
        "pattern": "hear of + 人 / 事；have you heard of...?",
        "en": "Have you heard of the new open-source database released last week?",
        "zh": "你听说上周发布的那款新开源数据库了吗？",
        "note": "通常表示听说过其存在；若强调收到具体消息，常用 hear about。"
      },
      "learn (that)": {
        "mechanism": "通过学习、阅读、训练或经历获得此前未知的事实或知识。",
        "pattern": "learn + that-clause / wh-clause / about + 名词",
        "en": "We learned that the archive contained a second copy of the original dataset.",
        "zh": "我们得知档案中还保存着原始数据集的第二份副本。",
        "note": "learn that 表示通过某种经历或信息来源得知事实；learn about 更强调了解某个主题。"
      },
      "ascertain": {
        "mechanism": "通过调查、检查或证据核实某事实，最终确定其真实性或具体情况。",
        "pattern": "ascertain + 名词 / whether / how / that-clause",
        "en": "The audit team ascertained the source of the duplicate transactions.",
        "zh": "审计团队查明了重复交易的来源。",
        "note": "正式用语，强调核实和确定，不只是听说。"
      },
      "realize": {
        "mechanism": "突然或逐渐意识到某个事实、关系或后果的意义。",
        "pattern": "realize + 名词 / that-clause / wh-clause",
        "en": "I realized that the two reports were using different definitions of active user.",
        "zh": "我意识到两份报告使用了不同的活跃用户定义。",
        "note": "强调认知上的领会；常见 realize that / realize why。"
      }
    }
  },
  "推断": {
    "definition": "主体依据已有事实、线索或规则，推导出尚未直接观察到的结论。推断不是简单猜测，而是从证据到结论的关系，但结论强度必须与证据强度匹配。",
    "structure": "已知事实 / 证据 → 选择推理规则 → 生成可能结论 → 检验结论是否受证据支持",
    "focus": "infer 从线索推断；deduce 根据规则或前提演绎；reason 进行推理；work out 通过计算或思考弄清；gather 从间接线索推测；conclude 得出结论。",
    "context": "根据数据或迹象推断用 infer；从规则推导必然结果用 deduce；强调推理过程用 reason；解决具体问题用 work out；根据零散迹象判断用 gather；汇总论据后得出结论用 conclude。",
    "contrast": "infer 强调从证据推出；deduce 常有明确前提和逻辑步骤；reason 强调推理活动；work out 偏解决或算出；gather 常表示从迹象推测，语气较谨慎；conclude 表示推理过程的结论。",
    "examples": [
      {
        "en": "From the error logs, we inferred that the service was restarting after each failed request.",
        "zh": "根据错误日志，我们推断服务在每次请求失败后都会重启。",
        "note": "infer 强调根据观察到的线索推出解释。 "
      },
      {
        "en": "Given the stated rules, we can deduce that the final state is unreachable.",
        "zh": "根据给定规则，我们可以推导出最终状态不可达。",
        "note": "deduce 突出从前提和规则进行逻辑推演。"
      }
    ],
    "forms": {
      "infer": {
        "mechanism": "依据观察到的事实、数据或行为，推出未被直接说明的结论。",
        "pattern": "infer + that-clause；infer sth from + 证据",
        "en": "From the error logs, we inferred that the service was restarting after each failed request.",
        "zh": "根据错误日志，我们推断服务在每次请求失败后都会重启。",
        "note": "常见 infer that... / infer sth from evidence；结论应与证据强度匹配。"
      },
      "deduce": {
        "mechanism": "根据明确前提、规则或逻辑关系推导出结论。",
        "pattern": "deduce + that-clause；deduce sth from + 前提",
        "en": "Given the stated rules, we can deduce that the final state is unreachable.",
        "zh": "根据给定规则，我们可以推导出最终状态不可达。",
        "note": "比 infer 更强调逻辑演绎和规则约束。"
      },
      "reason": {
        "mechanism": "通过比较信息、分析关系和检验可能性来进行推理。",
        "pattern": "reason that...；reason from / about + 事",
        "en": "The analyst reasoned from the observed pattern rather than relying on a single unusual case.",
        "zh": "分析师根据观察到的模式进行推理，而不是依赖单个异常案例。",
        "note": "强调推理活动本身；可用 reason from evidence。"
      },
      "work out": {
        "mechanism": "通过思考、计算或试验逐步弄清答案、原因或解决方案。",
        "pattern": "work out + 答案 / 原因；work out how/why...",
        "en": "We worked out why the two services produced different totals.",
        "zh": "我们弄清了这两个服务为什么会产生不同的总数。",
        "note": "偏口语，强调把问题弄明白或算出来。"
      },
      "gather": {
        "mechanism": "从间接迹象中逐渐判断某事可能为真，常带谨慎推测。",
        "pattern": "gather + that-clause；gather from + 线索",
        "en": "I gather from the meeting notes that the launch has been postponed.",
        "zh": "我从会议记录中推测，发布计划已经延期。",
        "note": "常见 I gather that...；表达根据零散信息形成的判断。"
      },
      "conclude (that)": {
        "mechanism": "综合证据、理由或讨论后形成最终判断。",
        "pattern": "conclude + that-clause；conclude from + 证据",
        "en": "The investigators concluded that the failure resulted from a combination of hardware and software faults.",
        "zh": "调查人员得出结论，故障是由硬件和软件问题共同造成的。",
        "note": "强调推理或调查的最终结论；可用 conclude from evidence。"
      }
    }
  },
  "想象": {
    "definition": "主体在当前感官输入之外构造心理表象、可能情境或假设世界。想象可以是视觉化场景，也可以是构思未来、提出假设或设想替代方案。",
    "structure": "已有知识 / 经验 → 重新组合元素 → 构造非当前的心理表象 / 可能情境 → 探索或表达",
    "focus": "imagine 通用想象；picture 在脑中形成画面；envision 设想未来状态；conceive 构思抽象想法；fancy 想象或认为，常较轻松；dream 想象理想未来，也可指做梦。",
    "context": "一般设想用 imagine；脑海中出现画面用 picture；规划未来愿景用 envision；形成新概念或方案用 conceive；口语表达“想象/觉得”用 fancy；梦想或理想化未来用 dream。",
    "contrast": "imagine 范围最广；picture 强调视觉化；envision 指向未来或目标状态；conceive 更抽象，强调构思；fancy 可表示轻微想象、偏好或认为；dream 常带愿望和理想化色彩。",
    "examples": [
      {
        "en": "Imagine a system that can explain every recommendation it makes.",
        "zh": "想象一个能够解释自己每项推荐的系统。",
        "note": "imagine 引导构造一个非现实或假设场景。 "
      },
      {
        "en": "The team envisions a service that works across devices without storing personal data.",
        "zh": "团队设想一种能够跨设备运行、又不存储个人数据的服务。",
        "note": "envision 强调构想未来的目标状态。"
      }
    ],
    "forms": {
      "imagine": {
        "mechanism": "在头脑中构造某个对象、情境或可能发生的事情。",
        "pattern": "imagine + 名词 / doing / that-clause / wh-clause",
        "en": "Imagine a system that can explain every recommendation it makes.",
        "zh": "想象一个能够解释自己每项推荐的系统。",
        "note": "范围最广；可用于假设情境、创造性构思或推测。"
      },
      "picture": {
        "mechanism": "在脑海中形成较具体、常带视觉细节的心理画面。",
        "pattern": "picture + 人 / 物 + doing；picture oneself as",
        "en": "I can picture the research team presenting the results to the community.",
        "zh": "我能想象研究团队向社区展示结果的场景。",
        "note": "强调形成画面；picture oneself doing 常用于设想自己处于某情境。"
      },
      "envision": {
        "mechanism": "构想未来可能达到的状态、愿景或发展路径。",
        "pattern": "envision + 名词 / doing / that-clause",
        "en": "The team envisions a service that works across devices without storing personal data.",
        "zh": "团队设想一种能够跨设备运行、又不存储个人数据的服务。",
        "note": "常用于战略、设计和长期规划，指向未来目标。"
      },
      "conceive": {
        "mechanism": "在思维中形成一个抽象概念、方案或解释框架。",
        "pattern": "conceive of + 名词；conceive + 名词 / that-clause",
        "en": "The researchers conceived a new method for separating signal from noise.",
        "zh": "研究人员构思了一种区分信号与噪声的新方法。",
        "note": "强调概念构思；conceive of 表示设想某事存在或可能。"
      },
      "fancy": {
        "mechanism": "以较轻松或不完全确定的方式想象、猜测或认为某事。",
        "pattern": "fancy + 名词 / doing / that-clause",
        "en": "I fancy the old system would still work if we replaced the storage layer.",
        "zh": "我觉得如果替换存储层，旧系统应该仍然能运行。",
        "note": "英式英语常见；也可表示喜欢或想要，如 fancy a coffee。"
      },
      "dream": {
        "mechanism": "想象理想化的未来或愿望，也可指睡眠中的梦境。",
        "pattern": "dream of / about + 名词 / doing；dream that...",
        "en": "She dreams of building a research group that makes its tools freely available.",
        "zh": "她梦想建立一个免费开放工具的研究团队。",
        "note": "常带愿望和理想色彩；dream of doing 表示梦想做某事。"
      }
    }
  }
});
