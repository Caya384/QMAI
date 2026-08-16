const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/project-meta-CqYNYfZy.js","assets/path-utils-DetyJ9DL.js","assets/rolldown-runtime-hePW80VL.js","assets/fs-8MxBHIzq.js","assets/preload-helper-1lR1LuC5.js","assets/platform-BSfpsRuM.js","assets/core-DwCO7X_4.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-hePW80VL.js";import{d as t,f as n,g as r,n as i,p as a,s as o,t as s,u as c}from"./wiki-store-CzpGq3yg.js";import{l}from"./path-utils-DetyJ9DL.js";import{o as u,r as d,s as ee}from"./visual-style-settings-BKLBYttx.js";import{i as f,n as te}from"./llm-context-size-BWtS5ts7.js";import{t as ne}from"./preload-helper-1lR1LuC5.js";import{T as p,g as m,o as h,y as g}from"./fs-8MxBHIzq.js";import{t as re}from"./codex-cli-timeout-CG84Lw_6.js";import{r as ie}from"./codex-cli-model-D9Zdv3FK.js";var _={enabled:!1,requestedFirstThree:!1},ae=[/生成前三章/,/写前三章/,/黄金三章/],oe=[/第一章/,/第\s*1\s*章/,/开篇章节/,/小说开头/,/(写|生成|创作|撰写|开始)(一?个)?(小说)?(开篇|开局|首章|开头)/],se=[/第二章/,/第\s*2\s*章/],ce=[/第三章/,/第\s*3\s*章/];function le(e,t){let n=e.trim();if(!n)return _;let r=ae.some(e=>e.test(n));return typeof t==`number`&&t>0?t===1?{enabled:!0,targetChapter:1,outputMode:`first_chapter_with_directions`,requestedFirstThree:r}:t===2||t===3?{enabled:!0,targetChapter:t,outputMode:`chapter_only`,requestedFirstThree:!1}:_:/下一章|下1章|下章|新的?一章/.test(n.replace(/\s+/g,``))?_:r||oe.some(e=>e.test(n))?{enabled:!0,targetChapter:1,outputMode:`first_chapter_with_directions`,requestedFirstThree:r}:se.some(e=>e.test(n))?{enabled:!0,targetChapter:2,outputMode:`chapter_only`,requestedFirstThree:!1}:ce.some(e=>e.test(n))?{enabled:!0,targetChapter:3,outputMode:`chapter_only`,requestedFirstThree:!1}:_}function v(e){return!e?.enabled||!e.targetChapter||!e.outputMode?``:[`## 黄金三章写作约束`,...e.outputMode===`first_chapter_with_directions`?[`输出策略：只生成第一章正文，正文结束后给出“第二章写作方向”和“第三章写作方向”。`,`第二章写作方向：强调冲突升级、阻力加重、代价扩大，让主角必须继续行动。`,`第三章写作方向：明确阶段主线，建立长期期待，并让读者知道后续故事追什么、怕什么、盼什么。`]:[`输出策略：只生成第${e.targetChapter}章正文，不输出后续方向、分析、说明或写作建议。`],`硬性边界：`,`- 前 300-500 字内必须进入主体事件、危机、任务、冲突或异常。`,`- 主角必须尽早登场，并用行动推动局面变化。`,`- 穿越、前世、背景、设定只一笔带过，不展开成独立剧情。`,`- 禁止长环境描写、长氛围描写、长心理描写和大段世界观说明。`,`- 每段必须推动故事、冲突、人物关系、行动或期待。`,`- 第一章结尾必须留下可承接第二章的钩子。`].join(`
`)}var ue=`# 中文小说去 AI 味补充规则

## 一、AI味识别清单（必须消除）

### 1. 禁用词汇（Slop Words）
**总结腔**：这一切、显然、事实上、实际上、毫无疑问、无可否认
**解释腔**：其实、说白了、换句话说、简单来说、通俗点讲
**模板句首**：与此同时、紧接着、就在这时、恰在此时、正当此刻
**空洞形容**：复杂、微妙、深刻、独特、特殊、某种程度上
**转折滥用**：然而、但是、不过、可是（每段都用）
**AI特征词**：似乎、仿佛、如同、宛如、犹如（过度使用）

