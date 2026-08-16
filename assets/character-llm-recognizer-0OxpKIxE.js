import{n as e}from"./rolldown-runtime-hePW80VL.js";import{a as t}from"./llm-client-BPFpdz9i.js";import{t as n}from"./character-recognition-engine-DmrSX-AR.js";var r=e({llmRecognizeCharacters:()=>s}),i=12;function a(e,t){if(e.length<=t)return e;let n=[];for(let r=0;r<t;r+=1)n.push(e[Math.round(r*(e.length-1)/(t-1))]);return Array.from(new Set(n))}var o=`你是一个中文小说角色分析助手。下面是若干章节的小说节选（每章 800 字以内）。

# 任务
识别文中**所有重要角色**（主角 + 配角），只输出有具体姓名的人物。**严格忽略**：
- 代词（"他/她/我/我们/他们/你"）
- 副词 / 方位词（"这时/那时/这里/那里/突然/于是"）
- 称呼（"皇上/陛下/大人/公子/小姐/姑娘"，没有具体姓名的）
- 描述性短语（"那位老者/街上的路人/某个男子"）
- 对话内容本身（引号里的句子）

# 输出格式
严格返回 JSON 数组，每个角色：
- "name": 角色**全名**（**不要简称**，统一为最完整名。例：输出 "许七安" 而非 "许七"）
- "importanceScore": 0-100 重要度（剧情参与度、戏份多少）
- "category": "主角" / "配角" / "次要"
- "chapterIndices": 出现的章节索引（0-based 数组）
- "aliases": 别名 / 简称列表（数组，可空）

# 章节内容
{{chapters}}

# 输出
**只返回 JSON 数组**，不要任何其他文字、解释或代码块标记。`;async function s(e){let{chapters:t,llmConfig:r,sourceBook:s=``,signal:g,_llmCall:_}=e;if(t.length===0)return[];let v=a(t,i).map(e=>`【第 ${e.index+1} 章】\n${e.content.slice(0,800)}`).join(`

`),y=o.replace(`{{chapters}}`,v),b;b=_?await _(y):await c(r,y,g);let x=l(b),S=[];for(let e of x){let r=e,i=f(r,[`name`,`characterName`,`角色名`,`姓名`]);if(!i)continue;let a=i.trim();if(!a)continue;let o=m(r,[`chapterIndices`,`chapters`,`章节索引`,`出现章节`]),c=o?o.filter(e=>typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<t.length):[],l=m(r,[`aliases`,`alias`,`别名`,`称谓`]),g=p(r,[`importanceScore`,`importance`,`score`,`重要度`,`重要性`,`分数`]),_=d(r,[`category`,`类别`,`分类`]);S.push({id:n(a,s),name:a,aliases:l?l.filter(e=>typeof e==`string`):[],appearances:c.length>0?c.length:1,chapterIndices:c.sort((e,t)=>e-t),importanceScore:u(g),category:h(_,typeof g==`number`?g:50),sourceBook:s})}return S.sort((e,t)=>t.importanceScore-e.importanceScore)}async function c(e,n,r){let i=[{role:`user`,content:n}],a=``,o=null;if(await t(e,i,{onToken:e=>{a+=e},onDone:()=>{},onError:e=>{o=e}},r),o)throw o;return a.trim()}function l(e){if(!e)return[];let t=e.replace(/^```json\s*/i,``).replace(/^```\s*/i,``).replace(/```\s*$/i,``).trim(),n=t.indexOf(`[`),r=t.lastIndexOf(`]`);if(n===-1||r===-1||r<=n)throw Error(`LLM 响应中未找到 JSON 数组`);let i=t.slice(n,r+1);try{let e=JSON.parse(i);if(!Array.isArray(e))throw Error(`LLM 响应不是 JSON 数组`);return e}catch(e){throw Error(`LLM 响应 JSON 解析失败：${e.message}`)}}function u(e){return typeof e!=`number`||!Number.isFinite(e)?50:Math.max(0,Math.min(100,Math.round(e)))}function d(e,t){for(let n of t)if(e[n]!==void 0)return e[n]}function f(e,t){let n=d(e,t);return typeof n==`string`?n:void 0}function p(e,t){let n=d(e,t);if(typeof n==`number`)return n;if(typeof n==`string`){let e=Number(n);return Number.isFinite(e)?e:void 0}}function m(e,t){let n=d(e,t);return Array.isArray(n)?n:void 0}function h(e,t){return e===`主角`||e===`配角`||e===`次要`?e:t>=70?`主角`:t>=30?`配角`:`次要`}export{s as n,r as t};