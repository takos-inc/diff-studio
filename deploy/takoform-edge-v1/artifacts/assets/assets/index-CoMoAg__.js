var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=class{diff(e,t,n={}){let r;typeof n==`function`?(r=n,n={}):`callback`in n&&(r=n.callback);let i=this.castInput(e,n),a=this.castInput(t,n),o=this.removeEmpty(this.tokenize(i,n)),s=this.removeEmpty(this.tokenize(a,n));return this.diffWithOptionsObj(o,s,n,r)}diffWithOptionsObj(e,t,n,r){let i=e=>{if(e=this.postProcess(e,n),r)setTimeout(function(){r(e)},0);else return e},a=t.length,o=e.length,s=1,c=a+o;n.maxEditLength!=null&&(c=Math.min(c,n.maxEditLength));let l=n.timeout??1/0,u=Date.now()+l,d=[{oldPos:-1,lastComponent:void 0}],f=this.extractCommon(d[0],t,e,0,n);if(d[0].oldPos+1>=o&&f+1>=a)return i(this.buildValues(d[0].lastComponent,t,e));let p=-1/0,m=1/0,h=()=>{for(let r=Math.max(p,-s);r<=Math.min(m,s);r+=2){let s,c=d[r-1],l=d[r+1];c&&(d[r-1]=void 0);let u=!1;if(l){let e=l.oldPos-r;u=l&&0<=e&&e<a}let h=c&&c.oldPos+1<o;if(!u&&!h)d[r]=void 0;else{if(s=!h||u&&c.oldPos<l.oldPos?this.addToPath(l,!0,!1,0,n):this.addToPath(c,!1,!0,1,n),f=this.extractCommon(s,t,e,r,n),s.oldPos+1>=o&&f+1>=a)return i(this.buildValues(s.lastComponent,t,e))||!0;d[r]=s,s.oldPos+1>=o&&(m=Math.min(m,r-1)),f+1>=a&&(p=Math.max(p,r+1))}}s++};if(r)(function e(){setTimeout(function(){if(s>c||Date.now()>u)return r(void 0);h()||e()},0)})();else for(;s<=c&&Date.now()<=u;){let e=h();if(e)return e}}addToPath(e,t,n,r,i){let a=e.lastComponent;return a&&!i.oneChangePerToken&&a.added===t&&a.removed===n?{oldPos:e.oldPos+r,lastComponent:{count:a.count+1,added:t,removed:n,previousComponent:a.previousComponent}}:{oldPos:e.oldPos+r,lastComponent:{count:1,added:t,removed:n,previousComponent:a}}}extractCommon(e,t,n,r,i){let a=t.length,o=n.length,s=e.oldPos,c=s-r,l=0;for(;c+1<a&&s+1<o&&this.equals(n[s+1],t[c+1],i);)c++,s++,l++,i.oneChangePerToken&&(e.lastComponent={count:1,previousComponent:e.lastComponent,added:!1,removed:!1});return l&&!i.oneChangePerToken&&(e.lastComponent={count:l,previousComponent:e.lastComponent,added:!1,removed:!1}),e.oldPos=s,c}equals(e,t,n){return n.comparator?n.comparator(e,t):e===t||!!n.ignoreCase&&e.toLowerCase()===t.toLowerCase()}removeEmpty(e){let t=[];for(let n=0;n<e.length;n++)e[n]&&t.push(e[n]);return t}castInput(e,t){return e}tokenize(e,t){return Array.from(e)}join(e){return e.join(``)}postProcess(e,t){return e}get useLongestToken(){return!1}buildValues(e,t,n){let r=[],i;for(;e;)r.push(e),i=e.previousComponent,delete e.previousComponent,e=i;r.reverse();let a=r.length,o=0,s=0,c=0;for(;o<a;o++){let e=r[o];if(e.removed)e.value=this.join(n.slice(c,c+e.count)),c+=e.count;else{if(!e.added&&this.useLongestToken){let r=t.slice(s,s+e.count);r=r.map(function(e,t){let r=n[c+t];return r.length>e.length?r:e}),e.value=this.join(r)}else e.value=this.join(t.slice(s,s+e.count));s+=e.count,e.added||(c+=e.count)}}return r}},u=new class extends l{};function d(e,t,n){return u.diff(e,t,n)}function f(e,t){let n=0;for(;n<e.length&&n<t.length;n++)if(e[n]!=t[n])return e.slice(0,n);return e.slice(0,n)}function p(e,t){let n;if(!e||!t||e[e.length-1]!=t[t.length-1])return``;for(n=0;n<e.length&&n<t.length;n++)if(e[e.length-(n+1)]!=t[t.length-(n+1)])return e.slice(-n);return e.slice(-n)}function m(e,t,n){if(e.slice(0,t.length)!=t)throw Error(`string ${JSON.stringify(e)} doesn't start with prefix ${JSON.stringify(t)}; this is a bug`);return n+e.slice(t.length)}function h(e,t,n){if(!t)return e+n;if(e.slice(-t.length)!=t)throw Error(`string ${JSON.stringify(e)} doesn't end with suffix ${JSON.stringify(t)}; this is a bug`);return e.slice(0,-t.length)+n}function g(e,t){return m(e,t,``)}function _(e,t){return h(e,t,``)}function v(e,t){return t.slice(0,y(e,t))}function y(e,t){let n=0;e.length>t.length&&(n=e.length-t.length);let r=t.length;e.length<t.length&&(r=e.length);let i=Array(r),a=0;i[0]=0;for(let e=1;e<r;e++){for(t[e]==t[a]?i[e]=i[a]:i[e]=a;a>0&&t[e]!=t[a];)a=i[a];t[e]==t[a]&&a++}a=0;for(let r=n;r<e.length;r++){for(;a>0&&e[r]!=t[a];)a=i[a];e[r]==t[a]&&a++}return a}function b(e,t){let n=[];for(let r of Array.from(t.segment(e))){let e=r.segment;n.length&&/\s/.test(n[n.length-1])&&/\s/.test(e)?n[n.length-1]+=e:n.push(e)}return n}function x(e,t){if(t)return C(e,t)[1];let n;for(n=e.length-1;n>=0&&e[n].match(/\s/);n--);return e.substring(n+1)}function S(e,t){if(t)return C(e,t)[0];let n=e.match(/^\s*/);return n?n[0]:``}function C(e,t){if(!t)return[S(e),x(e)];if(t.resolvedOptions().granularity!=`word`)throw Error(`The segmenter passed must have a granularity of "word"`);let n=b(e,t),r=n[0],i=n[n.length-1];return[/\s/.test(r)?r:``,/\s/.test(i)?i:``]}var w=`a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}`,ee=RegExp(`[${w}]+|\\s+|[^${w}]`,`ug`);new class extends l{equals(e,t,n){return n.ignoreCase&&(e=e.toLowerCase(),t=t.toLowerCase()),e.trim()===t.trim()}tokenize(e,t={}){let n;if(t.intlSegmenter){let r=t.intlSegmenter;if(r.resolvedOptions().granularity!=`word`)throw Error(`The segmenter passed must have a granularity of "word"`);n=b(e,r)}else n=e.match(ee)||[];let r=[],i=null;return n.forEach(e=>{/\s/.test(e)?i==null?r.push(e):r.push(r.pop()+e):i!=null&&/\s/.test(i)?r[r.length-1]==i?r.push(r.pop()+e):r.push(i+e):r.push(e),i=e}),r}join(e){return e.map((e,t)=>t==0?e:e.replace(/^\s+/,``)).join(``)}postProcess(e,t){if(!e||t.oneChangePerToken)return e;let n=null,r=null,i=null;return e.forEach(e=>{e.added?r=e:e.removed?i=e:((r||i)&&te(n,i,r,e,t.intlSegmenter),n=e,r=null,i=null)}),(r||i)&&te(n,i,r,null,t.intlSegmenter),e}};function te(e,t,n,r,i){if(t&&n){let[a,o]=C(t.value,i),[s,c]=C(n.value,i);if(e){let r=f(a,s);e.value=h(e.value,s,r),t.value=g(t.value,r),n.value=g(n.value,r)}if(r){let e=p(o,c);r.value=m(r.value,c,e),t.value=_(t.value,e),n.value=_(n.value,e)}}else if(n){if(e){let e=S(n.value,i);n.value=n.value.substring(e.length)}if(r){let e=S(r.value,i);r.value=r.value.substring(e.length)}}else if(e&&r){let n=S(r.value,i),[a,o]=C(t.value,i),s=f(n,a);t.value=g(t.value,s);let c=p(g(n,s),o);t.value=_(t.value,c),r.value=m(r.value,n,c),e.value=h(e.value,n,n.slice(0,n.length-c.length))}else if(r){let e=S(r.value,i),n=v(x(t.value,i),e);t.value=_(t.value,n)}else if(e){let n=v(x(e.value,i),S(t.value,i));t.value=g(t.value,n)}}var ne=new class extends l{tokenize(e){let t=RegExp(`(\\r?\\n)|[${w}]+|[^\\S\\n\\r]+|[^${w}]`,`ug`);return e.match(t)||[]}};function re(e,t,n){return ne.diff(e,t,n)}var ie=new class extends l{constructor(){super(...arguments),this.tokenize=oe}equals(e,t,n){return n.ignoreWhitespace?(n.newlineIsToken&&e.includes(`
`)||(e=e.trim()),n.newlineIsToken&&t.includes(`
`)||(t=t.trim())):n.ignoreNewlineAtEof&&!n.newlineIsToken&&(e.endsWith(`
`)&&(e=e.slice(0,-1)),t.endsWith(`
`)&&(t=t.slice(0,-1))),super.equals(e,t,n)}};function ae(e,t,n){return ie.diff(e,t,n)}function oe(e,t){t.stripTrailingCr&&(e=e.replace(/\r\n/g,`
`));let n=[],r=e.split(/(\n|\r\n)/);r[r.length-1]||r.pop();for(let e=0;e<r.length;e++){let i=r[e];e%2&&!t.newlineIsToken?n[n.length-1]+=i:n.push(i)}return n}function T(e){return e==`.`||e==`!`||e==`?`}new class extends l{tokenize(e){let t=[],n=0;for(let r=0;r<e.length;r++){if(r==e.length-1){t.push(e.slice(n));break}if(T(e[r])&&e[r+1].match(/\s/)){for(t.push(e.slice(n,r+1)),r=n=r+1;e[r+1]?.match(/\s/);)r++;t.push(e.slice(n,r+1)),n=r+1}}return t}},new class extends l{tokenize(e){return e.split(/([{}:;,]|\s+)/)}},new class extends l{constructor(){super(...arguments),this.tokenize=oe}get useLongestToken(){return!0}castInput(e,t){let{undefinedReplacement:n,stringifyReplacer:r=(e,t)=>t===void 0?n:t}=t;return typeof e==`string`?e:JSON.stringify(E(e,null,null,r),null,`  `)}equals(e,t,n){return super.equals(e.replace(/,([\r\n])/g,`$1`),t.replace(/,([\r\n])/g,`$1`),n)}};function E(e,t,n,r,i){t||=[],n||=[],r&&(e=r(i===void 0?``:i,e));let a=0;for(;a<t.length;a+=1)if(t[a]===e)return n[a];let o;if(Object.prototype.toString.call(e)===`[object Array]`){for(t.push(e),o=Array(e.length),n.push(o),a=0;a<e.length;a+=1)o[a]=E(e[a],t,n,r,String(a));return t.pop(),n.pop(),o}if(e&&e.toJSON&&(e=e.toJSON()),typeof e==`object`&&e){t.push(e),o={},n.push(o);let i=[],s;for(s in e)Object.prototype.hasOwnProperty.call(e,s)&&i.push(s);for(i.sort(),a=0;a<i.length;a+=1)s=i[a],o[s]=E(e[s],t,n,r,s);t.pop(),n.pop()}else o=e;return o}new class extends l{tokenize(e){return e.slice()}join(e){return e}removeEmpty(e){return e}};function se(e){for(let t=0;t<e.length;t++)if(e[t]<` `||e[t]>`~`||e[t]===`"`||e[t]===`\\`)return!0;return!1}function D(e){if(!se(e))return e;let t=`"`,n=new TextEncoder().encode(e),r=0;for(;r<n.length;){let e=n[r];t+=e===7?`\\a`:e===8?`\\b`:e===9?`\\t`:e===10?`\\n`:e===11?`\\v`:e===12?`\\f`:e===13?`\\r`:e===34?`\\"`:e===92?`\\\\`:e>=32&&e<=126?String.fromCharCode(e):`\\`+e.toString(8).padStart(3,`0`),r++}return t+=`"`}var ce={includeIndex:!0,includeUnderline:!0,includeFileHeaders:!0};function le(e,t,n,r,i,a,o){let s;s=o?typeof o==`function`?{callback:o}:o:{},s.context===void 0&&(s.context=4);let c=s.context;if(s.newlineIsToken)throw Error(`newlineIsToken may not be used with patch-generation functions, only with diffing functions`);if(s.callback){let{callback:e}=s;ae(n,r,Object.assign(Object.assign({},s),{callback:t=>{let n=l(t);e(n)}}))}else return l(ae(n,r,s));function l(n){if(!n)return;n.push({value:``,lines:[]});function r(e){return e.map(function(e){return` `+e})}let o=[],s=0,l=0,u=[],d=1,f=1;for(let e=0;e<n.length;e++){let t=n[e],i=t.lines||k(t.value);if(t.lines=i,t.added||t.removed){if(!s){let t=n[e-1];s=d,l=f,t&&(u=c>0?r(t.lines.slice(-c)):[],s-=u.length,l-=u.length)}for(let e of i)u.push((t.added?`+`:`-`)+e);t.added?f+=i.length:d+=i.length}else{if(s){if(i.length<=c*2&&e<n.length-2)for(let e of r(i))u.push(e);else{let e=Math.min(i.length,c);for(let t of r(i.slice(0,e)))u.push(t);let t={oldStart:s,oldLines:d-s+e,newStart:l,newLines:f-l+e,lines:u};o.push(t),s=0,l=0,u=[]}}d+=i.length,f+=i.length}}for(let e of o)for(let t=0;t<e.lines.length;t++)e.lines[t].endsWith(`
`)?e.lines[t]=e.lines[t].slice(0,-1):(e.lines.splice(t+1,0,`\\ No newline at end of file`),t++);return{oldFileName:e,newFileName:t,oldHeader:i,newHeader:a,hunks:o}}}function O(e,t){if(t||=ce,Array.isArray(e)){if(e.length>1&&!t.includeFileHeaders&&!e.every(e=>e.isGit))throw Error(`Cannot omit file headers on a multi-file patch. (The result would be unparseable; how would a tool trying to apply the patch know which changes are to which file?)`);return e.map(e=>O(e,t)).join(`
`)}let n=[];if(e.isGit){if(t=ce,!e.oldFileName)throw Error(`oldFileName must be specified for Git patches`);if(!e.newFileName)throw Error(`newFileName must be specified for Git patches`);let r=e.oldFileName,i=e.newFileName;e.isCreate&&r===`/dev/null`?r=i.replace(/^b\//,`a/`):e.isDelete&&i===`/dev/null`&&(i=r.replace(/^a\//,`b/`)),n.push(`diff --git `+D(r)+` `+D(i)),e.isDelete&&n.push(`deleted file mode `+(e.oldMode??`100644`)),e.isCreate&&n.push(`new file mode `+(e.newMode??`100644`)),e.oldMode&&e.newMode&&!e.isDelete&&!e.isCreate&&(n.push(`old mode `+e.oldMode),n.push(`new mode `+e.newMode)),e.isRename&&(n.push(`rename from `+D((e.oldFileName??``).replace(/^a\//,``))),n.push(`rename to `+D((e.newFileName??``).replace(/^b\//,``)))),e.isCopy&&(n.push(`copy from `+D((e.oldFileName??``).replace(/^a\//,``))),n.push(`copy to `+D((e.newFileName??``).replace(/^b\//,``))))}else t.includeIndex&&e.oldFileName==e.newFileName&&e.oldFileName!==void 0&&n.push(`Index: `+e.oldFileName),t.includeUnderline&&n.push(`===================================================================`);let r=e.hunks.length>0;t.includeFileHeaders&&e.oldFileName!==void 0&&e.newFileName!==void 0&&(!e.isGit||r)&&(n.push(`--- `+D(e.oldFileName)+(e.oldHeader?`	`+e.oldHeader:``)),n.push(`+++ `+D(e.newFileName)+(e.newHeader?`	`+e.newHeader:``)));for(let t=0;t<e.hunks.length;t++){let r=e.hunks[t],i=r.oldLines===0?r.oldStart-1:r.oldStart,a=r.newLines===0?r.newStart-1:r.newStart;n.push(`@@ -`+i+`,`+r.oldLines+` +`+a+`,`+r.newLines+` @@`);for(let e of r.lines)n.push(e)}return n.join(`
`)+`
`}function ue(e,t,n,r,i,a,o){if(typeof o==`function`&&(o={callback:o}),o?.callback){let{callback:s}=o;le(e,t,n,r,i,a,Object.assign(Object.assign({},o),{callback:e=>{s(e?O(e,o.headerOptions):void 0)}}))}else{let s=le(e,t,n,r,i,a,o);return s?O(s,o?.headerOptions):void 0}}function k(e){let t=e.endsWith(`
`),n=e.split(`
`).map(e=>e+`
`);return t?n.pop():n.push(n.pop().slice(0,-1)),n}var de=/^"(?:[^"\\]|\\.)*"/,fe=/^"(?:[^"\\]|\\.)*"$/,pe=/[\n\r\u2028\u2029]/;function me(e,t,n,{prefixed:r}){return r?n-t>2&&`abciow`.includes(e[t])&&e[t+1]===`/`:n>t}function he(e,t){return fe.test(e)||!e.includes(`"`)&&me(e,0,e.length,t)}function ge(e,t,n){if(e.startsWith(`"`)){let r=de.exec(e)?.[0];if(r===void 0||!e.startsWith(t,r.length))return null;let i=e.slice(r.length+t.length);return he(i,n)?[r,i]:null}let r=e.indexOf(`"`);if(r!==-1){let i=r-t.length;if(i<0||!e.startsWith(t,i))return null;let a=e.slice(r);return me(e,0,i,n)&&fe.test(a)?[e.slice(0,i),a]:null}for(let r=e.lastIndexOf(t);r!==-1;r=r>0?e.lastIndexOf(t,r-1):-1)if(me(e,r+t.length,e.length,n)&&me(e,0,r,n))return[e.slice(0,r),e.slice(r+t.length)];return null}function _e(e){return e.startsWith(`diff --git `)?ge(e.slice(11),` `,{prefixed:!0}):null}function ve(e){return e.startsWith(`Binary files `)&&e.endsWith(` differ`)&&e.length>=20?e.slice(13,e.length-7):null}function ye(e,t){let n=ve(e);return n===null?null:ge(n,` and `,{prefixed:t})}function be(e){let t=Array(e.length).fill(0),n=0,r=0;for(let i=1;i<e.length;i++){for(i<r&&(t[i]=Math.min(r-i,t[i-n]));i+t[i]<e.length&&e[t[i]]===e[i+t[i]];)t[i]++;i+t[i]>r&&(n=i,r=i+t[i])}return t}function xe(e){let t=ve(e);if(t===null||t.length===0||pe.test(t))return null;let n=` and `,r=be(t.split(``).reverse().join(``)),i=null,a=-1;for(let e=t.indexOf(n);e!==-1;e=t.indexOf(n,e+1)){let n=t.length-e-5,o=e===0?0:r[t.length-e],s=Math.min(o,e,n);s>=a&&(i=[t.slice(0,e),t.slice(e+5)],a=s)}return i}var Se=/\s\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(?:\.\d+)? [+-]\d{4}/g,Ce=/\s/;function we(e){let t=-1;for(let n=e.length-1;n>=0;n--)if(pe.test(e[n])){t=n;break}Se.lastIndex=Math.max(0,t);let n=Se.exec(e);if(n===null)return e;let r=n.index;for(;r>0&&Ce.test(e[r-1]);)r--;return e.slice(0,r)}var A;(function(e){e.INSERT=`insert`,e.DELETE=`delete`,e.CONTEXT=`context`})(A||={});var Te={LINE_BY_LINE:`line-by-line`,SIDE_BY_SIDE:`side-by-side`},Ee={LINES:`lines`,WORDS:`words`,NONE:`none`},De={WORD:`word`,CHAR:`char`},Oe;(function(e){e.AUTO=`auto`,e.DARK=`dark`,e.LIGHT=`light`})(Oe||={});function ke(e,t){let n=e.split(`.`);return n.length>1?n[n.length-1]:t}function Ae(e,t){return t.reduce((t,n)=>t||e.startsWith(n),!1)}var je=e=>e.startsWith(`diff --git`)||e.startsWith(`diff --combined`)||e.startsWith(`diff --cc`),Me=/^From (?:[0-9a-f]{40}|[0-9a-f]{64}) Mon Sep 17 00:00:00 2001$/,Ne=13;function Pe(e){let t=/\r\n|\r|\n/.exec(e)?.[0];if(t===`\r`){let t=e.split(/\r\n?|\n/);return{rawLines:t,diffLines:t}}let n=e.split(`
`);if(!e.includes(`\r`))return{rawLines:n,diffLines:n};let r=+(t===`\r
`),i=n.length-1,a=n.map((e,t)=>t<i?Fe(e):e.length),o=(e,t)=>Math.max(a[t],e.length-r);if(n.some((e,t)=>Ie(e,a[t]))){let e={rawLines:[],diffLines:[]};return n.forEach((t,n)=>Re(t,a[n],o(t,n),e)),e}let s=n.map((e,t)=>Le(e,a[t]));return{rawLines:n.map((e,t)=>{let n=o(e,t);return n===a[t]?s[t]:Le(e,n)}),diffLines:s}}function Fe(e){let t=e.length;for(;t>0&&e.charCodeAt(t-1)===Ne;)t--;return t}function Ie(e,t){let n=e.indexOf(`\r`);return n!==-1&&n<t}function Le(e,t){return t===e.length?e:e.slice(0,t)}function Re(e,t,n,r){let i=0;for(let n=e.indexOf(`\r`);n!==-1&&n<t;n=e.indexOf(`\r`,n+1)){let t=e.slice(i,n);r.rawLines.push(t),r.diffLines.push(t),i=n+1}r.rawLines.push(e.slice(i,n)),r.diffLines.push(e.slice(i,t))}var ze={a:`\x07`,b:`\b`,t:`	`,n:`
`,v:`\v`,f:`\f`,r:`\r`,'"':`"`,"\\":`\\`};function Be(e){return e.length>=2&&e.startsWith(`"`)&&e.endsWith(`"`)}function j(e){return Be(e)?e.slice(1,-1).replace(/(?:\\[0-3][0-7]{2})+|\\([abtnvfr"\\])/g,(e,t)=>{if(t!==void 0)return ze[t];let n=e.replace(/\\([0-3][0-7]{2})/g,(e,t)=>`%${parseInt(t,8).toString(16).padStart(2,`0`)}`);try{return decodeURIComponent(n)}catch{return e}}):e}var Ve=[`a/`,`b/`,`i/`,`w/`,`c/`,`o/`];function M(e,t){let n=t===void 0?Ve:[...Ve,t],r=j(e),i=n.find(e=>r.startsWith(e));return i?r.slice(i.length):r}function He(e,t,n){let r=e.slice(4);if(r.endsWith(`	`))r=r.slice(0,-1);else if(!t&&!Be(r)){let e=r.indexOf(`	`);e!==-1&&(r=r.slice(0,e)),r=we(r)}return M(r,n)}function Ue(e,t={}){let n=[],r=null,i=null,a=null,o=null,s=null,c=null,l=null,u=null,d=null,f=`--- `,p=`+++ `,m=/^old mode (\d{6})/,h=/^new mode (\d{6})/,g=/^deleted file mode (\d{6})/,_=/^new file mode (\d{6})/,v=/^copy from (.+)/,y=/^copy to (.+)/,b=/^rename from (.+)/,x=/^rename to (.+)/,S=/^similarity index (\d+)%/,C=/^dissimilarity index (\d+)%/,w=/^index ([\da-z]+)\.\.([\da-z]+)\s*(\d{6})?/,ee=/^GIT binary patch/,te=/^diff --(?:cc|combined) (.+)/,ne=/^index ([\da-z]+),([\da-z]+)\.\.([\da-z]+)/,re=/^mode (\d{6}),(\d{6})\.\.(\d{6})/,ie=/^new file mode (\d{6})/,ae=/^deleted file mode (\d{6}),(\d{6})/,{rawLines:oe,diffLines:T}=Pe(e),E=Me.test(T[0]),se=!1;function D(){i!==null&&r!==null&&(r.blocks.push(i),i=null)}function ce(){r!==null&&(!r.oldName&&u!==null&&(r.oldName=u),!r.newName&&d!==null&&(r.newName=d),r.newName&&(n.push(r),r=null)),u=null,d=null}function le(){D(),ce(),r={blocks:[],deletedLines:0,addedLines:0}}function O(e){D();let t;r!==null&&(c=null,l=null,(t=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@.*/.exec(e))?(r.isCombined=!1,a=parseInt(t[1],10),s=parseInt(t[3],10),E&&(c=t[2]===void 0?1:parseInt(t[2],10),l=t[4]===void 0?1:parseInt(t[4],10))):(t=/^@@@ -(\d+)(?:,\d+)? -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@@.*/.exec(e))?(r.isCombined=!0,a=parseInt(t[1],10),o=parseInt(t[2],10),s=parseInt(t[3],10)):(e.startsWith(`@@`)&&console.error(`Failed to parse lines, starting in 0!`),a=0,s=0,r.isCombined=!1)),i={lines:[],oldStartLine:a,oldStartLine2:o,newStartLine:s,header:e}}function ue(e){if(r===null||i===null||a===null||s===null)return;let t={content:e},n=r.isCombined?[`+ `,` +`,`++`]:[`+`],o=r.isCombined?[`- `,` -`,`--`]:[`-`],u=Ae(e,n),d=!u&&Ae(e,o);c!==null&&l!==null&&(u||c--,d||l--),u?(r.addedLines++,t.type=A.INSERT,t.oldNumber=void 0,t.newNumber=s++):d?(r.deletedLines++,t.type=A.DELETE,t.oldNumber=a++,t.newNumber=void 0):(t.type=A.CONTEXT,t.oldNumber=a++,t.newNumber=s++),i.lines.push(t)}let k={from:-1,until:-1,found:!1};function de(e){if(e>=k.from&&e<k.until)return k.found;let t=e+1,n=!1;for(;t<T.length-3&&!je(T[t]);){if(T[t].startsWith(f)&&T[t+1].startsWith(p)&&T[t+2].startsWith(`@@`)){n=!0;break}t++}return k={from:e,until:t,found:n},n}return T.forEach((e,a)=>{if(E&&Me.test(e)){D(),ce(),se=!1;return}if(se)return;if(E&&e===`-- `&&r?.isGitDiff&&(!i||c===0&&l===0)){se=!0;return}if(e.startsWith(`\\ `)){let t=i?.lines,n=t?.[t.length-1];n&&n.content===oe[a-1]&&(n.noNewline=e);return}if(!e||e.startsWith(`*`))return;let o,s=T[a-1],k=T[a+1],fe=T[a+2];if(je(e)){if(le(),(o=_e(e))?(u=M(o[0],t.srcPrefix),d=M(o[1],t.dstPrefix)):(o=te.exec(e))&&(u=d=j(o[1])),r===null)throw Error(`Where is my file !!!`);r.isGitDiff=!0}else if(e.startsWith(`Binary files`)&&!r?.isGitDiff){if(le(),((o=ye(e,!0))||(o=xe(e)))&&(u=M(o[0],t.srcPrefix),d=M(o[1],t.dstPrefix)),r===null)throw Error(`Where is my file !!!`);r.isBinary=!0,O(`Binary file`)}else if((!r||!r.isGitDiff&&r&&e.startsWith(f)&&k.startsWith(p)&&fe.startsWith(`@@`))&&le(),!r?.isTooBig){if(r&&(typeof t.diffMaxChanges==`number`&&r.addedLines+r.deletedLines>t.diffMaxChanges||typeof t.diffMaxLineLength==`number`&&e.length>t.diffMaxLineLength))r.isTooBig=!0,r.addedLines=0,r.deletedLines=0,r.blocks=[],i=null,O(typeof t.diffTooBigMessage==`function`?t.diffTooBigMessage(n.length,r):`Diff too big to be displayed`);else{if(e.startsWith(f)&&k.startsWith(p)||e.startsWith(p)&&s.startsWith(f)){if(r&&!r.oldName&&e.startsWith(`--- `)&&(o=He(e,r.isGitDiff,t.srcPrefix))){r.oldName=o,r.language=ke(r.oldName,r.language);return}if(r&&!r.newName&&e.startsWith(`+++ `)&&(o=He(e,r.isGitDiff,t.dstPrefix))){r.newName=o,r.language=ke(r.newName,r.language);return}}if(r&&(e.startsWith(`@@`)||r.isGitDiff&&r.oldName&&r.newName&&!i))O(e);else if(i&&(e.startsWith(`+`)||e.startsWith(`-`)||e.startsWith(` `)))ue(oe[a]);else{if(r===null)throw Error(`Where is my file !!!`);(o=m.exec(e))?r.oldMode=o[1]:(o=h.exec(e))?r.newMode=o[1]:(o=g.exec(e))?(r.deletedFileMode=o[1],r.isDeleted=!0):(o=_.exec(e))?(r.newFileMode=o[1],r.isNew=!0):(o=v.exec(e))?(de(a)||(r.oldName=j(o[1])),r.isCopy=!0):(o=y.exec(e))?(de(a)||(r.newName=j(o[1])),r.isCopy=!0):(o=b.exec(e))?(de(a)||(r.oldName=j(o[1])),r.isRename=!0):(o=x.exec(e))?(de(a)||(r.newName=j(o[1])),r.isRename=!0):(o=ye(e,!1))?(r.isBinary=!0,r.oldName=M(o[0],t.srcPrefix),r.newName=M(o[1],t.dstPrefix),O(`Binary file`)):e===`Binary files differ`?(r.isBinary=!0,O(`Binary file`)):ee.test(e)?(r.isBinary=!0,O(e)):(o=S.exec(e))?r.unchangedPercentage=parseInt(o[1],10):(o=C.exec(e))?r.changedPercentage=parseInt(o[1],10):(o=w.exec(e))?(r.checksumBefore=o[1],r.checksumAfter=o[2],o[3]&&(r.mode=o[3])):(o=ne.exec(e))?(r.checksumBefore=[o[1],o[2]],r.checksumAfter=o[3]):(o=re.exec(e))?(r.oldMode=[o[1],o[2]],r.newMode=o[3]):(o=ie.exec(e))?(r.newFileMode=o[1],r.isNew=!0):(o=ae.exec(e))&&(r.deletedFileMode=o[1],r.isDeleted=!0)}}}}),D(),ce(),n}function We(e){return e&&e.replace(/\\/g,`/`)}function Ge(e){let t,n,r,i=0;for(t=0,r=e.length;t<r;t++)n=e.charCodeAt(t),i=(i<<5)-i+n,i|=0;return i}function Ke(e){let t=e.length,n=-1/0;for(let r=0;r<t;r++)n=Math.max(n,e[r]);return n}function qe(e,t){if(e.length===0)return t.length;if(t.length===0)return e.length;let n=[],r=0;for(;r<=t.length;r++)n[r]=[r];let i=0;for(;i<=e.length;i++)n[0][i]=i;for(r=1;r<=t.length;r++)for(i=1;i<=e.length;i++)t.charAt(r-1)===e.charAt(i-1)?n[r][i]=n[r-1][i-1]:n[r][i]=Math.min(n[r-1][i-1]+1,Math.min(n[r][i-1]+1,n[r-1][i]+1));return n[t.length][e.length]}function Je(e){return(t,n)=>{let r=e(t).trim(),i=e(n).trim();return qe(r,i)/(r.length+i.length)}}function Ye(e){function t(t,n,r=new Map){let i=1/0,a;for(let o=0;o<t.length;++o)for(let s=0;s<n.length;++s){let c=JSON.stringify([t[o],n[s]]),l;r.has(c)&&(l=r.get(c))||(l=e(t[o],n[s]),r.set(c,l)),l<i&&(i=l,a={indexA:o,indexB:s,score:i})}return a}function n(e,r,i=0,a=new Map){let o=t(e,r,a);if(!o||e.length+r.length<3)return[[e,r]];let s=e.slice(0,o.indexA),c=r.slice(0,o.indexB),l=[e[o.indexA]],u=[r[o.indexB]],d=o.indexA+1,f=o.indexB+1,p=e.slice(d),m=r.slice(f),h=n(s,c,i+1,a),g=n(l,u,i+1,a),_=n(p,m,i+1,a),v=g;return(o.indexA>0||o.indexB>0)&&(v=h.concat(v)),(e.length>d||r.length>f)&&(v=v.concat(_)),v}return n}var N={INSERTS:`d2h-ins`,DELETES:`d2h-del`,CONTEXT:`d2h-cntx`,INFO:`d2h-info`,INSERT_CHANGES:`d2h-ins d2h-change`,DELETE_CHANGES:`d2h-del d2h-change`},Xe={matching:Ee.NONE,matchWordsThreshold:.25,maxLineLengthHighlight:1e4,maxEditLengthHighlight:1e3,highlightBudget:void 0,diffStyle:De.WORD,colorScheme:Oe.LIGHT,wrapLines:!1,showInvisibles:!1},P=`/`,Ze=Je(e=>e.value),Qe=Ye(Ze);function $e(e){return e===`/dev/null`||e===`dev/null`}function et(e){return e.replace(/(<ins[^>]*>([\s\S]*?)<\/ins>)/g,``)}function tt(e){return e.replace(/(<del[^>]*>([\s\S]*?)<\/del>)/g,``)}function nt(e){switch(e){case A.CONTEXT:return N.CONTEXT;case A.INSERT:return N.INSERTS;case A.DELETE:return N.DELETES}}function rt(e){switch(e){case Oe.DARK:return`d2h-dark-color-scheme`;case Oe.AUTO:return`d2h-auto-color-scheme`;case Oe.LIGHT:default:return`d2h-light-color-scheme`}}function it(e){return e?2:1}var at={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#x27;`,"/":`&#x2F;`},ot=/[&<>"'/]/,st=/[&<>"'/]/g;function F(e){return ot.test(e)?e.replace(st,e=>at[e]):e}var ct=/[\u0000-\u0008\u000a-\u001f\u007f]/g,lt=9216,ut=`␡`;function dt(e){return e.replace(ct,e=>{let t=e.charCodeAt(0);return`<span class="d2h-invisible">${t===127?ut:String.fromCharCode(lt+t)}</span>`})}function ft(e,t){return t?dt(e):e.includes(`\r`)?e.replace(/\r/g,``).replace(/<(ins|del)[^>]*><\/\1>/g,``):e}function pt(e){return Object.assign(Object.assign({},I(e,!1)),{type:N.CONTEXT})}function I(e,t,n=!0){let r=it(t);return{prefix:e.substring(0,r),content:n?F(e.substring(r)):e.substring(r)}}function mt(e){let t=We(e.oldName),n=We(e.newName);if(t!==n&&!$e(t)&&!$e(n)){let e=[],r=[],i=t.split(P),a=n.split(P),o=i.length,s=a.length,c=0,l=o-1,u=s-1;for(;c<l&&c<u&&i[c]===a[c];)e.push(a[c]),c+=1;for(;l>c&&u>c&&i[l]===a[u];)r.unshift(a[u]),--l,--u;let d=e.join(P),f=r.join(P),p=i.slice(c,l+1).join(P),m=a.slice(c,u+1).join(P);return d.length&&f.length?d+`/{`+p+` → `+m+`}/`+f:d.length?d+`/{`+p+` → `+m+`}`:f.length?`{`+p+` → `+m+`}/`+f:t+` → `+n}return $e(n)?t:n}function ht(e){return`d2h-${Ge(mt(e)).toString().slice(-6)}`}function gt(e){let t=`file-changed`;return e.isRename||e.isCopy?t=`file-renamed`:e.isNew?t=`file-added`:e.isDeleted?t=`file-deleted`:e.newName!==e.oldName&&(t=`file-renamed`),t}var _t=1e7,vt=100;function yt(e,t={}){if(t.highlightBudget!==void 0)return{remaining:t.highlightBudget};let n=0;return e.forEach(e=>e.blocks.forEach(e=>e.lines.forEach(e=>n+=e.content.length+1))),{remaining:Math.max(_t,vt*n)}}function bt(e,t){return{oldLine:{prefix:e.prefix,content:F(e.content)},newLine:{prefix:t.prefix,content:F(t.content)}}}function xt(e,t,n,r,i){let a={maxEditLength:r},o=n===`char`?d(e,t,a):re(e,t,a);if(o===void 0){i.remaining-=(e.length+t.length)*r;return}let s=0,c=0;return o.forEach(e=>{let t=e.count??0;s+=e.added||e.removed?t:2*t,(e.added||e.removed)&&(c+=t)}),i.remaining-=s*c,o}var St=2500,Ct=e=>e.reduce((e,t)=>e+t.value.length,0);function wt(e,t,n){let r=e.filter(e=>e.removed),i=e.filter(e=>e.added),a=2*Ct(i)*Ct(r);if(Number.isFinite(n.remaining)&&i.length*r.length>St||a>n.remaining)return[];n.remaining-=a;let o=[];return Qe(i,r).forEach(e=>{e[0].length===1&&e[1].length===1&&Ze(e[0][0],e[1][0])<t&&(o.push(e[0][0]),o.push(e[1][0]))}),o}function Tt(e,t,n,r=0){return n?.isTooBig&&typeof t.diffTooBigMessage==`function`?t.diffTooBigMessage(r,n):F(e)}function Et(e,t,n,r={},i={remaining:1/0}){let{matching:a,maxLineLengthHighlight:o,maxEditLengthHighlight:s,matchWordsThreshold:c,diffStyle:l}=Object.assign(Object.assign({},Xe),r),u=I(e,n,!1),d=I(t,n,!1);if(u.content.length>o||d.content.length>o||i.remaining<=0)return bt(u,d);let f=xt(u.content,d.content,l,s,i);if(f===void 0)return bt(u,d);let p=[];l===`word`&&a===`words`&&p.push(...wt(f,c,i));let m=f.reduce((e,t)=>{let n=t.added?`ins`:t.removed?`del`:null,r=p.indexOf(t)>-1?` class="d2h-change"`:``,i=F(t.value);return n===null?`${e}${i}`:`${e}<${n}${r}>${i}</${n}>`},``);return{oldLine:{prefix:u.prefix,content:et(m)},newLine:{prefix:d.prefix,content:tt(m)}}}var Dt=`file-summary`,Ot=`icon`,kt={colorScheme:Xe.colorScheme},At=class{constructor(e,t={}){this.hoganUtils=e,this.config=Object.assign(Object.assign({},kt),t)}render(e){let t=e.map(e=>this.hoganUtils.render(Dt,`line`,{fileHtmlId:ht(e),oldName:e.oldName,newName:e.newName,fileName:mt(e),deletedLines:`-`+e.deletedLines,addedLines:`+`+e.addedLines},{fileIcon:this.hoganUtils.template(Ot,gt(e))})).join(`
`);return this.hoganUtils.render(Dt,`wrapper`,{colorScheme:rt(this.config.colorScheme),filesNumber:e.length,files:t})}},jt=Object.assign(Object.assign({},Xe),{renderNothingWhenEmpty:!1,matchingMaxComparisons:2500,maxLineSizeInBlockForComparison:200}),L=`generic`,Mt=`line-by-line`,Nt=`icon`,Pt=`tag`,Ft=class{constructor(e,t={}){this.highlightBudget={remaining:1/0},this.hoganUtils=e,this.config=Object.assign(Object.assign({},jt),t)}render(e){this.highlightBudget=yt(e,this.config);let t=e.map((e,t)=>{let n;return n=e.blocks.length?this.generateFileHtml(e,t):this.generateEmptyDiff(),this.makeFileDiffHtml(e,n)}).join(`
`);return this.highlightBudget={remaining:1/0},this.hoganUtils.render(L,`wrapper`,{colorScheme:rt(this.config.colorScheme),content:t})}makeFileDiffHtml(e,t){if(this.config.renderNothingWhenEmpty&&Array.isArray(e.blocks)&&e.blocks.length===0)return``;let n=this.hoganUtils.template(Mt,`file-diff`),r=this.hoganUtils.template(L,`file-path`),i=this.hoganUtils.template(Nt,`file`),a=this.hoganUtils.template(Pt,gt(e));return n.render(Object.assign(Object.assign({file:e,fileHtmlId:ht(e),diffs:t},this.config.wrapLines===!0?{wrapLines:!0}:{}),{filePath:r.render({fileDiffName:mt(e)},{fileIcon:i,fileTag:a})}))}generateEmptyDiff(){return this.hoganUtils.render(L,`empty-diff`,{contentClass:`d2h-code-line`,CSSLineClass:N})}generateFileHtml(e,t=0){let n=Ye(Je(t=>I(t.content,e.isCombined).content));return e.blocks.map(r=>{let i=this.hoganUtils.render(L,`block-header`,{CSSLineClass:N,blockHeader:Tt(r.header,this.config,e,t),lineClass:`d2h-code-linenumber`,contentClass:`d2h-code-line`});return this.applyLineGroupping(r).forEach(([t,r,a])=>{if(r.length&&a.length&&!t.length)this.applyRematchMatching(r,a,n).map(([t,n])=>{let{left:r,right:a}=this.processChangedLines(e,e.isCombined,t,n);i+=r,i+=a});else if(t.length)t.forEach(t=>{let{prefix:n,content:r}=I(t.content,e.isCombined);i+=this.generateSingleLineHtml(e,{type:N.CONTEXT,prefix:n,content:r,oldNumber:t.oldNumber,newNumber:t.newNumber}),i+=this.generateNoNewlineHtml(e,t.noNewline)});else if(r.length||a.length){let{left:t,right:n}=this.processChangedLines(e,e.isCombined,r,a);i+=t,i+=n}else console.error(`Unknown state reached while processing groups of lines`,t,r,a)}),i}).join(`
`)}applyLineGroupping(e){let t=[],n=[],r=[];for(let i=0;i<e.lines.length;i++){let a=e.lines[i];(a.type!==A.INSERT&&r.length||a.type===A.CONTEXT&&n.length>0)&&(t.push([[],n,r]),n=[],r=[]),a.type===A.CONTEXT?t.push([[a],[],[]]):a.type===A.INSERT&&n.length===0?t.push([[],[],[a]]):a.type===A.INSERT&&n.length>0?r.push(a):a.type===A.DELETE&&n.push(a)}return(n.length||r.length)&&t.push([[],n,r]),t}applyRematchMatching(e,t,n){let r=e.length*t.length,i=Ke(e.concat(t).map(e=>e.content.length));return r<this.config.matchingMaxComparisons&&i<this.config.maxLineSizeInBlockForComparison&&(this.config.matching===`lines`||this.config.matching===`words`)?n(e,t):[[e,t]]}processChangedLines(e,t,n,r){let i={right:``,left:``},a=Math.max(n.length,r.length);for(let o=0;o<a;o++){let a=n[o],s=r[o],c=a!==void 0&&s!==void 0?Et(a.content,s.content,t,this.config,this.highlightBudget):void 0,l=a!==void 0&&a.oldNumber!==void 0?Object.assign(Object.assign({},c===void 0?Object.assign(Object.assign({},I(a.content,t)),{type:nt(a.type)}):{prefix:c.oldLine.prefix,content:c.oldLine.content,type:N.DELETE_CHANGES}),{oldNumber:a.oldNumber,newNumber:a.newNumber}):void 0,u=s!==void 0&&s.newNumber!==void 0?Object.assign(Object.assign({},c===void 0?Object.assign(Object.assign({},I(s.content,t)),{type:nt(s.type)}):{prefix:c.newLine.prefix,content:c.newLine.content,type:N.INSERT_CHANGES}),{oldNumber:s.oldNumber,newNumber:s.newNumber}):void 0,{left:d,right:f}=this.generateLineHtml(e,l,u);i.left+=d+this.generateNoNewlineHtml(e,a?.noNewline),i.right+=f+this.generateNoNewlineHtml(e,s?.noNewline)}return i}generateNoNewlineHtml(e,t){return t===void 0?``:this.generateSingleLineHtml(e,pt(t))}generateLineHtml(e,t,n){return{left:this.generateSingleLineHtml(e,t),right:this.generateSingleLineHtml(e,n)}}generateSingleLineHtml(e,t){if(t===void 0)return``;let n=this.hoganUtils.render(Mt,`numbers`,{oldNumber:t.oldNumber||``,newNumber:t.newNumber||``});return this.hoganUtils.render(L,`line`,{type:t.type,lineClass:`d2h-code-linenumber`,contentClass:`d2h-code-line`,prefix:t.prefix===` `?`&nbsp;`:F(t.prefix),content:ft(t.content,this.config.showInvisibles),lineNumber:n,line:t,file:e})}},It=Object.assign(Object.assign({},Xe),{renderNothingWhenEmpty:!1,matchingMaxComparisons:2500,maxLineSizeInBlockForComparison:200}),Lt=`generic`,Rt=`side-by-side`,zt=`icon`,Bt=`tag`,Vt=class{constructor(e,t={}){this.highlightBudget={remaining:1/0},this.hoganUtils=e,this.config=Object.assign(Object.assign({},It),t)}render(e){this.highlightBudget=yt(e,this.config);let t=e.map((e,t)=>{let n;return n=e.blocks.length?this.generateFileHtml(e,t):this.generateEmptyDiff(),this.makeFileDiffHtml(e,n)}).join(`
`);return this.highlightBudget={remaining:1/0},this.hoganUtils.render(Lt,`wrapper`,{colorScheme:rt(this.config.colorScheme),content:t})}makeFileDiffHtml(e,t){if(this.config.renderNothingWhenEmpty&&Array.isArray(e.blocks)&&e.blocks.length===0)return``;let n=this.hoganUtils.template(Rt,this.config.wrapLines===!0?`wrapped-file-diff`:`file-diff`),r=this.hoganUtils.template(Lt,`file-path`),i=this.hoganUtils.template(zt,`file`),a=this.hoganUtils.template(Bt,gt(e));return n.render({file:e,fileHtmlId:ht(e),diffs:t,filePath:r.render({fileDiffName:mt(e)},{fileIcon:i,fileTag:a})})}generateEmptyDiff(){return this.config.wrapLines===!0?{left:this.generateWrappedInfoHtml(`File without changes`),right:``}:{right:``,left:this.hoganUtils.render(Lt,`empty-diff`,{contentClass:`d2h-code-side-line`,CSSLineClass:N})}}generateFileHtml(e,t=0){let n=Ye(Je(t=>I(t.content,e.isCombined).content));return e.blocks.map(r=>{let i={left:this.makeHeaderHtml(r.header,e,t),right:this.config.wrapLines===!0?``:this.makeHeaderHtml(``)};return this.applyLineGroupping(r).forEach(([t,r,a])=>{if(r.length&&a.length&&!t.length)this.applyRematchMatching(r,a,n).map(([t,n])=>{let{left:r,right:a}=this.processChangedLines(e.isCombined,t,n);i.left+=r,i.right+=a});else if(t.length)t.forEach(t=>{let{prefix:n,content:r}=I(t.content,e.isCombined),{left:a,right:o}=this.generateLineHtml({type:N.CONTEXT,prefix:n,content:r,number:t.oldNumber},{type:N.CONTEXT,prefix:n,content:r,number:t.newNumber});i.left+=a,i.right+=o,this.appendNoNewlineHtml(i,t.noNewline,t.noNewline)});else if(r.length||a.length){let{left:t,right:n}=this.processChangedLines(e.isCombined,r,a);i.left+=t,i.right+=n}else console.error(`Unknown state reached while processing groups of lines`,t,r,a)}),i}).reduce((e,t)=>({left:e.left+t.left,right:e.right+t.right}),{left:``,right:``})}applyLineGroupping(e){let t=[],n=[],r=[];for(let i=0;i<e.lines.length;i++){let a=e.lines[i];(a.type!==A.INSERT&&r.length||a.type===A.CONTEXT&&n.length>0)&&(t.push([[],n,r]),n=[],r=[]),a.type===A.CONTEXT?t.push([[a],[],[]]):a.type===A.INSERT&&n.length===0?t.push([[],[],[a]]):a.type===A.INSERT&&n.length>0?r.push(a):a.type===A.DELETE&&n.push(a)}return(n.length||r.length)&&t.push([[],n,r]),t}applyRematchMatching(e,t,n){let r=e.length*t.length,i=Ke(e.concat(t).map(e=>e.content.length));return r<this.config.matchingMaxComparisons&&i<this.config.maxLineSizeInBlockForComparison&&(this.config.matching===`lines`||this.config.matching===`words`)?n(e,t):[[e,t]]}makeHeaderHtml(e,t,n=0){let r=Tt(e,this.config,t,n);return this.config.wrapLines===!0?this.generateWrappedInfoHtml(r):this.hoganUtils.render(Lt,`block-header`,{CSSLineClass:N,blockHeader:r,lineClass:`d2h-code-side-linenumber`,contentClass:`d2h-code-side-line`})}processChangedLines(e,t,n){let r={right:``,left:``},i=Math.max(t.length,n.length);for(let a=0;a<i;a++){let i=t[a],o=n[a],s=i!==void 0&&o!==void 0?Et(i.content,o.content,e,this.config,this.highlightBudget):void 0,c=i!==void 0&&i.oldNumber!==void 0?Object.assign(Object.assign({},s===void 0?Object.assign(Object.assign({},I(i.content,e)),{type:nt(i.type)}):{prefix:s.oldLine.prefix,content:s.oldLine.content,type:N.DELETE_CHANGES}),{number:i.oldNumber}):void 0,l=o!==void 0&&o.newNumber!==void 0?Object.assign(Object.assign({},s===void 0?Object.assign(Object.assign({},I(o.content,e)),{type:nt(o.type)}):{prefix:s.newLine.prefix,content:s.newLine.content,type:N.INSERT_CHANGES}),{number:o.newNumber}):void 0,{left:u,right:d}=this.generateLineHtml(c,l);r.left+=u,r.right+=d,this.appendNoNewlineHtml(r,i?.noNewline,o?.noNewline)}return r}appendNoNewlineHtml(e,t,n){if(t===void 0&&n===void 0)return;let{left:r,right:i}=this.generateLineHtml(t===void 0?void 0:pt(t),n===void 0?void 0:pt(n));e.left+=r,e.right+=i}generateLineHtml(e,t){return this.config.wrapLines===!0?{left:this.generateWrappedLineHtml(e,t),right:``}:{left:this.generateSingleHtml(e),right:this.generateSingleHtml(t)}}generateSingleHtml(e){return this.hoganUtils.render(Lt,`line`,this.lineTemplateData(e))}generateWrappedLineHtml(e,t){return this.hoganUtils.render(Rt,`wrapped-line`,{sides:[this.lineTemplateData(e),this.lineTemplateData(t)]})}generateWrappedInfoHtml(e){return this.hoganUtils.render(Rt,`wrapped-info`,{content:e})}lineTemplateData(e){let t=`d2h-code-side-linenumber`,n=`d2h-code-side-line`,r=e?.number??void 0;return{type:e?.type||`${N.CONTEXT} d2h-emptyplaceholder`,lineClass:e===void 0?`${t} d2h-code-side-emptyplaceholder`:t,contentClass:e===void 0?`${n} d2h-code-side-emptyplaceholder`:n,prefix:e?.prefix===` `?`&nbsp;`:e&&F(e.prefix),content:e===void 0?void 0:ft(e.content,this.config.showInvisibles),lineNumber:r===void 0?void 0:F(String(r))}}},Ht=o((e=>{(function(e){var t=/\S/,n=/\"/g,r=/\n/g,i=/\r/g,a=/\\/g,o=/\u2028/,s=/\u2029/;e.tags={"#":1,"^":2,"<":3,$:4,"/":5,"!":6,">":7,"=":8,_v:9,"{":10,"&":11,_t:12},e.scan=function(n,r){var i=n.length,a=0,o=1,s=2,d=a,f=null,p=null,m=``,h=[],g=!1,_=0,v=0,y=`{{`,b=`}}`;function x(){m.length>0&&(h.push({tag:`_t`,text:new String(m)}),m=``)}function S(){for(var n=!0,r=v;r<h.length;r++)if(n=e.tags[h[r].tag]<e.tags._v||h[r].tag==`_t`&&h[r].text.match(t)===null,!n)return!1;return n}function C(e,t){if(x(),e&&S())for(var n=v,r;n<h.length;n++)h[n].text&&((r=h[n+1])&&r.tag==`>`&&(r.indent=h[n].text.toString()),h.splice(n,1));else t||h.push({tag:`
`});g=!1,v=h.length}function w(e,t){var n=`=`+b,r=e.indexOf(n,t),i=l(e.substring(e.indexOf(`=`,t)+1,r)).split(` `);return y=i[0],b=i[i.length-1],r+n.length-1}for(r&&(r=r.split(` `),y=r[0],b=r[1]),_=0;_<i;_++)d==a?u(y,n,_)?(--_,x(),d=o):n.charAt(_)==`
`?C(g):m+=n.charAt(_):d==o?(_+=y.length-1,p=e.tags[n.charAt(_+1)],f=p?n.charAt(_+1):`_v`,f==`=`?(_=w(n,_),d=a):(p&&_++,d=s),g=_):u(b,n,_)?(h.push({tag:f,n:l(m),otag:y,ctag:b,i:f==`/`?g-y.length:_+b.length}),m=``,_+=b.length-1,d=a,f==`{`&&(b==`}}`?_++:c(h[h.length-1]))):m+=n.charAt(_);return C(g,!0),h};function c(e){e.n.substr(e.n.length-1)===`}`&&(e.n=e.n.substring(0,e.n.length-1))}function l(e){return e.trim?e.trim():e.replace(/^\s*|\s*$/g,``)}function u(e,t,n){if(t.charAt(n)!=e.charAt(0))return!1;for(var r=1,i=e.length;r<i;r++)if(t.charAt(n+r)!=e.charAt(r))return!1;return!0}var d={_t:!0,"\n":!0,$:!0,"/":!0};function f(t,n,r,i){var a=[],o=null,s=null,c=null;for(s=r[r.length-1];t.length>0;){if(c=t.shift(),s&&s.tag==`<`&&!(c.tag in d))throw Error(`Illegal content in < super tag.`);if(e.tags[c.tag]<=e.tags.$||p(c,i))r.push(c),c.nodes=f(t,c.tag,r,i);else if(c.tag==`/`){if(r.length===0)throw Error(`Closing tag without opener: /`+c.n);if(o=r.pop(),c.n!=o.n&&!m(c.n,o.n,i))throw Error(`Nesting error: `+o.n+` vs. `+c.n);return o.end=c.i,a}else c.tag==`
`&&(c.last=t.length==0||t[0].tag==`
`);a.push(c)}if(r.length>0)throw Error(`missing closing tag: `+r.pop().n);return a}function p(e,t){for(var n=0,r=t.length;n<r;n++)if(t[n].o==e.n)return e.tag=`#`,!0}function m(e,t,n){for(var r=0,i=n.length;r<i;r++)if(n[r].c==e&&n[r].o==t)return!0}function h(e){var t=[];for(var n in e)t.push(`"`+v(n)+`": function(c,p,t,i) {`+e[n]+`}`);return`{ `+t.join(`,`)+` }`}function g(e){var t=[];for(var n in e.partials)t.push(`"`+v(n)+`":{name:"`+v(e.partials[n].name)+`", `+g(e.partials[n])+`}`);return`partials: {`+t.join(`,`)+`}, subs: `+h(e.subs)}e.stringify=function(t,n,r){return`{code: function (c,p,i) { `+e.wrapMain(t.code)+` },`+g(t)+`}`};var _=0;e.generate=function(t,n,r){_=0;var i={code:``,subs:{},partials:{}};return e.walk(t,i),r.asString?this.stringify(i,n,r):this.makeTemplate(i,n,r)},e.wrapMain=function(e){return`var t=this;t.b(i=i||"");`+e+`return t.fl();`},e.template=e.Template,e.makeTemplate=function(e,t,n){var r=this.makePartials(e);return r.code=Function(`c`,`p`,`i`,this.wrapMain(e.code)),new this.template(r,t,this,n)},e.makePartials=function(e){var t,n={subs:{},partials:e.partials,name:e.name};for(t in n.partials)n.partials[t]=this.makePartials(n.partials[t]);for(t in e.subs)n.subs[t]=Function(`c`,`p`,`t`,`i`,e.subs[t]);return n};function v(e){return e.replace(a,`\\\\`).replace(n,`\\"`).replace(r,`\\n`).replace(i,`\\r`).replace(o,`\\u2028`).replace(s,`\\u2029`)}function y(e){return~e.indexOf(`.`)?`d`:`f`}function b(e,t){var n=`<`+(t.prefix||``)+e.n+_++;return t.partials[n]={name:e.n,partials:{}},t.code+=`t.b(t.rp("`+v(n)+`",c,p,"`+(e.indent||``)+`"));`,n}e.codegen={"#":function(t,n){n.code+=`if(t.s(t.`+y(t.n)+`("`+v(t.n)+`",c,p,1),c,p,0,`+t.i+`,`+t.end+`,"`+t.otag+` `+t.ctag+`")){t.rs(c,p,function(c,p,t){`,e.walk(t.nodes,n),n.code+=`});c.pop();}`},"^":function(t,n){n.code+=`if(!t.s(t.`+y(t.n)+`("`+v(t.n)+`",c,p,1),c,p,1,0,0,"")){`,e.walk(t.nodes,n),n.code+=`};`},">":b,"<":function(t,n){var r={partials:{},code:``,subs:{},inPartial:!0};e.walk(t.nodes,r);var i=n.partials[b(t,n)];i.subs=r.subs,i.partials=r.partials},$:function(t,n){var r={subs:{},code:``,partials:n.partials,prefix:t.n};e.walk(t.nodes,r),n.subs[t.n]=r.code,n.inPartial||(n.code+=`t.sub("`+v(t.n)+`",c,p,i);`)},"\n":function(e,t){t.code+=S(`"\\n"`+(e.last?``:` + i`))},_v:function(e,t){t.code+=`t.b(t.v(t.`+y(e.n)+`("`+v(e.n)+`",c,p,0)));`},_t:function(e,t){t.code+=S(`"`+v(e.text)+`"`)},"{":x,"&":x};function x(e,t){t.code+=`t.b(t.t(t.`+y(e.n)+`("`+v(e.n)+`",c,p,0)));`}function S(e){return`t.b(`+e+`);`}e.walk=function(t,n){for(var r,i=0,a=t.length;i<a;i++)r=e.codegen[t[i].tag],r&&r(t[i],n);return n},e.parse=function(e,t,n){return n||={},f(e,``,[],n.sectionTags||[])},e.cache={},e.cacheKey=function(e,t){return[e,!!t.asString,!!t.disableLambda,t.delimiters,!!t.modelGet].join(`||`)},e.compile=function(t,n){n||={};var r=e.cacheKey(t,n),i=this.cache[r];if(i){var a=i.partials;for(var o in a)delete a[o].instance;return i}return i=this.generate(this.parse(this.scan(t,n.delimiters),t,n),t,n),this.cache[r]=i}})(e===void 0?Hogan:e)})),Ut=o((e=>{(function(e){e.Template=function(e,t,n,r){e||={},this.r=e.code||this.r,this.c=n,this.options=r||{},this.text=t||``,this.partials=e.partials||{},this.subs=e.subs||{},this.buf=``},e.Template.prototype={r:function(e,t,n){return``},v:u,t:l,render:function(e,t,n){return this.ri([e],t||{},n)},ri:function(e,t,n){return this.r(e,t,n)},ep:function(e,t){var r=this.partials[e],i=t[r.name];if(r.instance&&r.base==i)return r.instance;if(typeof i==`string`){if(!this.c)throw Error(`No compiler available.`);i=this.c.compile(i,this.options)}if(!i)return null;if(this.partials[e].base=i,r.subs){for(key in t.stackText||={},r.subs)t.stackText[key]||(t.stackText[key]=this.activeSub!==void 0&&t.stackText[this.activeSub]?t.stackText[this.activeSub]:this.text);i=n(i,r.subs,r.partials,this.stackSubs,this.stackPartials,t.stackText)}return this.partials[e].instance=i,i},rp:function(e,t,n,r){var i=this.ep(e,n);return i?i.ri(t,n,r):``},rs:function(e,t,n){var r=e[e.length-1];if(!d(r))n(e,t,this);else for(var i=0;i<r.length;i++)e.push(r[i]),n(e,t,this),e.pop()},s:function(e,t,n,r,i,a,o){var s;return d(e)&&e.length===0?!1:(typeof e==`function`&&(e=this.ms(e,t,n,r,i,a,o)),s=!!e,!r&&s&&t&&t.push(typeof e==`object`?e:t[t.length-1]),s)},d:function(e,n,r,i){var a,o=e.split(`.`),s=this.f(o[0],n,r,i),c=this.options.modelGet,l=null;if(e===`.`&&d(n[n.length-2]))s=n[n.length-1];else for(var u=1;u<o.length;u++)a=t(o[u],s,c),a===void 0?s=``:(l=s,s=a);return i&&!s?!1:(!i&&typeof s==`function`&&(n.push(l),s=this.mv(s,n,r),n.pop()),s)},f:function(e,n,r,i){for(var a=!1,o=null,s=!1,c=this.options.modelGet,l=n.length-1;l>=0;l--)if(o=n[l],a=t(e,o,c),a!==void 0){s=!0;break}return s?(!i&&typeof a==`function`&&(a=this.mv(a,n,r)),a):!i&&``},ls:function(e,t,n,r,i,a){var o=this.options.delimiters;return this.options.delimiters=a,this.b(this.ct(l(e.call(t,i,n)),t,r)),this.options.delimiters=o,!1},ct:function(e,t,n){if(this.options.disableLambda)throw Error(`Lambda features disabled.`);return this.c.compile(e,this.options).render(t,n)},b:function(e){this.buf+=e},fl:function(){var e=this.buf;return this.buf=``,e},ms:function(e,t,n,r,i,a,o){var s,c=t[t.length-1],l=e.call(c);return typeof l==`function`?r?!0:(s=this.activeSub&&this.subsText&&this.subsText[this.activeSub]?this.subsText[this.activeSub]:this.text,this.ls(l,c,t,n,s.substring(i,a),o)):l},mv:function(e,t,n){var r=t[t.length-1],i=e.call(r);return typeof i==`function`?this.ct(l(i.call(r)),r,n):i},sub:function(e,t,n,r){var i=this.subs[e];i&&(this.activeSub=e,i(t,n,this,r),this.activeSub=!1)}};function t(e,t,n){var r;return t&&typeof t==`object`&&(t[e]===void 0?n&&t.get&&typeof t.get==`function`&&(r=t.get(e)):r=t[e]),r}function n(e,t,n,r,i,a){function o(){}o.prototype=e;function s(){}s.prototype=e.subs;var c,l=new o;for(c in l.subs=new s,l.subsText={},l.buf=``,r||={},l.stackSubs=r,l.subsText=a,t)r[c]||(r[c]=t[c]);for(c in r)l.subs[c]=r[c];for(c in i||={},l.stackPartials=i,n)i[c]||(i[c]=n[c]);for(c in i)l.partials[c]=i[c];return l}var r=/&/g,i=/</g,a=/>/g,o=/\'/g,s=/\"/g,c=/[&<>\"\']/;function l(e){return String(e??``)}function u(e){return e=l(e),c.test(e)?e.replace(r,`&amp;`).replace(i,`&lt;`).replace(a,`&gt;`).replace(o,`&#39;`).replace(s,`&quot;`):e}var d=Array.isArray||function(e){return Object.prototype.toString.call(e)===`[object Array]`}})(e===void 0?{}:e)})),R=c(o(((e,t)=>{var n=Ht();n.Template=Ut().Template,n.template=n.Template,t.exports=n}))()),Wt=Error(`A template value is a function, which Hogan renders as a lambda`);function Gt(e){if(typeof e==`function`)throw Wt;return e}function Kt(e,t){return typeof t==`object`&&t?t[e]:void 0}function z(e,t){for(let n=e.length-1;n>=0;n--){let r=Kt(t,e[n]);if(r!==void 0)return Gt(r)}return``}function B(e,t){let n=z(e,t[0]);for(let e=1;e<t.length;e++){let r=Kt(t[e],n);n=r===void 0?``:Gt(r)}return n}function V(e){return!(Array.isArray(e)&&e.length===0)&&!!e}function H(e,t){return V(e)?(t.push(typeof e==`object`?e:t[t.length-1]),!0):!1}function U(e){let t=e[e.length-1];return Array.isArray(t)?t:void 0}function W(e){return String(e??``)}var qt={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,"'":`&#39;`,'"':`&quot;`},Jt=/[&<>"']/,Yt=/[&<>"']/g;function G(e){let t=W(e);return Jt.test(t)?t.replace(Yt,e=>qt[e]):t}function K(e){return t=>{try{return e([t])}catch(e){if(e===Wt)return;throw e}}}var q={},J={};q[`file-summary-line`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<li class="d2h-file-list-line">`),r.b(`
`+n),r.b(`    <span class="d2h-file-name-wrapper">`),r.b(`
`+n),r.b(r.rp(`<fileIcon0`,e,t,`      `)),r.b(`      <a href="#`),r.b(r.v(r.f(`fileHtmlId`,e,t,0))),r.b(`" class="d2h-file-name">`),r.b(r.v(r.f(`fileName`,e,t,0))),r.b(`</a>`),r.b(`
`+n),r.b(`      <span class="d2h-file-stats">`),r.b(`
`+n),r.b(`          <span class="d2h-lines-added">`),r.b(r.v(r.f(`addedLines`,e,t,0))),r.b(`</span>`),r.b(`
`+n),r.b(`          <span class="d2h-lines-deleted">`),r.b(r.v(r.f(`deletedLines`,e,t,0))),r.b(`</span>`),r.b(`
`+n),r.b(`      </span>`),r.b(`
`+n),r.b(`    </span>`),r.b(`
`+n),r.b(`</li>`),r.fl()},partials:{"<fileIcon0":{name:`fileIcon`,partials:{},subs:{}}},subs:{}}),q[`file-summary-wrapper`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<div class="d2h-file-list-wrapper `),r.b(r.v(r.f(`colorScheme`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`    <div class="d2h-file-list-header">`),r.b(`
`+n),r.b(`        <span class="d2h-file-list-title">Files changed (`),r.b(r.v(r.f(`filesNumber`,e,t,0))),r.b(`)</span>`),r.b(`
`+n),r.b(`        <a class="d2h-file-switch d2h-hide">hide</a>`),r.b(`
`+n),r.b(`        <a class="d2h-file-switch d2h-show">show</a>`),r.b(`
`+n),r.b(`    </div>`),r.b(`
`+n),r.b(`    <ol class="d2h-file-list">`),r.b(`
`+n),r.b(`    `),r.b(r.t(r.f(`files`,e,t,0))),r.b(`
`+n),r.b(`    </ol>`),r.b(`
`+n),r.b(`</div>`),r.fl()},partials:{},subs:{}}),J[`file-summary-wrapper`]=K(e=>{let t=``;return t+=`<div class="d2h-file-list-wrapper `,t+=G(z(e,`colorScheme`)),t+=`">
    <div class="d2h-file-list-header">
        <span class="d2h-file-list-title">Files changed (`,t+=G(z(e,`filesNumber`)),t+=`)</span>
        <a class="d2h-file-switch d2h-hide">hide</a>
        <a class="d2h-file-switch d2h-show">show</a>
    </div>
    <ol class="d2h-file-list">
    `,t+=W(z(e,`files`)),t+=`
    </ol>
</div>`}),q[`generic-block-header`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<tr>`),r.b(`
`+n),r.b(`    <td class="`),r.b(r.v(r.f(`lineClass`,e,t,0))),r.b(` `),r.b(r.v(r.d(`CSSLineClass.INFO`,e,t,0))),r.b(`"></td>`),r.b(`
`+n),r.b(`    <td class="`),r.b(r.v(r.d(`CSSLineClass.INFO`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`        <div class="`),r.b(r.v(r.f(`contentClass`,e,t,0))),r.b(`">`),r.s(r.f(`blockHeader`,e,t,1),e,t,0,156,173,`{{ }}`)&&(r.rs(e,t,function(e,t,n){n.b(n.t(n.f(`blockHeader`,e,t,0)))}),e.pop()),r.s(r.f(`blockHeader`,e,t,1),e,t,1,0,0,``)||r.b(`&nbsp;`),r.b(`</div>`),r.b(`
`+n),r.b(`    </td>`),r.b(`
`+n),r.b(`</tr>`),r.fl()},partials:{},subs:{}}),J[`generic-block-header`]=K(e=>{let t=``;if(t+=`<tr>
    <td class="`,t+=G(z(e,`lineClass`)),t+=` `,t+=G(B(e,[`CSSLineClass`,`INFO`])),t+=`"></td>
    <td class="`,t+=G(B(e,[`CSSLineClass`,`INFO`])),t+=`">
        <div class="`,t+=G(z(e,`contentClass`)),t+=`">`,H(z(e,`blockHeader`),e)){let n=U(e);for(let r=0;r<(n?n.length:1);r++)n&&e.push(n[r]),t+=W(z(e,`blockHeader`)),n&&e.pop();e.pop()}return V(z(e,`blockHeader`))||(t+=`&nbsp;`),t+=`</div>
    </td>
</tr>`}),q[`generic-empty-diff`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<tr>`),r.b(`
`+n),r.b(`    <td class="`),r.b(r.v(r.d(`CSSLineClass.INFO`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`        <div class="`),r.b(r.v(r.f(`contentClass`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`            File without changes`),r.b(`
`+n),r.b(`        </div>`),r.b(`
`+n),r.b(`    </td>`),r.b(`
`+n),r.b(`</tr>`),r.fl()},partials:{},subs:{}}),J[`generic-empty-diff`]=K(e=>{let t=``;return t+=`<tr>
    <td class="`,t+=G(B(e,[`CSSLineClass`,`INFO`])),t+=`">
        <div class="`,t+=G(z(e,`contentClass`)),t+=`">
            File without changes
        </div>
    </td>
</tr>`}),q[`generic-file-path`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<span class="d2h-file-name-wrapper">`),r.b(`
`+n),r.b(r.rp(`<fileIcon0`,e,t,`    `)),r.b(`    <span class="d2h-file-name">`),r.b(r.v(r.f(`fileDiffName`,e,t,0))),r.b(`</span>`),r.b(`
`+n),r.b(r.rp(`<fileTag1`,e,t,`    `)),r.b(`</span>`),r.b(`
`+n),r.b(`<label class="d2h-file-collapse">`),r.b(`
`+n),r.b(`    <input class="d2h-file-collapse-input" type="checkbox" name="viewed" value="viewed">`),r.b(`
`+n),r.b(`    Viewed`),r.b(`
`+n),r.b(`</label>`),r.fl()},partials:{"<fileIcon0":{name:`fileIcon`,partials:{},subs:{}},"<fileTag1":{name:`fileTag`,partials:{},subs:{}}},subs:{}}),q[`generic-line`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<tr>`),r.b(`
`+n),r.b(`    <td class="`),r.b(r.v(r.f(`lineClass`,e,t,0))),r.b(` `),r.b(r.v(r.f(`type`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`      `),r.b(r.t(r.f(`lineNumber`,e,t,0))),r.b(`
`+n),r.b(`    </td>`),r.b(`
`+n),r.b(`    <td class="`),r.b(r.v(r.f(`type`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`        <div class="`),r.b(r.v(r.f(`contentClass`,e,t,0))),r.b(`">`),r.b(`
`+n),r.s(r.f(`prefix`,e,t,1),e,t,0,162,238,`{{ }}`)&&(r.rs(e,t,function(e,t,r){r.b(`            <span class="d2h-code-line-prefix">`),r.b(r.t(r.f(`prefix`,e,t,0))),r.b(`</span>`),r.b(`
`+n)}),e.pop()),r.s(r.f(`prefix`,e,t,1),e,t,1,0,0,``)||(r.b(`            <span class="d2h-code-line-prefix">&nbsp;</span>`),r.b(`
`+n)),r.s(r.f(`content`,e,t,1),e,t,0,371,445,`{{ }}`)&&(r.rs(e,t,function(e,t,r){r.b(`            <span class="d2h-code-line-ctn">`),r.b(r.t(r.f(`content`,e,t,0))),r.b(`</span>`),r.b(`
`+n)}),e.pop()),r.s(r.f(`content`,e,t,1),e,t,1,0,0,``)||(r.b(`            <span class="d2h-code-line-ctn"><br></span>`),r.b(`
`+n)),r.b(`        </div>`),r.b(`
`+n),r.b(`    </td>`),r.b(`
`+n),r.b(`</tr>`),r.fl()},partials:{},subs:{}}),J[`generic-line`]=K(e=>{let t=``;if(t+=`<tr>
    <td class="`,t+=G(z(e,`lineClass`)),t+=` `,t+=G(z(e,`type`)),t+=`">
      `,t+=W(z(e,`lineNumber`)),t+=`
    </td>
    <td class="`,t+=G(z(e,`type`)),t+=`">
        <div class="`,t+=G(z(e,`contentClass`)),t+=`">
`,H(z(e,`prefix`),e)){let n=U(e);for(let r=0;r<(n?n.length:1);r++)n&&e.push(n[r]),t+=`            <span class="d2h-code-line-prefix">`,t+=W(z(e,`prefix`)),t+=`</span>
`,n&&e.pop();e.pop()}if(V(z(e,`prefix`))||(t+=`            <span class="d2h-code-line-prefix">&nbsp;</span>
`),H(z(e,`content`),e)){let n=U(e);for(let r=0;r<(n?n.length:1);r++)n&&e.push(n[r]),t+=`            <span class="d2h-code-line-ctn">`,t+=W(z(e,`content`)),t+=`</span>
`,n&&e.pop();e.pop()}return V(z(e,`content`))||(t+=`            <span class="d2h-code-line-ctn"><br></span>
`),t+=`        </div>
    </td>
</tr>`}),q[`generic-wrapper`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<div class="d2h-wrapper `),r.b(r.v(r.f(`colorScheme`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`    `),r.b(r.t(r.f(`content`,e,t,0))),r.b(`
`+n),r.b(`</div>`),r.fl()},partials:{},subs:{}}),J[`generic-wrapper`]=K(e=>{let t=``;return t+=`<div class="d2h-wrapper `,t+=G(z(e,`colorScheme`)),t+=`">
    `,t+=W(z(e,`content`)),t+=`
</div>`}),q[`icon-file-added`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<svg aria-hidden="true" class="d2h-icon d2h-added" height="16" title="added" version="1.1" viewBox="0 0 14 16"`),r.b(`
`+n),r.b(`     width="14">`),r.b(`
`+n),r.b(`    <path d="M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM6 9H3V7h3V4h2v3h3v2H8v3H6V9z"></path>`),r.b(`
`+n),r.b(`</svg>`),r.fl()},partials:{},subs:{}}),J[`icon-file-added`]=K(()=>{let e=``;return e+=`<svg aria-hidden="true" class="d2h-icon d2h-added" height="16" title="added" version="1.1" viewBox="0 0 14 16"
     width="14">
    <path d="M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM6 9H3V7h3V4h2v3h3v2H8v3H6V9z"></path>
</svg>`}),q[`icon-file-changed`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<svg aria-hidden="true" class="d2h-icon d2h-changed" height="16" title="modified" version="1.1"`),r.b(`
`+n),r.b(`     viewBox="0 0 14 16" width="14">`),r.b(`
`+n),r.b(`    <path d="M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM4 8c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3z"></path>`),r.b(`
`+n),r.b(`</svg>`),r.fl()},partials:{},subs:{}}),J[`icon-file-changed`]=K(()=>{let e=``;return e+=`<svg aria-hidden="true" class="d2h-icon d2h-changed" height="16" title="modified" version="1.1"
     viewBox="0 0 14 16" width="14">
    <path d="M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM4 8c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3z"></path>
</svg>`}),q[`icon-file-deleted`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<svg aria-hidden="true" class="d2h-icon d2h-deleted" height="16" title="removed" version="1.1"`),r.b(`
`+n),r.b(`     viewBox="0 0 14 16" width="14">`),r.b(`
`+n),r.b(`    <path d="M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM11 9H3V7h8v2z"></path>`),r.b(`
`+n),r.b(`</svg>`),r.fl()},partials:{},subs:{}}),J[`icon-file-deleted`]=K(()=>{let e=``;return e+=`<svg aria-hidden="true" class="d2h-icon d2h-deleted" height="16" title="removed" version="1.1"
     viewBox="0 0 14 16" width="14">
    <path d="M13 1H1C0.45 1 0 1.45 0 2v12c0 0.55 0.45 1 1 1h12c0.55 0 1-0.45 1-1V2c0-0.55-0.45-1-1-1z m0 13H1V2h12v12zM11 9H3V7h8v2z"></path>
</svg>`}),q[`icon-file-renamed`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<svg aria-hidden="true" class="d2h-icon d2h-moved" height="16" title="renamed" version="1.1"`),r.b(`
`+n),r.b(`     viewBox="0 0 14 16" width="14">`),r.b(`
`+n),r.b(`    <path d="M6 9H3V7h3V4l5 4-5 4V9z m8-7v12c0 0.55-0.45 1-1 1H1c-0.55 0-1-0.45-1-1V2c0-0.55 0.45-1 1-1h12c0.55 0 1 0.45 1 1z m-1 0H1v12h12V2z"></path>`),r.b(`
`+n),r.b(`</svg>`),r.fl()},partials:{},subs:{}}),J[`icon-file-renamed`]=K(()=>{let e=``;return e+=`<svg aria-hidden="true" class="d2h-icon d2h-moved" height="16" title="renamed" version="1.1"
     viewBox="0 0 14 16" width="14">
    <path d="M6 9H3V7h3V4l5 4-5 4V9z m8-7v12c0 0.55-0.45 1-1 1H1c-0.55 0-1-0.45-1-1V2c0-0.55 0.45-1 1-1h12c0.55 0 1 0.45 1 1z m-1 0H1v12h12V2z"></path>
</svg>`}),q[`icon-file`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<svg aria-hidden="true" class="d2h-icon" height="16" version="1.1" viewBox="0 0 12 16" width="12">`),r.b(`
`+n),r.b(`    <path d="M6 5H2v-1h4v1zM2 8h7v-1H2v1z m0 2h7v-1H2v1z m0 2h7v-1H2v1z m10-7.5v9.5c0 0.55-0.45 1-1 1H1c-0.55 0-1-0.45-1-1V2c0-0.55 0.45-1 1-1h7.5l3.5 3.5z m-1 0.5L8 2H1v12h10V5z"></path>`),r.b(`
`+n),r.b(`</svg>`),r.fl()},partials:{},subs:{}}),J[`icon-file`]=K(()=>{let e=``;return e+=`<svg aria-hidden="true" class="d2h-icon" height="16" version="1.1" viewBox="0 0 12 16" width="12">
    <path d="M6 5H2v-1h4v1zM2 8h7v-1H2v1z m0 2h7v-1H2v1z m0 2h7v-1H2v1z m10-7.5v9.5c0 0.55-0.45 1-1 1H1c-0.55 0-1-0.45-1-1V2c0-0.55 0.45-1 1-1h7.5l3.5 3.5z m-1 0.5L8 2H1v12h10V5z"></path>
</svg>`}),q[`line-by-line-file-diff`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<div id="`),r.b(r.v(r.f(`fileHtmlId`,e,t,0))),r.b(`" class="d2h-file-wrapper" data-lang="`),r.b(r.v(r.d(`file.language`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`    <div class="d2h-file-header">`),r.b(`
`+n),r.b(`    `),r.b(r.t(r.f(`filePath`,e,t,0))),r.b(`
`+n),r.b(`    </div>`),r.b(`
`+n),r.b(`    <div class="d2h-file-diff`),r.s(r.f(`wrapLines`,e,t,1),e,t,0,188,203,`{{ }}`)&&(r.rs(e,t,function(e,t,n){n.b(` d2h-wrap-lines`)}),e.pop()),r.b(`">`),r.b(`
`+n),r.b(`        <div class="d2h-code-wrapper">`),r.b(`
`+n),r.b(`            <table class="d2h-diff-table">`),r.b(`
`+n),r.b(`                <tbody class="d2h-diff-tbody">`),r.b(`
`+n),r.b(`                `),r.b(r.t(r.f(`diffs`,e,t,0))),r.b(`
`+n),r.b(`                </tbody>`),r.b(`
`+n),r.b(`            </table>`),r.b(`
`+n),r.b(`        </div>`),r.b(`
`+n),r.b(`    </div>`),r.b(`
`+n),r.b(`</div>`),r.fl()},partials:{},subs:{}}),J[`line-by-line-file-diff`]=K(e=>{let t=``;if(t+=`<div id="`,t+=G(z(e,`fileHtmlId`)),t+=`" class="d2h-file-wrapper" data-lang="`,t+=G(B(e,[`file`,`language`])),t+=`">
    <div class="d2h-file-header">
    `,t+=W(z(e,`filePath`)),t+=`
    </div>
    <div class="d2h-file-diff`,H(z(e,`wrapLines`),e)){let n=U(e);for(let r=0;r<(n?n.length:1);r++)n&&e.push(n[r]),t+=` d2h-wrap-lines`,n&&e.pop();e.pop()}return t+=`">
        <div class="d2h-code-wrapper">
            <table class="d2h-diff-table">
                <tbody class="d2h-diff-tbody">
                `,t+=W(z(e,`diffs`)),t+=`
                </tbody>
            </table>
        </div>
    </div>
</div>`}),q[`line-by-line-numbers`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<div class="line-num1">`),r.b(r.v(r.f(`oldNumber`,e,t,0))),r.b(`</div>`),r.b(`
`+n),r.b(`<div class="line-num2">`),r.b(r.v(r.f(`newNumber`,e,t,0))),r.b(`</div>`),r.fl()},partials:{},subs:{}}),J[`line-by-line-numbers`]=K(e=>{let t=``;return t+=`<div class="line-num1">`,t+=G(z(e,`oldNumber`)),t+=`</div>
<div class="line-num2">`,t+=G(z(e,`newNumber`)),t+=`</div>`}),q[`side-by-side-file-diff`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<div id="`),r.b(r.v(r.f(`fileHtmlId`,e,t,0))),r.b(`" class="d2h-file-wrapper" data-lang="`),r.b(r.v(r.d(`file.language`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`    <div class="d2h-file-header">`),r.b(`
`+n),r.b(`      `),r.b(r.t(r.f(`filePath`,e,t,0))),r.b(`
`+n),r.b(`    </div>`),r.b(`
`+n),r.b(`    <div class="d2h-files-diff">`),r.b(`
`+n),r.b(`        <div class="d2h-file-side-diff">`),r.b(`
`+n),r.b(`            <div class="d2h-code-wrapper">`),r.b(`
`+n),r.b(`                <table class="d2h-diff-table">`),r.b(`
`+n),r.b(`                    <tbody class="d2h-diff-tbody">`),r.b(`
`+n),r.b(`                    `),r.b(r.t(r.d(`diffs.left`,e,t,0))),r.b(`
`+n),r.b(`                    </tbody>`),r.b(`
`+n),r.b(`                </table>`),r.b(`
`+n),r.b(`            </div>`),r.b(`
`+n),r.b(`        </div>`),r.b(`
`+n),r.b(`        <div class="d2h-file-side-diff">`),r.b(`
`+n),r.b(`            <div class="d2h-code-wrapper">`),r.b(`
`+n),r.b(`                <table class="d2h-diff-table">`),r.b(`
`+n),r.b(`                    <tbody class="d2h-diff-tbody">`),r.b(`
`+n),r.b(`                    `),r.b(r.t(r.d(`diffs.right`,e,t,0))),r.b(`
`+n),r.b(`                    </tbody>`),r.b(`
`+n),r.b(`                </table>`),r.b(`
`+n),r.b(`            </div>`),r.b(`
`+n),r.b(`        </div>`),r.b(`
`+n),r.b(`    </div>`),r.b(`
`+n),r.b(`</div>`),r.fl()},partials:{},subs:{}}),J[`side-by-side-file-diff`]=K(e=>{let t=``;return t+=`<div id="`,t+=G(z(e,`fileHtmlId`)),t+=`" class="d2h-file-wrapper" data-lang="`,t+=G(B(e,[`file`,`language`])),t+=`">
    <div class="d2h-file-header">
      `,t+=W(z(e,`filePath`)),t+=`
    </div>
    <div class="d2h-files-diff">
        <div class="d2h-file-side-diff">
            <div class="d2h-code-wrapper">
                <table class="d2h-diff-table">
                    <tbody class="d2h-diff-tbody">
                    `,t+=W(B(e,[`diffs`,`left`])),t+=`
                    </tbody>
                </table>
            </div>
        </div>
        <div class="d2h-file-side-diff">
            <div class="d2h-code-wrapper">
                <table class="d2h-diff-table">
                    <tbody class="d2h-diff-tbody">
                    `,t+=W(B(e,[`diffs`,`right`])),t+=`
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>`}),q[`side-by-side-wrapped-file-diff`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<div id="`),r.b(r.v(r.f(`fileHtmlId`,e,t,0))),r.b(`" class="d2h-file-wrapper" data-lang="`),r.b(r.v(r.d(`file.language`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`    <div class="d2h-file-header">`),r.b(`
`+n),r.b(`      `),r.b(r.t(r.f(`filePath`,e,t,0))),r.b(`
`+n),r.b(`    </div>`),r.b(`
`+n),r.b(`    <div class="d2h-files-diff d2h-wrap-lines">`),r.b(`
`+n),r.b(`        <div class="d2h-code-wrapper">`),r.b(`
`+n),r.b(`            <table class="d2h-diff-table">`),r.b(`
`+n),r.b(`                <colgroup><col><col><col><col></colgroup>`),r.b(`
`+n),r.b(`                <tbody class="d2h-diff-tbody">`),r.b(`
`+n),r.b(`                `),r.b(r.t(r.d(`diffs.left`,e,t,0))),r.b(`
`+n),r.b(`                </tbody>`),r.b(`
`+n),r.b(`            </table>`),r.b(`
`+n),r.b(`        </div>`),r.b(`
`+n),r.b(`    </div>`),r.b(`
`+n),r.b(`</div>`),r.fl()},partials:{},subs:{}}),J[`side-by-side-wrapped-file-diff`]=K(e=>{let t=``;return t+=`<div id="`,t+=G(z(e,`fileHtmlId`)),t+=`" class="d2h-file-wrapper" data-lang="`,t+=G(B(e,[`file`,`language`])),t+=`">
    <div class="d2h-file-header">
      `,t+=W(z(e,`filePath`)),t+=`
    </div>
    <div class="d2h-files-diff d2h-wrap-lines">
        <div class="d2h-code-wrapper">
            <table class="d2h-diff-table">
                <colgroup><col><col><col><col></colgroup>
                <tbody class="d2h-diff-tbody">
                `,t+=W(B(e,[`diffs`,`left`])),t+=`
                </tbody>
            </table>
        </div>
    </div>
</div>`}),q[`side-by-side-wrapped-info`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<tr>`),r.b(`
`+n),r.b(`    <td colspan="4" class="d2h-info">`),r.b(`
`+n),r.b(`        <div class="d2h-code-side-line">`),r.s(r.f(`content`,e,t,1),e,t,0,95,108,`{{ }}`)&&(r.rs(e,t,function(e,t,n){n.b(n.t(n.f(`content`,e,t,0)))}),e.pop()),r.s(r.f(`content`,e,t,1),e,t,1,0,0,``)||r.b(`&nbsp;`),r.b(`</div>`),r.b(`
`+n),r.b(`    </td>`),r.b(`
`+n),r.b(`</tr>`),r.fl()},partials:{},subs:{}}),J[`side-by-side-wrapped-info`]=K(e=>{let t=``;if(t+=`<tr>
    <td colspan="4" class="d2h-info">
        <div class="d2h-code-side-line">`,H(z(e,`content`),e)){let n=U(e);for(let r=0;r<(n?n.length:1);r++)n&&e.push(n[r]),t+=W(z(e,`content`)),n&&e.pop();e.pop()}return V(z(e,`content`))||(t+=`&nbsp;`),t+=`</div>
    </td>
</tr>`}),q[`side-by-side-wrapped-line`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<tr>`),r.b(`
`+n),r.s(r.f(`sides`,e,t,1),e,t,0,19,421,`{{ }}`)&&(r.rs(e,t,function(e,t,r){r.b(`    <td class="`),r.b(r.v(r.f(`lineClass`,e,t,0))),r.b(` `),r.b(r.v(r.f(`type`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`      `),r.b(r.t(r.f(`lineNumber`,e,t,0))),r.b(`
`+n),r.b(`    </td>`),r.b(`
`+n),r.b(`    <td class="`),r.b(r.v(r.f(`type`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`        <div class="`),r.b(r.v(r.f(`contentClass`,e,t,0))),r.b(`">`),r.b(`
`+n),r.b(`            <span class="d2h-code-line-prefix">`),r.s(r.f(`prefix`,e,t,1),e,t,0,216,228,`{{ }}`)&&(r.rs(e,t,function(e,t,n){n.b(n.t(n.f(`prefix`,e,t,0)))}),e.pop()),r.s(r.f(`prefix`,e,t,1),e,t,1,0,0,``)||r.b(`&nbsp;`),r.b(`</span>`),r.b(`
`+n),r.b(`            <span class="d2h-code-line-ctn">`),r.s(r.f(`content`,e,t,1),e,t,0,331,344,`{{ }}`)&&(r.rs(e,t,function(e,t,n){n.b(n.t(n.f(`content`,e,t,0)))}),e.pop()),r.s(r.f(`content`,e,t,1),e,t,1,0,0,``)||r.b(`<br>`),r.b(`</span>`),r.b(`
`+n),r.b(`        </div>`),r.b(`
`+n),r.b(`    </td>`),r.b(`
`+n)}),e.pop()),r.b(`</tr>`),r.fl()},partials:{},subs:{}}),J[`side-by-side-wrapped-line`]=K(e=>{let t=``;if(t+=`<tr>
`,H(z(e,`sides`),e)){let n=U(e);for(let r=0;r<(n?n.length:1);r++){if(n&&e.push(n[r]),t+=`    <td class="`,t+=G(z(e,`lineClass`)),t+=` `,t+=G(z(e,`type`)),t+=`">
      `,t+=W(z(e,`lineNumber`)),t+=`
    </td>
    <td class="`,t+=G(z(e,`type`)),t+=`">
        <div class="`,t+=G(z(e,`contentClass`)),t+=`">
            <span class="d2h-code-line-prefix">`,H(z(e,`prefix`),e)){let n=U(e);for(let r=0;r<(n?n.length:1);r++)n&&e.push(n[r]),t+=W(z(e,`prefix`)),n&&e.pop();e.pop()}if(V(z(e,`prefix`))||(t+=`&nbsp;`),t+=`</span>
            <span class="d2h-code-line-ctn">`,H(z(e,`content`),e)){let n=U(e);for(let r=0;r<(n?n.length:1);r++)n&&e.push(n[r]),t+=W(z(e,`content`)),n&&e.pop();e.pop()}V(z(e,`content`))||(t+=`<br>`),t+=`</span>
        </div>
    </td>
`,n&&e.pop()}e.pop()}return t+=`</tr>`}),q[`tag-file-added`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<span class="d2h-tag d2h-added d2h-added-tag">ADDED</span>`),r.fl()},partials:{},subs:{}}),J[`tag-file-added`]=K(()=>{let e=``;return e+=`<span class="d2h-tag d2h-added d2h-added-tag">ADDED</span>`}),q[`tag-file-changed`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<span class="d2h-tag d2h-changed d2h-changed-tag">CHANGED</span>`),r.fl()},partials:{},subs:{}}),J[`tag-file-changed`]=K(()=>{let e=``;return e+=`<span class="d2h-tag d2h-changed d2h-changed-tag">CHANGED</span>`}),q[`tag-file-deleted`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<span class="d2h-tag d2h-deleted d2h-deleted-tag">DELETED</span>`),r.fl()},partials:{},subs:{}}),J[`tag-file-deleted`]=K(()=>{let e=``;return e+=`<span class="d2h-tag d2h-deleted d2h-deleted-tag">DELETED</span>`}),q[`tag-file-renamed`]=new R.default.Template({code:function(e,t,n){var r=this;return r.b(n||=``),r.b(`<span class="d2h-tag d2h-moved d2h-moved-tag">RENAMED</span>`),r.fl()},partials:{},subs:{}}),J[`tag-file-renamed`]=K(()=>{let e=``;return e+=`<span class="d2h-tag d2h-moved d2h-moved-tag">RENAMED</span>`});var Xt=class{constructor({compiledTemplates:e={},rawTemplates:t={}}){let n=Object.entries(t).reduce((e,[t,n])=>{let r=R.default.compile(n,{asString:!1});return Object.assign(Object.assign({},e),{[t]:r})},{});this.preCompiledTemplates=Object.assign(Object.assign(Object.assign({},q),e),n)}static compile(e){return R.default.compile(e,{asString:!1})}render(e,t,n,r,i){let a=this.templateKey(e,t);try{let e=this.preCompiledTemplates[a];return(e===q[a]&&!i?J[a]:void 0)?.(n)??e.render(n,r,i)}catch{throw Error(`Could not find template to render '${a}'`)}}template(e,t){return this.preCompiledTemplates[this.templateKey(e,t)]}templateKey(e,t){return`${e}-${t}`}},Zt=Object.assign(Object.assign(Object.assign({},jt),It),{outputFormat:Te.LINE_BY_LINE,drawFileList:!0});function Qt(e,t={}){return Ue(e,Object.assign(Object.assign({},Zt),t))}function $t(e,t={}){let n=Object.assign(Object.assign({},Zt),t),r=typeof e==`string`?Ue(e,n):e,i=new Xt(n),{colorScheme:a}=n,o={colorScheme:a};return(n.drawFileList?new At(i,o).render(r):``)+(n.outputFormat===`side-by-side`?new Vt(i,n).render(r):new Ft(i,n).render(r))}var Y={typescript:{label:`TypeScript API Refactor`,leftName:`src/router.before.ts`,rightName:`src/router.after.ts`,left:`export interface RouteConfig {
  path: string;
  method: "GET" | "POST";
  authRequired?: boolean;
}

export async function handleRequest(req: Request, routes: RouteConfig[]) {
  const url = new URL(req.url);
  const route = routes.find((r) => r.path === url.pathname && r.method === req.method);

  if (!route) {
    return new Response("Not Found", { status: 404 });
  }

  if (route.authRequired && !req.headers.get("authorization")) {
    return new Response("Unauthorized", { status: 401 });
  }

  return new Response(JSON.stringify({ ok: true, path: route.path }), {
    headers: { "content-type": "application/json" },
  });
}
`,right:`export interface RouteConfig {
  path: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  authRequired?: boolean;
  rateLimitPerMinute?: number;
}

export async function handleRequest(req: Request, routes: RouteConfig[]): Promise<Response> {
  const url = new URL(req.url);
  const route = routes.find((r) => r.path === url.pathname && r.method === req.method);

  if (!route) {
    return Response.json({ error: "route_not_found", path: url.pathname }, { status: 404 });
  }

  if (route.authRequired && !req.headers.get("authorization")?.startsWith("Bearer ")) {
    return Response.json({ error: "missing_bearer_token" }, { status: 401 });
  }

  return Response.json(
    {
      ok: true,
      path: route.path,
      rateLimit: route.rateLimitPerMinute ?? 60,
    },
    { headers: { "cache-control": "no-store" } },
  );
}
`},json:{label:`JSON Config Diff`,leftName:`config.v1.json`,rightName:`config.v2.json`,left:`{
  "service": "edge-gateway",
  "version": "1.2.0",
  "limits": {
    "maxFiles": 256,
    "maxFileSizeMb": 8,
    "timeoutMs": 5000
  },
  "caching": {
    "enabled": false,
    "ttlSeconds": 60
  },
  "regions": ["nrt", "sjc"]
}
`,right:`{
  "service": "edge-gateway",
  "version": "2.0.0",
  "limits": {
    "maxFiles": 512,
    "maxFileSizeMb": 16,
    "timeoutMs": 15000
  },
  "caching": {
    "enabled": true,
    "ttlSeconds": 300,
    "staleWhileRevalidate": true
  },
  "regions": ["nrt", "sjc", "fra"]
}
`},yaml:{label:`Deployment Manifest`,leftName:`deploy.v1.yaml`,rightName:`deploy.v2.yaml`,left:`apiVersion: apps/v1
kind: Service
metadata:
  name: api-worker
  tier: edge
spec:
  replicas: 2
  runtime: static-bundle
  healthcheck:
    path: /health
    intervalSeconds: 30
  env:
    LOG_LEVEL: info
`,right:`apiVersion: apps/v1
kind: Service
metadata:
  name: api-worker
  tier: edge
  immutable: true
spec:
  replicas: 4
  runtime: static-bundle
  healthcheck:
    path: /healthz
    intervalSeconds: 15
    timeoutSeconds: 3
  env:
    LOG_LEVEL: warn
    METRICS_ENABLED: "true"
`}},en=`diff --git a/src/cache.ts b/src/cache.ts
index 3a41d8b..91cf220 100644
--- a/src/cache.ts
+++ b/src/cache.ts
@@ -1,14 +1,19 @@
 export class MemoryCache<T> {
   private readonly store = new Map<string, { value: T; expiresAt: number }>();
+  private readonly maxEntries: number;
 
-  constructor(private readonly ttlMs = 30_000) {}
+  constructor(private readonly ttlMs = 30_000, maxEntries = 500) {
+    this.maxEntries = maxEntries;
+  }
 
   get(key: string): T | undefined {
     const item = this.store.get(key);
     if (!item) return undefined;
     if (Date.now() > item.expiresAt) {
       this.store.delete(key);
       return undefined;
     }
     return item.value;
   }
 
   set(key: string, value: T): void {
+    if (this.store.size >= this.maxEntries) {
+      const oldestKey = this.store.keys().next().value;
+      if (oldestKey !== undefined) this.store.delete(oldestKey);
+    }
     this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs });
   }
 }
