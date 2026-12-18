// Quality rebuild batch 14: knowledge, judgment, understanding and memory.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "知道": {
    "definition": "主体拥有关于某事实、对象或规则的信息，并能够在需要时识别、陈述或运用它。知道可以是明确掌握事实，也可以是意识到某种情况或仅仅听说过。",
    "structure": "信息 / 经验输入 → 形成可提取的知识表征 → 能够识别、陈述或运用",
    "focus": "know 掌握事实或知识；be aware of 意识到某情况；be conscious of 清楚意识到影响或状态；know of 听说过或知道其存在。",
    "context": "掌握事实或技能用 know；强调意识到风险或条件用 be aware of；强调清楚意识到后果用 be conscious of；仅知道某人/某事存在用 know of。",
    "contrast": "know 常表示知识或熟悉；be aware of 强调信息进入意识；be conscious of 更强调清楚意识到并留意；know of 只说明听说过，不代表深入了解。",
    "examples": [
      {
        "en": "I know how the ranking algorithm handles missing values.",
        "zh": "我知道这个排序算法如何处理缺失值。",
        "note": "know how 表示掌握方法或程序性知识。 "
      },
      {
        "en": "The team was aware of the dependency but had not assessed its failure risk.",
        "zh": "团队知道这个依赖项的存在，但尚未评估它的故障风险。",
        "note": "be aware of 表示意识到某事实，不等于已经分析处理。"
      }
    ],
    "forms": {
      "know": {
        "mechanism": "掌握事实、信息、规则或技能，能够识别或说明相关内容。",
        "pattern": "know + 名词 / that-clause / wh-clause / how to do",
        "en": "I know how the ranking algorithm handles missing values.",
        "zh": "我知道这个排序算法如何处理缺失值。",
        "note": "可接事实、从句或疑问词从句；know how 强调掌握方法。"
      },
      "be aware of": {
        "mechanism": "意识到某事实、风险或情况存在，并将其纳入注意范围。",
        "pattern": "be aware of + 名词；be aware that...",
        "en": "The team was aware of the dependency but had not assessed its failure risk.",
        "zh": "团队知道这个依赖项的存在，但尚未评估它的故障风险。",
        "note": "强调意识到，不代表理解其全部机制或已采取行动。"
      },
      "be conscious of": {
        "mechanism": "清楚意识到某种影响、责任或自身状态，并保持注意。",
        "pattern": "be conscious of + 名词 / doing；be conscious that...",
        "en": "Developers should be conscious of how logging can expose personal information.",
        "zh": "开发者应当清楚意识到日志记录可能暴露个人信息。",
        "note": "常强调持续留意或对后果有清醒认识。"
      },
      "know of": {
        "mechanism": "知道某人或某事存在、听说过其名，但不一定熟悉细节。",
        "pattern": "know of + 人 / 事",
        "en": "I know of several open-source tools that support this workflow, but I have not tested them.",
        "zh": "我知道有几款开源工具支持这套工作流程，但还没有测试过。",
        "note": "比 know 更弱，只表示知晓其存在或听说过。"
      }
    }
  },
  "认为": {
    "definition": "主体对某个命题形成判断或持有观点。认为可以来自直觉、证据、推测或持续立场，不同表达体现确信程度和推理依据。",
    "structure": "接收信息 / 证据 → 解释与评估 → 形成命题判断 → 表达观点或信念",
    "focus": "think 表达一般看法；believe 表示相信某命题成立；suppose 表示暂时假设或推测；reckon 口语化估计或判断；figure 表示经过思考得出结论；hold that 正式坚持某观点。",
    "context": "一般意见用 think；表达信念用 believe；不确定推测用 suppose；口语估计用 reckon；基于线索推断用 figure；正式陈述立场用 hold that。",
    "contrast": "think 可表示思考过程或观点；believe 确信程度通常更高；suppose 常保留不确定性；reckon 和 figure 更口语；hold that 正式且常用于论证立场。think about 是思考某事，不等于 think that。",
    "examples": [
      {
        "en": "I think the current benchmark overestimates performance on short prompts.",
        "zh": "我认为当前基准测试高估了模型在短提示上的表现。",
        "note": "think that 表达个人判断。 "
      },
      {
        "en": "We figured the delay was caused by a missing database index.",
        "zh": "我们推断延迟是由缺少数据库索引造成的。",
        "note": "figure 表示经过分析后得出判断。"
      }
    ],
    "forms": {
      "think": {
        "mechanism": "表达主体当前形成的看法、判断或意见，也可指进行思考。",
        "pattern": "think (that) + 从句；think of/about + 名词",
        "en": "I think the current benchmark overestimates performance on short prompts.",
        "zh": "我认为当前基准测试高估了模型在短提示上的表现。",
        "note": "think that 表达观点；think about 表示思考某事，think of 也可表示想到或评价。"
      },
      "believe": {
        "mechanism": "认为某命题真实或某人可信，通常比一般 think 更体现信念。",
        "pattern": "believe + that-clause；believe in + 人 / 理念",
        "en": "The authors believe that the observed effect is robust across datasets.",
        "zh": "作者认为观察到的效应在不同数据集中都很稳健。",
        "note": "believe that 判断命题；believe in 表示相信某人能力或理念价值。"
      },
      "suppose": {
        "mechanism": "在证据不充分时暂时接受某种解释或假设，保留不确定性。",
        "pattern": "suppose (that) + 从句；be supposed to",
        "en": "I suppose the server restarted after the memory limit was reached.",
        "zh": "我猜服务器是在达到内存限制后重启的。",
        "note": "常表达暂时推测；be supposed to 另有“按理应该/被要求”之义。"
      },
      "reckon": {
        "mechanism": "以较口语的方式给出估计、判断或个人看法。",
        "pattern": "reckon (that) + 从句；reckon on + 事",
        "en": "I reckon the migration will take another two days.",
        "zh": "我估计迁移还需要两天。",
        "note": "英式英语中常见，语气比 think 随意；也可表示计算。"
      },
      "figure": {
        "mechanism": "根据线索或思考过程得出判断，常用于口语。",
        "pattern": "figure (that) + 从句；figure out + 问题 / 结果",
        "en": "We figured the delay was caused by a missing database index.",
        "zh": "我们推断延迟是由缺少数据库索引造成的。",
        "note": "figure that 表示判断；figure out 强调弄明白或解决问题。"
      },
      "hold (that)": {
        "mechanism": "正式地持有并表达某个观点，常见于学术、法律或论辩语境。",
        "pattern": "hold that + 从句",
        "en": "The court held that the search had violated the defendant's rights.",
        "zh": "法院认定这次搜查侵犯了被告的权利。",
        "note": "正式用语；法律语境中 hold that 常表示法院作出判定。"
      }
    }
  },
  "理解": {
    "definition": "主体把接收到的信息与已有知识结构建立联系，能够把握含义、关系、原因或操作方式。理解不只是听到或记住，还包括能解释、推演或正确应用。",
    "structure": "输入信息 → 识别概念与关系 → 与已有知识连接 → 形成可解释 / 可应用的内部表征",
    "focus": "understand 通用理解；grasp 抓住核心要点；comprehend 完整理解复杂内容；follow 跟上推理或说明；see 理解某个道理或关系。",
    "context": "一般理解用 understand；快速抓住重点用 grasp；正式描述复杂理解用 comprehend；跟上讲解或论证用 follow；突然明白道理用 see。",
    "contrast": "understand 最通用；grasp 强调抓住核心而非所有细节；comprehend 较正式，常用于复杂信息；follow 强调思路是否跟得上；see 可表示“明白了”，不一定涉及视觉。",
    "examples": [
      {
        "en": "I understand the formula, but I cannot yet explain why the assumption is necessary.",
        "zh": "我理解这个公式，但还不能解释为什么这个假设是必要的。",
        "note": "understand 可区分会用公式与理解其理由。 "
      },
      {
        "en": "Once she saw how the two variables interacted, the model became much easier to follow.",
        "zh": "她一旦明白两个变量如何相互作用，这个模型就容易理解多了。",
        "note": "see 在这里表示领会关系。"
      }
    ],
    "forms": {
      "understand": {
        "mechanism": "把握信息、含义、原因或规则，能够说明或应用。",
        "pattern": "understand + 名词 / that-clause / wh-clause",
        "en": "I understand the formula, but I cannot yet explain why the assumption is necessary.",
        "zh": "我理解这个公式，但还不能解释为什么这个假设是必要的。",
        "note": "范围最广；可指理解事实、他人处境或操作方式。"
      },
      "grasp": {
        "mechanism": "迅速或准确地抓住某个概念、问题或论证的核心。",
        "pattern": "grasp + 概念 / 要点 / 含义",
        "en": "The new analyst quickly grasped the difference between correlation and causation.",
        "zh": "新分析师很快掌握了相关关系与因果关系的区别。",
        "note": "强调抓住关键点；不一定意味着掌握全部细节。"
      },
      "comprehend": {
        "mechanism": "完整理解较复杂、抽象或信息量较大的内容。",
        "pattern": "comprehend + 复杂概念 / 过程 / 含义",
        "en": "Few readers can fully comprehend the legal consequences without specialist guidance.",
        "zh": "没有专业指导，很少有读者能够完全理解这些法律后果。",
        "note": "比 understand 正式，常用于复杂概念或整体理解。"
      },
      "follow (= understand)": {
        "mechanism": "能够跟上他人的解释、论证或步骤，理解其推理进展。",
        "pattern": "follow + 论证 / 说明 / 思路；follow what...",
        "en": "I couldn't follow the speaker's argument after the third assumption was introduced.",
        "zh": "引入第三个假设后，我就跟不上演讲者的论证了。",
        "note": "强调理解过程是否跟得上；常用于讲解、推理和说明。"
      },
      "see (= understand)": {
        "mechanism": "通过领会关系或道理而明白某个观点，常带突然理解的意味。",
        "pattern": "see + that-clause / wh-clause",
        "en": "Once she saw how the two variables interacted, the model became much easier to follow.",
        "zh": "她一旦明白两个变量如何相互作用，这个模型就容易理解多了。",
        "note": "see 可表示“明白”；常见 I see / now I see why...。"
      }
    }
  },
  "记忆": {
    "definition": "主体把信息编码、保存，并在之后重新提取。记忆表达可强调记得事实、主动回想、努力回忆、牢记事项或把过去经历重新带回意识。",
    "structure": "信息输入 → 编码与保存 → 线索触发 / 主动检索 → 提取并重建信息",
    "focus": "remember 记得或记住；recall 主动提取信息；recollect 回忆过去经历；bear in mind 把事项记在心上；call to mind 使某个记忆浮现；think back 回想过去。",
    "context": "一般记得用 remember；正式检索信息用 recall；回忆个人经历用 recollect；提醒自己考虑某因素用 bear in mind；某事唤起记忆用 call to mind；回顾过去时用 think back。",
    "contrast": "remember 范围最广；remember to do 是记得去做，remember doing 是记得做过；recall 常强调主动提取；recollect 较正式并常指过去经历；bear in mind 是保持考虑；call to mind 强调记忆被唤起；think back 强调回顾。",
    "examples": [
      {
        "en": "Please remember to export the raw data before changing the schema.",
        "zh": "修改数据结构之前，请记得先导出原始数据。",
        "note": "remember to do 表示不要忘记将要做的事。 "
      },
      {
        "en": "The smell of the old library called to mind her first year at university.",
        "zh": "旧图书馆的气味让她想起了大学一年级的时光。",
        "note": "call to mind 表示线索唤起记忆。"
      }
    ],
    "forms": {
      "remember": {
        "mechanism": "在意识中保留或重新提取信息，也可提醒自己完成尚未做的事。",
        "pattern": "remember + 名词 / to do / doing / that-clause",
        "en": "Please remember to export the raw data before changing the schema.",
        "zh": "修改数据结构之前，请记得先导出原始数据。",
        "note": "remember to do 是记得去做；remember doing 是记得做过，含义不同。"
      },
      "recall": {
        "mechanism": "主动从记忆中提取事实、细节或经历，语气较正式。",
        "pattern": "recall + 名词 / doing / that-clause",
        "en": "The witness could not recall the exact time of the phone call.",
        "zh": "证人无法回忆起那通电话的准确时间。",
        "note": "常用于正式访谈、研究和书面表达；强调提取记忆。"
      },
      "recollect": {
        "mechanism": "把过去的经历或细节重新回想起来，通常比 remember 更书面。",
        "pattern": "recollect + 名词 / doing / that-clause",
        "en": "She recollected meeting the author at a conference many years earlier.",
        "zh": "她回忆起多年前在一次会议上见过那位作者。",
        "note": "偏正式或文学表达，常用于个人往事。"
      },
      "bear in mind": {
        "mechanism": "主动把某项事实、限制或条件放在考虑范围内，避免决策时忽略。",
        "pattern": "bear in mind + 名词 / that-clause",
        "en": "Bear in mind that the reported average excludes incomplete submissions.",
        "zh": "请记住，报告中的平均值排除了未完成的提交。",
        "note": "强调持续考虑某因素，不是回忆过去。"
      },
      "call to mind": {
        "mechanism": "某个线索、场景或想法使过去的记忆重新浮现。",
        "pattern": "call to mind + 记忆 / 形象 / 经历",
        "en": "The smell of the old library called to mind her first year at university.",
        "zh": "旧图书馆的气味让她想起了大学一年级的时光。",
        "note": "常用于记忆被触发；主语可以是气味、声音、场景或某件事。"
      },
      "think back": {
        "mechanism": "有意识地回顾过去的某个时期、事件或经历。",
        "pattern": "think back to + 时间 / 事件；think back on + 经历",
        "en": "Thinking back to the first prototype, we can see how much the interface has improved.",
        "zh": "回想最初的原型，我们能看出界面已经改进了很多。",
        "note": "强调回顾过去；常与 to/on 连用。"
      }
    }
  }
});