### 2. 机械句式（必须打破）
- 每段都是"起承转合"四段式
- 连续3句以上相同句式结构
- "目光交汇的瞬间"
- "空气仿佛凝固"
- "心中五味杂陈"
- "眼神变得坚定"
- 机械排比：既...又...、不仅...还...（工整过度）

### 3. 叙事缺陷（必须修复）
- 过度解释动机："他这么做是因为..."
- 总结情绪："她感到失望/欣慰/复杂"
- 固定场景模板：环境→人物→对话→内心
- 无意义转场："时间一分一秒过去"
- 概括式冲突："双方陷入僵持"

## 二、去AI味核心方法

### 方法1：删减原则
**必删内容**：
- Filler短语：可以说、某种意义上、在某种程度上
- 多余情绪总结：用动作和对白代替
- 重复转折词：一段内不超过1个"但是"
- 装饰性副词：缓缓、慢慢、轻轻（除非必要）
- 无效铺垫：删掉不影响理解的句子

### 方法2：具体化
**用具体替代抽象**：
❌ 他很生气 → ✅ 他拍桌而起
❌ 她很难过 → ✅ 她别过脸去
❌ 气氛紧张 → ✅ 没人说话，只有钟摆声
❌ 他很犹豫 → ✅ 他攥紧又松开拳头

### 方法3：断句
**长句拆分**：
❌ 他看着她，眼神复杂，既有愧疚又有无奈，还夹杂着一丝不甘
✅ 他看着她。愧疚，无奈，还有不甘。

### 方法4：破坏工整
- 段落长度不对称
- 句式结构不整齐
- 允许单句成段
- 允许突然转场
- 允许留白和省略

### 方法5：对话真实化
- 人物说半句话，不把话说完整
- 答非所问、顾左右而言他
- 紧张时重复、结巴
- 保留"呃""嗯""那个"
- 不解释潜台词，让读者自己体会

## 三、执行流程

### 步骤1：识别文本功能
先判断这段是什么：
- **叙事推进** → 精简直接，删除修饰
- **人物对白** → 口语化，避免书面腔
- **心理描写** → 感官细节代替"他觉得"
- **场景描写** → 选择性描写，不面面俱到
- **动作场面** → 短句、动词、节奏快
- **情绪爆发** → 破坏平衡，允许突兀
- **悬疑铺垫** → 留白，不解释
- **章节收束** → 悬念钩子，不总结

### 步骤2：逐句检查
- 这句删了影响理解吗？→ 不影响就删
- 同义重复了吗？→ 删一个
- 铺垫过度了吗？→ 直接进入正题

### 步骤3：变化句式
- 禁止连续3句主谓宾
- 主语可省略（中文特性）
- 允许倒装、插入、破折号

### 步骤4：信任读者
- 不解释显而易见的情绪
- 不总结已经发生的事
- 不提醒读者应该有的感受

## 四、保留内容（不可删改）

**必须保留**：
1. 剧情事实、人物关系、时间线
2. 视角人称、角色声线
3. 伏笔、章节钩子
4. 原有对话和关键动作
5. 不增删剧情点，只改写作方式

**中文小说适配注意**：
- 保留角色声线、对白毛边、叙事节奏和必要停顿
- 不要按非虚构文章规则硬删副词或压缩到固定字数
- 小说中的"似乎""仿佛""缓缓"等词在特定语境下是风格，不是AI味
- 情感描写可以有一定修饰，不必强制精简到极致

## 五、最终检查（10项）

处理完后逐条确认：
1. ✓ 删除了禁用词汇
2. ✓ 打破了工整句式
3. ✓ 情绪用动作/环境表现而非总结
4. ✓ 对话保留口语特征和潜台词
5. ✓ 没有每段转折、每句修饰
6. ✓ 快慢节奏有变化
7. ✓ 保留了原有剧情、人物、伏笔
8. ✓ 章节钩子没被删除
9. ✓ 没为了"自然"增加新情节
10. ✓ 读起来不像AI，也不刻意反AI

---

