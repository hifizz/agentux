export type Article = {
  slug: string;
  title: string;
  description: string;
  body: string;
};

export type Section = { title: string; articles: Article[] };

export const topic = {
  title: "如何写一个 Agent Harness",
  intro: "以 Hue Agent 为例，把 harness 拆成 13 层。下面按四组列出专题，点开一行看它的取舍和代价。内容整理自 Hue 的设计页与决定记录，截至 2026 年 11 月。",
};

export const listHref = "/examples/article-list/";
export const articleHref = (slug: string) => `${listHref}${slug}/`;

export const sections: Section[] = [
  {
    title: "内核与模型",
    articles: [
      {
        slug: "agent-loop",
        title: "主循环",
        description: "模型和工具怎么一轮轮往下走，什么时候停？",
        body: `## 几个子问题

- 一轮里有多个工具调用时，并发还是串行？
- 工具出错、被拒绝或被打断，模型看到什么？
- 哪些情况结束这一轮？

## Hue 的选择

\`runTurn()\` 是一个吐事件的 async generator。一步等于一次模型调用加上它发起的全部工具调用。每个工具声明副作用等级，这个字段同时决定怎么调度。

| 等级 | 调度 | 崩溃或断流之后 |
| --- | --- | --- |
| \`none\` | 连续的调用并发 | 可以重跑 |
| \`idempotent\` | 串行 | 可以重跑 |
| \`unsafe\` | 串行 | 不重跑，交给模型判断 |

表里最后一列是约定。设计页同时记着：现在的崩溃修复一律不自动重跑。

不管谁先跑完，结果都按模型给出调用的顺序排回去。每个 \`tool.call\` 恰好对应一个 \`tool.result\`，打断、拒绝和没执行的调用会补一条合成结果。工具错误作为 \`isError\` 交回模型，只有模型调用本身失败才让这一轮失败。

没有工具调用、也没有新的插话时结束；打断、出错、步数上限（默认 50）和自定义停止条件也会结束。

## 代价

同一个工具连续失败不设上限，最坏情况要用完整个步数上限。打断时只保留已经完成的文本，部分消息怎么处理仍是待研究项。

出处：docs/packages/core.md、core/DECISIONS.md、ADR-008
`,
      },
      {
        slug: "event-log",
        title: "事件日志",
        description: "消息历史和事件日志，哪一个才是事实源？",
        body: `## 几个子问题

- 崩溃恢复、回放、子 agent 和评测，要不要各存一份状态？
- 怎么保证工具执行之前，这次调用已经写到盘上？

## Hue 的选择

事件日志是唯一事实源，消息历史只是 \`fold(events)\` 的投影。loop 自己也靠折叠自己发出的事件维护状态，所以一轮结束时的状态等于重放日志得到的状态。

消费者在下一次 \`next()\` 之前先落盘，loop 才继续往前走。于是 \`tool.call\` 一定先于工具执行写入，core 自己不做任何 I/O。

模型的流式增量和工具进度是临时事件，不落盘。包要加自己的事件时用 \`ext\`，不改核心的事件联合类型。

## 代价

消息格式一变，\`fold\` 要继续兼容旧事件。每个落盘事件都要追加写一次。

出处：ADR-001、docs/packages/core.md
`,
      },
      {
        slug: "model-provider",
        title: "接入模型",
        description: "封装现成的 SDK，还是自己处理请求和流？",
        body: `## 几个子问题

- 工具调用的参数是分片流式到达的，谁来拼？
- 推理签名这类厂商字段，怎么原样带到下一轮？
- 流中途断了，能不能重发？

## Hue 的选择

手写 \`fetch\` 加 SSE 解析，实现 core 的 \`ModelPort\`。理由是工具调用拼装和推理签名往返最容易出错，自己写才讲得清、测得到。厂商字段放在 \`providerMetadata\` 里原样保留。

流在产出任何用户可见内容之前断开，静默重发；已经有可见内容之后断开，不重发。

## 代价与现状

目前只实现了 Anthropic，换一家厂商的验收条件还没满足。每加一家大约要写 300 行，API 出新字段要自己跟。厂商超过三家，或需要签名认证的云平台接入时，计划改为封装官方 SDK。

出处：ADR-005、ai/DECISIONS.md
`,
      },
      {
        slug: "persistence",
        title: "持久化与恢复",
        description: "进程在工具执行到一半时被杀，重启后怎么接着走？",
        body: `## 几个子问题

- 存原始事件，还是另存一份消息快照？
- 只有调用、没有结果的工具，要不要再跑一次？
- 两个写入者同时写一个会话会怎样？

## Hue 的选择

只存事件。启动时从日志 \`fold\` 出状态，快照丢了可以重算，事件丢了回不来。SQLite 实现用 Node 内置的 \`node:sqlite\`，开 WAL 和 \`synchronous = FULL\`。

\`runtime\` 每次开始前重建状态，给悬空的调用补上合成结果，不自动重跑。并发写同一会话时，靠序号连续性检查拒绝后到的一方。

## 代价

会话越长，启动时重放越久。store 的基准记录是顺序读 10 万条事件约 0.17 秒，超过这个量级再考虑快照。会话分叉只做了设计，没有实现。

出处：ADR-011、store/DECISIONS.md、runtime/DECISIONS.md
`,
      },
    ],
  },
  {
    title: "工具与执行边界",
    articles: [
      {
        slug: "edit-tool",
        title: "改文件的工具",
        description: "模型该用什么格式表达“改这一处”？",
        body: `## 候选格式

| 格式 | 最容易错在哪 | 失败时 |
| --- | --- | --- |
| 精确字符串替换 | 缩进和空白不一致 | 明确报出匹配到几处 |
| 行号补丁 | 行号数错，或编辑后行号移动 | 悄悄改错位置 |
| unified diff | 行数和上下文行抄错 | 整个补丁被拒 |

## Hue 的选择

精确字符串替换。失败看得懂，也不会改坏文件；同一调用再执行一次只会失败，所以可以标为 \`idempotent\`。非 UTF-8 文件直接拒绝编辑。

工具本身不判断路径是否越界，这件事交给沙箱，避免两套规则慢慢走样。

## 代价

大段改动要把原文整段抄一遍，一次调用也改不了多处不同位置。还没有用真实模型统计过编辑失败率。

出处：ADR-007、tools/DECISIONS.md
`,
      },
      {
        slug: "mcp-client",
        title: "手写 MCP client",
        description: "server 版本不一时，client 怎么判断该说哪种协议？",
        body: `## 几个子问题

- 2026-07-28 版协议取消了握手，旧 server 怎么办？
- 连接断了，哪些调用可以重发？
- server 自称“只读”，要不要信？

## Hue 的选择

先调 \`server/discover\`。拿到结果或新协议专有的错误码，就按无状态协议走；其他错误或 stdio 超时，回退到 2025-11-25 的握手流程。HTTP 上的认证失败、服务端错误和连不上会直接抛出。

断流后，\`none\` 和 \`idempotent\` 的工具换一个请求 ID 重发一次；\`unsafe\` 的告诉模型结果未知。

server 声明的 annotations 默认相信。连接第三方 server 时应当设 \`trustAnnotations: false\`，让它的工具一律按 \`unsafe\` 处理。

## 代价与现状

启动很慢的新协议 server 可能被误判成旧版。默认信任意味着标错的工具可能绕过确认。真实 server 只在 stdio 上验证过两个版本，HTTP 只对着自带的 mock 测过。

出处：ADR-009、ADR-010、tools/DECISIONS.md
`,
      },
      {
        slug: "permissions",
        title: "权限与审批",
        description: "哪些调用直接放行，哪些要停下来问人？",
        body: `## 几个子问题

- 规则写成配置文件，还是写成代码？
- \`git status && rm -rf ~\` 这种拼接命令怎么判？
- 用户点了“总是允许”，能放行到什么程度？

## Hue 的选择

每次工具调用得到 \`allow\`、\`deny\` 或 \`ask\`。规则是 TypeScript 值，自上而下第一条命中生效，都没命中默认问人。

bash 命令先拆段，逐段判断：任一段拒绝就整条拒绝。看不透的结构（命令替换、heredoc、写文件的重定向等）上，依赖命令内容的放行规则降级为询问。“总是允许”只把 \`ask\` 升级成 \`allow\`，永远不覆盖 \`deny\`。

> [!NOTE]
> 这不是安全边界。真正的边界是沙箱，分词只是降低误放行。

## 代价与现状

无害但复杂的命令会多问一次，也不能从 JSON 配置加载规则。内置编码预设的白名单没经过真实任务验证。

出处：ADR-014、policy/DECISIONS.md
`,
      },
      {
        slug: "sandbox",
        title: "隔离执行",
        description: "模型写的命令在哪里跑，能看到什么？",
        body: `## 三种实现

| 实现 | 命令在哪里跑 | 网络 |
| --- | --- | --- |
| \`local\` | 以当前用户身份运行，不隔离 | 宿主网络 |
| \`docker\` | 容器里，只看得到挂载目录 | 默认联网 |
| \`seatbelt\` | 真实目录加操作系统门禁 | 默认全断 |

## Hue 的选择

内置工具的 I/O 都走同一个 \`SandboxPort\`。文件接口把路径锁在根目录内，环境变量不继承宿主，宿主环境变量里的 API key 不会传给命令。

Docker 默认联网，因为安装依赖和请求本地服务都需要网络；\`network: 'none'\` 一行关掉。

## 代价与现状

默认联网时，容器里的命令可以把挂载目录的内容发出去。处理不信任的仓库应当断网。Docker 只在 macOS 上的 OrbStack 和 GitHub 的 Ubuntu runner 上验证过，Seatbelt 在 Linux 上的对应实现没有测过。

出处：ADR-015、sandbox/DECISIONS.md、AGENTS.md
`,
      },
    ],
  },
  {
    title: "上下文与知识",
    articles: [
      {
        slug: "context-compaction",
        title: "上下文压缩",
        description: "超出预算时丢什么、留什么、从哪里切？",
        body: `## 三种策略

| 策略 | 做法 | 缺点 |
| --- | --- | --- |
| \`foldToolResults\` | 把旧的大工具结果换成一句占位说明 | 不处理模型自己写的长参数 |
| \`truncate\` | 丢掉最早的若干轮或若干步 | 信息直接丢失 |
| \`summarize\` | 让模型给丢掉的部分写摘要 | 多一次调用，可能漏掉细节 |

## Hue 的选择

估算超过预算（默认模型窗口的 80%）就压，压到预算的一半，避免每一步都改写前缀、让 prompt cache 失效。切点只落在用户消息之前，或工具结果之后，工具调用和结果不会被拆开。

压缩结果作为 \`context.compacted\` 事件写回日志，回放时不用再调模型，完整记录也不删。token 用偏高的近似值估算。

## 代价与现状

摘要全文进了日志。80%、50% 这些阈值是经验值，摘要质量还没有数据。

出处：ADR-006、ADR-012、context/DECISIONS.md
`,
      },
      {
        slug: "skills",
        title: "按需加载技能",
        description: "说明很多时，怎么只在用到时才读全文？",
        body: `## 几个子问题

- 提示里放多少？
- 全文由谁来读？
- 技能自带的脚本由谁执行？

## Hue 的选择

兼容 Anthropic Agent Skills 的目录布局。系统提示里每个技能只占一行，需要时调用专门的 \`load_skill\` 工具读全文。

不让模型直接读文件，是因为技能目录在宿主上，而模型的读文件工具在沙箱里。\`load_skill\` 只能读技能目录内的文本，不执行任何东西；脚本要用，就读出来在沙箱里跑。

## 代价与现状

第三方技能等于第三方给模型的指令，目前没有审核或签名。还没有用真实模型验证过。

出处：ADR-017、skills/DECISIONS.md
`,
      },
      {
        slug: "memory",
        title: "跨会话记忆",
        description: "记什么、什么时候写、怎么找回来？",
        body: `## 先划边界

- 这一次喂给模型什么，归 \`context\`。
- 跨会话记住什么，归 \`memory\`。
- 某类事情怎么做，归 \`skills\`。

## Hue 的选择

一条笔记一个 markdown 文件，可以直接打开、修改和删除。只有模型主动调用 \`remember\` 才写入。系统提示里放最新的索引，正文用 \`recall\` 按需读取，按关键词打分。

写入有硬限制：大小、条数、命名，疑似凭证直接拒绝，同名视为更新。

## 代价与现状

关键词召回搜不到同义改写。笔记会进提示，等于一个持久化的提示注入面，现在只有缓解措施。召回质量还没量过。

出处：ADR-018、docs/packages/memory.md
`,
      },
    ],
  },
  {
    title: "编排、接入与度量",
    articles: [
      {
        slug: "orchestration",
        title: "子 agent 与插话",
        description: "任务怎么分出去，运行中又收到消息怎么办？",
        body: `## 几个子问题

- 子 agent 看得到多少上下文？
- 几个子 agent 能不能并行？
- 用户插话时，打断还是排队？

## Hue 的选择

子 agent 就是一个普通工具。每次调用开一个新会话，只看得到任务描述；父级只拿到最后一条回复。能不能并发仍由工具的副作用等级决定，能不能继续派生由子配置里放没放这个工具决定。

\`steer()\` 的消息在安全点注入当前这一轮，也就是本步工具结果都齐了之后。要立刻生效，用 \`interrupt()\` 再重新运行。同一会话不能同时运行两次。

## 代价

任务描述必须自包含。长时间运行的命令结束之前，插话不会生效。子 agent 的用量不汇总到父级。

出处：ADR-016、runtime/DECISIONS.md
`,
      },
      {
        slug: "gateway",
        title: "接到服务后面",
        description: "客户端怎么看事件、插话和批准工具调用？",
        body: `## 几个子问题

- 用 SSE 还是 WebSocket？
- 断线重连时，历史和实时事件怎么接上？
- 默认要挡住什么？

## Hue 的选择

事件流用 SSE，发消息、打断和批准用普通 POST。事件原样转发，客户端看到的就是日志里的内容。先订阅、再回放历史，按序号去重。

默认必须带 token，不认识的 Host 和 Origin 会被拒绝。webhook 渠道要验签名。

## 代价与现状

浏览器原生 \`EventSource\` 带不了认证头。所有 token 能访问所有会话，也不能多实例部署。还没有用真实浏览器、IM 平台或反向代理验证过。

出处：ADR-019、docs/packages/gateway.md
`,
      },
      {
        slug: "telemetry",
        title: "追踪与观测",
        description: "怎么从事件日志得到 trace，又不拖慢 agent？",
        body: `## 几个子问题

- 在 loop 里埋点，还是只订阅事件？
- 要不要引入 OTel SDK？
- 默认导出内容吗？

## Hue 的选择

包住事件存储，事件落盘成功后再上报，loop 里不加钩子。span 和 OTLP/HTTP JSON 编码手写，ID 由会话、轮次和调用 ID 算出，同一份日志重复导出不会产生新的 trace。

默认不导出任何内容。上报不抛错、不让 agent 等待，队列满了丢最旧的。

## 代价与现状

只看得到落盘事件，所以没有首 token 延迟。采集端长时间不可用会丢数据。还没有对着真实的 collector 发过。

出处：ADR-020、telemetry/DECISIONS.md
`,
      },
      {
        slug: "evaluation",
        title: "评测",
        description: "怎么给一次运行打分，并防止改测试过关？",
        body: `## 几个子问题

- 用测试结果，还是让另一个模型打分？
- 判分命令在哪里跑？
- 环境自己出错算谁的？

## Hue 的选择

只做客观判分：一条命令，退出码为 0 算通过。判分前把测试文件原样写回，判分和 agent 用同一个沙箱。评测自身的故障单独记为 \`error\`，但仍留在成功率的分母里。

## 代价与现状

没有测试可写的任务判不了。内置题目只有 5 道，设计页要求 20 道；还没有用真实模型跑过，也没有对照组。

出处：ADR-013、docs/packages/eval.md、eval/DECISIONS.md
`,
      },
    ],
  },
];
