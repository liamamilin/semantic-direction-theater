// Cognitive axis groupings, semantic colors, and contrast notes for all 35 subcategories (01..35)
window.SUB_AXES = {
  "存在状况": {
    groups: [
      { title: "🌱 生命轴（Birth · Survival · Death · Killing）", dirs: ["出生", "生存", "死亡", "杀死"] },
      { title: "👁️ 在场轴（Existence · Appearance · Disappearance）", dirs: ["存在", "出现", "消失"] }
    ],
    colors: { "出生": "#16a34a", "生存": "#0d9488", "死亡": "#475569", "杀死": "#dc2626", "存在": "#2563eb", "出现": "#d97706", "消失": "#7c3aed" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>消失 ≠ 死亡</b>：躲进雾里看不见（vanish），雷达照样扫到它「存在」（exist）。<br>2. <b>存在 vs 生存</b>：石头/规则也能「存在」（exist / obtain），生命顶住消耗才叫「生存」（survive / subsist）。<br>3. <b>死亡 vs 杀死</b>：自然走到终点是「死亡」（die / expire），外力强行终结叫「杀死」（kill / slay）。"
  },
  "发生与遭遇": {
    groups: [
      { title: "⚡ 事件视角 vs 承受者视角", dirs: ["发生", "遭遇"] }
    ],
    colors: { "发生": "#d97706", "遭遇": "#2563eb" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>发生 (happen / take place)</b>：从事件本身出发（偶然用 happen，计划举行用 take place，真相传出用 transpire）。<br>2. <b>遭遇 (undergo / suffer / befall)</b>：从承受者视角出发（经历考验用 undergo，受苦用 suffer，厄运降临用 befall）。"
  },
  "认定": {
    groups: [
      { title: "🪞 身份与属性", dirs: ["等同", "归类", "属性"] },
      { title: "🎭 角色、体现与意谓", dirs: ["充当", "体现", "意谓"] }
    ],
    colors: { "等同": "#2563eb", "归类": "#4f46e5", "属性": "#0d9488", "充当": "#d97706", "体现": "#7c3aed", "意谓": "#e11d48" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>等同 vs 归类</b>：A 就是 B (be identical with) vs A 属于 B 类 (count as / fall under)。<br>2. <b>充当 vs 体现</b>：临时/功能性扮演 (serve as / double as) vs 抽象精神的具象化身 (embody / personify)。<br>3. <b>意谓 (mean / amount to / spell)</b>：符号或行为背后指向的含义或必然结果。"
  },
  "样态": {
    groups: [
      { title: "🔍 外在表象 vs 持续维持", dirs: ["表象", "保持"] }
    ],
    colors: { "表象": "#d97706", "保持": "#0d9488" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>表象 (seem / look / pass for)</b>：感官或表面看起来如何，未必等于本质。<br>2. <b>保持 (remain / stay / stay put)</b>：在时间推移中维持原状不变。"
  },
  "状态": {
    groups: [
      { title: "⏸️ 静态处于 vs 时间延续", dirs: ["处于", "持续"] }
    ],
    colors: { "处于": "#2563eb", "持续": "#7c3aed" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>处于 (be in a state of / find oneself)</b>：强调某个时间切片上所处的状态。<br>2. <b>持续 (persist / linger / drag on)</b>：强调状态跨越时间的长度（拖延常用 drag on，挥之不去用 linger）。"
  },
  "变化": {
    groups: [
      { title: "🔄 质变与成为", dirs: ["转变", "成为"] },
      { title: "📈 量变增减", dirs: ["增加", "减少"] },
      { title: "🚪 状态进出", dirs: ["陷入", "摆脱"] }
    ],
    colors: { "转变": "#7c3aed", "成为": "#2563eb", "增加": "#16a34a", "减少": "#dc2626", "陷入": "#475569", "摆脱": "#d97706" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>转变 vs 成为</b>：transform 强调结构/外观改头换面；become / turn 强调自然过渡到新状态。<br>2. <b>陷入 vs 摆脱</b>：fall into / sink into 多指跌入不良状态；snap out of / shake off 指主动挣脱。"
  },
  "相位": {
    groups: [
      { title: "▶️ 启动与推进", dirs: ["开始", "延续", "恢复"] },
      { title: "⏹️ 停顿与终结", dirs: ["暂停", "停止", "完成", "平息"] }
    ],
    colors: { "开始": "#16a34a", "延续": "#2563eb", "恢复": "#0d9488", "暂停": "#d97706", "停止": "#dc2626", "完成": "#4f46e5", "平息": "#64748b" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>停止 vs 完成</b>：stop / cease 是半途停下动作；complete / wrap up 是把事情圆满收尾。<br>2. <b>暂停 vs 平息</b>：suspend / hold off 留有恢复余地；subside / blow over 指风波自然平息。"
  },
  "路径": {
    groups: [
      { title: "📍 起点与终点", dirs: ["离开", "前往", "来到", "到达"] },
      { title: "🧭 穿行、进出与折返", dirs: ["经过", "进入", "返回", "逃离"] }
    ],
    colors: { "离开": "#64748b", "前往": "#2563eb", "来到": "#0d9488", "到达": "#16a34a", "经过": "#d97706", "进入": "#4f46e5", "返回": "#7c3aed", "逃离": "#dc2626" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>前往 vs 到达</b>：head / make for 强调朝向某地出发；reach / make it to 强调成功抵达终点。<br>2. <b>离开 vs 逃离</b>：depart / set out 是中性启程；flee / get away 是避险逃脱。"
  },
  "移行": {
    groups: [
      { title: "🏃 自主移动与追随", dirs: ["移动", "跟随"] },
      { title: "📦 载物与安放", dirs: ["运送", "放置"] }
    ],
    colors: { "移动": "#2563eb", "跟随": "#7c3aed", "运送": "#d97706", "放置": "#16a34a" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>移动 vs 运送</b>：move / travel 是主体自己动；carry / convey 是带着某物一起位移。<br>2. <b>放置 (put / lay / position)</b>：位移的最终落点固定下来。"
  },
  "施为": {
    groups: [
      { title: "⚙️ 准备、执行与投入", dirs: ["准备", "施行", "从事", "使用"] },
      { title: "🔎 寻觅、等待与处理", dirs: ["寻找", "等待", "处理"] }
    ],
    colors: { "准备": "#0d9488", "施行": "#2563eb", "从事": "#4f46e5", "使用": "#d97706", "寻找": "#7c3aed", "等待": "#64748b", "处理": "#16a34a" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>施行 vs 从事</b>：execute / carry out 针对具体任务或命令；engage in / pursue 针对长期活动或事业。<br>2. <b>处理 (handle / cope with / tackle)</b>：面对棘手问题时的应对与解决。"
  },
  "作用于物": {
    groups: [
      { title: "💥 施力与接触", dirs: ["打击", "推拉", "持握"] },
      { title: "✂️ 改变形态与摄入", dirs: ["切断", "开合", "摄入"] }
    ],
    colors: { "打击": "#dc2626", "推拉": "#2563eb", "持握": "#0d9488", "切断": "#e11d48", "开合": "#d97706", "摄入": "#16a34a" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>持握 (hold / grip / clutch)</b>：grip 强调紧握，clutch 常带紧张抓住。<br>2. <b>切断 (cut / tear / split / crack)</b>：cut 用刃，tear 用撕，split 沿纹裂开，crack 脆裂。"
  },
  "成否": {
    groups: [
      { title: "🎯 努力过程与结果分支", dirs: ["尝试", "达成", "失败"] }
    ],
    colors: { "尝试": "#d97706", "达成": "#16a34a", "失败": "#dc2626" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>尝试 (try / strive)</b>：只管投入努力，结果未定。<br>2. <b>达成 vs 失败</b>：pull off / manage to 强调克服困难做成；fall through / misfire 指计划落空。"
  },
  "生成": {
    groups: [
      { title: "🛠️ 创造与构想", dirs: ["创造", "建造", "发明"] },
      { title: "🔗 组合与拆分", dirs: ["连接", "分割"] }
    ],
    colors: { "创造": "#16a34a", "建造": "#2563eb", "发明": "#7c3aed", "连接": "#0d9488", "分割": "#d97706" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>创造 vs 建造 vs 发明</b>：create 从无到有，construct 按图搭造实体，devise / invent 侧重构思新点子。"
  },
  "毁损与修复": {
    groups: [
      { title: "💣 破坏程度阶梯", dirs: ["损坏", "毁坏", "消灭"] },
      { title: "🔧 复原", dirs: ["修复"] }
    ],
    colors: { "损坏": "#d97706", "毁坏": "#dc2626", "消灭": "#475569", "修复": "#16a34a" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>损坏 → 毁坏 → 消灭</b>：damage/impair 伤及功能但尚可修；destroy/demolish 彻底破坏结构；annihilate/wipe out 连存在一并抹除。"
  },
  "领属": {
    groups: [
      { title: "💎 持有与流转", dirs: ["领有", "获得", "保留", "失去"] },
      { title: "🕳️ 匮乏与需求", dirs: ["缺少", "需要"] }
    ],
    colors: { "领有": "#2563eb", "获得": "#16a34a", "保留": "#0d9488", "失去": "#dc2626", "缺少": "#64748b", "需要": "#d97706" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>失去 vs 缺少</b>：lose / forfeit 是原本有后来没了；lack / be devoid of 是本身处于缺失状态。<br>2. <b>保留 (retain / preserve)</b>：对抗失去，继续保有。"
  },
  "组成": {
    groups: [
      { title: "🧩 整体、部分与关联", dirs: ["构成", "包含", "属于", "关涉"] }
    ],
    colors: { "构成": "#2563eb", "包含": "#16a34a", "属于": "#7c3aed", "关涉": "#d97706" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>构成 vs 包含</b>：consist of / be made up of 是整体由全部零件组成；include / contain 是整体里含有某些部分。<br>2. <b>属于 (belong to)</b>：反向视角，从部分指向整体。"
  },
  "授受": {
    groups: [
      { title: "🤝 单向转移", dirs: ["给予", "接受", "夺取"] },
      { title: "🏦 借贷往来", dirs: ["借出", "借入"] }
    ],
    colors: { "给予": "#16a34a", "接受": "#2563eb", "夺取": "#dc2626", "借出": "#d97706", "借入": "#7c3aed" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>接受 vs 夺取</b>：accept 是对方自愿给；seize / snatch 是强行抢过来。<br>2. <b>借出 (lend) vs 借入 (borrow)</b>：方向完全相反，且借贷都有“未来须归还”的约束。"
  },
  "交易": {
    groups: [
      { title: "💱 商业交换与对价", dirs: ["交换", "购买", "出售", "支付", "租用", "归还"] },
      { title: "🕶️ 非法获取", dirs: ["偷窃"] }
    ],
    colors: { "交换": "#2563eb", "购买": "#16a34a", "出售": "#d97706", "支付": "#0d9488", "租用": "#7c3aed", "归还": "#4f46e5", "偷窃": "#dc2626" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>购买/出售 vs 租用</b>：买断所有权 (purchase/sell) vs 只买一段时间的临时使用权 (rent/lease)。<br>2. <b>归还 (return / refund)</b>：物归原主或退还价款。"
  },
  "使因": {
    groups: [
      { title: "⚡ 促成与强迫", dirs: ["致使", "使役", "促使"] },
      { title: "🌊 因果溯源", dirs: ["源于"] }
    ],
    colors: { "致使": "#2563eb", "使役": "#dc2626", "促使": "#d97706", "源于": "#7c3aed" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>致使 (cause / lead to)</b>：客观引起结果；<b>使役 (force / compel)</b>：施力让某人不得不做；<b>促使 (prompt / spur)</b>：激发动力去做。<br>2. <b>源于 (stem from / result from)</b>：从结果反推原因。"
  },
  "制约": {
    groups: [
      { title: "🚧 阻断与放行", dirs: ["阻止", "听任"] },
      { title: "🕸️ 作用与依赖", dirs: ["影响", "依赖"] }
    ],
    colors: { "阻止": "#dc2626", "听任": "#16a34a", "影响": "#d97706", "依赖": "#2563eb" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>阻止 vs 听任</b>：prevent / preclude 是主动把路堵死；allow / tolerate 是不加阻拦放行。<br>2. <b>影响 vs 依赖</b>：affect 是 A 作用于 B；depend on / hinge on 是 B 必须靠 A 才能成立。"
  },
  "比较": {
    groups: [
      { title: "⚖️ 异同与等量", dirs: ["相似", "相异", "相等"] },
      { title: "📊 落差与匹配", dirs: ["超过", "不及", "适合"] }
    ],
    colors: { "相似": "#0d9488", "相异": "#d97706", "相等": "#2563eb", "超过": "#16a34a", "不及": "#dc2626", "适合": "#7c3aed" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>超过 vs 不及</b>：exceed / surpass 高于基准线；fall short of / lag behind 低于基准线。<br>2. <b>相等 vs 适合</b>：数量/程度对等 (equal/match) vs 尺寸/条件恰如其分 (fit/suit)。"
  },
  "度量": {
    groups: [
      { title: "📏 价值、物理与时间尺度", dirs: ["价值", "重量", "尺度", "数量", "耗时"] }
    ],
    colors: { "价值": "#d97706", "重量": "#475569", "尺度": "#2563eb", "数量": "#16a34a", "耗时": "#7c3aed" },
    contrast: "<strong>💡 核心认知边界：</strong><br>这 5 个方向都是“把抽象性质转化成具体数值”：值多少钱 (cost)、有多重 (weigh)、多长多宽 (measure/span)、总共多少 (total)、花多久 (last/take)。"
  },
  "陈说": {
    groups: [
      { title: "💬 表达与澄清", dirs: ["陈述", "断言", "描述", "解释", "告知"] },
      { title: "📢 命名、否认与宣教", dirs: ["命名", "否认", "宣告", "教授"] }
    ],
    colors: { "陈述": "#2563eb", "断言": "#d97706", "描述": "#0d9488", "解释": "#16a34a", "告知": "#4f46e5", "命名": "#7c3aed", "否认": "#dc2626", "宣告": "#e11d48", "教授": "#64748b" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>陈述 vs 断言</b>：state/note 是平实说出；claim/assert 是强硬主张未必已被证实。<br>2. <b>描述 vs 解释</b>：depict 摹写“是什么样”；explain/account for 说明“为什么”。"
  },
  "问答": {
    groups: [
      { title: "❓ 发起提问 vs 给出回应", dirs: ["询问", "应答"] }
    ],
    colors: { "询问": "#2563eb", "应答": "#16a34a" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>询问 (ask / inquire / query)</b>：主动抛出信息缺口。<br>2. <b>应答 (answer / respond / retort)</b>：针对提问或刺激给出回响（反唇相讥用 retort）。"
  },
  "指令": {
    groups: [
      { title: "📣 强弱梯度指令", dirs: ["指令", "请求", "建议", "警告"] },
      { title: "💌 社交邀约与不满", dirs: ["邀请", "抱怨"] }
    ],
    colors: { "指令": "#dc2626", "请求": "#2563eb", "建议": "#16a34a", "警告": "#d97706", "邀请": "#7c3aed", "抱怨": "#64748b" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>指令 → 请求 → 建议</b>：强制力递减——command 必须服从，beg/plead 放低姿态恳求，suggest/propose 供对方参考。"
  },
  "承诺与表态": {
    groups: [
      { title: "🤝 立场、契约与商议", dirs: ["承诺", "同意", "反对", "讨论"] }
    ],
    colors: { "承诺": "#2563eb", "同意": "#16a34a", "反对": "#dc2626", "讨论": "#d97706" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>承诺 (promise / pledge / vow)</b>：用未来行动绑定自己。<br>2. <b>同意 vs 反对</b>：concur/assent 站在同一边，object/dissent 提出异议，discuss/debate 交换双方意见。"
  },
  "评说": {
    groups: [
      { title: "👏 褒贬评价与社交礼节", dirs: ["称赞", "责备", "致意"] }
    ],
    colors: { "称赞": "#16a34a", "责备": "#dc2626", "致意": "#2563eb" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>称赞 vs 责备</b>：正向价值评判 (praise/applaud) vs 负向批评谴责 (criticize/condemn)。<br>2. <b>致意 (thank / apologize / greet)</b>：维持人际礼貌的仪式性表达。"
  },
  "感知": {
    groups: [
      { title: "👁️ 远距视听与察觉", dirs: ["看见", "观看", "听见", "察觉"] },
      { title: "👃 近距感官体验", dirs: ["嗅闻", "品尝", "触摸"] }
    ],
    colors: { "看见": "#2563eb", "观看": "#4f46e5", "听见": "#0d9488", "察觉": "#7c3aed", "嗅闻": "#d97706", "品尝": "#16a34a", "触摸": "#e11d48" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>看见 vs 观看</b>：see / spot 是进入视野的结果；watch / gaze at 是持续主动地看。<br>2. <b>察觉 (perceive / detect / discern)</b>：捕捉到原本隐蔽的信号。"
  },
  "认知": {
    groups: [
      { title: "🧠 信息获取与存储", dirs: ["知道", "得知", "记忆", "遗忘", "学习"] },
      { title: "💡 理解、推想与判断", dirs: ["认为", "理解", "推断", "想象", "怀疑", "预期", "思考", "辨识", "评价"] }
    ],
    colors: { "知道": "#2563eb", "得知": "#16a34a", "记忆": "#0d9488", "遗忘": "#64748b", "学习": "#4f46e5", "认为": "#d97706", "理解": "#16a34a", "推断": "#7c3aed", "想象": "#e11d48", "怀疑": "#dc2626", "预期": "#0d9488", "思考": "#2563eb", "辨识": "#4f46e5", "评价": "#d97706" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>知道 vs 得知</b>：know 是已掌握的静态状态；find out / realize 是从不知到知的瞬间。<br>2. <b>记忆 vs 遗忘</b>：recall 主动提取，forget / draw a blank 提取失败。<br>3. <b>推断 vs 想象</b>：deduce/infer 靠逻辑线索；envision/fancy 靠脑海构图。"
  },
  "情感": {
    groups: [
      { title: "💖 正向喜悦与期待", dirs: ["喜爱", "喜悦", "希望", "惊讶"] },
      { title: "⛈️ 负向排斥与忧惧", dirs: ["厌恶", "恐惧", "悲伤", "愤怒", "担忧", "后悔", "嫉妒"] }
    ],
    colors: { "喜爱": "#e11d48", "喜悦": "#16a34a", "希望": "#2563eb", "惊讶": "#d97706", "厌恶": "#64748b", "恐惧": "#7c3aed", "悲伤": "#475569", "愤怒": "#dc2626", "担忧": "#d97706", "后悔": "#4f46e5", "嫉妒": "#0d9488" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>希望 vs 担忧</b>：都指向未来不确定性，前者期待好结果，后者害怕坏结果。<br>2. <b>后悔 (regret / repent)</b>：指向过去的错误；<b>嫉妒 (envy / begrudge)</b>：源于与他人的落差。"
  },
  "态度": {
    groups: [
      { title: "🌟 积极认同", dirs: ["信任", "感激", "满意", "敬重", "在乎"] },
      { title: "📉 消极落差", dirs: ["失望", "轻视"] }
    ],
    colors: { "信任": "#2563eb", "感激": "#16a34a", "满意": "#0d9488", "敬重": "#7c3aed", "在乎": "#d97706", "失望": "#64748b", "轻视": "#dc2626" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>满意 vs 失望</b>：实际结果 ≥ 心理预期是 content/satisfied，反之则是 let down/disappointed。<br>2. <b>敬重 vs 轻视</b>：look up to（仰视）vs look down on（俯视）。"
  },
  "意愿": {
    groups: [
      { title: "🧭 欲求、规划与决心", dirs: ["想要", "渴望", "打算", "决定", "愿意"] }
    ],
    colors: { "想要": "#2563eb", "渴望": "#e11d48", "打算": "#0d9488", "决定": "#d97706", "愿意": "#16a34a" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>想要 → 渴望</b>：want 是一般念头，yearn for / crave 是极度强烈的需求。<br>2. <b>打算 vs 决定</b>：intend/plan 还在筹划，decide/resolve 已经拍板定案。"
  },
  "抉择": {
    groups: [
      { title: "⚖️ 取舍与坚持", dirs: ["选择", "偏好", "拒绝", "回避", "放弃", "坚持"] }
    ],
    colors: { "选择": "#2563eb", "偏好": "#0d9488", "拒绝": "#dc2626", "回避": "#64748b", "放弃": "#d97706", "坚持": "#16a34a" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>拒绝 vs 回避</b>：refuse/decline 是正面说不；avoid/shun 是提前绕开不碰。<br>2. <b>放弃 vs 坚持</b>：give up/abandon 半途放手 vs insist on/stick to 咬定不放。"
  },
  "协作与冲突": {
    groups: [
      { title: "🤝 协作、支配与奖惩", dirs: ["帮助", "合作", "支配", "奖励", "惩罚"] },
      { title: "⚔️ 博弈与对抗", dirs: ["竞争", "对抗", "攻击", "欺骗"] }
    ],
    colors: { "帮助": "#16a34a", "合作": "#0d9488", "支配": "#4f46e5", "奖励": "#d97706", "惩罚": "#64748b", "竞争": "#2563eb", "对抗": "#dc2626", "攻击": "#e11d48", "欺骗": "#7c3aed" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>竞争 vs 对抗</b>：compete/vie with 在规则内比拼；clash/struggle with 直接发生冲突。<br>2. <b>合作 vs 支配</b>：collaborate 是平级合力，dominate/govern 是上下级控制。"
  },
  "关系": {
    groups: [
      { title: "👋 相遇与日常往来", dirs: ["遇见", "拜访", "交往"] },
      { title: "🛡️ 引领、守护与分合", dirs: ["带领", "服从", "保护", "结合", "分离"] }
    ],
    colors: { "遇见": "#d97706", "拜访": "#0d9488", "交往": "#2563eb", "带领": "#4f46e5", "服从": "#64748b", "保护": "#16a34a", "结合": "#e11d48", "分离": "#dc2626" },
    contrast: "<strong>💡 核心认知边界：</strong><br>1. <b>带领 vs 服从</b>：lead/guide 在前引路，obey/comply with 跟随指令。<br>2. <b>结合 vs 分离</b>：marry/unite 走到一起，part/break up 从关系中分开。"
  }
};
