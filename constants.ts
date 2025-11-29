
import { GrammarSection, Translation } from './types';

export const UI_TEXT: Translation = {
  appTitle: { zh: 'GrammarGuide Pro', en: 'GrammarGuide Pro' },
  appSubtitle: { zh: '高考 · 雅思 · 进阶英语', en: 'Gaokao · IELTS · Advanced' },
  library: { zh: '核心知识库', en: 'Knowledge Base' },
  tutor: { zh: 'AI 语伴 & 私教', en: 'AI Tutor' },
  roadmap: { zh: '提分规划', en: 'Study Roadmap' },
  poweredBy: { zh: 'Powered by Gemini 2.5', en: 'Powered by Gemini 2.5' },
  share: { zh: '制作知识卡片', en: 'Share Card' },
  close: { zh: '关闭', en: 'Close' },
  knowledgeBase: { zh: '全能英语体系', en: 'Mastery System' },
  knowledgeDesc: { zh: '融合新高考考点与地道母语表达。点击卡片查看详情与分享。', en: 'Integrating Gaokao exams with authentic native expression.' },
  modules: { zh: '学习模块', en: 'Modules' },
  topics: { zh: '核心考点', en: 'Key Topics' },
  topicBalance: { zh: '内容分布', en: 'Content Distribution' },
  chatPlaceholder: { zh: '输入问题，如：Write an essay about AI...', en: 'Ask anything, e.g., Explain the difference between...' },
  chatWelcome: { zh: 'Hello! 我是你的英语私教。我精通高考陷阱，也懂地道俚语。\n\n你可以试着问我：\n1. "润色这篇作文..."\n2. "虚拟语气有哪些特殊情况？"\n3. "模拟一场关于旅行的口语对话"', en: 'Hello! I am your advanced English tutor. I can help with exam prep and authentic communication.' },
  generatePlan: { zh: '生成个性化计划', en: 'Generate Plan' },
  generating: { zh: 'AI 正在分析并生成...', en: 'Analyzing & Generating...' },
  currentLevel: { zh: '当前水平', en: 'Current Level' },
  studyTime: { zh: '每日投入', en: 'Daily Input' },
  shareTip: { zh: '截图保存卡片', en: 'Screenshot to save' },
};

