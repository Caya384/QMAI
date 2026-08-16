import{n as e}from"./rolldown-runtime-hePW80VL.js";import{i as t}from"./wiki-store-CzpGq3yg.js";import{l as n}from"./path-utils-DetyJ9DL.js";import{g as r,r as i,y as a}from"./fs-8MxBHIzq.js";import{a as o,t as s}from"./llm-client-BPFpdz9i.js";import{i as c}from"./model-resolver-DGjfeHB-.js";import{t as l}from"./wiki-graph-B7CL7DaU.js";import{r as u,u as d}from"./embedding-Lm3OQK-v.js";var f=.45;function p(e){let t=e.matchedChunks?.map(e=>e.score)??[];return t.length>0?Math.max(...t):e.score}function m(e,t){return t<=0?[]:e.filter(e=>p(e)>=f).slice(0,t)}function h(e,t=800){return t<=0?``:(e.matchedChunks??[]).filter(e=>e.score>=f).slice(0,2).map(e=>{let t=e.text.replace(/\s+/g,` `).trim(),n=e.headingPath.replace(/\s+/g,` `).trim();return n?`${n}: ${t}`:t}).filter(Boolean).join(`
`).slice(0,t)}var g=e({generateCommunitySummaries:()=>v,searchCommunitySummaries:()=>b,shouldRebuildCommunitySummaries:()=>_});function _(e,t){return!t.communitySummaryEnabled||e<=0?!1:e%Math.max(1,t.communitySummaryInterval||5)===0}async function v(e,r,o){let s=n(e),{nodes:d,communities:f}=await l(s);if(f.length===0)return;let p=new Map;for(let e of d){let t=p.get(e.community)??[];t.push(e),p.set(e.community,t)}let m=`${s}/.novel/community-summaries`;await i(m);let h=c(r,o,`summary`),g=t.getState().embeddingConfig;for(let e of f){let t=p.get(e.id)??[];if(t.length!==0)try{let n=await y(e,t,h),r={communityId:e.id,summary:n,nodeCount:e.nodeCount,topNodes:e.topNodes,generatedAt:new Date().toISOString()},i=`${m}/${e.id}.json`;if(await a(i,JSON.stringify(r,null,2)),g.enabled&&g.model)try{let t=`community:${e.id}`,r=`社区 ${e.id} 摘要（${e.topNodes[0]??``}）`;await u(s,t,r,n,g)}catch(t){console.warn(`[CommunitySummary] 向量化社区 ${e.id} 失败:`,t instanceof Error?t.message:t)}}catch(t){console.warn(`[CommunitySummary] 生成社区 ${e.id} 摘要失败:`,t instanceof Error?t.message:t)}}}async function y(e,t,n){let i=t.sort((e,t)=>t.linkCount-e.linkCount).slice(0,10),a=[];for(let e of i)try{let t=(await r(e.path)).slice(0,500).replace(/\s+/g,` `).trim();a.push(`【${e.label}】（${e.type}）: ${t}`)}catch{}if(a.length===0)return`社区 ${e.id}：包含 ${e.nodeCount} 个节点（${e.topNodes.join(`、`)}），但无法读取节点内容。`;let c=[{role:`system`,content:`你是一位小说编辑助手，擅长分析角色阵营、关系网络和故事结构。请根据给定的图谱社区成员信息，生成一段 200-400 字的叙事摘要，描述这个社区的核心主题、阵营特征、关键关系和重要事件。

要求：
1. 用流畅的叙事语言，不要用列表
2. 突出社区的核心主题和阵营特征
3. 提及关键成员及其关系
4. 涵盖重要事件和冲突
5. 200-400 字，不要超过 400 字`},{role:`user`,content:`社区 ID: ${e.id}
社区规模: ${e.nodeCount} 个节点
核心成员: ${e.topNodes.join(`、`)}

成员详情：
${a.join(`

`)}

请为这个社区生成叙事摘要。`}],l=``,u=null;if(await o(n,c,{onToken:e=>{l+=e},onDone:()=>{},onError:e=>{u=e}},AbortSignal.timeout(s)),u)throw u;return l.trim()||`社区 ${e.id}：包含 ${e.nodeCount} 个节点（${e.topNodes.join(`、`)}）。`}async function b(e,r,i=3){let a=n(e),o=t.getState().embeddingConfig;if(!o.enabled||!o.model)return``;try{let e=m((await d(a,r,o,i*3)).filter(e=>e.id.startsWith(`community:`)),i);return e.length===0?``:e.map(e=>`- 【社区摘要·社区${e.id.replace(`community:`,``)}】: ${h(e,400)}`).join(`
`)}catch{return``}}export{m as a,h as i,v as n,_ as r,g as t};