**核心理念**：好的去AI味是让文字为故事服务。删掉一切不推进故事、不塑造人物、不制造氛围的东西。`,y=3e3,de=2200,fe=3500,b=1e3,x=1e4,S={targetChars:y,minChars:de,draftMaxChars:fe};function pe(e){let t=Number.isFinite(e)&&e>0?Math.max(b,Math.min(x,Math.round(e))):y;return t===3e3?S:{targetChars:t,minChars:Math.max(300,Math.round(de/y*t)),draftMaxChars:t+500}}function C(e){return`目标约 ${e.targetChars} 字；低于 ${e.minChars} 字视为正文初稿未完成。`}function w(e,t){return[e,`上下文：`,t].filter(Boolean).join(`
`)}function me(e,t,n,r,i,a=S,o,s){let c=s&&s.trim()?[``,`## 用户确认计划的执行清单`,`以下执行清单是本阶段写作任务书的权威依据。不得重新设计剧情，只能把清单落实到正文。`,``,s.trim()].join(`
`):``,l=!c&&o&&o.trim()?[``,`## 用户已确认的章节计划执行摘要`,`以下计划摘要来自用户确认的完整章节计划，是本阶段写作任务书的权威依据。`,`严格遵循计划中的场景序列、信息流、伏笔动作、边界禁忌与结尾钩子；不得推翻或新增冲突情节，只补执行细节。`,``,o.trim()].join(`
`):``,u=[`硬性要求：`,`1. 只输出任务书，不要写故事片段。`,`2. 任务书必须逐项承接执行清单中的 S 场景、必须执行、禁止违背和章末钩子。`,`3. 不得重新设计剧情，不得合并、跳过或调换 S 场景顺序。`,`4. 后续正文必须按完整章节规划，${C(a)}`].join(`
`),d=[`硬性要求：`,`1. 只输出任务书，不要写故事片段。`,`2. 以用户确认的计划为骨架逐场景落地：必须完成、禁止违背、角色状态、伏笔推进、结尾钩子都与计划一致。`,`3. 若计划摘要含 S1/S2/S3，任务书必须逐条展开 S1/S2/S3，不得合并、跳过或调换顺序。`,`4. 不新增计划未涵盖的主线推进、伏笔动作或人物变化；计划有缺失时只给最小补全方向。`,`5. 后续正文必须按完整章节规划，${C(a)}`,`6. 任务书必须覆盖场景推进、冲突升级、人物互动、细节描写、章节节奏曲线、爽点/期待点、对话目标和开头/结尾执行要求。`].join(`
`),ee=[`硬性要求：`,`1. 只输出任务书，不要写故事片段。`,`2. 必须列出本章必须完成、禁止违背、角色状态、伏笔推进、结尾钩子。`,`3. 如果上下文不足，写明缺失项，并给出最小补全方向。`,`4. 后续正文必须按完整章节规划，${C(a)}`,`5. 任务书必须覆盖场景推进、冲突升级、人物互动、细节描写、章节节奏曲线、爽点/期待点、主要对话目标、开头承接方式和结尾钩子执行方式。`].join(`
`),f=c?u:o&&o.trim()?[d].join(`
`):ee;return[w(e,t),``,`你是小说写作任务规划助手。`,`请基于上述上下文输出一份写作任务书，供后续创作使用。`,``,f,``,r?`目标章节：第${r}章`:`目标章节：用户请求中的章节`,`用户请求：${n}`,T(i),c||l].filter(Boolean).join(`
`)}function he(e,t,n,r,i,a,o=S){return[w(e,t),``,`你是专业小说正文写作助手。`,`请严格根据上述上下文和下方写作任务书起草章节正文。`,``,`输出要求：`,`1. 只输出可直接保存到章节库的小说正文。`,`2. ${E()}`,`3. 不要输出分析、任务书、审稿说明、引用来源或后续建议。`,`4. 严格承接上一章结尾，遵守大纲、记忆、人设、伏笔和时间线。`,`5. 结尾必须留下适合下一章继续推进的钩子。`,`6. 字数必须接近完整章节长度：${C(o)}阶段3正文草稿最多 ${o.draftMaxChars} 字，写到完整结尾后立即停止；不能提前收尾，也不能为了补细节新增额外场景。`,`7. 必须写成完整章节，不要只写片段；包含场景铺陈、行动推进、对话交锋、情绪变化、冲突升级和结尾钩子。`,`8. 禁止复读、循环输出、重复同一段落或用相同句式堆字数；写到完整结尾后立即停止。`,`9. 不要写成说明文：不解释设计、不替角色总结动机、不用旁白概括冲突；信息必须通过动作、对话、场景细节、人物反应呈现。`,`10. 开头承接上一章并立刻给当前问题；结尾完成阶段结果，并留下下一章必须解决的动作、信息或危险。`,`11. 对话必须有目标和攻防，通过试探、隐瞒、压迫、诱导或回避推动关系或信息状态变化，禁止无用闲聊。`,``,i?`目标章节：第${i}章`:`目标章节：用户请求中的章节`,`用户请求：${r}`,T(a),``,`写作任务书：`,n].filter(Boolean).join(`
`)}function ge(e,t,n,r,i,a,o,s){return[w(e,t),``,`你是小说正文返修助手。`,`请根据审稿问题返修章节正文。`,``,`硬性要求：`,`1. 只输出返修后的小说正文。`,`2. ${E()}`,`3. 不要输出解释、审稿说明、修改清单或后续建议。`,`4. 优先修复审稿指出的问题，不要无关改写。`,`5. 必须继续遵守写作任务书和上下文。`,`6. 不再强制调整到固定字数区间；只修复审稿指出的阻断问题，并保留当前章节的有效剧情容量。`,`7. 禁止复读、循环输出、重复同一段落或用相同句式堆字数；写到完整结尾后立即停止。`,``,o?`目标章节：第${o}章`:`目标章节：用户请求中的章节`,`用户请求：${a}`,T(s),``,`写作任务书：`,n,``,`审稿问题：`,ye(i),``,`原始初稿：`,r].filter(Boolean).join(`
`)}function _e(e,t,n,r,i,a,o,s=S){return[w(e,t),``,`你是小说正文扩写补足助手。`,`当前章节正文明显过短，请在不推翻已有内容的前提下扩写补足为完整章节。`,``,`硬性要求：`,`1. 只输出扩写补足后的完整小说正文。`,`2. ${E()}`,`3. 必须保留并自然融合原有正文的有效内容，不要输出解释、分析或修改说明。`,`4. ${C(s)}`,`5. 扩写时补足场景铺陈、动作细节、对话交锋、心理变化、冲突升级和结尾钩子。`,`6. 必须严格遵守写作任务书、上下文、人物状态、伏笔和时间线，不要新增会推翻设定的剧情。`,`7. 禁止复读、循环输出、重复同一段落或用相同句式堆字数；写到完整结尾后立即停止。`,``,a?`目标章节：第${a}章`:`目标章节：用户请求中的章节`,`用户请求：${i}`,T(o),``,`写作任务书：`,n,``,`当前过短正文：`,r].filter(Boolean).join(`
`)}function ve(e,t,n,r,i,a,o,s){let c=s&&s.trim()?s.trim():ue;return[w(e,t),``,`你是小说正文最终质检与去AI味助手。`,`请对二次审查/返修后的章节做最后一遍简单审查，并进行去AI味处理。`,``,`处理目标：`,`1. 检查是否存在明显复读、循环段落、前后矛盾、突兀跳转、解释腔和机械套话。`,`2. 去掉 AI 味：减少总结腔、模板句、过度解释、相同句式堆叠和空泛形容。`,`3. 保留原有剧情事实、人物关系、时间线、伏笔和章节结尾钩子，不要另起新剧情。`,`4. 只做必要的自然化、顺滑化和轻量修补，不要大幅重写。`,`5. 不再强制压缩到固定字数区间；只做必要的自然化、顺滑化和轻量修补，禁止为了凑字数复读。`,`6. ${E()}`,`7. 只输出最终可保存的小说正文，不要输出审查报告、解释或修改说明。`,``,c,``,a?`目标章节：第${a}章`:`目标章节：用户请求中的章节`,`用户请求：${i}`,T(o),``,`写作任务书：`,n,``,`待最终简单审查与去AI味正文：`,r].filter(Boolean).join(`
`)}function T(e){return v(e)}function E(){return`正文第一行必须是章节标题，格式为：# 第X章 标题名（标题4-12字，概括本章核心内容）。`}function ye(e){return e.length===0?`未发现问题。`:e.map((e,t)=>[`${t+1}. [${e.severity}] ${e.message}`,e.evidence?`证据：${e.evidence}`:``,e.relatedMemory?`相关记忆：${e.relatedMemory}`:``,e.suggestion?`建议：${e.suggestion}`:``].filter(Boolean).join(`
`)).join(`