export const GRAMMAR_DATA: GrammarSection[] = [
  {
    id: 'tenses_advanced',
    title: '一、时态与语态进阶 (Tense & Voice)',
    titleEn: 'Advanced Tenses',
    subsections: [
      {
        title: '1. 易混时态辨析 (Confusing Tenses)',
        content: [
          '🔴 **Present Perfect vs. Past Simple**: ',
          '   - Past Simple (did): 动作发生在过去，且**时间已结束** (yesterday, in 2010).',
          '   - Present Perfect (have done): 动作发生在过去，但**对现在有影响**，或**时间未结束** (so far, up to now).',
          '   *Trap*: "I have bought this book 3 years ago" is WRONG. -> "I bought..."',
          '🔵 **Past Perfect (had done)**: ',
          '   - "过去的过去"。必须有一个过去的时间点作为参照。',
          '   *Example*: When I got to the station, the train **had left**.'
        ],
        tags: ['高考必考', '易错'],
        difficulty: 2
      },
      {
        title: '2. 将来时的细微差别 (Future Forms)',
        content: [
          '1. **will**: 临时决定 (Instant decision) 或客观预测。 "I\'ll get the door."',
          '2. **be going to**: 也就是"打算"，有迹象表明要发生。 "Look at the clouds! It\'s going to rain."',
          '3. **Present Continuous (be doing)**: 安排好的将来 (Arrangements). "I am flying to London tomorrow."',
          '4. **Future in the Past (would / was going to)**: 过去看来即将发生的事，常用于故事讲述。'
        ],
        tags: ['写作', '语感'],
        difficulty: 2
      }
    ]
  },
  {
    id: 'clauses_mastery',
    title: '二、三大从句体系 (Clause Mastery)',
    titleEn: 'Subordinate Clauses',
    subsections: [
      {
        title: '1. 定语从句 (Relative Clauses)',
        content: [
          '修饰名词，相当于形容词。重点：关系词的选择。',
          '✅ **That vs. Which**: ',
          '   - 逗号后 (非限制性) **不用 that**，只能用 which/who.',
          '   - 不定代词 (all, much, anything) 后**多用 that**.',
          '✅ **As vs. Which**: ',
          '   - As 可置于句首，表示"正如"。 *As is known to all, ...*',
          '   - Which 只能置于主句之后。',
          '✅ **介词 + 关系代词**: This is the room **in which** (where) I live.'
        ],
        tags: ['⭐⭐⭐ 核心', '长难句'],
        difficulty: 3
      },
      {
        title: '2. 名词性从句 (Noun Clauses)',
        content: [
          '主语、宾语、表语、同位语从句。本质是把句子当名词用。',
          '🔹 **What**: 既引导从句，又在从句中充当成分 (主/宾)。 *What he said is true.*',
          '🔹 **That**: 只起连接作用，不充当成分。 *The fact that he is dead is a shock.* (同位语从句)',
          '🔹 **Whether vs. If**: 介词后、不定式前、or not 前，只能用 **Whether**。'
        ],
        tags: ['阅读理解', '完形填空'],
        difficulty: 2
      },
      {
        title: '3. 状语从句 (Adverbial Clauses)',
        content: [
          '🌟 **Time**: *Hardly/Scarcely ... when ...*, *No sooner ... than ...* (一...就...)',
          '🌟 **Condition**: *Unless* (= if not), *Provided that*, *As long as*.',
          '🌟 **Concession**: *While* (位于句首表"尽管"), *Even if*, *No matter how*.',
          '🌟 **Result**: *So... that...* (如此...以至于), *Such... that...*'
        ],
        tags: ['逻辑关联', '写作'],
        difficulty: 2
      }
    ]
  },
  {
    id: 'advanced_syntax',
    title: '三、高级句式与特殊结构 (Advanced Syntax)',
    titleEn: 'Advanced Syntax',
    subsections: [
      {
        title: '1. 非谓语动词 (Non-finite Verbs)',
        content: [
          '英语句子的灵魂。',
          '1. **Doing (Present Participle)**: 主动、进行、伴随。',
          '   *Walking down the street, I saw a dog.*',
          '2. **Done (Past Participle)**: 被动、完成。',
          '   *Seen from space, the earth looks blue.*',
          '3. **To do (Infinitive)**: 目的、将来、具体某次动作。',
          '   *To save money, he eats at home.*',
          '🔥 **独立主格**: 主句主语与非谓语逻辑主语不一致时使用。 *Time permitting, we will go.*'
        ],
        tags: ['高考难点', '写作加分'],
        difficulty: 3
      },
      {
        title: '2. 倒装句 (Inversion)',
        content: [
          '增强语气的利器。',
          '🔸 **全部倒装**: 表方位的副词/介词短语置于句首。 *In the dark stood a figure.*',
          '🔸 **部分倒装** (Auxiliary verb forward):',
          '   - 否定词开头: *Never have I seen...*, *Seldom does he...*',
          '   - "Only + 状语"开头: *Only in this way can we solve it.*',
          '   - 虚拟语气省 if: *Had I known...*',
          '   - *So / Neither* do I.'
        ],
        tags: ['写作', '句型'],
        difficulty: 2
      },
      {
        title: '3. 虚拟语气 (Subjunctive Mood)',
        content: [
          'If I were a boy... (Beyoncé knows grammar!)',
          '1. **Past**: If I did..., I would do...',
          '2. **Past Perfect**: If I had done..., I would have done...',
          '3. **Special Cases**: ',
          '   - suggest/demand/insist + (should) do.',
          '   - It is high time that we **did** something.',
          '   - *Wish* + past tense.'
        ],
        tags: ['必考'],
        difficulty: 3
      }
    ]
  },
  {
    id: 'writing_skills',
    title: '四、高分写作实战 (Writing Skills)',
    titleEn: 'Writing Mastery',
    subsections: [
      {
        title: '1. 逻辑连接词 (Cohesive Devices)',
        content: 'Don\'t just use "and" or "but". Upgrade your flow.',
        table: {
          headers: ['逻辑关系', '基础词 (Basic)', '高级替换 (Advanced)'],
          rows: [
            ['转折 (Contrast)', 'but', 'However, Nevertheless, Conversely, On the contrary'],
            ['因果 (Cause/Effect)', 'so, because', 'Therefore, Consequently, Hence, Due to'],
            ['递进 (Addition)', 'and, also', 'Furthermore, Moreover, In addition, Besides'],
            ['举例 (Example)', 'like', 'For instance, A case in point is...']
          ]
        },
        tags: ['作文', '雅思'],
        difficulty: 1
      },
      {
        title: '2. 常用句型模板 (Sentence Patterns)',
        content: [
          '✨ **Emphasis**: It is ... that ... (强调句)',
          '✨ **Negative**: There is no denying that ... (毫无疑问)',
          '✨ **Opinion**: From my perspective, ... / It is generally agreed that ...',
          '✨ **Measure**: Measures should be taken to ...',
          '✨ **Appreciation (Letter)**: I would appreciate it if you could ...'
        ],
        tags: ['万能句', '模板'],
        difficulty: 1
      }
    ]
  },
  {
    id: 'vocab_collocation',
    title: '五、高频词汇与搭配 (Vocabulary)',
    titleEn: 'Vocab & Collocations',
    subsections: [
      {
        title: '1. 易混词辨析 (Confusable Words)',
        content: [
          '⚡ **Rise vs. Raise**: Rise (vi. 上升); Raise (vt. 举起/抚养).',
          '⚡ **Lay vs. Lie**: ',
          '   - Lie (躺/位于): lay, lain, lying.',
          '   - Lie (撒谎): lied, lied, lying.',
          '   - Lay (放置/下蛋): laid, laid, laying.',
          '⚡ **Adopt vs. Adapt**: Adopt (收养/采纳); Adapt (适应/改编).'
        ],
        tags: ['词汇', '辨析'],
        difficulty: 2
      },
      {
        title: '2. 地道动词短语 (Phrasal Verbs)',
        content: 'Native speakers love these.',
        table: {
          headers: ['短语', '含义', '例句'],
          rows: [
            ['Account for', '解释/占比', 'Oil accounts for 40% of exports.'],
            ['Call for', '需要/呼吁', 'This situation calls for action.'],
            ['Put up with', '忍受 (Tolerate)', 'I can\'t put up with the noise.'],
            ['Come up with', '想出 (idea)', 'He came up with a great plan.']
          ]
        }
      }
    ]
  },
  {
    id: 'speaking_reading',
    title: '六、阅读与口语 (Reading & Speaking)',
    titleEn: 'Reading & Speaking',
    subsections: [
      {
        title: '1. 阅读理解七选五策略 (Gap Filling)',
        content: [
          'Strategy for "7 choose 5":',
          '1. **Look for pronouns**: it, they, this, these. 指代前文提到的名词。',
          '2. **Look for connectors**: However, Also, Therefore. 逻辑关系是解题金钥匙。',
          '3. **Repetition**: 选项中出现的词往往在前后文有复现 (Lexical repetition).'
        ],
        tags: ['阅读技巧'],
        difficulty: 2
      },
      {
        title: '2. 口语功能句 (Functional Speaking)',
        content: [
          '🗣️ **Asking for clarification**: ',
          '   - "Could you elaborate on that?"',
          '   - "What do you mean by...?"',
          '🗣️ **Expressing agreement**: ',
          '   - "I couldn\'t agree more."',
          '   - "You hit the nail on the head."',
          '🗣️ **Buying time (Fillers)**: ',
          '   - "Well, let me see..."',
          '   - "That\'s an interesting question..."'
        ],
        tags: ['口语', '交流'],
        difficulty: 1
      }
    ]
  }
];
