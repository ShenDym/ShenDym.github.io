/* FIGlet.js (MIT, see figlet on npm) with the Sub-Zero font by Sub-Zero, converted by MEPH */
(()=>{var fe={FULL_WIDTH:0,FITTING:1,SMUSHING:2,CONTROLLED_SMUSHING:3},he=class{constructor(){this.comment="",this.numChars=0,this.options={}}},P=["1Row","3-D","3D Diagonal","3D-ASCII","3x5","4Max","5 Line Oblique","AMC 3 Line","AMC 3 Liv1","AMC AAA01","AMC Neko","AMC Razor","AMC Razor2","AMC Slash","AMC Slider","AMC Thin","AMC Tubes","AMC Untitled","ANSI Compact","ANSI Regular","ANSI Shadow","ASCII 12","ASCII 9","ASCII New Roman","Acrobatic","Alligator","Alligator2","Alpha","Alphabet","Arrows","Avatar","B1FF","Babyface Lame","Babyface Leet","Banner","Banner3-D","Banner3","Banner4","Barbwire","Basic","Bear","Bell","Benjamin","Big ASCII 12","Big ASCII 9","Big Chief","Big Money-ne","Big Money-nw","Big Money-se","Big Money-sw","Big Mono 12","Big Mono 9","Big","Bigfig","Binary","Block","Blocks","Bloody","BlurVision ASCII","Bolger","Braced","Bright","Broadway KB","Broadway","Bubble","Bulbhead","Caligraphy","Caligraphy2","Calvin S","Cards","Catwalk","Chiseled","Chunky","Circle","Classy","Coder Mini","Coinstak","Cola","Colossal","Computer","Contessa","Contrast","Cosmike","Cosmike2","Crawford","Crawford2","Crazy","Cricket","Cursive","Cyberlarge","Cybermedium","Cybersmall","Cygnet","DANC4","DOS Rebel","DWhistled","Dancing Font","Decimal","Def Leppard","Delta Corps Priest 1","DiamFont","Diamond","Diet Cola","Digital","Doh","Doom","Dot Matrix","Double Shorts","Double","Dr Pepper","Efti Chess","Efti Font","Efti Italic","Efti Piti","Efti Robot","Efti Wall","Efti Water","Electronic","Elite","Emboss 2","Emboss","Epic","Fender","Filter","Fire Font-k","Fire Font-s","Flipped","Flower Power","Font Font","Four Tops","Fraktur","Fun Face","Fun Faces","Future Smooth","Future Thin","Future","Fuzzy","Georgi16","Georgia11","Ghost","Ghoulish","Glenyn","Goofy","Gothic","Graceful","Gradient","Graffiti","Greek","Heart Left","Heart Right","Henry 3D","Hex","Hieroglyphs","Hollywood","Horizontal Left","Horizontal Right","ICL-1900","Impossible","Invita","Isometric1","Isometric2","Isometric3","Isometric4","Italic","Ivrit","JS Block Letters","JS Bracket Letters","JS Capital Curves","JS Cursive","JS Stick Letters","Jacky","Jazmine","Jerusalem","Katakana","Kban","Keyboard","Knob","Konto Slant","Konto","LCD","Larry 3D 2","Larry 3D","Lean","Letter","Letters","Lil Devil","Line Blocks","Linguaholic Mini Block","Linguaholic Neon","Linguaholic Rounded","Linguaholic Shadow 3D","Linux","Lockergnome","Madrid","Marquee","Maxfour","Merlin1","Merlin2","Mike","Mini","Mirror","Mnemonic","Modular","Mono 12","Mono 9","Morse","Morse2","Moscow","Mshebrew210","Muzzle","NScript","NT Greek","NV Script","Nancyj-Fancy","Nancyj-Improved","Nancyj-Underlined","Nancyj","Nipples","O8","OS2","Octal","Ogre","Old Banner","Pagga","Patorjk's Cheese","Patorjk-HeX","Pawp","Peaks Slant","Peaks","Pebbles","Pepper","Poison","Puffy","Puzzle","Pyramid","Rammstein","Rebel","Rectangles","Red Phoenix","Relief","Relief2","Reverse","Roman","Rot13","Rotated","Rounded","Rowan Cap","Rozzo","RubiFont","Runic","Runyc","S Blood","SL Script","Santa Clara","Script","Serifcap","Shaded Blocky","Shadow","Shimrod","Short","Slant Relief","Slant","Slide","Small ASCII 12","Small ASCII 9","Small Block","Small Braille","Small Caps","Small Isometric1","Small Keyboard","Small Mono 12","Small Mono 9","Small Poison","Small Script","Small Shadow","Small Slant","Small Tengwar","Small","Soft","Speed","Spliff","Stacey","Stampate","Stampatello","Standard","Star Strips","Star Wars","Stellar","Stforek","Stick Letters","Stop","Straight","Stronger Than All","Sub-Zero","Swamp Land","Swan","Sweet","THIS","Tanja","Tengwar","Term","Terrace","Test1","The Edge","Thick","Thin","Thorned","Three Point","Ticks Slant","Ticks","Tiles","Tinker-Toy","Tmplr","Tombstone","Train","Trek","Tsalagi","Tubular","Twisted","Two Point","USA Flag","Univers","Upside Down Text","Varsity","Wavescape","Wavy","Weird","Wet Letter","Whimsy","WideTerm","Wow","miniwi"],Y={"ANSI-Compact":"ANSI Compact"},E=d=>Y[d]?Y[d]:d;function ce(d){return/[.*+?^${}()|[\]\\]/.test(d)?"\\"+d:d}var T=(()=>{let{FULL_WIDTH:d=0,FITTING:C,SMUSHING:y,CONTROLLED_SMUSHING:B}=fe,m={},p={font:"Standard",fontPath:"./fonts",fetchFontIfMissing:!0};function H(n,_,e){let t=ce(n.trim().slice(-1))||"@",r=_===e-1?new RegExp(t+t+"?\\s*$"):new RegExp(t+"\\s*$");return n.replace(r,"")}function ee(n=-1,_=null){let e={},t,r=[[16384,"vLayout",y],[8192,"vLayout",C],[4096,"vRule5",!0],[2048,"vRule4",!0],[1024,"vRule3",!0],[512,"vRule2",!0],[256,"vRule1",!0],[128,"hLayout",y],[64,"hLayout",C],[32,"hRule6",!0],[16,"hRule5",!0],[8,"hRule4",!0],[4,"hRule3",!0],[2,"hRule2",!0],[1,"hRule1",!0]];t=_!==null?_:n;for(let[i,a,l]of r)t>=i?(t-=i,e[a]===void 0&&(e[a]=l)):a!=="vLayout"&&a!=="hLayout"&&(e[a]=!1);return typeof e.hLayout>"u"?n===0?e.hLayout=C:n===-1?e.hLayout=d:e.hRule1||e.hRule2||e.hRule3||e.hRule4||e.hRule5||e.hRule6?e.hLayout=B:e.hLayout=y:e.hLayout===y&&(e.hRule1||e.hRule2||e.hRule3||e.hRule4||e.hRule5||e.hRule6)&&(e.hLayout=B),typeof e.vLayout>"u"?e.vRule1||e.vRule2||e.vRule3||e.vRule4||e.vRule5?e.vLayout=B:e.vLayout=d:e.vLayout===y&&(e.vRule1||e.vRule2||e.vRule3||e.vRule4||e.vRule5)&&(e.vLayout=B),e}function O(n,_,e=""){return n===_&&n!==e?n:!1}function D(n,_){let e="|/\\[]{}()<>";if(n==="_"){if(e.indexOf(_)!==-1)return _}else if(_==="_"&&e.indexOf(n)!==-1)return n;return!1}function N(n,_){let e="| /\\ [] {} () <>",t=e.indexOf(n),r=e.indexOf(_);if(t!==-1&&r!==-1&&t!==r&&Math.abs(t-r)!==1){let i=Math.max(t,r),a=i+1;return e.substring(i,a)}return!1}function G(n,_){let e="[] {} ()",t=e.indexOf(n),r=e.indexOf(_);return t!==-1&&r!==-1&&Math.abs(t-r)===1?"|":!1}function j(n,_){return{"/\\":"|","\\/":"Y","><":"X"}[n+_]||!1}function z(n,_,e=""){return n===e&&_===e?e:!1}function W(n,_){return n===_?n:!1}function U(n,_){return D(n,_)}function J(n,_){return N(n,_)}function K(n,_){return n==="-"&&_==="_"||n==="_"&&_==="-"?"=":!1}function V(n,_){return n==="|"&&_==="|"?"|":!1}function M(n,_,e){return _===" "||_===""||_===e&&n!==" "?n:_}function te(n,_,e){if(e.fittingRules&&e.fittingRules.vLayout===d)return"invalid";let t,r=Math.min(n.length,_.length),i,a,l=!1,u;if(r===0)return"invalid";for(t=0;t<r;t++)if(i=n.substring(t,t+1),a=_.substring(t,t+1),i!==" "&&a!==" "){if(e.fittingRules&&e.fittingRules.vLayout===C)return"invalid";if(e.fittingRules&&e.fittingRules.vLayout===y)return"end";if(V(i,a)){l=l||!1;continue}if(u=!1,u=e.fittingRules&&e.fittingRules.vRule1?W(i,a):u,u=!u&&e.fittingRules&&e.fittingRules.vRule2?U(i,a):u,u=!u&&e.fittingRules&&e.fittingRules.vRule3?J(i,a):u,u=!u&&e.fittingRules&&e.fittingRules.vRule4?K(i,a):u,l=!0,!u)return"invalid"}return l?"end":"valid"}function ne(n,_,e){let t=n.length,r=n.length,i,a,l,u=1,o,f,s;for(;u<=t;){for(i=n.slice(Math.max(0,r-u),r),a=_.slice(0,Math.min(t,u)),l=a.length,s="",o=0;o<l;o++)if(f=te(i[o],a[o],e),f==="end")s=f;else if(f==="invalid"){s=f;break}else s===""&&(s="valid");if(s==="invalid"){u--;break}if(s==="end")break;s==="valid"&&u++}return Math.min(t,u)}function _e(n,_,e){let t,r=Math.min(n.length,_.length),i,a,l="",u,o=e.fittingRules||{};for(t=0;t<r;t++)i=n.substring(t,t+1),a=_.substring(t,t+1),i!==" "&&a!==" "?o.vLayout===C||o.vLayout===y?l+=M(i,a):(u=!1,u=o.vRule5?V(i,a):u,u=!u&&o.vRule1?W(i,a):u,u=!u&&o.vRule2?U(i,a):u,u=!u&&o.vRule3?J(i,a):u,u=!u&&o.vRule4?K(i,a):u,l+=u):l+=M(i,a);return l}function re(n,_,e,t){let r=n.length,i=_.length,a=n.slice(0,Math.max(0,r-e)),l=n.slice(Math.max(0,r-e),r),u=_.slice(0,Math.min(e,i)),o,f,s,h=[],c;for(f=l.length,o=0;o<f;o++)o>=i?s=l[o]:s=_e(l[o],u[o],t),h.push(s);return c=_.slice(Math.min(e,i),i),[...a,...h,...c]}function Z(n,_){let e=" ".repeat(_);return n.map(t=>t+e)}function ie(n,_,e){let t=n[0].length,r=_[0].length,i;return t>r?_=Z(_,t-r):r>t&&(n=Z(n,r-t)),i=ne(n,_,e),re(n,_,i,e)}function le(n,_,e){let t=e.fittingRules||{};if(t.hLayout===d)return 0;let r,i=n.length,a=_.length,l=i,u=1,o=!1,f,s,h,c;if(i===0)return 0;e:for(;u<=l;){let w=i-u;for(f=n.substring(w,w+u),s=_.substring(0,Math.min(u,a)),r=0;r<Math.min(u,a);r++)if(h=f.substring(r,r+1),c=s.substring(r,r+1),h!==" "&&c!==" "){if(t.hLayout===C){u=u-1;break e}else if(t.hLayout===y){(h===e.hardBlank||c===e.hardBlank)&&(u=u-1);break e}else if(o=!0,!(t.hRule1&&O(h,c,e.hardBlank)||t.hRule2&&D(h,c)||t.hRule3&&N(h,c)||t.hRule4&&G(h,c)||t.hRule5&&j(h,c)||t.hRule6&&z(h,c,e.hardBlank))){u=u-1;break e}}if(o)break;u++}return Math.min(l,u)}function $(n,_,e,t){let r,i,a=[],l,u,o,f,s,h,c,w,S=t.fittingRules||{};if(typeof t.height!="number")throw new Error("height is not defined.");for(r=0;r<t.height;r++){c=n[r],w=_[r],s=c.length,h=w.length,l=s-e,u=c.slice(0,Math.max(0,l)),o="";let A=Math.max(0,s-e),L=c.substring(A,A+e),I=w.substring(0,Math.min(e,h));for(i=0;i<e;i++){let v=i<s?L.substring(i,i+1):" ",R=i<h?I.substring(i,i+1):" ";if(v!==" "&&R!==" ")if(S.hLayout===C||S.hLayout===y)o+=M(v,R,t.hardBlank);else{let b=S.hRule1&&O(v,R,t.hardBlank)||S.hRule2&&D(v,R)||S.hRule3&&N(v,R)||S.hRule4&&G(v,R)||S.hRule5&&j(v,R)||S.hRule6&&z(v,R,t.hardBlank)||M(v,R,t.hardBlank);o+=b}else o+=M(v,R,t.hardBlank)}e>=h?f="":f=w.substring(e,e+Math.max(0,h-e)),a[r]=u+o+f}return a}function k(n){return new Array(n).fill("")}let x=function(n){return Math.max(...n.map(_=>_.length))};function F(n,_,e){return n.reduce(function(t,r){return $(t,r.fig,r.overlap||0,e)},k(_))}function ae(n,_,e){for(let t=n.length-1;t>0;t--){let r=F(n.slice(0,t),_,e);if(x(r)<=e.width)return{outputFigText:r,chars:n.slice(t)}}return n.length>0?{outputFigText:F([n[0]],_,e),chars:n.slice(1)}:{outputFigText:k(_),chars:n}}function ue(n,_,e){let t,r,i=0,a,l,u,o=e.height,f=[],s,h={chars:[],overlap:i},c=[],w,S,A,L,I;if(typeof o!="number")throw new Error("height is not defined.");l=k(o);let v=e.fittingRules||{},R=[...n].filter(b=>_[b.codePointAt(0)]??_[0]);for(e.printDirection===1&&R.reverse(),u=R.length,t=0;t<u;t++)if(w=R[t],S=w.match(/\s/),r=_[w.codePointAt(0)]??_[0],L=null,r){if(v.hLayout!==d){for(i=1e4,a=0;a<o;a++)i=Math.min(i,le(l[a],r[a],e));i=i===1e4?0:i}if(e.width>0&&(e.whitespaceBreak?(A=F(h.chars.concat([{fig:r,overlap:i}]),o,e),L=F(c.concat([{fig:A,overlap:h.overlap}]),o,e),s=x(L)):(L=$(l,r,i,e),s=x(L)),s>=e.width&&t>0&&(e.whitespaceBreak?(l=F(c.slice(0,-1),o,e),c.length>1&&(f.push(l),l=k(o)),c=[]):(f.push(l),l=k(o)))),e.width>0&&e.whitespaceBreak&&((!S||t===u-1)&&h.chars.push({fig:r,overlap:i}),S||t===u-1)){for(I=null;L=F(h.chars,o,e),s=x(L),s>=e.width;)I=ae(h.chars,o,e),h={chars:I.chars},f.push(I.outputFigText);s>0&&(I?c.push({fig:L,overlap:1}):c.push({fig:L,overlap:h.overlap})),S&&(c.push({fig:r,overlap:i}),l=k(o)),t===u-1&&(l=F(c,o,e)),h={chars:[],overlap:i};continue}l=$(l,r,i,e)}return x(l)>0&&f.push(l),e.showHardBlanks||f.forEach(function(b){for(u=b.length,a=0;a<u;a++)b[a]=b[a].replace(new RegExp("\\"+e.hardBlank,"g")," ")}),n===""&&f.length===0&&f.push(new Array(o).fill("")),f}let oe=function(n,_){let e,t=_.fittingRules||{};if(n==="default")e={hLayout:t.hLayout,hRule1:t.hRule1,hRule2:t.hRule2,hRule3:t.hRule3,hRule4:t.hRule4,hRule5:t.hRule5,hRule6:t.hRule6};else if(n==="full")e={hLayout:d,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else if(n==="fitted")e={hLayout:C,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else if(n==="controlled smushing")e={hLayout:B,hRule1:!0,hRule2:!0,hRule3:!0,hRule4:!0,hRule5:!0,hRule6:!0};else if(n==="universal smushing")e={hLayout:y,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else return;return e},se=function(n,_){let e={},t=_.fittingRules||{};if(n==="default")e={vLayout:t.vLayout,vRule1:t.vRule1,vRule2:t.vRule2,vRule3:t.vRule3,vRule4:t.vRule4,vRule5:t.vRule5};else if(n==="full")e={vLayout:d,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else if(n==="fitted")e={vLayout:C,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else if(n==="controlled smushing")e={vLayout:B,vRule1:!0,vRule2:!0,vRule3:!0,vRule4:!0,vRule5:!0};else if(n==="universal smushing")e={vLayout:y,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else return;return e},X=function(n,_,e){e=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`);let t=E(n),r=e.split(`
`),i=[],a,l,u;for(l=r.length,a=0;a<l;a++)i=i.concat(ue(r[a],m[t],_));for(l=i.length,u=i[0],a=1;a<l;a++)u=ie(u,i[a],_);return u?u.join(`
`):""};function q(n,_){let e;if(typeof structuredClone<"u"?e=structuredClone(n):e=JSON.parse(JSON.stringify(n)),e.showHardBlanks=_.showHardBlanks||!1,e.width=_.width||-1,e.whitespaceBreak=_.whitespaceBreak||!1,_.horizontalLayout){let t=oe(_.horizontalLayout,n);t&&Object.assign(e.fittingRules,t)}if(_.verticalLayout){let t=se(_.verticalLayout,n);t&&Object.assign(e.fittingRules,t)}return e.printDirection=_.printDirection!==null&&_.printDirection!==void 0?_.printDirection:n.printDirection,e}let g=async function(n,_,e){return g.text(n,_,e)};return g.text=async function(n,_,e){n=n+"";let t,r;typeof _=="function"?(r=_,t={font:p.font}):typeof _=="string"?(t={font:_},r=e):_?(t=_,r=e):(t={font:p.font},r=e);let i=t.font||p.font;try{let a=await g.loadFont(i),l=a?X(i,q(a,t),n):"";return r&&r(null,l),l}catch(a){let l=a instanceof Error?a:new Error(String(a));if(r)return r(l),"";throw l}},g.textSync=function(n,_){n=n+"",typeof _=="string"?_={font:_}:_=_||{};let e=_.font||p.font,t=q(g.loadFontSync(e),_);return X(e,t,n)},g.metadata=async function(n,_){n=n+"";try{let e=await g.loadFont(n);if(!e)throw new Error("Error loading font.");let t=E(n),r=m[t]||{},i=[e,r.comment||""];return _&&_(null,e,r.comment),i}catch(e){let t=e instanceof Error?e:new Error(String(e));if(_)return _(t),null;throw t}},g.defaults=function(n){return n&&typeof n=="object"&&Object.assign(p,n),typeof structuredClone<"u"?structuredClone(p):JSON.parse(JSON.stringify(p))},g.parseFont=function(n,_,e=!0){if(m[n]&&!e)return m[n].options;_=_.replace(/^\uFEFF/,"").replace(/\r\n/g,`
`).replace(/\r/g,`
`);let t=new he,r=_.split(`
`),i=r.shift();if(!i)throw new Error("Invalid font file: missing header");let a=i.split(" "),l={hardBlank:a[0].substring(5,6),height:parseInt(a[1],10),baseline:parseInt(a[2],10),maxLength:parseInt(a[3],10),oldLayout:parseInt(a[4],10),numCommentLines:parseInt(a[5],10),printDirection:a[6]?parseInt(a[6],10):0,fullLayout:a[7]?parseInt(a[7],10):null,codeTagCount:a[8]?parseInt(a[8],10):null};if((l.hardBlank||"").length!==1||[l.height,l.baseline,l.maxLength,l.oldLayout,l.numCommentLines].some(o=>o==null||isNaN(o)))throw new Error("FIGlet header contains invalid values.");if(l.height==null||l.numCommentLines==null)throw new Error("FIGlet header contains invalid values.");if(l.height<1||l.baseline<0||l.maxLength<0||l.numCommentLines<0)throw new Error("FIGlet header contains invalid values.");l.fittingRules=ee(l.oldLayout,l.fullLayout),t.options=l;let u=[];for(let o=32;o<=126;o++)u.push(o);if(u.push(196,214,220,228,246,252,223),r.length<l.numCommentLines+l.height*u.length)throw new Error(`FIGlet file is missing data. Line length: ${r.length}. Comment lines: ${l.numCommentLines}. Height: ${l.height}. Num chars: ${u.length}.`);for(t.comment=r.splice(0,l.numCommentLines).join(`
`),t.numChars=0;r.length>0&&t.numChars<u.length;){let o=u[t.numChars];t[o]=r.splice(0,l.height);for(let f=0;f<l.height;f++)typeof t[o][f]>"u"?t[o][f]="":t[o][f]=H(t[o][f],f,l.height);t.numChars++}for(;r.length>0;){let o=r.shift();if(!o||o.trim()==="")break;let f=o.split(" ")[0],s;if(/^-?0[xX][0-9a-fA-F]+$/.test(f))s=parseInt(f,16);else if(/^-?0[0-7]+$/.test(f))s=parseInt(f,8);else if(/^-?[0-9]+$/.test(f))s=parseInt(f,10);else throw new Error(`Error parsing data. Invalid data: ${f}`);if(s===-1||s<-2147483648||s>2147483647)throw new Error(`Error parsing data. ${s===-1?"The char code -1 is not permitted.":`The char code cannot be ${s<-2147483648?"less than -2147483648":"greater than 2147483647"}.`}`);t[s]=r.splice(0,l.height);for(let h=0;h<l.height;h++)typeof t[s][h]>"u"?t[s][h]="":t[s][h]=H(t[s][h],h,l.height);t.numChars++}return m[n]=t,l},g.loadedFonts=()=>Object.keys(m),g.clearLoadedFonts=()=>{Object.keys(m).forEach(n=>{delete m[n]})},g.loadFont=async function(n,_){let e=E(n);if(m[e]){let t=m[e].options;return _&&_(null,t),Promise.resolve(t)}try{if(!p.fetchFontIfMissing)throw new Error(`Font is not loaded: ${e}`);let t=await fetch(`${p.fontPath}/${e}.flf`);if(!t.ok)throw new Error(`Network response was not ok: ${t.status}`);let r=await t.text(),i=g.parseFont(e,r);return _&&_(null,i),i}catch(t){let r=t instanceof Error?t:new Error(String(t));if(_)return _(r),null;throw r}},g.loadFontSync=function(n){let _=E(n);if(m[_])return m[_].options;throw new Error("Synchronous font loading is not implemented for the browser, it will only work for fonts already loaded.")},g.preloadFonts=async function(n,_){try{for(let e of n){let t=E(e),r=await fetch(`${p.fontPath}/${t}.flf`);if(!r.ok)throw new Error(`Failed to preload fonts. Error fetching font: ${t}, status code: ${r.statusText}`);let i=await r.text();g.parseFont(t,i)}_&&_()}catch(e){let t=e instanceof Error?e:new Error(String(e));if(_){_(t);return}throw e}},g.fonts=function(n){return new Promise(function(_,e){_(P),n&&n(null,P)})},g.fontsSync=function(){return P},g.figFonts=m,g})();var Q=`flf2a$ 6 5 17 -1 16

                  "Sub-Zero" font by Sub-Zero
                 ==============================


-> Conversion to FigLet font by MEPH. (Part of ASCII Editor Service Pack I)
   (http://studenten.freepage.de/meph/ascii/ascii/editor/_index.htm)
-> Defined: ASCII code alphabet
-> Uppercase characters only.

ScarecrowsASCIIArtArchive1.0.txt
From: "Sub-Zero" <bodom@papaya.ucs.indiana.edu>
"Here's a font I've been working on lately.  Can someone make the V, Q, and X
look better?  Also, the B, P, and R could use an improvement too.
Oh, here it is."

$$$@
$$$@
$$$@
$$$@
$$$@
$$$@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
 ______    @
/\\  __ \\   @
\\ \\  __ \\  @
 \\ \\_\\ \\_\\ @
  \\/_/\\/_/ @
           @@
 ______    @
/\\  == \\   @
\\ \\  __<   @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 ______    @
/\\  ___\\   @
\\ \\ \\____  @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 _____    @
/\\  __-.  @
\\ \\ \\/\\ \\ @
 \\ \\____- @
  \\/____/ @
          @@
 ______    @
/\\  ___\\   @
\\ \\  __\\   @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 ______  @
/\\  ___\\ @
\\ \\  __\\ @
 \\ \\_\\   @
  \\/_/   @
         @@
 ______    @
/\\  ___\\   @
\\ \\ \\__ \\  @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 __  __    @
/\\ \\_\\ \\   @
\\ \\  __ \\  @
 \\ \\_\\ \\_\\ @
  \\/_/\\/_/ @
           @@
 __    @
/\\ \\   @
\\ \\ \\  @
 \\ \\_\\ @
  \\/_/ @
       @@
   __    @
  /\\ \\   @
 _\\_\\ \\  @
/\\_____\\ @
\\/_____/ @
         @@
 __  __    @
/\\ \\/ /    @
\\ \\  _"-.  @
 \\ \\_\\ \\_\\ @
  \\/_/\\/_/ @
           @@
 __        @
/\\ \\       @
\\ \\ \\____  @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 __    __    @
/\\ "-./  \\   @
\\ \\ \\-./\\ \\  @
 \\ \\_\\ \\ \\_\\ @
  \\/_/  \\/_/ @
             @@
 __   __    @
/\\ "-.\\ \\   @
\\ \\ \\-.  \\  @
 \\ \\_\\\\"\\_\\ @
  \\/_/ \\/_/ @
            @@
 ______    @
/\\  __ \\   @
\\ \\ \\/\\ \\  @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 ______  @
/\\  == \\ @
\\ \\  _-/ @
 \\ \\_\\   @
  \\/_/   @
         @@
 ______    @
/\\  __ \\   @
\\ \\ \\/\\_\\  @
 \\ \\___\\_\\ @
  \\/___/_/ @
           @@
 ______    @
/\\  == \\   @
\\ \\  __<   @
 \\ \\_\\ \\_\\ @
  \\/_/ /_/ @
           @@
 ______    @
/\\  ___\\   @
\\ \\___  \\  @
 \\/\\_____\\ @
  \\/_____/ @
           @@
 ______  @
/\\__  _\\ @
\\/_/\\ \\/ @
   \\ \\_\\ @
    \\/_/ @
         @@
 __  __    @
/\\ \\/\\ \\   @
\\ \\ \\_\\ \\  @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 __   __  @
/\\ \\ / /  @
\\ \\ \\'/   @
 \\ \\__|   @
  \\/_/    @
          @@
 __     __    @
/\\ \\  _ \\ \\   @
\\ \\ \\/ ".\\ \\  @
 \\ \\__/".~\\_\\ @
  \\/_/   \\/_/ @
              @@
 __  __    @
/\\_\\_\\_\\   @
\\/_/\\_\\/_  @
  /\\_\\/\\_\\ @
  \\/_/\\/_/ @
           @@
 __  __    @
/\\ \\_\\ \\   @
\\ \\____ \\  @
 \\/\\_____\\ @
  \\/_____/ @
           @@
 ______    @
/\\___  \\   @
\\/_/  /__  @
  /\\_____\\ @
  \\/_____/ @
           @@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
 ______    @
/\\  __ \\   @
\\ \\  __ \\  @
 \\ \\_\\ \\_\\ @
  \\/_/\\/_/ @
           @@
 ______    @
/\\  == \\   @
\\ \\  __<   @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 ______    @
/\\  ___\\   @
\\ \\ \\____  @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 _____    @
/\\  __-.  @
\\ \\ \\/\\ \\ @
 \\ \\____- @
  \\/____/ @
          @@
 ______    @
/\\  ___\\   @
\\ \\  __\\   @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 ______  @
/\\  ___\\ @
\\ \\  __\\ @
 \\ \\_\\   @
  \\/_/   @
         @@
 ______    @
/\\  ___\\   @
\\ \\ \\__ \\  @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 __  __    @
/\\ \\_\\ \\   @
\\ \\  __ \\  @
 \\ \\_\\ \\_\\ @
  \\/_/\\/_/ @
           @@
 __    @
/\\ \\   @
\\ \\ \\  @
 \\ \\_\\ @
  \\/_/ @
       @@
   __    @
  /\\ \\   @
 _\\_\\ \\  @
/\\_____\\ @
\\/_____/ @
         @@
 __  __    @
/\\ \\/ /    @
\\ \\  _"-.  @
 \\ \\_\\ \\_\\ @
  \\/_/\\/_/ @
           @@
 __        @
/\\ \\       @
\\ \\ \\____  @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 __    __    @
/\\ "-./  \\   @
\\ \\ \\-./\\ \\  @
 \\ \\_\\ \\ \\_\\ @
  \\/_/  \\/_/ @
             @@
 __   __    @
/\\ "-.\\ \\   @
\\ \\ \\-.  \\  @
 \\ \\_\\\\"\\_\\ @
  \\/_/ \\/_/ @
            @@
 ______    @
/\\  __ \\   @
\\ \\ \\/\\ \\  @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 ______  @
/\\  == \\ @
\\ \\  _-/ @
 \\ \\_\\   @
  \\/_/   @
         @@
 ______    @
/\\  __ \\   @
\\ \\ \\/\\_\\  @
 \\ \\___\\_\\ @
  \\/___/_/ @
           @@
 ______    @
/\\  == \\   @
\\ \\  __<   @
 \\ \\_\\ \\_\\ @
  \\/_/ /_/ @
           @@
 ______    @
/\\  ___\\   @
\\ \\___  \\  @
 \\/\\_____\\ @
  \\/_____/ @
           @@
 ______  @
/\\__  _\\ @
\\/_/\\ \\/ @
   \\ \\_\\ @
    \\/_/ @
         @@
 __  __    @
/\\ \\/\\ \\   @
\\ \\ \\_\\ \\  @
 \\ \\_____\\ @
  \\/_____/ @
           @@
 __   __  @
/\\ \\ / /  @
\\ \\ \\'/   @
 \\ \\__|   @
  \\/_/    @
          @@
 __     __    @
/\\ \\  _ \\ \\   @
\\ \\ \\/ ".\\ \\  @
 \\ \\__/".~\\_\\ @
  \\/_/   \\/_/ @
              @@
 __  __    @
/\\_\\_\\_\\   @
\\/_/\\_\\/_  @
  /\\_\\/\\_\\ @
  \\/_/\\/_/ @
           @@
 __  __    @
/\\ \\_\\ \\   @
\\ \\____ \\  @
 \\/\\_____\\ @
  \\/_____/ @
           @@
 ______    @
/\\___  \\   @
\\/_/  /__  @
  /\\_____\\ @
  \\/_____/ @
           @@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
@
@
@
@
@
@@
`;T.parseFont("Sub-Zero",Q);window.asciiWord=d=>T.textSync(d,{font:"Sub-Zero"});})();