diff --git a/src/metrics.ts b/src/metrics.ts
new file mode 100644
index 0000000..c510a2e
--- /dev/null
+++ b/src/metrics.ts
@@ -0,0 +1,11 @@
+export interface CacheStats {
+  hits: number;
+  misses: number;
+  evictions: number;
+}
+
+export function hitRatio(stats: CacheStats): number {
+  const total = stats.hits + stats.misses;
+  if (total === 0) return 0;
+  return Number(((stats.hits / total) * 100).toFixed(2));
+}
`,tn=`diff-studio-state-v1`;function nn(){let e={mode:`text`,outputFormat:`side-by-side`,diffStyle:`word`,theme:`dark`,contextLines:3,ignoreWhitespace:!1,inputsCollapsed:!1,leftName:Y.typescript.leftName,rightName:Y.typescript.rightName,leftText:Y.typescript.left,rightText:Y.typescript.right,rawPatch:en};try{let t=localStorage.getItem(tn);return t?{...e,...JSON.parse(t)}:e}catch{return e}}var X=nn();function Z(){try{localStorage.setItem(tn,JSON.stringify(X))}catch{}}function rn(){return X.mode===`patch`?X.rawPatch:ue(X.leftName||`a/original.txt`,X.rightName||`b/modified.txt`,X.leftText,X.rightText,`Original`,`Modified`,{context:X.contextLines,ignoreWhitespace:X.ignoreWhitespace})}function an(e){let t=document.getElementById(`toast`);t&&(t.textContent=e,t.classList.add(`visible`),clearTimeout(an._timer),an._timer=setTimeout(()=>t.classList.remove(`visible`),2e3))}function on(e,t){e.addEventListener(`dragover`,t=>{t.preventDefault(),e.classList.add(`dragover`)}),e.addEventListener(`dragleave`,()=>e.classList.remove(`dragover`)),e.addEventListener(`drop`,async n=>{n.preventDefault(),e.classList.remove(`dragover`);let r=n.dataTransfer?.files?.[0];r&&t(await r.text(),r.name)})}function Q(){document.documentElement.setAttribute(`data-theme`,X.theme);let e=document.getElementById(`diff-output`),t=document.getElementById(`stats-badges`);if(!e||!t)return;let n=rn(),r=Qt(n),i=0,a=0;for(let e of r)i+=e.addedLines||0,a+=e.deletedLines||0;t.innerHTML=``;let o=document.createElement(`span`);o.className=`badge-meta`,o.textContent=`${r.length} file${r.length===1?``:`s`}`;let s=document.createElement(`span`);s.className=`badge-add`,s.textContent=`+${i}`;let c=document.createElement(`span`);c.className=`badge-del`,c.textContent=`-${a}`,t.append(o,s,c);let l=r.some(e=>e.blocks&&e.blocks.length>0||e.isNew||e.isDeleted||e.isRename);if(!n.trim()||!l){e.innerHTML=`<div class="empty-state">No differences detected — inputs are identical.</div>`;return}let u=X.theme===`dark`?`dark`:`light`;e.innerHTML=$t(r,{drawFileList:X.mode===`patch`||r.length>1,matching:`lines`,outputFormat:X.outputFormat,diffStyle:X.diffStyle,colorScheme:u})}function sn(e,t,n){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function $(){document.documentElement.setAttribute(`data-theme`,X.theme);let e=document.getElementById(`app`);if(e.innerHTML=`
    <div class="app-shell">
      <header class="topbar">
        <div class="brand">
          <img src="./icon.svg" alt="Diff Studio" />
          <div>
            <div class="brand-title">Diff Studio</div>
            <div class="brand-sub">Offline Side-by-Side &amp; Unified Diff Viewer</div>
          </div>
        </div>

        <div class="toolbar-group">
          <div class="segmented" role="tablist" aria-label="Input mode">
            <button id="mode-text" class="${X.mode===`text`?`active`:``}" type="button">Text vs Text</button>
            <button id="mode-patch" class="${X.mode===`patch`?`active`:``}" type="button">Raw Patch / Git Diff</button>
          </div>

          <div class="segmented" role="group" aria-label="Layout">
            <button id="fmt-sbs" class="${X.outputFormat===`side-by-side`?`active`:``}" type="button">Side-by-Side</button>
            <button id="fmt-uni" class="${X.outputFormat===`line-by-line`?`active`:``}" type="button">Unified</button>
          </div>

          <div class="segmented" role="group" aria-label="Granularity">
            <button id="style-word" class="${X.diffStyle===`word`?`active`:``}" type="button">Word</button>
            <button id="style-char" class="${X.diffStyle===`char`?`active`:``}" type="button">Char</button>
          </div>

          <select id="sample-select" class="ctrl" aria-label="Load sample">
            <option value="">Load sample…</option>
            <option value="typescript">TypeScript API Refactor</option>
            <option value="json">JSON Config Diff</option>
            <option value="yaml">Deployment Manifest</option>
            <option value="gitpatch">Multi-file Git Patch</option>
          </select>

          <button id="btn-theme" class="btn" type="button">${X.theme===`dark`?`Light theme`:`Dark theme`}</button>
        </div>
      </header>

      <main class="workspace">
        <div class="stats-bar">
          <div id="stats-badges" class="stats-badges"></div>
          <div class="toolbar-group">
            ${X.mode===`text`?`
              <label class="checkbox-pill">
                <input id="chk-ws" type="checkbox" ${X.ignoreWhitespace?`checked`:``} />
                Ignore whitespace
              </label>
              <select id="sel-ctx" class="ctrl" aria-label="Context lines">
                <option value="1" ${X.contextLines===1?`selected`:``}>1 context line</option>
                <option value="3" ${X.contextLines===3?`selected`:``}>3 context lines</option>
                <option value="6" ${X.contextLines===6?`selected`:``}>6 context lines</option>
                <option value="99999" ${X.contextLines>=99999?`selected`:``}>Full file context</option>
              </select>
              <button id="btn-swap" class="btn" type="button">Swap</button>
            `:``}
            <button id="btn-toggle-inputs" class="btn" type="button">${X.inputsCollapsed?`Show Editors`:`Hide Editors`}</button>
            <button id="btn-copy-patch" class="btn" type="button">Copy .patch</button>
            <button id="btn-dl-patch" class="btn primary" type="button">Download .patch</button>
          </div>
        </div>

        ${X.inputsCollapsed?``:X.mode===`text`?`
          <section class="inputs-panel">
            <div class="editor-card" id="card-left">
              <div class="editor-head">
                <span class="editor-label">Original</span>
                <input id="left-name" class="filename-input" type="text" />
                <label class="btn" style="padding:3px 8px;font-size:11.5px;">Open<input id="file-left" type="file" hidden /></label>
              </div>
              <textarea id="left-text" class="code-input" spellcheck="false" placeholder="Paste or drop original text here..."></textarea>
            </div>
            <div class="editor-card" id="card-right">
              <div class="editor-head">
                <span class="editor-label">Modified</span>
                <input id="right-name" class="filename-input" type="text" />
                <label class="btn" style="padding:3px 8px;font-size:11.5px;">Open<input id="file-right" type="file" hidden /></label>
              </div>
              <textarea id="right-text" class="code-input" spellcheck="false" placeholder="Paste or drop modified text here..."></textarea>
            </div>
          </section>
        `:`
          <section class="inputs-panel single">
            <div class="editor-card" id="card-patch">
              <div class="editor-head">
                <span class="editor-label">Unified / Git Diff Patch</span>
                <label class="btn" style="padding:3px 8px;font-size:11.5px;">Open .patch / .diff<input id="file-patch" type="file" hidden /></label>
              </div>
              <textarea id="raw-patch" class="code-input" spellcheck="false" placeholder="Paste git diff or unified .patch output here..."></textarea>
            </div>
          </section>
        `}

        <section class="diff-output-shell">
          <div id="diff-output"></div>
        </section>
      </main>
      <div id="toast" class="toast" role="status" aria-live="polite"></div>
    </div>
  `,!X.inputsCollapsed){if(X.mode===`text`){let e=document.getElementById(`left-name`),t=document.getElementById(`right-name`),n=document.getElementById(`left-text`),r=document.getElementById(`right-text`);e.value=X.leftName,t.value=X.rightName,n.value=X.leftText,r.value=X.rightText,e.addEventListener(`input`,e=>{X.leftName=e.target.value,Z(),Q()}),t.addEventListener(`input`,e=>{X.rightName=e.target.value,Z(),Q()}),n.addEventListener(`input`,e=>{X.leftText=e.target.value,Z(),Q()}),r.addEventListener(`input`,e=>{X.rightText=e.target.value,Z(),Q()}),document.getElementById(`file-left`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];t&&(X.leftName=t.name,X.leftText=await t.text(),Z(),$())}),document.getElementById(`file-right`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];t&&(X.rightName=t.name,X.rightText=await t.text(),Z(),$())}),on(document.getElementById(`card-left`),(e,t)=>{X.leftName=t,X.leftText=e,Z(),$()}),on(document.getElementById(`card-right`),(e,t)=>{X.rightName=t,X.rightText=e,Z(),$()})}else{let e=document.getElementById(`raw-patch`);e.value=X.rawPatch,e.addEventListener(`input`,e=>{X.rawPatch=e.target.value,Z(),Q()}),document.getElementById(`file-patch`).addEventListener(`change`,async e=>{let t=e.target.files?.[0];t&&(X.rawPatch=await t.text(),Z(),$())}),on(document.getElementById(`card-patch`),e=>{X.rawPatch=e,Z(),$()})}}document.getElementById(`mode-text`).addEventListener(`click`,()=>{X.mode=`text`,Z(),$()}),document.getElementById(`mode-patch`).addEventListener(`click`,()=>{X.mode=`patch`,Z(),$()}),document.getElementById(`fmt-sbs`).addEventListener(`click`,()=>{X.outputFormat=`side-by-side`,Z(),$()}),document.getElementById(`fmt-uni`).addEventListener(`click`,()=>{X.outputFormat=`line-by-line`,Z(),$()}),document.getElementById(`style-word`).addEventListener(`click`,()=>{X.diffStyle=`word`,Z(),$()}),document.getElementById(`style-char`).addEventListener(`click`,()=>{X.diffStyle=`char`,Z(),$()}),document.getElementById(`btn-theme`).addEventListener(`click`,()=>{X.theme=X.theme===`dark`?`light`:`dark`,Z(),$()}),document.getElementById(`btn-toggle-inputs`).addEventListener(`click`,()=>{X.inputsCollapsed=!X.inputsCollapsed,Z(),$()}),X.mode===`text`&&(document.getElementById(`chk-ws`).addEventListener(`change`,e=>{X.ignoreWhitespace=e.target.checked,Z(),Q()}),document.getElementById(`sel-ctx`).addEventListener(`change`,e=>{X.contextLines=Number(e.target.value),Z(),Q()}),document.getElementById(`btn-swap`).addEventListener(`click`,()=>{[X.leftName,X.rightName]=[X.rightName,X.leftName],[X.leftText,X.rightText]=[X.rightText,X.leftText],Z(),$()})),document.getElementById(`sample-select`).addEventListener(`change`,e=>{let t=e.target.value;t&&(t===`gitpatch`?(X.mode=`patch`,X.rawPatch=en):Y[t]&&(X.mode=`text`,X.leftName=Y[t].leftName,X.rightName=Y[t].rightName,X.leftText=Y[t].left,X.rightText=Y[t].right),Z(),$())}),document.getElementById(`btn-copy-patch`).addEventListener(`click`,async()=>{let e=rn();try{await navigator.clipboard.writeText(e),an(`Unified patch copied to clipboard`)}catch{an(`Clipboard unavailable — use Download .patch`)}}),document.getElementById(`btn-dl-patch`).addEventListener(`click`,()=>{sn(`changes.patch`,rn(),`text/x-diff;charset=utf-8`),an(`Downloaded changes.patch`)}),Q()}$();