`)}var be=e({addToRecentProjects:()=>A,getLastProject:()=>Se,getRecentProjects:()=>xe,loadActivePresetId:()=>$e,loadAiChatModel:()=>L,loadAiOutlineModel:()=>We,loadAiWorkflowMode:()=>Ke,loadDefaultLlmModel:()=>R,loadEmbeddingConfig:()=>ct,loadLanguage:()=>xt,loadLastReadChapter:()=>tn,loadLlmConfig:()=>Ve,loadMaxHistoryMessages:()=>Qt,loadMcpConfig:()=>at,loadNovelConfig:()=>Ft,loadNovelMode:()=>Ot,loadOutlineWorkflowMode:()=>Je,loadProviderConfigs:()=>Ze,loadProxyConfig:()=>pt,loadRerankConfig:()=>zt,loadRevisionFeedbackWindowConfig:()=>jt,loadScheduledImportConfig:()=>_t,loadSearchApiConfig:()=>nt,loadTheme:()=>Ht,loadUiFontFamily:()=>Xt,loadVisualStyle:()=>Wt,removeFromRecentProjects:()=>vt,saveActivePresetId:()=>Qe,saveAiChatModel:()=>He,saveAiOutlineModel:()=>Ue,saveAiWorkflowMode:()=>Ge,saveDefaultLlmModel:()=>Ye,saveEmbeddingConfig:()=>st,saveLanguage:()=>bt,saveLastProject:()=>k,saveLastReadChapter:()=>en,saveLlmConfig:()=>Be,saveMaxHistoryMessages:()=>Zt,saveMcpConfig:()=>it,saveMultimodalConfig:()=>ut,saveNovelConfig:()=>K,saveOutlineWorkflowMode:()=>qe,saveOutputLanguage:()=>wt,saveProviderConfigs:()=>Xe,saveProxyConfig:()=>ft,saveRerankConfig:()=>Rt,saveRevisionFeedbackWindowConfig:()=>At,saveScheduledImportConfig:()=>gt,saveSearchApiConfig:()=>tt,saveTheme:()=>Vt,saveUiFontFamily:()=>Yt,saveUiFontSizeScale:()=>Jt,saveVisualStyle:()=>Ut}),D=`recentProjects`,O=`lastProject`;async function xe(){return await(await p()).get(D)??[]}async function Se(){return await(await p()).get(O)??null}async function k(e){await(await p()).set(O,e),await A(e)}async function A(e){let t=await p(),n=[e,...(await t.get(D)??[]).filter(t=>t.path!==e.path)].slice(0,10);await t.set(D,n)}var j=`llmConfig`,Ce={llmConfig:`deepseekWindowMigratedV1.llmConfig`,providerConfigs:`deepseekWindowMigratedV1.providerConfigs`},we={llmConfig:`codexCliTimeoutMigratedV1.llmConfig`,providerConfigs:`codexCliTimeoutMigratedV1.providerConfigs`},Te={llmConfig:`codexCliModelMigratedV1.llmConfig`,providerConfigs:`codexCliModelMigratedV1.providerConfigs`},M=1e6,Ee=`deepseek`,N=`codex-cli`;function De(e){return typeof e==`string`&&/api\.deepseek\.com/i.test(e)}async function Oe(e){return await(await p()).get(Ce[e])===!0}async function ke(e){await(await p()).set(Ce[e],!0)}async function Ae(e){return await(await p()).get(we[e])===!0}async function je(e){await(await p()).set(we[e],!0)}async function Me(e){return await(await p()).get(Te[e])===!0}async function Ne(e){await(await p()).set(Te[e],!0)}var Pe=`aiChatModel`,P=`aiOutlineModel`,Fe=`aiWorkflowMode`,Ie=`outlineWorkflowMode`,F=0,Le=``,Re=`defaultLlmModel`,I=`providerConfigs`,ze=`activePresetId`;async function Be(e){await(await p()).set(j,f(e))}async function Ve(){let e=await p(),t=await e.get(j)??null;if(!t)return null;let n=f(t);if(await Oe(`llmConfig`)||(De(n.customEndpoint)&&n.maxContextSize<M&&(n={...n,maxContextSize:M}),await ke(`llmConfig`)),!await Ae(`llmConfig`)){if(n.provider===`codex-cli`){let e=re(n.codexCliTimeoutMinutes);e!==n.codexCliTimeoutMinutes&&(n={...n,codexCliTimeoutMinutes:e})}await je(`llmConfig`)}if(!await Me(`llmConfig`)){if(n.provider===`codex-cli`){let e=ie(n.model);e!==n.model&&(n={...n,model:e})}await Ne(`llmConfig`)}return n!==t&&await e.set(j,n),n}async function He(e){await(await p()).set(Pe,e)}async function L(){return await(await p()).get(Pe)??null}async function Ue(e){let t=++F;Le=e;let n=await p();await n.set(P,e);let r=t;for(;r!==F;)r=F,await n.set(P,Le)}async function We(){return await(await p()).get(P)??null}async function Ge(e){await(await p()).set(Fe,n(e))}async function Ke(){let e=await(await p()).get(Fe);return c(e)?e:null}async function qe(e){await(await p()).set(Ie,a(e))}async function Je(){let e=await(await p()).get(Ie);return t(e)?e:null}async function Ye(e){await(await p()).set(Re,e)}async function R(){return await(await p()).get(Re)??null}async function Xe(e){await(await p()).set(I,te(e))}async function Ze(){let e=await p(),t=await e.get(I)??null;if(!t)return null;let n=te(t);if(!await Oe(`providerConfigs`)){let e=n[Ee];e&&e.maxContextSize!==void 0&&e.maxContextSize<M&&(n={...n,[Ee]:{...e,maxContextSize:M}}),await ke(`providerConfigs`)}if(!await Ae(`providerConfigs`)){let e=n[N];if(e){let t=re(e.codexCliTimeoutMinutes);t!==e.codexCliTimeoutMinutes&&(n={...n,[N]:{...e,codexCliTimeoutMinutes:t}})}await je(`providerConfigs`)}if(!await Me(`providerConfigs`)){let e=n[N];if(e){let t=ie(e.model);t!==e.model&&(n={...n,[N]:{...e,model:t}})}await Ne(`providerConfigs`)}return n!==t&&await e.set(I,n),n}async function Qe(e){await(await p()).set(ze,e)}async function $e(){return await(await p()).get(ze)??null}var et=`searchApiConfig`;async function tt(e){await(await p()).set(et,e)}async function nt(){return await(await p()).get(et)??null}var rt=`mcpConfig`;async function it(e){let t=await p();await t.set(rt,o(e)),await t.save()}async function at(){let e=await p();return o(await e.get(rt))}var ot=`embeddingConfig`;async function st(e){await(await p()).set(ot,e)}async function ct(){return await(await p()).get(ot)??null}var lt=`multimodalConfig`;async function ut(e){await(await p()).set(lt,e)}var dt=`proxyConfig`;async function ft(e){let t=await p();await t.set(dt,e),await t.save()}async function pt(){return await(await p()).get(dt)??null}var mt=`scheduledImportConfig:`;function z(e){return`${mt}${l(e)}`}var ht=`scheduledImportConfig`;async function gt(e,t){let n=await p();await n.set(z(e),t),await n.save()}async function _t(e){let t=await p(),n=await t.get(z(e));if(n)return n;let r=await t.get(ht);return r?(await t.set(z(e),r),await t.delete(ht),await t.save(),r):null}async function vt(e){let t=await p(),n=(await t.get(D)??[]).filter(t=>t.path!==e);await t.set(D,n);let r=await t.get(O);r&&r.path===e&&await t.delete(O)}var yt=`language`;async function bt(e){await(await p()).set(yt,e)}async function xt(){return await(await p()).get(yt)??null}var St=`outputLanguage`,Ct=`projectOutputLanguages`;async function wt(e,t){let n=await p();if(t){let r=await n.get(Ct)??{};await n.set(Ct,{...r,[t]:e})}await n.set(St,e)}var Tt=`novelMode`,Et=`projectNovelModes`,Dt=`revisionFeedbackWindowConfig`,B=`projectRevisionFeedbackWindowConfigs`;async function Ot(e,t){if(t)try{let{loadNovelProjectMeta:e}=await ne(async()=>{let{loadNovelProjectMeta:e}=await import(`./project-meta-CqYNYfZy.js`);return{loadNovelProjectMeta:e}},__vite__mapDeps([0,1,2,3,4,5,6])),n=await e(t);if(n&&typeof n.novelMode==`boolean`)return n.novelMode}catch{}let n=await p();if(e){let t=await n.get(Et);return t&&typeof t[e]==`boolean`?t[e]:null}return await n.get(Tt)??null}var V={currentChapterIncludeShouldImprove:!0,previousChapterCarryEnabled:!0,lookbackChapterCount:2,lookbackIncludeMustFixOnly:!0},kt=`.qmai/revision-feedback-config.json`;function H(e){return`${l(e)}/${kt}`}async function At(e,t,n){let r=await p();if(t){let n=await r.get(B)??{};await r.set(B,{...n,[t]:e})}if(await r.set(Dt,e),n)try{await g(H(n),JSON.stringify(e,null,2))}catch{}}async function jt(e,t){if(t)try{let e=H(t);if(await h(e)){let t=await m(e);return U(JSON.parse(t))}}catch{}let n=await p(),r=null;if(e){let t=await n.get(B);t&&t[e]&&(r=U(t[e]))}if(r||=U(await n.get(Dt)),r&&t)try{await g(H(t),JSON.stringify(r,null,2))}catch{}return r}function U(e){return{currentChapterIncludeShouldImprove:e?.currentChapterIncludeShouldImprove??V.currentChapterIncludeShouldImprove,previousChapterCarryEnabled:e?.previousChapterCarryEnabled??V.previousChapterCarryEnabled,lookbackChapterCount:Math.max(0,e?.lookbackChapterCount??V.lookbackChapterCount),lookbackIncludeMustFixOnly:e?.lookbackIncludeMustFixOnly??V.lookbackIncludeMustFixOnly}}var Mt=`novelConfig`,W=`projectNovelConfigs`,Nt=`.qmai/novel-config.json`;function G(e){return`${l(e)}/${Nt}`}async function K(e,t,n){let r=Z(e);if(!r)return;let i=await p();if(t){let e=await i.get(W)??{};await i.set(W,{...e,[t]:r})}if(await i.set(Mt,r),n)try{await g(G(n),JSON.stringify(r,null,2))}catch{}}async function Pt(e,t,n){if(e.defaultLlmModel.trim())return e;let r=await R();if(!r?.trim())return e;let i={...e,defaultLlmModel:r.trim()};return await K(i,t,n),i}async function Ft(e,t){if(t)try{let n=G(t);if(await h(n)){let r=await m(n),i=Z(JSON.parse(r));return i?Pt(i,e,t):null}}catch{}let n=await p(),r=null;if(e){let t=await n.get(W);t&&t[e]&&(r=Z(t[e]))}if(r||=Z(await n.get(Mt)),r&&t)try{await g(G(t),JSON.stringify(r,null,2))}catch{}return r?Pt(r,e,t):null}var It=`rerankConfig`,q=`projectRerankConfigs`,Lt=`.qmai/rerank-config.json`;function J(e){return`${l(e)}/${Lt}`}async function Rt(e,t,n){let r=await p();if(t){let n=await r.get(q)??{};await r.set(q,{...n,[t]:e})}if(await r.set(It,e),n)try{await g(J(n),JSON.stringify(e,null,2))}catch{}}async function zt(e,t){if(t)try{let e=J(t);if(await h(e)){let t=await m(e);return Q(JSON.parse(t))}}catch{}let n=await p(),r=null;if(e){let t=await n.get(q);t&&t[e]&&(r=Q(t[e]))}if(r||=Q(await n.get(It)),r&&t)try{await g(J(t),JSON.stringify(r,null,2))}catch{}return r}var Bt=`theme`,Y=`visualStyle`,X=`visualStyleVersion`;async function Vt(e){await(await p()).set(Bt,e)}async function Ht(){return await(await p()).get(Bt)??null}async function Ut(e){let t=await p();await t.set(Y,u(e)),await t.set(X,d),await t.save()}async function Wt(){let e=await p(),t=await e.get(Y);if(!t)return null;let n=await e.get(X),r=u(t),i=ee(t,n);return(t!==i||i!==r||n!==`fangzheng-20260707`)&&(await e.set(Y,i),await e.set(X,d),await e.save()),i}var Gt=`uiFontSizeScale`,Kt=`uiFontFamily`,qt=`maxHistoryMessages`;async function Jt(e,t,n){let r=await p();await r.set(Gt,e),await r.save()}async function Yt(e){let t=await p();await t.set(Kt,r(e)),await t.save()}async function Xt(){let e=await(await p()).get(Kt);return e?r(e):null}async function Zt(e,t,n){let r=await p();await r.set(qt,e),await r.save()}async function Qt(e,t){return await(await p()).get(qt)??null}function Z(e){return e?{contextTokenBudget:0,recentSummaryWindow:Math.max(1,Math.min(30,e.recentSummaryWindow??s.recentSummaryWindow)),searchTopK:Math.max(1,Math.min(20,e.searchTopK??s.searchTopK)),chapterTargetChars:Math.max(b,Math.min(x,e.chapterTargetChars??s.chapterTargetChars)),autoIngestOnSave:e.autoIngestOnSave??s.autoIngestOnSave,autoExtractOnImport:e.autoExtractOnImport??s.autoExtractOnImport,deepPreviousChaptersAnalysis:e.deepPreviousChaptersAnalysis??s.deepPreviousChaptersAnalysis,reviewReasoningEffort:e.reviewReasoningEffort??s.reviewReasoningEffort,defaultLlmModel:e.defaultLlmModel??s.defaultLlmModel,writingModel:e.writingModel??s.writingModel,reviewModel:e.reviewModel??s.reviewModel,summaryModel:e.summaryModel??s.summaryModel,extractModel:e.extractModel??s.extractModel,deAiModel:e.deAiModel??s.deAiModel,deAiBatchConcurrency:Math.max(1,Math.min(5,Math.floor(e.deAiBatchConcurrency??s.deAiBatchConcurrency))),communitySummaryEnabled:e.communitySummaryEnabled??s.communitySummaryEnabled,communitySummaryInterval:Math.max(1,Math.min(50,e.communitySummaryInterval??s.communitySummaryInterval)),communitySummaryAsync:e.communitySummaryAsync??s.communitySummaryAsync,autoGenerateChapterTitle:e.autoGenerateChapterTitle??s.autoGenerateChapterTitle}:null}function Q(e){return e?{enabled:e.enabled??i.enabled,useMainLlm:e.useMainLlm??i.useMainLlm,provider:e.provider??i.provider,apiKey:e.apiKey??i.apiKey,model:e.model??i.model,ollamaUrl:e.ollamaUrl??i.ollamaUrl,customEndpoint:e.customEndpoint??i.customEndpoint,apiMode:e.apiMode??i.apiMode,maxCandidates:Math.max(3,Math.min(30,e.maxCandidates??i.maxCandidates))}:null}var $t=`lastReadChapter`,$=`projectLastReadChapters`;async function en(e,t){let n=await p();if(t){let r=await n.get($)??{};await n.set($,{...r,[t]:e})}await n.set($t,e)}async function tn(e){let t=await p();if(e){let n=(await t.get($))?.[e];if(typeof n==`string`&&n)return n}return await t.get($t)??null}export{le as $,Ge as A,At as B,Ht as C,vt as D,be as E,Be as F,me as G,Vt as H,Zt as I,ve as J,he as K,K as L,bt as M,k as N,He as O,en as P,v as Q,qe as R,nt as S,Wt as T,x as U,gt as V,b as W,w as X,ge as Y,pe as Z,Ze as _,We as a,jt as b,ct as c,Ve as d,Qt as f,Je as g,Ot as h,L as i,Ye as j,Ue as k,xt as l,Ft as m,xe as n,Ke as o,at as p,_e as q,$e as r,R as s,Se as t,tn as u,pt as v,Xt as w,_t as x,zt as y,wt as z};