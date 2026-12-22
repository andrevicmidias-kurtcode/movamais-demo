import{vt as e}from"./index-C26bBDH7.js";import{a as t,n}from"./quiz-DEjW9b5O.js";import{a as r,i,n as a,o,s,t as c}from"./backend-DHnLZ_T0.js";var l=`#C6FF00`,u=`#121212`,d=`#292929`,f=`#A5A5A5`,p=`#F5F5F5`;function m(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function h(e){let t=(e??``).trim().split(/\s+/)[0];return t?t.charAt(0).toUpperCase()+t.slice(1).toLowerCase():``}function g({preheader:e,body:t,siteUrl:n,supportEmail:r}){return`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark light">
<meta name="supported-color-schemes" content="dark light">
<title>MOVA+</title>
</head>
<body style="margin:0;padding:0;background:${u};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${u};">${m(e)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${u};">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:520px;font-family:Inter,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<tr><td align="center" style="padding:8px 0 28px;">
<span style="font-size:40px;line-height:1;font-weight:900;letter-spacing:-2px;color:${p};">MOVA<span style="color:${l};">+</span></span>
<div style="margin-top:10px;font-size:15px;font-weight:700;color:${l};">Mais movimento. Mais vida.</div>
</td></tr>
${t}
<tr><td align="center" style="padding:28px 12px 0;font-size:12px;line-height:18px;color:${f};">
Dúvidas? Responda este e-mail ou escreva para <a href="mailto:${r}" style="color:${l};text-decoration:none;">${r}</a>.<br>
<a href="${n}" style="color:${f};text-decoration:underline;">${n.replace(/^https?:\/\//,``)}</a> · Força para viver. Liberdade para envelhecer.
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`}function _(e,t){return`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:6px 0 4px;">
<a href="${e}" style="display:block;background:${l};color:${u};font-size:17px;font-weight:800;text-decoration:none;padding:18px 24px;border-radius:16px;text-align:center;">${t}</a>
</td></tr></table>`}function v(e,t,n){return`<tr><td style="padding:10px 0;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td valign="top" style="width:36px;"><div style="width:28px;height:28px;border-radius:14px;background:${l};color:${u};font-size:14px;font-weight:800;line-height:28px;text-align:center;">${e}</div></td>
<td valign="top" style="padding-left:6px;"><div style="font-size:15px;font-weight:700;color:${p};">${t}</div><div style="margin-top:2px;font-size:14px;line-height:20px;color:${f};">${n}</div></td>
</tr></table>
</td></tr>`}function y(e){let t=h(e.name),n=`
<tr><td style="background:${d};border-radius:24px;padding:32px 28px;">
<div style="font-size:26px;line-height:32px;font-weight:800;color:${p};letter-spacing:-0.5px;">${t?`Bem-vindo(a), ${m(t)}!`:`Bem-vindo(a) ao MOVA+!`}</div>
<div style="margin-top:12px;font-size:16px;line-height:24px;color:${f};">Seu pagamento foi aprovado e o seu acesso ao <strong style="color:${p};">MOVA+</strong> já está liberado. Não precisa criar conta nem senha: é só tocar no botão.</div>
<div style="height:24px;"></div>
${_(e.accessUrl,`Acessar o MOVA+ agora`)}
<div style="margin-top:10px;font-size:12px;line-height:18px;color:${f};text-align:center;">O botão entra direto na sua conta e vale por ${e.linkDays} dias.</div>
</td></tr>
<tr><td style="height:16px;"></td></tr>
<tr><td style="background:${d};border-radius:24px;padding:24px 28px;">
<div style="font-size:13px;font-weight:800;letter-spacing:1px;color:${l};text-transform:uppercase;">Seus primeiros passos</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;">
${v(1,`Toque em “Acessar o MOVA+”`,`Você entra logado, no celular ou no computador.`)}
${v(2,`Responda as perguntas rápidas`,`Objetivo, nível e local de treino: o app monta seu plano semanal.`)}
${v(3,`Coloque o app na tela inicial`,`iPhone: no Safari, toque em Compartilhar → “Adicionar à Tela de Início”. Android: no Chrome, menu ⋮ → “Instalar app”.`)}
</table>
</td></tr>
<tr><td style="padding:18px 8px 0;font-size:13px;line-height:20px;color:${f};text-align:center;">
Depois de ${e.linkDays} dias, entre em <a href="${e.siteUrl}/auth" style="color:${l};text-decoration:none;">${e.siteUrl.replace(/^https?:\/\//,``)}/auth</a>, digite este e-mail e toque em <strong style="color:${p};">“Receber link de acesso”</strong>.
</td></tr>`,r=[t?`Bem-vindo(a), ${t}!`:`Bem-vindo(a) ao MOVA+!`,``,`Seu pagamento foi aprovado e o seu acesso ao MOVA+ já está liberado.`,`Não precisa criar conta nem senha. Acesse pelo link (vale por `+e.linkDays+` dias):`,e.accessUrl,``,`Primeiros passos:`,`1. Abra o link acima: você entra logado.`,`2. Responda as perguntas rápidas para montar seu plano.`,`3. Coloque o app na tela inicial (iPhone: Compartilhar > Adicionar à Tela de Início; Android: menu > Instalar app).`,``,`Depois de ${e.linkDays} dias, entre em ${e.siteUrl}/auth, digite este e-mail e toque em "Receber link de acesso".`,``,`Dúvidas: ${e.supportEmail}`,`MOVA+ · Mais movimento. Mais vida.`].join(`
`);return{subject:t?`${t}, seu acesso ao MOVA+ está liberado 💚`:`Seu acesso ao MOVA+ está liberado 💚`,html:g({preheader:`Pagamento aprovado. Toque para entrar no app — sem senha.`,body:n,siteUrl:e.siteUrl,supportEmail:e.supportEmail}),text:r}}function b(e){let t=h(e.name);return{subject:`Seu link de acesso ao MOVA+`,html:g({preheader:`Toque para entrar no MOVA+.`,body:`
<tr><td style="background:${d};border-radius:24px;padding:32px 28px;">
<div style="font-size:24px;line-height:30px;font-weight:800;color:${p};">${t?`Oi, ${m(t)}!`:`Seu link de acesso`}</div>
<div style="margin-top:12px;font-size:16px;line-height:24px;color:${f};">Toque no botão para entrar no MOVA+. O link é pessoal: não compartilhe com ninguém.</div>
<div style="height:24px;"></div>
${_(e.accessUrl,`Entrar no MOVA+`)}
<div style="margin-top:12px;font-size:12px;line-height:18px;color:${f};text-align:center;">Não pediu este link? Pode ignorar este e-mail com segurança.</div>
</td></tr>`,siteUrl:e.siteUrl,supportEmail:e.supportEmail}),text:`${t?`Oi, ${t}!`:`Olá!`}

Entre no MOVA+ por este link:
${e.accessUrl}

Não pediu? Ignore este e-mail.

MOVA+ · Mais movimento. Mais vida.`}}var x=e(a,c,{global:{fetch:r},auth:{persistSession:!1,autoRefreshToken:!1}}),S=`ola@movamais.tech`,C=()=>`${window.location.origin}/movamais-demo/`;async function w(e,t){await s(`INSERT INTO public.demo_inbox(to_email, subject, html) VALUES (lower($1), $2, $3)`,[e,t.subject,t.html]),window.dispatchEvent(new CustomEvent(`mova-demo-inbox`))}async function T(){return(await s(`SELECT * FROM public.demo_inbox ORDER BY created_at DESC LIMIT 30`)).map(e=>({...e,created_at:new Date(e.created_at).toISOString()}))}async function E(e){await s(`UPDATE public.demo_inbox SET read = true WHERE id = $1`,[e]),window.dispatchEvent(new CustomEvent(`mova-demo-inbox`))}async function D(e){let t=await o(e);return`${C()}entrar?token_hash=${t}&type=magiclink`}async function O(e){await w(e,b({name:(await k(e))?.full_name??null,accessUrl:await D(e),siteUrl:C(),supportEmail:S}))}async function k(e){let{data:t}=await x.from(`profiles`).select(`id, full_name`).ilike(`email`,e.trim().toLowerCase()).limit(1).maybeSingle();return t}async function A(e,r,i){let{data:a}=await x.from(`quiz_leads`).select(`answers, applied_at`).eq(`email`,r).maybeSingle(),o=a?.answers;if(!o||a.applied_at)return!1;if(i){let{data:t}=await x.from(`profiles`).select(`onboarded`).eq(`id`,e).maybeSingle();if(t?.onboarded)return!1}await x.from(`profiles`).update(t(o)).eq(`id`,e);let s=n(o);return s&&await x.from(`measurements`).insert({user_id:e,...s}),await x.from(`quiz_leads`).update({applied_at:new Date().toISOString()}).eq(`email`,r),!0}async function j(e,t){let n=await k(e);if(n)return await A(n.id,e,!0),n.id;let{user:r}=await i(e,{full_name:t??void 0,source:`cakto`});return await A(r.id,e,!1),r.id}async function M(e){let t=e.email.trim().toLowerCase();await j(t,e.name);let n=`demo-${Date.now()}`,r=new Date(Date.now()+28512e5).toISOString(),{error:i}=await x.rpc(`apply_cakto_event`,{_event_id:`${n}:purchase_approved`,_email:t,_name:e.name??``,_order_id:n,_event:`purchase_approved`,_action:`grant`,_paid_until:r});if(i)throw Error(i.message);return await w(t,y({name:(await k(t))?.full_name??e.name,accessUrl:await D(t),siteUrl:C(),supportEmail:S,linkDays:7})),{email:t}}async function N(e){let t=e===`Feminino`,n=t?`lud@demo.movamais`:`rafa@demo.movamais`,r=t?`Lud`:`Rafa`;if(!await k(n)){let i={name:r,gender:e,age:`35 a 44`,goal:`Saúde`,areas:[`Corpo todo`],weight:t?`64`:`78`,height:t?`165`:`178`,level:`Iniciante`,place:`Academia`,modality:`Musculação`,days:`3 dias`,time:`45 min`,email:n,completed:!0};await x.from(`quiz_leads`).upsert({email:n,name:r,answers:i}),await M({email:n,name:r})}return o(n)}var P=(e,t=200)=>new Response(JSON.stringify(e),{status:t,headers:{"Content-Type":`application/json`}});async function F(e,t,n){let r=typeof n?.body==`string`?JSON.parse(n.body):{};if(e===`quiz-lead`){let e=String(r.email??``).trim().toLowerCase();return/^\S+@\S+\.\S+$/.test(e)?(await x.from(`quiz_leads`).upsert({email:e,name:r.name??null,answers:{...r.answers,email:e},updated_at:new Date().toISOString(),applied_at:null}),P({ok:!0,token:`demo`})):P({ok:!1},400)}if(e===`purchase-status`){let e=(t.searchParams.get(`email`)??``).trim().toLowerCase(),{data:n}=await x.from(`nutrition_purchases`).select(`active, paid_until`).eq(`email`,e).maybeSingle(),r=n;return P({status:r?r.active&&(!r.paid_until||new Date(r.paid_until).getTime()>Date.now())?`approved`:`inactive`:`pending`})}if(e===`login-link`){let e=String(r.email??``).trim().toLowerCase();return/^\S+@\S+\.\S+$/.test(e)?(await k(e)&&await O(e),P({ok:!0,message:`Se este e-mail tiver conta no MOVA+, o link chega na caixa de entrada da demonstração.`})):P({ok:!1,message:`Digite um e-mail válido.`},400)}return P({ok:!1,message:`Indisponível na demonstração.`},404)}var I=!1;function L(){if(I||typeof window>`u`)return;I=!0;let e=window.fetch.bind(window);window.fetch=(t,n)=>{let r=typeof t==`string`?t:t instanceof URL?t.href:t.url,i=new URL(r,window.location.href),a=/\/api\/public\/([\w-]+)$/.exec(i.pathname);return a&&i.origin===window.location.origin?F(a[1],i,n):e(t,n)}}export{M as demoApprovePurchase,N as demoQuickAccount,L as installDemoApi,T as listDemoInbox,E as markDemoMailRead,O as sendDemoLoginEmail};