import fs from 'fs/promises';
import path from 'path';

// node_modules/@quartz-community/utils/dist/lang.js
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// src/i18n/locales/en-US.ts
var en_US_default = {
  components: {
    graph: {
      title: "Graph View"
    }
  }
};

// src/i18n/locales/en-GB.ts
var en_GB_default = {
  components: {
    graph: {
      title: "Graph View"
    }
  }
};

// src/i18n/locales/ar-SA.ts
var ar_SA_default = {
  components: {
    graph: {
      title: "\u0627\u0644\u062A\u0645\u062B\u064A\u0644 \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A"
    }
  }
};

// src/i18n/locales/ca-ES.ts
var ca_ES_default = {
  components: {
    graph: {
      title: "Vista Gr\xE0fica"
    }
  }
};

// src/i18n/locales/cs-CZ.ts
var cs_CZ_default = {
  components: {
    graph: {
      title: "Graf"
    }
  }
};

// src/i18n/locales/de-DE.ts
var de_DE_default = {
  components: {
    graph: {
      title: "Graphansicht"
    }
  }
};

// src/i18n/locales/es-ES.ts
var es_ES_default = {
  components: {
    graph: {
      title: "Vista Gr\xE1fica"
    }
  }
};

// src/i18n/locales/fa-IR.ts
var fa_IR_default = {
  components: {
    graph: {
      title: "\u0646\u0645\u0627\u06CC \u06AF\u0631\u0627\u0641"
    }
  }
};

// src/i18n/locales/fi-FI.ts
var fi_FI_default = {
  components: {
    graph: {
      title: "Verkkon\xE4kym\xE4"
    }
  }
};

// src/i18n/locales/fr-FR.ts
var fr_FR_default = {
  components: {
    graph: {
      title: "Vue Graphique"
    }
  }
};

// src/i18n/locales/he-IL.ts
var he_IL_default = {
  components: {
    graph: {
      title: "\u05DE\u05D1\u05D8 \u05D2\u05E8\u05E3"
    }
  }
};

// src/i18n/locales/hu-HU.ts
var hu_HU_default = {
  components: {
    graph: {
      title: "Grafikonn\xE9zet"
    }
  }
};

// src/i18n/locales/id-ID.ts
var id_ID_default = {
  components: {
    graph: {
      title: "Tampilan Grafik"
    }
  }
};

// src/i18n/locales/it-IT.ts
var it_IT_default = {
  components: {
    graph: {
      title: "Vista grafico"
    }
  }
};

// src/i18n/locales/ja-JP.ts
var ja_JP_default = {
  components: {
    graph: {
      title: "\u30B0\u30E9\u30D5\u30D3\u30E5\u30FC"
    }
  }
};

// src/i18n/locales/kk-KZ.ts
var kk_KZ_default = {
  components: {
    graph: {
      title: "\u0413\u0440\u0430\u0444 \u043A\u04E9\u0440\u0456\u043D\u0456\u0441\u0456"
    }
  }
};

// src/i18n/locales/ko-KR.ts
var ko_KR_default = {
  components: {
    graph: {
      title: "\uADF8\uB798\uD504 \uBDF0"
    }
  }
};

// src/i18n/locales/lt-LT.ts
var lt_LT_default = {
  components: {
    graph: {
      title: "Grafiko Vaizdas"
    }
  }
};

// src/i18n/locales/nb-NO.ts
var nb_NO_default = {
  components: {
    graph: {
      title: "Graf-visning"
    }
  }
};

// src/i18n/locales/nl-NL.ts
var nl_NL_default = {
  components: {
    graph: {
      title: "Grafiekweergave"
    }
  }
};

// src/i18n/locales/pl-PL.ts
var pl_PL_default = {
  components: {
    graph: {
      title: "Graf"
    }
  }
};

// src/i18n/locales/pt-BR.ts
var pt_BR_default = {
  components: {
    graph: {
      title: "Vis\xE3o de gr\xE1fico"
    }
  }
};

// src/i18n/locales/ro-RO.ts
var ro_RO_default = {
  components: {
    graph: {
      title: "Graf"
    }
  }
};

// src/i18n/locales/ru-RU.ts
var ru_RU_default = {
  components: {
    graph: {
      title: "\u0412\u0438\u0434 \u0433\u0440\u0430\u0444\u0430"
    }
  }
};

// src/i18n/locales/th-TH.ts
var th_TH_default = {
  components: {
    graph: {
      title: "\u0E21\u0E38\u0E21\u0E21\u0E2D\u0E07\u0E01\u0E23\u0E32\u0E1F"
    }
  }
};

// src/i18n/locales/tr-TR.ts
var tr_TR_default = {
  components: {
    graph: {
      title: "Grafik G\xF6r\xFCn\xFCm\xFC"
    }
  }
};

// src/i18n/locales/uk-UA.ts
var uk_UA_default = {
  components: {
    graph: {
      title: "\u0412\u0438\u0433\u043B\u044F\u0434 \u0433\u0440\u0430\u0444\u0430"
    }
  }
};

// src/i18n/locales/vi-VN.ts
var vi_VN_default = {
  components: {
    graph: {
      title: "S\u01A1 \u0111\u1ED3"
    }
  }
};

// src/i18n/locales/zh-CN.ts
var zh_CN_default = {
  components: {
    graph: {
      title: "\u5173\u7CFB\u56FE\u8C31"
    }
  }
};

// src/i18n/locales/zh-TW.ts
var zh_TW_default = {
  components: {
    graph: {
      title: "\u95DC\u4FC2\u5716\u8B5C"
    }
  }
};

// src/i18n/index.ts
var locales = {
  "en-US": en_US_default,
  "en-GB": en_GB_default,
  "ar-SA": ar_SA_default,
  "ca-ES": ca_ES_default,
  "cs-CZ": cs_CZ_default,
  "de-DE": de_DE_default,
  "es-ES": es_ES_default,
  "fa-IR": fa_IR_default,
  "fi-FI": fi_FI_default,
  "fr-FR": fr_FR_default,
  "he-IL": he_IL_default,
  "hu-HU": hu_HU_default,
  "id-ID": id_ID_default,
  "it-IT": it_IT_default,
  "ja-JP": ja_JP_default,
  "kk-KZ": kk_KZ_default,
  "ko-KR": ko_KR_default,
  "lt-LT": lt_LT_default,
  "nb-NO": nb_NO_default,
  "nl-NL": nl_NL_default,
  "pl-PL": pl_PL_default,
  "pt-BR": pt_BR_default,
  "ro-RO": ro_RO_default,
  "ru-RU": ru_RU_default,
  "th-TH": th_TH_default,
  "tr-TR": tr_TR_default,
  "uk-UA": uk_UA_default,
  "vi-VN": vi_VN_default,
  "zh-CN": zh_CN_default,
  "zh-TW": zh_TW_default
};
function i18n(locale) {
  return locales[locale] || en_US_default;
}

// src/components/styles/graph.scss
var graph_default = ".graph > h3 {\n  font-size: 1rem;\n  margin: 0;\n}\n.graph > .graph-outer {\n  border-radius: 5px;\n  border: 1px solid var(--lightgray);\n  box-sizing: border-box;\n  height: 250px;\n  margin: 0.5em 0;\n  position: relative;\n  overflow: hidden;\n}\n.graph > .graph-outer > .global-graph-icon {\n  cursor: pointer;\n  background: none;\n  border: none;\n  color: var(--dark);\n  opacity: 0.5;\n  width: 24px;\n  height: 24px;\n  position: absolute;\n  padding: 0.2rem;\n  margin: 0.3rem;\n  top: 0;\n  right: 0;\n  border-radius: 4px;\n  background-color: transparent;\n  transition: background-color 0.5s ease;\n}\n.graph > .graph-outer > .global-graph-icon:hover {\n  background-color: var(--lightgray);\n}\n.graph > .global-graph-outer {\n  position: fixed;\n  z-index: 9999;\n  left: 0;\n  top: 0;\n  width: 100vw;\n  height: 100%;\n  backdrop-filter: blur(4px);\n  display: none;\n  overflow: hidden;\n}\n.graph > .global-graph-outer.active {\n  display: inline-block;\n}\n.graph > .global-graph-outer > .global-graph-container {\n  border: 1px solid var(--lightgray);\n  background-color: var(--light);\n  border-radius: 5px;\n  box-sizing: border-box;\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  height: 80vh;\n  width: 80vw;\n}\n@media all and (max-width: 800px) {\n  .graph > .global-graph-outer > .global-graph-container {\n    width: 90%;\n  }\n}\n\n.graph-container {\n  width: 100%;\n  height: 100%;\n}";

// src/components/scripts/graph.inline.ts
var graph_inline_default = 'var wr=Object.defineProperty;var kr=(e,n,t)=>n in e?wr(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var Ue=(e,n,t)=>kr(e,typeof n!="symbol"?n+"":n,t);var ct,U,ft,Br,me,lt,dt,pt,mn,Ze,We,ht,gn,vn,_n,Lr,mt={},en=[],Tr=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,tn=Array.isArray;function ie(e,n){for(var t in n)e[t]=n[t];return e}function Fn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Dn(e,n,t,u,o){var a={type:e,props:n,key:t,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++ft,__i:-1,__u:0};return o==null&&U.vnode!=null&&U.vnode(a),a}function Te(e){return e.children}function Qe(e,n){this.props=e,this.context=n}function Le(e,n){if(n==null)return e.__?Le(e.__,e.__i+1):null;for(var t;n<e.__k.length;n++)if((t=e.__k[n])!=null&&t.__e!=null)return t.__e;return typeof e.type=="function"?Le(e):null}function Rr(e){if(e.__P&&e.__d){var n=e.__v,t=n.__e,u=[],o=[],a=ie({},n);a.__v=n.__v+1,U.vnode&&U.vnode(a),gt(e.__P,a,n,e.__n,e.__P.namespaceURI,32&n.__u?[t]:null,u,t??Le(n),!!(32&n.__u),o),a.__v=n.__v,a.__.__k[a.__i]=a,Ir(u,a,o),n.__e=n.__=null,a.__e!=t&&Dt(a)}}function Dt(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(n){if(n!=null&&n.__e!=null)return e.__e=e.__c.base=n.__e}),Dt(e)}function at(e){(!e.__d&&(e.__d=!0)&&me.push(e)&&!nn.__r++||lt!=U.debounceRendering)&&((lt=U.debounceRendering)||dt)(nn)}function nn(){try{for(var e,n=1;me.length;)me.length>n&&me.sort(pt),e=me.shift(),n=me.length,Rr(e)}finally{me.length=nn.__r=0}}function vt(e,n,t,u,o,a,i,r,c,f,d){var h,l,D,g,F,b,s,p=u&&u.__k||en,y=n.length;for(c=Mr(t,n,p,c,y),h=0;h<y;h++)(D=t.__k[h])!=null&&(l=D.__i!=-1&&p[D.__i]||mt,D.__i=h,b=gt(e,D,l,o,a,i,r,c,f,d),g=D.__e,D.ref&&l.ref!=D.ref&&(l.ref&&yn(l.ref,null,D),d.push(D.ref,D.__c||g,D)),F==null&&g!=null&&(F=g),(s=!!(4&D.__u))||l.__k===D.__k?(c=_t(D,c,e,s),s&&l.__e&&(l.__e=null)):typeof D.type=="function"&&b!==void 0?c=b:g&&(c=g.nextSibling),D.__u&=-7);return t.__e=F,c}function Mr(e,n,t,u,o){var a,i,r,c,f,d=t.length,h=d,l=0;for(e.__k=new Array(o),a=0;a<o;a++)(i=n[a])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[a]=Dn(null,i,null,null,null):tn(i)?i=e.__k[a]=Dn(Te,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[a]=Dn(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[a]=i,c=a+l,i.__=e,i.__b=e.__b+1,r=null,(f=i.__i=Pr(i,t,c,h))!=-1&&(h--,(r=t[f])&&(r.__u|=2)),r==null||r.__v==null?(f==-1&&(o>d?l--:o<d&&l++),typeof i.type!="function"&&(i.__u|=4)):f!=c&&(f==c-1?l--:f==c+1?l++:(f>c?l--:l++,i.__u|=4))):e.__k[a]=null;if(h)for(a=0;a<d;a++)(r=t[a])!=null&&(2&r.__u)==0&&(r.__e==u&&(u=Le(r)),Et(r,r));return u}function _t(e,n,t,u){var o,a;if(typeof e.type=="function"){for(o=e.__k,a=0;o&&a<o.length;a++)o[a]&&(o[a].__=e,n=_t(o[a],n,t,u));return n}e.__e!=n&&(u&&(n&&e.type&&!n.parentNode&&(n=Le(e)),t.insertBefore(e.__e,n||null)),n=e.__e);do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function Pr(e,n,t,u){var o,a,i,r=e.key,c=e.type,f=n[t],d=f!=null&&(2&f.__u)==0;if(f===null&&r==null||d&&r==f.key&&c==f.type)return t;if(u>(d?1:0)){for(o=t-1,a=t+1;o>=0||a<n.length;)if((f=n[i=o>=0?o--:a++])!=null&&(2&f.__u)==0&&r==f.key&&c==f.type)return i}return-1}function it(e,n,t){n[0]=="-"?e.setProperty(n,t??""):e[n]=t==null?"":typeof t!="number"||Tr.test(n)?t:t+"px"}function Je(e,n,t,u,o){var a,i;e:if(n=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(n in u)t&&n in t||it(e.style,n,"");if(t)for(n in t)u&&t[n]==u[n]||it(e.style,n,t[n])}else if(n[0]=="o"&&n[1]=="n")a=n!=(n=n.replace(ht,"$1")),i=n.toLowerCase(),n=i in e||n=="onFocusOut"||n=="onFocusIn"?i.slice(2):n.slice(2),e.l||(e.l={}),e.l[n+a]=t,t?u?t[We]=u[We]:(t[We]=gn,e.addEventListener(n,a?_n:vn,a)):e.removeEventListener(n,a?_n:vn,a);else{if(o=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in e)try{e[n]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&n[4]!="-"?e.removeAttribute(n):e.setAttribute(n,n=="popover"&&t==1?"":t))}}function st(e){return function(n){if(this.l){var t=this.l[n.type+e];if(n[Ze]==null)n[Ze]=gn++;else if(n[Ze]<t[We])return;return t(U.event?U.event(n):n)}}}function gt(e,n,t,u,o,a,i,r,c,f){var d,h,l,D,g,F,b,s,p,y,C,E,w,R,x,M,L=n.type;if(n.constructor!==void 0)return null;128&t.__u&&(c=!!(32&t.__u),a=[r=n.__e=t.__e]),(d=U.__b)&&d(n);e:if(typeof L=="function"){h=i.length;try{if(p=n.props,y=L.prototype&&L.prototype.render,C=(d=L.contextType)&&u[d.__c],E=d?C?C.props.value:d.__:u,t.__c?s=(l=n.__c=t.__c).__=l.__E:(y?n.__c=l=new L(p,E):(n.__c=l=new Qe(p,E),l.constructor=L,l.render=Nr),C&&C.sub(l),l.state||(l.state={}),l.__n=u,D=l.__d=!0,l.__h=[],l._sb=[]),y&&l.__s==null&&(l.__s=l.state),y&&L.getDerivedStateFromProps!=null&&(l.__s==l.state&&(l.__s=ie({},l.__s)),ie(l.__s,L.getDerivedStateFromProps(p,l.__s))),g=l.props,F=l.state,l.__v=n,D)y&&L.getDerivedStateFromProps==null&&l.componentWillMount!=null&&l.componentWillMount(),y&&l.componentDidMount!=null&&l.__h.push(l.componentDidMount);else{if(y&&L.getDerivedStateFromProps==null&&p!==g&&l.componentWillReceiveProps!=null&&l.componentWillReceiveProps(p,E),n.__v==t.__v||!l.__e&&l.shouldComponentUpdate!=null&&l.shouldComponentUpdate(p,l.__s,E)===!1){n.__v!=t.__v&&(l.props=p,l.state=l.__s,l.__d=!1),n.__e=t.__e,n.__k=t.__k,n.__k.some(function(z){z&&(z.__=n)}),en.push.apply(l.__h,l._sb),l._sb=[],l.__h.length&&i.push(l);break e}l.componentWillUpdate!=null&&l.componentWillUpdate(p,l.__s,E),y&&l.componentDidUpdate!=null&&l.__h.push(function(){l.componentDidUpdate(g,F,b)})}if(l.context=E,l.props=p,l.__P=e,l.__e=!1,w=U.__r,R=0,y)l.state=l.__s,l.__d=!1,w&&w(n),d=l.render(l.props,l.state,l.context),en.push.apply(l.__h,l._sb),l._sb=[];else do l.__d=!1,w&&w(n),d=l.render(l.props,l.state,l.context),l.state=l.__s;while(l.__d&&++R<25);l.state=l.__s,l.getChildContext!=null&&(u=ie(ie({},u),l.getChildContext())),y&&!D&&l.getSnapshotBeforeUpdate!=null&&(b=l.getSnapshotBeforeUpdate(g,F)),x=d!=null&&d.type===Te&&d.key==null?yt(d.props.children):d,r=vt(e,tn(x)?x:[x],n,t,u,o,a,i,r,c,f),l.base=n.__e,n.__u&=-161,l.__h.length&&i.push(l),s&&(l.__E=l.__=null)}catch(z){if(i.length=h,n.__v=null,c||a!=null){if(z.then){for(n.__u|=c?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;a!=null&&(a[a.indexOf(r)]=null),n.__e=r}else if(a!=null)for(M=a.length;M--;)Fn(a[M])}else n.__e=t.__e;n.__k==null&&(n.__k=t.__k||[]),z.then||Ft(n),U.__e(z,n,t)}}else a==null&&n.__v==t.__v?(n.__k=t.__k,n.__e=t.__e):r=n.__e=Or(t.__e,n,t,u,o,a,i,c,f);return(d=U.diffed)&&d(n),128&n.__u?void 0:r}function Ft(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Ft))}function Ir(e,n,t){for(var u=0;u<t.length;u++)yn(t[u],t[++u],t[++u]);U.__c&&U.__c(n,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){U.__e(a,o.__v)}})}function yt(e){return typeof e!="object"||e==null||e.__b>0?e:tn(e)?e.map(yt):e.constructor!==void 0?null:ie({},e)}function Or(e,n,t,u,o,a,i,r,c){var f,d,h,l,D,g,F,b=t.props||mt,s=n.props,p=n.type;if(p=="svg"?o="http://www.w3.org/2000/svg":p=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a!=null){for(f=0;f<a.length;f++)if((D=a[f])&&"setAttribute"in D==!!p&&(p?D.localName==p:D.nodeType==3)){e=D,a[f]=null;break}}if(e==null){if(p==null)return document.createTextNode(s);e=document.createElementNS(o,p,s.is&&s),r&&(U.__m&&U.__m(n,a),r=!1),a=null}if(p==null)b===s||r&&e.data==s||(e.data=s);else{if(a=p=="textarea"&&s.defaultValue!=null?null:a&&ct.call(e.childNodes),!r&&a!=null)for(b={},f=0;f<e.attributes.length;f++)b[(D=e.attributes[f]).name]=D.value;for(f in b)D=b[f],f=="dangerouslySetInnerHTML"?h=D:f=="children"||f in s||f=="value"&&"defaultValue"in s||f=="checked"&&"defaultChecked"in s||Je(e,f,null,D,o);for(f in s)D=s[f],f=="children"?l=D:f=="dangerouslySetInnerHTML"?d=D:f=="value"?g=D:f=="checked"?F=D:r&&typeof D!="function"||b[f]===D||Je(e,f,D,b[f],o);if(d)r||h&&(d.__html==h.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),n.__k=[];else if(h&&(e.innerHTML=""),vt(n.type=="template"?e.content:e,tn(l)?l:[l],n,t,u,p=="foreignObject"?"http://www.w3.org/1999/xhtml":o,a,i,a?a[0]:t.__k&&Le(t,0),r,c),a!=null)for(f=a.length;f--;)Fn(a[f]);r&&p!="textarea"||(f="value",p=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[f]||p=="progress"&&!g||p=="option"&&g!=b[f])&&Je(e,f,g,b[f],o),f="checked",F!=null&&F!=e[f]&&Je(e,f,F,b[f],o))}return e}function yn(e,n,t){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&n==null||(e.__u=e(n))}else e.current=n}catch(o){U.__e(o,t)}}function Et(e,n,t){var u,o;if(U.unmount&&U.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||yn(u,null,n)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(a){U.__e(a,n)}u.base=u.__P=u.__n=null}if(u=e.__k)for(o=0;o<u.length;o++)u[o]&&Et(u[o],n,t||typeof e.type!="function");t||Fn(e.__e),e.__c=e.__=e.__e=void 0}function Nr(e,n,t){return this.constructor(e,t)}ct=en.slice,U={__e:function(e,n,t,u){for(var o,a,i;n=n.__;)if((o=n.__c)&&!o.__)try{if((a=o.constructor)&&a.getDerivedStateFromError!=null&&(o.setState(a.getDerivedStateFromError(e)),i=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,u||{}),i=o.__d),i)return o.__E=o}catch(r){e=r}throw e}},ft=0,Br=function(e){return e!=null&&e.constructor===void 0},Qe.prototype.setState=function(e,n){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ie({},this.state),typeof e=="function"&&(e=e(ie({},t),this.props)),e&&ie(t,e),e!=null&&this.__v&&(n&&this._sb.push(n),at(this))},Qe.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),at(this))},Qe.prototype.render=Te,me=[],dt=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,pt=function(e,n){return e.__v.__b-n.__v.__b},nn.__r=0,mn=Math.random().toString(8),Ze="__d"+mn,We="__a"+mn,ht=/(PointerCapture)$|Capture$/i,gn=0,vn=st(!1),_n=st(!0),Lr=0;var Wr=Object.create,Cn=Object.defineProperty,Gr=Object.getOwnPropertyDescriptor,St=Object.getOwnPropertyNames,jr=Object.getPrototypeOf,Hr=Object.prototype.hasOwnProperty,on=(e,n)=>function(){return n||(0,e[St(e)[0]])((n={exports:{}}).exports,n),n.exports},zr=(e,n)=>{for(var t in n)Cn(e,t,{get:n[t],enumerable:!0})},Xr=(e,n,t,u)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of St(n))!Hr.call(e,o)&&o!==t&&Cn(e,o,{get:()=>n[o],enumerable:!(u=Gr(n,o))||u.enumerable});return e},Vr=(e,n,t)=>(t=e!=null?Wr(jr(e)):{},Xr(Cn(t,"default",{value:e,enumerable:!0}),e)),$r=on({"node_modules/inline-style-parser/cjs/index.js"(e,n){var t=/\\/\\*[^*]*\\*+([^/*][^*]*\\*+)*\\//g,u=/\\n/g,o=/^\\s*/,a=/^(\\*?[-#/*\\\\\\w]+(\\[[0-9a-z_-]+\\])?)\\s*/,i=/^:\\s*/,r=/^((?:\'(?:\\\\\'|.)*?\'|"(?:\\\\"|.)*?"|\\([^)]*?\\)|[^};])+)/,c=/^[;\\s]*/,f=/^\\s+|\\s+$/g,d=`\n`,h="/",l="*",D="",g="comment",F="declaration";function b(p,y){if(typeof p!="string")throw new TypeError("First argument must be a string");if(!p)return[];y=y||{};var C=1,E=1;function w(T){var _=T.match(u);_&&(C+=_.length);var k=T.lastIndexOf(d);E=~k?T.length-k:E+T.length}function R(){var T={line:C,column:E};return function(_){return _.position=new x(T),z(),_}}function x(T){this.start=T,this.end={line:C,column:E},this.source=y.source}x.prototype.content=p;function M(T){var _=new Error(y.source+":"+C+":"+E+": "+T);if(_.reason=T,_.filename=y.source,_.line=C,_.column=E,_.source=p,!y.silent)throw _}function L(T){var _=T.exec(p);if(_){var k=_[0];return w(k),p=p.slice(k.length),_}}function z(){L(o)}function ce(T){var _;for(T=T||[];_=Me();)_!==!1&&T.push(_);return T}function Me(){var T=R();if(!(h!=p.charAt(0)||l!=p.charAt(1))){for(var _=2;D!=p.charAt(_)&&(l!=p.charAt(_)||h!=p.charAt(_+1));)++_;if(_+=2,D===p.charAt(_-1))return M("End of comment missing");var k=p.slice(2,_-2);return E+=2,w(k),p=p.slice(_),E+=2,T({type:g,comment:k})}}function ze(){var T=R(),_=L(a);if(_){if(Me(),!L(i))return M("property missing \':\'");var k=L(r),I=T({type:F,property:s(_[0].replace(t,D)),value:k?s(k[0].replace(t,D)):D});return L(c),I}}function Ae(){var T=[];ce(T);for(var _;_=ze();)_!==!1&&(T.push(_),ce(T));return T}return z(),Ae()}function s(p){return p?p.replace(f,D):D}n.exports=b}}),Yr=on({"node_modules/style-to-object/cjs/index.js"(e){var n=e&&e.__importDefault||function(o){return o&&o.__esModule?o:{default:o}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=u;var t=n($r());function u(o,a){let i=null;if(!o||typeof o!="string")return i;let r=(0,t.default)(o),c=typeof a=="function";return r.forEach(f=>{if(f.type!=="declaration")return;let{property:d,value:h}=f;c?a(d,h,f):h&&(i=i||{},i[d]=h)}),i}}}),qr=on({"node_modules/style-to-js/cjs/utilities.js"(e){Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var n=/^--[a-zA-Z0-9_-]+$/,t=/-([a-z])/g,u=/^[^-]+$/,o=/^-(webkit|moz|ms|o|khtml)-/,a=/^-(ms)-/,i=function(d){return!d||u.test(d)||n.test(d)},r=function(d,h){return h.toUpperCase()},c=function(d,h){return"".concat(h,"-")},f=function(d,h){return h===void 0&&(h={}),i(d)?d:(d=d.toLowerCase(),h.reactCompat?d=d.replace(a,c):d=d.replace(o,c),d.replace(t,r))};e.camelCase=f}}),Kr=on({"node_modules/style-to-js/cjs/index.js"(e,n){var t=e&&e.__importDefault||function(i){return i&&i.__esModule?i:{default:i}},u=t(Yr()),o=qr();function a(i,r){var c={};return!i||typeof i!="string"||(0,u.default)(i,function(f,d){f&&d&&(c[(0,o.camelCase)(f,r)]=d)}),c}a.default=a,n.exports=a}});var yo=Object.hasOwnProperty;function De(e){let n=Qr(Zr(e,"index"),!0);return n.length===0?"/":n}function wt(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function An(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Sn(e,n){let t=n??An(),u=e.startsWith("/")?e:"/"+e;return t+u}function Jr(e,n){return e===n||e.endsWith("/"+n)}function Zr(e,n){return Jr(e,n)&&(e=e.slice(0,-n.length)),e}function Qr(e,n){return e.startsWith("/")&&(e=e.substring(1)),!n&&e.endsWith("/")&&(e=e.slice(0,-1)),e}var eo={\\u0142:"l",\\u0141:"L",\\u00F8:"o",\\u00D8:"O",\\u0111:"d",\\u0110:"D",\\u00F0:"d",\\u00D0:"D",\\u0127:"h",\\u0126:"H",\\u0167:"t",\\u0166:"T",\\u0140:"l",\\u013F:"L",\\u0131:"i",\\u019A:"l",\\u0180:"b",\\u0268:"i",\\u0289:"u",\\u00DF:"ss","\\u1E9E":"SS",\\u00E6:"ae",\\u00C6:"AE",\\u0153:"oe",\\u0152:"OE",\\u00FE:"th",\\u00DE:"Th"},Eo=new RegExp(`[${Object.keys(eo).join("")}]`,"gu");function kt(e){for(;e.firstChild;)e.removeChild(e.firstChild)}var Ge=class{constructor(e,n,t){this.normal=n,this.property=e,t&&(this.space=t)}};Ge.prototype.normal={};Ge.prototype.property={};Ge.prototype.space=void 0;function Bt(e,n){let t={},u={};for(let o of e)Object.assign(t,o.property),Object.assign(u,o.normal);return new Ge(t,u,n)}function xt(e){return e.toLowerCase()}var q=class{constructor(e,n){this.attribute=n,this.property=e}};q.prototype.attribute="";q.prototype.booleanish=!1;q.prototype.boolean=!1;q.prototype.commaOrSpaceSeparated=!1;q.prototype.commaSeparated=!1;q.prototype.defined=!1;q.prototype.mustUseProperty=!1;q.prototype.number=!1;q.prototype.overloadedBoolean=!1;q.prototype.property="";q.prototype.spaceSeparated=!1;q.prototype.space=void 0;var rn={};zr(rn,{boolean:()=>S,booleanish:()=>G,commaOrSpaceSeparated:()=>Y,commaSeparated:()=>xe,number:()=>m,overloadedBoolean:()=>xn,spaceSeparated:()=>P});var no=0,S=be(),G=be(),xn=be(),m=be(),P=be(),xe=be(),Y=be();function be(){return 2**++no}var En=Object.keys(rn),Lt=class extends q{constructor(e,n,t,u){let o=-1;if(super(e,n),bt(this,"space",u),typeof t=="number")for(;++o<En.length;){let a=En[o];bt(this,En[o],(t&rn[a])===rn[a])}}};Lt.prototype.defined=!0;function bt(e,n,t){t&&(e[n]=t)}function Re(e){let n={},t={};for(let[u,o]of Object.entries(e.properties)){let a=new Lt(u,e.transform(e.attributes||{},u),o,e.space);e.mustUseProperty&&e.mustUseProperty.includes(u)&&(a.mustUseProperty=!0),n[u]=a,t[xt(u)]=u,t[xt(a.attribute)]=u}return new Ge(n,t,e.space)}var Tt=Re({properties:{ariaActiveDescendant:null,ariaAtomic:G,ariaAutoComplete:null,ariaBusy:G,ariaChecked:G,ariaColCount:m,ariaColIndex:m,ariaColSpan:m,ariaControls:P,ariaCurrent:null,ariaDescribedBy:P,ariaDetails:null,ariaDisabled:G,ariaDropEffect:P,ariaErrorMessage:null,ariaExpanded:G,ariaFlowTo:P,ariaGrabbed:G,ariaHasPopup:null,ariaHidden:G,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:P,ariaLevel:m,ariaLive:null,ariaModal:G,ariaMultiLine:G,ariaMultiSelectable:G,ariaOrientation:null,ariaOwns:P,ariaPlaceholder:null,ariaPosInSet:m,ariaPressed:G,ariaReadOnly:G,ariaRelevant:null,ariaRequired:G,ariaRoleDescription:P,ariaRowCount:m,ariaRowIndex:m,ariaRowSpan:m,ariaSelected:G,ariaSetSize:m,ariaSort:null,ariaValueMax:m,ariaValueMin:m,ariaValueNow:m,ariaValueText:null,role:null},transform(e,n){return n==="role"?n:"aria-"+n.slice(4).toLowerCase()}});function Rt(e,n){return n in e?e[n]:n}function Mt(e,n){return Rt(e,n.toLowerCase())}var to=Re({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:xe,acceptCharset:P,accessKey:P,action:null,allow:null,allowFullScreen:S,allowPaymentRequest:S,allowUserMedia:S,alpha:S,alt:null,as:null,async:S,autoCapitalize:null,autoComplete:P,autoFocus:S,autoPlay:S,blocking:P,capture:null,charSet:null,checked:S,cite:null,className:P,closedBy:null,colorSpace:null,cols:m,colSpan:m,command:null,commandFor:null,content:null,contentEditable:G,controls:S,controlsList:P,coords:m|xe,crossOrigin:null,data:null,dateTime:null,decoding:null,default:S,defer:S,dir:null,dirName:null,disabled:S,download:xn,draggable:G,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:S,formTarget:null,headers:P,height:m,hidden:xn,high:m,href:null,hrefLang:null,htmlFor:P,httpEquiv:P,id:null,imageSizes:null,imageSrcSet:null,inert:S,inputMode:null,integrity:null,is:null,isMap:S,itemId:null,itemProp:P,itemRef:P,itemScope:S,itemType:P,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:S,low:m,manifest:null,max:null,maxLength:m,media:null,method:null,min:null,minLength:m,multiple:S,muted:S,name:null,nonce:null,noModule:S,noValidate:S,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:S,optimum:m,pattern:null,ping:P,placeholder:null,playsInline:S,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:S,referrerPolicy:null,rel:P,required:S,reversed:S,rows:m,rowSpan:m,sandbox:P,scope:null,scoped:S,seamless:S,selected:S,shadowRootClonable:S,shadowRootCustomElementRegistry:S,shadowRootDelegatesFocus:S,shadowRootMode:null,shadowRootSerializable:S,shape:null,size:m,sizes:null,slot:null,span:m,spellCheck:G,src:null,srcDoc:null,srcLang:null,srcSet:null,start:m,step:null,style:null,tabIndex:m,target:null,title:null,translate:null,type:null,typeMustMatch:S,useMap:null,value:G,width:m,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:P,axis:null,background:null,bgColor:null,border:m,borderColor:null,bottomMargin:m,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:S,declare:S,event:null,face:null,frame:null,frameBorder:null,hSpace:m,leftMargin:m,link:null,longDesc:null,lowSrc:null,marginHeight:m,marginWidth:m,noResize:S,noHref:S,noShade:S,noWrap:S,object:null,profile:null,prompt:null,rev:null,rightMargin:m,rules:null,scheme:null,scrolling:G,standby:null,summary:null,text:null,topMargin:m,valueType:null,version:null,vAlign:null,vLink:null,vSpace:m,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:S,disablePictureInPicture:S,disableRemotePlayback:S,exportParts:xe,part:P,prefix:null,property:null,results:m,security:null,unselectable:null},space:"html",transform:Mt}),ro=Re({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:Y,accentHeight:m,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:m,amplitude:m,arabicForm:null,ascent:m,attributeName:null,attributeType:null,azimuth:m,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:m,by:null,calcMode:null,capHeight:m,className:P,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:m,diffuseConstant:m,direction:null,display:null,dur:null,divisor:m,dominantBaseline:null,download:S,dx:null,dy:null,edgeMode:null,editable:null,elevation:m,enableBackground:null,end:null,event:null,exponent:m,externalResourcesRequired:null,fill:null,fillOpacity:m,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:xe,g2:xe,glyphName:xe,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:m,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:m,horizOriginX:m,horizOriginY:m,id:null,ideographic:m,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:m,k:m,k1:m,k2:m,k3:m,k4:m,kernelMatrix:Y,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:m,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:m,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:m,overlineThickness:m,paintOrder:null,panose1:null,path:null,pathLength:m,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:P,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:m,pointsAtY:m,pointsAtZ:m,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:Y,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:Y,rev:Y,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:Y,requiredFeatures:Y,requiredFonts:Y,requiredFormats:Y,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:m,specularExponent:m,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:m,strikethroughThickness:m,string:null,stroke:null,strokeDashArray:Y,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:m,strokeOpacity:m,strokeWidth:null,style:null,surfaceScale:m,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:Y,tabIndex:m,tableValues:null,target:null,targetX:m,targetY:m,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:Y,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:m,underlineThickness:m,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:m,values:null,vAlphabetic:m,vMathematical:m,vectorEffect:null,vHanging:m,vIdeographic:m,version:null,vertAdvY:m,vertOriginX:m,vertOriginY:m,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:m,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Rt}),Pt=Re({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,n){return"xlink:"+n.slice(5).toLowerCase()}}),It=Re({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Mt}),Ot=Re({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,n){return"xml:"+n.slice(3).toLowerCase()}});var xo=Bt([Tt,to,Pt,It,Ot],"html"),bo=Bt([Tt,ro,Pt,It,Ot],"svg");var Co=Vr(Kr()),Ao=oo("start");function oo(e){return n;function n(t){let u=t&&t.position&&t.position[e]||{};if(typeof u.line=="number"&&u.line>0&&typeof u.column=="number"&&u.column>0)return{line:u.line,column:u.column,offset:typeof u.offset=="number"&&u.offset>-1?u.offset:void 0}}}function uo(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?Ct(e.position):"start"in e||"end"in e?Ct(e):"line"in e||"column"in e?bn(e):""}function bn(e){return At(e&&e.line)+":"+At(e&&e.column)}function Ct(e){return bn(e&&e.start)+"-"+bn(e&&e.end)}function At(e){return e&&typeof e=="number"?e:1}var K=class extends Error{constructor(e,n,t){super(),typeof n=="string"&&(t=n,n=void 0);let u="",o={},a=!1;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof e=="string"?u=e:!o.cause&&e&&(a=!0,u=e.message,o.cause=e),!o.ruleId&&!o.source&&typeof t=="string"){let r=t.indexOf(":");r===-1?o.ruleId=t:(o.source=t.slice(0,r),o.ruleId=t.slice(r+1))}if(!o.place&&o.ancestors&&o.ancestors){let r=o.ancestors[o.ancestors.length-1];r&&(o.place=r.position)}let i=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=i?i.column:void 0,this.fatal=void 0,this.file="",this.message=u,this.line=i?i.line:void 0,this.name=uo(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=a&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};K.prototype.file="";K.prototype.name="";K.prototype.reason="";K.prototype.message="";K.prototype.stack="";K.prototype.column=void 0;K.prototype.line=void 0;K.prototype.ancestors=void 0;K.prototype.cause=void 0;K.prototype.fatal=void 0;K.prototype.place=void 0;K.prototype.ruleId=void 0;K.prototype.source=void 0;var So={}.hasOwnProperty;function Nt(e,n=[.5,.5,.5]){let t=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(t)return[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let o=u[1]??"";return o.length===3&&(o=o.replace(/./g,"$&$&")),[parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255]}return n}function wn(e,n,t){return[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t]}function lo(e,n,t){let u=e.map((d,h)=>h).sort((d,h)=>(n[h]??0)-(n[d]??0)),o=new Array(e.length).fill(0),a=new Array(e.length).fill(0),i=0,r=0,c=0,f=0;for(let d of u){let h=e[d]??0,l=n[d]??0;i>0&&i+h>t&&(r+=c,i=0,c=0),o[d]=i,a[d]=r,i+=h,c=Math.max(c,l),f=Math.max(f,i)}return{x:o,y:a,width:f,height:r+c}}var un=4;function Ut(e,n,t,u,o,a=2){let i=document.createElement("canvas"),r=i.getContext("2d");if(!r)throw new Error("2D canvas unavailable for graph labels");let c=Math.min(4,Math.max(1,a)*Math.max(u,1));for(;;){let f=n*c;r.font=`${f}px ${t}`;let d=r.measureText("Mg"),h=d.fontBoundingBoxAscent||f*.8,l=d.fontBoundingBoxDescent||f*.25,D=Math.ceil(h+l),g=e.map(s=>Math.ceil(r.measureText(s).width)),F=lo(g.map(s=>s+2*un),g.map(()=>D+2*un),o);if((F.width>o||F.height>o)&&c>.25){c*=.75;continue}i.width=Math.max(1,Math.min(o,F.width)),i.height=Math.max(1,Math.min(o,F.height)),r.font=`${f}px ${t}`,r.fillStyle="#fff",r.textBaseline="alphabetic";let b=e.map((s,p)=>{let y=(F.x[p]??0)+un,C=(F.y[p]??0)+un,E=g[p]??0;return r.fillText(s,y,C+h),{u0:y/i.width,v0:C/i.height,u1:(y+E)/i.width,v1:(C+D)/i.height,w:E/c,h:D/c}});return{canvas:i,rects:b,scale:c}}}var se={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:2.5},je={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250};function ve(e,n,t){return Math.min(t,Math.max(n,e))}function kn(e){return(Math.pow(.01,1-ve(e,0,1))-.01)/(1-.01)}function Wt(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Gt(e,n){return n*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function jt(e,n){return ve(Math.log2(e)+1-n,0,1)}function Ht(e){let{data:n,externalLinks:t,slug:u,depth:o,showTags:a,removeTags:i,nodeSize:r}=e,c=[],f=new Set,d=[],h=new Set(n.keys());function l(y,C){let E=y+`\n`+C;y===C||f.has(E)||(f.add(E),c.push({source:y,target:C}))}n.forEach((y,C)=>{for(let E of y.links??[]){let w=De(E);h.has(w)&&l(C,w)}if(a)for(let E of y.tags??[]){if(i.includes(E))continue;let w=De("tags/"+E);d.includes(w)||d.push(w),l(C,w)}});let D=new Map;for(let y in t){let C=De(y);if(h.has(C))for(let E of t[y]??[])!E||typeof E.url!="string"||(D.has(E.url)||D.set(E.url,E.text||E.url),l(C,E.url))}let g=new Map;for(let y of c)g.set(y.source,(g.get(y.source)??0)+1),g.set(y.target,(g.get(y.target)??0)+1);let F=new Set;if(o>=0){let y=[u],C=new Set([u]);for(let E=0;E<=o&&y.length>0;E++){let w=[];for(let R of y){F.add(R);for(let x of c)x.source===R&&!C.has(x.target)&&(C.add(x.target),w.push(x.target)),x.target===R&&!C.has(x.source)&&(C.add(x.source),w.push(x.source))}y=w}}else h.forEach(y=>F.add(y)),d.forEach(y=>F.add(y)),D.forEach((y,C)=>F.add(C));let b=[],s=new Map;F.forEach(y=>{let C=D.has(y),E=!C&&y.startsWith("tags/"),w=C?D.get(y)??y:E?"#"+y.substring(5):n.get(y)?.title||y,R={id:y,text:w,tags:E||C?[]:n.get(y)?.tags??[],external:C,tag:E,radius:Gt(g.get(y)??0,r)};b.push(R),s.set(y,R)});let p=[];for(let y of c){let C=s.get(y.source),E=s.get(y.target);C&&E&&p.push({source:C,target:E})}return{nodes:b,links:p,linkKeys:f}}function zt(e,n,t){let u=e.forceLink(n.links).distance(t.linkDistance),o=u.strength();return u.strength((a,i,r)=>t.linkStrength*o(a,i,r)),e.forceSimulation(n.nodes).force("charge",e.forceManyBody().strength(t.chargeStrength).distanceMin(30)).force("x",e.forceX(0).strength(t.centreStrength)).force("y",e.forceY(0).strength(t.centreStrength)).force("link",u).force("collide",e.forceCollide(a=>Math.max(60,a.radius)).strength(.5))}function Xt(e,n,t){let u=Math.min(e.margin,e.width/2,e.height/2);return[Math.min(Math.max(n,u),e.width-u),Math.min(Math.max(t,u),e.height-u)]}function Vt(e,n,t){let u=Math.min(e.margin,e.width/2,e.height/2),o=1/0;return n>1e-9?o=Math.min(o,(e.width-u-e.cx)/n):n<-1e-9&&(o=Math.min(o,(e.cx-u)/-n)),t>1e-9?o=Math.min(o,(e.height-u-e.cy)/t):t<-1e-9&&(o=Math.min(o,(e.cy-u)/-t)),Math.max(o,1e-6)}function $t(e){return Math.max(1,e.magnification)}function Yt(e,n,t,u={x:0,y:0,scale:1}){let o=$t(e),a=n-e.cx,i=t-e.cy,r=Math.hypot(a,i);if(r<1e-9)return u.x=e.cx,u.y=e.cy,u.scale=o,u;let c=a/r,f=i/r,d=Vt(e,c,f),h=r/d,l,D;if(e.mode==="focus"){h=Math.min(h,1);let g=(o-1)*h+1;l=o*h/g,D=o/(g*g)}else l=Math.tanh(o*h),D=o*(1-l*l);return u.x=e.cx+c*l*d,u.y=e.cy+f*l*d,u.scale=Math.sqrt(D*(l/h)),u}function qt(e,n,t){let u=$t(e),o=n-e.cx,a=t-e.cy,i=Math.hypot(o,a);if(i<1e-9)return[e.cx,e.cy];let r=o/i,c=a/i,f=Vt(e,r,c),d;if(e.mode==="focus"){let h=Math.min(i/f,1);d=h/(u-(u-1)*h)}else{let h=Math.min(i/f,.999999999);d=Math.atanh(h)/u}return[e.cx+r*d*f,e.cy+c*d*f]}function Kt(e,n=3){let t=Math.min(1,Math.max(0,(e-n/2)/(n/2)));return t*t*(3-2*t)}var He=`\nuniform vec3 u_view;   // zoom k, translate x, translate y (CSS pixels)\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 world) {\n  vec2 screen = world * u_view.x + u_view.yz;\n  vec2 clip = screen / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Jt=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_c0;\nlayout(location = 5) in vec3 a_c1;\nlayout(location = 6) in vec3 a_tone;\nlayout(location = 7) in vec2 a_vis;\n${He}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_c0;\nflat out vec3 v_c1;\nflat out vec3 v_tone;\nflat out vec2 v_vis;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_c0 = a_c0;\n  v_c1 = a_c1;\n  v_tone = a_tone;\n  v_vis = a_vis;\n}`,Zt=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_c0;\nflat in vec3 v_c1;\nflat in vec3 v_tone;\nflat in vec2 v_vis;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  vec3 col;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n    col = v_c0;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    // Node colour at each end, so links grow out of their nodes, easing into the link tone.\n    col = mix(mix(v_c0, v_c1, smoothstep(0.0, 1.0, h)), v_tone, 0.65 * (1.0 - flare));\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  outColor = vec4(col * w, w);\n}`,Qt=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,er=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;       // CSS pixels\nuniform float u_pxPerWorld;  // device pixels per scene unit\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_pxPerWorld, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,nr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${He}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,tr=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,rr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${He}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,or=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,ur=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${He}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,lr=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,ar=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${He}\nout vec2 v_uv;\nflat out float v_alpha;\nvoid main() {\n  gl_Position = toClip(a_rect.xy + a_corner * a_rect.zw);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,ir=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  outColor = vec4(u_color * a, a);\n}`;var Ce=class{constructor(n,t=64){Ue(this,"stride",n);Ue(this,"data");Ue(this,"count",0);this.data=new Float32Array(n*t)}reset(){this.count=0}alloc(){let n=this.count*this.stride;if(n+this.stride>this.data.length){let t=new Float32Array(this.data.length*2);t.set(this.data),this.data=t}return this.count++,n}view(){return this.data.subarray(0,this.count*this.stride)}},Bn=18,Ln=8,Tn=9,Rn=12,Mn=9,cr=0,fr=1,ao=5;function Pn(){return{view:{k:1,x:0,y:0},membrane:null,lineHalfWidth:0,labelColor:[0,0,0],field:new Ce(Bn),lines:new Ce(Ln),arrows:new Ce(Tn),nodes:new Ce(Rn),labels:new Ce(Mn)}}function io(e){return Math.sqrt(Math.min(e,2))}function dr(e,n,t){let u=io(n.k);for(let o of e){let a=o.screen;Yt(t,(o.sim.x??0)*n.k+n.x,(o.sim.y??0)*n.k+n.y,a),a.scale*=u,a.visibility=Kt(o.sim.radius*a.scale)}}function pr(e,n,t){let u=new Set;for(let o of n)o.active=t!==null&&(o.source.sim.id===t||o.target.sim.id===t),o.active&&(u.add(o.source.sim.id),u.add(o.target.sim.id));t!==null&&u.add(t);for(let o of e)o.active=u.has(o.sim.id)}function ln(e,n,t){let u=null,o=1/0;for(let a of e){if(a.screen.visibility<.5)continue;let i=Math.hypot(n-a.screen.x,t-a.screen.y);i<a.sim.radius*a.screen.scale+4&&i<o&&(u=a,o=i)}return u}function ae(e,n,t){e[n]=t[0],e[n+1]=t[1],e[n+2]=t[2]}var _e=.001;function hr(e,n=Pn()){let{nodes:t,links:u,hoveredId:o,options:a,palette:i}=e,r=o!==null,c=h=>h.sim.radius*h.screen.scale;n.labelColor=i.dark,n.field.reset(),n.lines.reset(),n.arrows.reset(),n.nodes.reset(),n.labels.reset();let f=h=>r&&a.focusOnHover&&!h.active;if(a.organic){let h=l=>f(l)?wn(l.color,i.light,.8):l.color;n.membrane={blend:ao*a.organicBlend,edgeWidth:Math.max(a.linkThickness,.5)/2,glow:a.organicGlow},n.lineHalfWidth=0;for(let l of t){let D=l.screen.visibility;if(D<=_e)continue;let g=n.field.alloc(),F=n.field.data,b=c(l),s=h(l);F[g]=0,F[g+1]=l.screen.x,F[g+2]=l.screen.y,F[g+3]=l.screen.x,F[g+4]=l.screen.y,F[g+5]=b,F[g+6]=b,ae(F,g+7,s),ae(F,g+10,s),ae(F,g+13,s),F[g+16]=D,F[g+17]=D}for(let l of u){if(!l.drawLine)continue;let D=l.source,g=l.target;if(D.screen.visibility<=_e&&g.screen.visibility<=_e)continue;let F=l.active?i.gray:i.lightgray;r&&!l.active&&(F=wn(F,i.light,.8));let b=n.field.alloc(),s=n.field.data;s[b]=1,s[b+1]=D.screen.x,s[b+2]=D.screen.y,s[b+3]=g.screen.x,s[b+4]=g.screen.y,s[b+5]=c(D)*.55,s[b+6]=c(g)*.55,ae(s,b+7,h(D)),ae(s,b+10,h(g)),ae(s,b+13,F),s[b+16]=D.screen.visibility,s[b+17]=g.screen.visibility}}else if(n.membrane=null,n.lineHalfWidth=a.linkThickness/2,a.linkThickness>0)for(let h=0;h<2;h++){let l=h===1,D=l?i.gray:i.lightgray,g=r&&!l?.2:1;for(let F of u){if(F.active!==l||!F.drawLine)continue;let b=Math.min(F.source.screen.visibility,F.target.screen.visibility);if(b<=_e)continue;let s=n.lines.alloc(),p=n.lines.data;p[s]=F.source.screen.x,p[s+1]=F.source.screen.y,p[s+2]=F.target.screen.x,p[s+3]=F.target.screen.y,ae(p,s+4,D),p[s+7]=g*b}}if(a.arrows){let h=2*Math.sqrt(a.linkThickness);for(let l=0;l<2;l++){let D=l===1,g=r&&!D?.2:1;for(let F of u){if(F.active!==D)continue;let b=F.source.screen,s=F.target.screen,p=Math.min(b.visibility,s.visibility);if(p<=_e)continue;let y=s.x-b.x,C=s.y-b.y,E=Math.hypot(y,C),w=c(F.target)+1;if(!(E>w+4*h))continue;let R=y/E,x=C/E,M=n.arrows.alloc(),L=n.arrows.data;L[M]=s.x-R*w,L[M+1]=s.y-x*w,L[M+2]=R,L[M+3]=x,L[M+4]=h,ae(L,M+5,i.gray),L[M+8]=g*p}}}for(let h of t){let l=h.screen.visibility;if(l<=_e)continue;let D=c(h),g=n.nodes.alloc(),F=n.nodes.data;F[g]=h.screen.x,F[g+1]=h.screen.y,F[g+2]=D,F[g+3]=h.shape,ae(F,g+4,h.fill),ae(F,g+7,h.stroke),F[g+10]=D*h.strokeFactor,F[g+11]=(f(h)?.2:1)*l}let d=null;for(let h of t){if(h.sim.id===o){d=h;continue}let l=jt(h.screen.scale,a.textFadeThreshold)*(f(h)?.2:1)*h.screen.visibility;l>_e&&sr(n,h,h.screen.scale,l)}return d&&d.screen.visibility>_e&&sr(n,d,Math.max(d.screen.scale,1),1),n}function sr(e,n,t,u){let o=n.label;if(!o||o.w<=0)return;let a=o.w*t,i=o.h*t,r=e.labels.alloc(),c=e.labels.data;c[r]=n.screen.x-a/2,c[r+1]=n.screen.y+n.sim.radius*n.screen.scale+5*t,c[r+2]=a,c[r+3]=i,c[r+4]=o.u0,c[r+5]=o.v0,c[r+6]=o.u1,c[r+7]=o.v1,c[r+8]=u}var co=["u_view","u_size"];function mr(e,n,t){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");for(let[o,a]of[[e.VERTEX_SHADER,n],[e.FRAGMENT_SHADER,t]]){let i=e.createShader(o);if(!i)throw new Error("could not create a WebGL shader");if(e.shaderSource(i,a),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(i));e.attachShader(u,i),e.deleteShader(i)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(u));return u}function Dr(e,n,t){let u={};for(let o of t)u[o]=e.getUniformLocation(n,o);return u}function vr(e,n,t){let u=[];function o(s){let p=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,p),e.bufferData(e.ARRAY_BUFFER,new Float32Array(s),e.STATIC_DRAW),u.push(p),p}let a=o([-1,-1,1,-1,-1,1,1,1]),i=o([0,0,1,0,0,1,1,1]),r=o([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function c(s,p,y,C,E,w){let R=mr(e,s,p),x=e.createVertexArray();e.bindVertexArray(x),e.bindBuffer(e.ARRAY_BUFFER,y),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let M=e.createBuffer();u.push(M),e.bindBuffer(e.ARRAY_BUFFER,M);for(let[L,z,ce]of E)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,z,e.FLOAT,!1,C*4,ce*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:R,vao:x,instances:M,u:Dr(e,R,[...co,...w])}}let f=c(nr,tr,a,Ln,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),d=c(rr,or,r,Tn,[[1,4,0],[2,1,4],[3,4,5]],[]),h=c(ur,lr,a,Rn,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),l=c(ar,ir,i,Mn,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color"]),D=e.createTexture();e.bindTexture(e.TEXTURE_2D,D),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let g=null,F=null,b=null;if(e.getExtension("EXT_color_buffer_float")){let s=e.createTexture();e.bindTexture(e.TEXTURE_2D,s),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,n,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let p=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,p),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let y=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),y){F={fbo:p,texture:s},g=c(Jt,Zt,a,Bn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,3,10],[6,3,13],[7,2,16]],["u_pad","u_blend","u_edge"]);let C=mr(e,Qt,er);b={program:C,vao:e.createVertexArray(),u:Dr(e,C,["u_field","u_blend","u_pxPerWorld","u_glow"])}}else e.deleteFramebuffer(p),e.deleteTexture(s)}return{buffers:u,field:g,fieldTarget:F,composite:b,line:f,arrow:d,node:h,label:l,atlas:D}}function fo(e,n){for(let t of n.buffers)e.deleteBuffer(t);for(let t of[n.field,n.line,n.arrow,n.node,n.label])t&&(e.deleteProgram(t.program),e.deleteVertexArray(t.vao));n.composite&&(e.deleteProgram(n.composite.program),e.deleteVertexArray(n.composite.vao)),n.fieldTarget&&(e.deleteFramebuffer(n.fieldTarget.fbo),e.deleteTexture(n.fieldTarget.texture)),e.deleteTexture(n.atlas)}function _r(e,n,t,u){let o=Math.max(1,Math.round(n*u)),a=Math.max(1,Math.round(t*u));e.width=o,e.height=a,e.style.width=n+"px",e.style.height=t+"px";let i=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!i)return null;let r=i,c=vr(r,o,a),f=null,d=!1;function h(){!c||!f||(r.bindTexture(r.TEXTURE_2D,c.atlas),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,f),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE))}function l(s){s.preventDefault(),c=null}function D(){if(!d)try{c=vr(r,o,a),h(),b.onRestored?.()}catch(s){console.error("[Graph] Could not restore WebGL:",s)}}e.addEventListener("webglcontextlost",l),e.addEventListener("webglcontextrestored",D);function g(s,p){r.bindBuffer(r.ARRAY_BUFFER,s.instances),r.bufferData(r.ARRAY_BUFFER,p.view(),r.DYNAMIC_DRAW)}function F(s,p){r.useProgram(s.program),r.uniform3f(s.u.u_view??null,p.view.k,p.view.x,p.view.y),r.uniform2f(s.u.u_size??null,n,t)}let b={canvas:e,get organicSupported(){return!!c?.field},maxTextureSize:Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(s){f=s,h()},render(s){if(d||!c||r.isContextLost())return;let p=c,y=s.view.k,C=1/(y*u);r.viewport(0,0,o,a);let E=s.membrane,w=!!(E&&p.field&&p.fieldTarget&&p.composite)&&s.field.count>0,R=Math.max(E?.blend??0,.001);if(w&&E&&p.field&&p.fieldTarget){r.bindFramebuffer(r.FRAMEBUFFER,p.fieldTarget.fbo),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let x=p.field;g(x,s.field),F(x,s),r.uniform1f(x.u.u_pad??null,7*R+2/y),r.uniform1f(x.u.u_blend??null,R),r.uniform1f(x.u.u_edge??null,E.edgeWidth),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,s.field.count)}if(r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),w&&E&&p.composite&&p.fieldTarget){let x=p.composite;r.useProgram(x.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,p.fieldTarget.texture),r.uniform1i(x.u.u_field??null,0),r.uniform1f(x.u.u_blend??null,R),r.uniform1f(x.u.u_pxPerWorld??null,y*u),r.uniform1f(x.u.u_glow??null,E.glow),r.bindVertexArray(x.vao),r.drawArrays(r.TRIANGLES,0,3)}if(s.lines.count>0){let x=p.line;g(x,s.lines),F(x,s),r.uniform1f(x.u.u_halfWidth??null,s.lineHalfWidth),r.uniform1f(x.u.u_aa??null,C),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,s.lines.count)}if(s.arrows.count>0){let x=p.arrow;g(x,s.arrows),F(x,s),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,s.arrows.count)}if(s.nodes.count>0){let x=p.node;g(x,s.nodes),F(x,s),r.uniform1f(x.u.u_aa??null,C),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,s.nodes.count)}if(s.labels.count>0&&f){let x=p.label;g(x,s.labels),F(x,s),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,p.atlas),r.uniform1i(x.u.u_atlas??null,0);let M=s.labelColor;r.uniform3f(x.u.u_color??null,M[0],M[1],M[2]),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,s.labels.count)}r.bindVertexArray(null),r.disable(r.BLEND)},destroy(){d||(d=!0,e.removeEventListener("webglcontextlost",l),e.removeEventListener("webglcontextrestored",D),c&&!r.isContextLost()&&fo(r,c),c=null,r.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return b}(function(){var e=.0078125,n=8;function t(i,r){return typeof i=="number"&&isFinite(i)?i:r}function u(){var i=wt(),r=An();return r&&i.startsWith(r.replace(/^\\//,""))&&(i=i.slice(r.replace(/^\\//,"").length),i.startsWith("/")&&(i=i.slice(1))),i}function o(i){var r=document.querySelector(\'script[src="\'+i+\'"]\');return r?Promise.resolve():new Promise(function(c,f){var d=document.createElement("script");d.src=i,d.crossOrigin="anonymous",d.onload=c,d.onerror=f,document.head.appendChild(d)})}o("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){a()}).catch(function(i){console.error("[Graph] Failed to load libraries:",i);for(var r=document.querySelectorAll(".graph-container"),c=0;c<r.length;c++)r[c].textContent="Graph could not load. Check your network connection.",r[c].style.display="flex",r[c].style.alignItems="center",r[c].style.justifyContent="center",r[c].style.color="var(--gray)",r[c].style.fontSize="0.9rem"});function a(){var i=window.d3;if(!i){console.error("[Graph] Libraries not loaded");return}var r="graph-visited",c=null;function f(){return c||(c=fetch(Sn("static/graphExternalLinks.json")).then(function(_){return _.ok?_.json():{}}).catch(function(_){return console.warn("[Graph] Could not load external links:",_),{}})),c}function d(){return new Set(JSON.parse(localStorage.getItem(r)||"[]"))}function h(_){var k=d();k.add(_),localStorage.setItem(r,JSON.stringify(Array.from(k)))}function l(_,k){if(!_)return k;var I=document.createElement("div");I.style.color=_,I.style.position="absolute",I.style.visibility="hidden",document.body.appendChild(I);var O=getComputedStyle(I).color;return I.remove(),O||k}function D(_){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(_).catch(function(){}),new Promise(function(k){setTimeout(k,1500)})])}function g(_,k){_.textContent=k,_.style.display="flex",_.style.alignItems="center",_.style.justifyContent="center",_.style.fontSize="0.9rem"}async function F(_,k,I){var O=De(k);O===""&&(O="index");var fe=d();kt(_);function ne(){return I!==void 0&&I!==p}if(ne())return function(){};var X=JSON.parse(_.dataset.cfg||"{}"),$=X.display||{},Xe=X.forces||{},gr=X.drag,In=t(X.scale,1),Fr=t(X.fontSize,.6),yr=!!X.focusOnHover,an={organic:typeof $.organic=="boolean"?$.organic:se.organic,organicBlend:ve(t($.organicBlend,se.organicBlend),.05,10),organicGlow:ve(t($.organicGlow,se.organicGlow),0,1),linkThickness:Math.max(0,t($.linkThickness,se.linkThickness)),arrows:typeof $.arrows=="boolean"?$.arrows:se.arrows,textFadeThreshold:t($.textFadeThreshold,se.textFadeThreshold),focusOnHover:yr},sn;try{var On=await fetchData;sn=new Map;for(var Nn in On)sn.set(De(Nn),On[Nn])}catch(v){return console.error("[Graph] Error loading data:",v),function(){}}var Un={};if(X.showExternalLinks!==!1&&(Un=await f()||{}),ne())return function(){};var de=Ht({data:sn,externalLinks:Un,slug:O,depth:X.depth,showTags:X.showTags,removeTags:X.removeTags||[],nodeSize:Math.max(0,t($.nodeSize,se.nodeSize))}),Pe=de.nodes,ue=zt(i,de,{centreStrength:kn(t(Xe.centreForce,je.centreForce)),chargeStrength:Wt(t(Xe.repelForce,je.repelForce)),linkStrength:kn(t(Xe.linkForce,je.linkForce)),linkDistance:Math.max(0,t(Xe.linkDistance,je.linkDistance))});ue.stop();var Wn=getComputedStyle(document.documentElement);function Se(v,A){return Nt(l(Wn.getPropertyValue(v).trim(),A))}var Er=Se("--secondary","#c792ea"),xr=Se("--tertiary","#82aaff"),cn={gray:Se("--gray","#6c6c6c"),lightgray:Se("--lightgray","#d4d4d4"),dark:Se("--dark","#1a1a1a"),light:Se("--light","#f5f5f5")},Gn=Wn.getPropertyValue("--bodyFont").trim()||"sans-serif",jn=Fr*15;if(await D(jn+"px "+Gn),ne())return ue.stop(),function(){};var J=_.offsetWidth,Z=Math.max(_.offsetHeight,250),Hn=window.devicePixelRatio||1,j=document.createElement("canvas");j.style.display="block",j.style.touchAction="none",_.appendChild(j);var pe=null;try{pe=_r(j,J,Z,Hn)}catch(v){console.error("[Graph] Could not set up WebGL2:",v)}if(!pe)return ue.stop(),j.remove(),g(_,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};an.organic=an.organic&&pe.organicSupported;var ge=$.lens==="focus"||$.lens==="scroll"?$.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Ve=ve(t($.lensMagnification,se.lensMagnification),1,8),zn=Ut(Pe.map(function(v){return v.text}),jn,Gn,Hn,pe.maxTextureSize,Ve);pe.setLabelAtlas(zn.canvas);for(var Fe=[],fn=new Map,Ie=null,$e=0;$e<Pe.length;$e++){var te=Pe[$e],dn=te.id===O||te.external?Er:fe.has(te.id)||te.tag?xr:cn.gray,Xn=te.tag||te.external,Vn={sim:te,screen:{x:0,y:0,scale:1,visibility:1},shape:te.external?fr:cr,fill:Xn?cn.light:dn,stroke:dn,strokeFactor:Xn?.25:0,color:dn,label:zn.rects[$e],active:!1};Fe.push(Vn),fn.set(te.id,Vn),te.id===O&&(Ie=te)}var $n=de.links.map(function(v){var A=de.linkKeys.has(v.target.id+`\n`+v.source.id);return{source:fn.get(v.source.id),target:fn.get(v.target.id),drawLine:!(A&&v.source.id.localeCompare(v.target.id)<0),active:!1}}),Q={mode:ge,width:J,height:Z,margin:12,cx:J/2,cy:Z/2,magnification:Ve},we=[J/2,Z/2],H={k:1,x:J/2,y:Z/2},Ye=!0,ye=null,V=[0,0];function Yn(){for(var v={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},A=0;A<Pe.length;A++){var B=Pe[A];B.x<v.minX&&(v.minX=B.x),B.x>v.maxX&&(v.maxX=B.x),B.y<v.minY&&(v.minY=B.y),B.y>v.maxY&&(v.maxY=B.y)}return v}function pn(){if(Ie&&isFinite(Ie.x))return[Ie.x,Ie.y];var v=Yn();return isFinite(v.minX)?[(v.minX+v.maxX)/2,(v.minY+v.maxY)/2]:[0,0]}function br(){var v=Yn();if(!isFinite(v.minX))return{k:1,x:J/2,y:Z/2};if(ge==="focus"){var A=2*Q.margin+12,B=Math.max(J-A,1)/Math.max(v.maxX-v.minX,1),ee=Math.max(Z-A,1)/Math.max(v.maxY-v.minY,1),oe=ve(Math.min(B,ee,1)*In,e,n);return{k:oe,x:J/2-oe*(v.minX+v.maxX)/2,y:Z/2-oe*(v.minY+v.maxY)/2}}for(var le=0,he=0;he<de.links.length;he++){var Ee=de.links[he];le+=Math.hypot(Ee.target.x-Ee.source.x,Ee.target.y-Ee.source.y)}var ke=de.links.length>0?le/de.links.length:100,Be=ve(.25*Math.min(J,Z)/(Ve*Math.max(ke,1))*In,e,n),Ne=ye||pn();return{k:Be,x:J/2-Be*Ne[0],y:Z/2-Be*Ne[1]}}function Cr(v){var A=br(),B=!1;if(Ye)H=A,B=!0;else if(!W){var ee=.15,oe=H.k+(A.k-H.k)*ee,le,he;if(ge==="scroll"){var Ee=ye||pn();le=J/2-oe*Ee[0],he=Z/2-oe*Ee[1]}else le=H.x+(A.x-H.x)*ee,he=H.y+(A.y-H.y)*ee;B=Math.abs(oe-H.k)>H.k*1e-4||Math.abs(le-H.x)>.01||Math.abs(he-H.y)>.01,H={k:oe,x:le,y:he}}if(ge==="focus"){var ke=Xt(Q,we[0],we[1]),Be=Ye||W?ke[0]:Q.cx+(ke[0]-Q.cx)*.3,Ne=Ye||W?ke[1]:Q.cy+(ke[1]-Q.cy)*.3;(Math.abs(Be-Q.cx)>.01||Math.abs(Ne-Q.cy)>.01)&&(B=!0),Q.cx=Be,Q.cy=Ne}else if(!N&&(V[0]!==0||V[1]!==0)){qn(V[0]*v,V[1]*v);var ut=Math.pow(.94,v/16);V[0]*=ut,V[1]*=ut,Math.hypot(V[0],V[1])<.01&&(V=[0,0]),B=!0}return Ye=!1,B}function qn(v,A){ye||(ye=pn());var B=1/(H.k*Ve);ye=[ye[0]-v*B,ye[1]-A*B]}function Kn(v,A){var B=qt(Q,v,A);return[(B[0]-H.x)/H.k,(B[1]-H.y)/H.k]}var qe=null,re=!0,N=null,W=null;pe.onRestored=function(){re=!0};function Oe(v){v!==qe&&(qe=v,pr(Fe,$n,v),j.style.cursor=v!==null?"pointer":"",re=!0)}function Ar(v){v.external?window.open(v.id,"_blank","noopener,noreferrer"):window.location.href=Sn(v.id)}function hn(v){var A=j.getBoundingClientRect();return[v.clientX-A.left,v.clientY-A.top]}function Sr(v){var A=ln(Fe,v[0],v[1]);return A?A.sim.id:null}function Jn(v){if(!(N||v.pointerType==="mouse"&&v.button!==0)){var A=hn(v),B=ln(Fe,A[0],A[1]);if(N={id:v.pointerId,start:A,last:A,lastTime:v.timeStamp,startTime:v.timeStamp,moved:!1},V=[0,0],j.setPointerCapture)try{j.setPointerCapture(v.pointerId)}catch{}ge==="focus"&&(we=A,B&&gr&&(W=B.sim,W.fx=W.x,W.fy=W.y,ue.alpha(Math.max(ue.alpha(),.3)).alphaTarget(.3))),Oe(B?B.sim.id:null)}}function Zn(v){var A=hn(v);if(!N||v.pointerId!==N.id){if(v.pointerType==="touch")return;ge==="focus"&&(we=A,re=!0),Oe(Sr(A));return}var B=A[0]-N.last[0],ee=A[1]-N.last[1],oe=Math.max(v.timeStamp-N.lastTime,1);if(N.last=A,N.lastTime=v.timeStamp,Math.hypot(A[0]-N.start[0],A[1]-N.start[1])>6&&(N.moved=!0),ge==="focus"){if(we=A,W){var le=Kn(A[0],A[1]);W.fx=le[0],W.fy=le[1]}}else N.moved&&(qn(B,ee),V=[.7*V[0]+.3*B/oe,.7*V[1]+.3*ee/oe],qe!==null&&Oe(null));re=!0}function Ke(v){if(!(!N||v.pointerId!==N.id)){var A=hn(v),B=!N.moved&&v.timeStamp-N.startTime<500;if(v.timeStamp-N.lastTime>80&&(V=[0,0]),W&&(ue.alphaTarget(0),W.fx=null,W.fy=null,W=null),N=null,v.type==="pointerup"&&B){var ee=ln(Fe,A[0],A[1]);ee&&Ar(ee.sim)}v.pointerType==="touch"&&Oe(null),re=!0}}function Qn(v){N||v.pointerType==="touch"||(we=[J/2,Z/2],Oe(null),re=!0)}j.addEventListener("pointerdown",Jn),j.addEventListener("pointermove",Zn),j.addEventListener("pointerup",Ke),j.addEventListener("pointercancel",Ke),j.addEventListener("pointerleave",Qn);var et=Pn(),nt={nodes:Fe,links:$n,hoveredId:null,options:an,palette:cn},tt=!1,rt=performance.now();function ot(v){if(!tt){var A=Math.min(Math.max((v||performance.now())-rt,0),50);if(rt=v||performance.now(),ue.alpha()>=ue.alphaMin()&&(ue.tick(),re=!0),Cr(A)&&(re=!0),W&&N){var B=Kn(N.last[0],N.last[1]);W.fx=W.x=B[0],W.fy=W.y=B[1],re=!0}re&&(re=!1,dr(Fe,H,Q),nt.hoveredId=qe,hr(nt,et),pe.render(et)),requestAnimationFrame(ot)}}return ot(),function(){tt=!0,ue.stop(),j.removeEventListener("pointerdown",Jn),j.removeEventListener("pointermove",Zn),j.removeEventListener("pointerup",Ke),j.removeEventListener("pointercancel",Ke),j.removeEventListener("pointerleave",Qn),pe.destroy()}}var b=[],s=[],p=0;function y(){for(var _=0;_<b.length;_++)b[_]();b=[]}function C(){for(var _=0;_<s.length;_++)s[_]();s=[]}var E=[],w=[],R=null,x=null,M=null;function L(){C();for(var _=0;_<E.length;_++){E[_].classList.remove("active");var k=E[_].closest(".sidebar");k&&(k.style.zIndex="")}}function z(){for(var _=0;_<E.length;_++)if(E[_].classList.contains("active"))return!0;return!1}function ce(){C();for(var _=u(),k=0;k<E.length;k++){var I=E[k];I.classList.add("active");var O=I.closest(".sidebar");O&&(O.style.zIndex="1");var fe=I.querySelector(".global-graph-container");fe&&(function(ne){F(ne,_,void 0).then(function(X){s.push(X)}).catch(function(X){console.error("[Graph] Global render error:",X)})})(fe)}}function Me(){z()?L():ce()}function ze(){y();var _=++p,k=u();h(k);for(var I=document.querySelectorAll(".graph-container"),O=0;O<I.length;O++)(function(fe){F(fe,k,_).then(function(ne){_===p&&b.push(ne)}).catch(function(ne){console.error("[Graph] Local render error:",ne)})})(I[O])}function Ae(_){var k=_.detail?_.detail.url:u();if(h(De(k)),ze(),E=Array.from(document.querySelectorAll(".global-graph-outer")),M)for(var I=0;I<w.length;I++)w[I].removeEventListener("click",M);w=Array.from(document.querySelectorAll(".global-graph-icon")),M=function(){Me()};for(var I=0;I<w.length;I++)w[I].addEventListener("click",M);R&&document.removeEventListener("click",R),R=function(O){if(z()){var fe=O.target.closest(".global-graph-container"),ne=O.target.closest(".global-graph-icon");!fe&&!ne&&L()}},document.addEventListener("click",R),x&&document.removeEventListener("keydown",x),x=function(O){if(O.key==="Escape"){z()&&L();return}O.key==="g"&&(O.ctrlKey||O.metaKey)&&!O.shiftKey&&(O.preventDefault(),Me())},document.addEventListener("keydown",x),z()&&ce()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){Ae({detail:{url:u()}})}):Ae({detail:{url:u()}}),document.addEventListener("prenav",function(){y(),C()}),document.addEventListener("nav",Ae),document.addEventListener("render",Ae);function T(){ze(),z()&&ce()}document.addEventListener("themechange",T)}})();\n';

// src/components/scripts/obsidian.ts
var defaultDisplayOptions = {
  arrows: false,
  textFadeThreshold: 0,
  nodeSize: 1,
  linkThickness: 1,
  organic: true,
  organicBlend: 1,
  organicGlow: 0.25,
  lens: "auto",
  lensMagnification: 2.5
};
var defaultForceOptions = {
  centreForce: 0.52,
  repelForce: 10,
  linkForce: 1,
  linkDistance: 250
};
var l;
l = { __e: function(n2, l2, u3, t2) {
  for (var i2, r2, o2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
    if ((r2 = i2.constructor) && null != r2.getDerivedStateFromError && (i2.setState(r2.getDerivedStateFromError(n2)), o2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t2 || {}), o2 = i2.__d), o2) return i2.__E = i2;
  } catch (l3) {
    n2 = l3;
  }
  throw n2;
} }, "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Math.random().toString(8);

// node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var f2 = 0;
function u2(e2, t2, n2, o2, i2, u3) {
  t2 || (t2 = {});
  var a2, c2, p2 = t2;
  if ("ref" in p2) for (c2 in p2 = {}, t2) "ref" == c2 ? a2 = t2[c2] : p2[c2] = t2[c2];
  var l2 = { type: e2, props: p2, key: n2, ref: a2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f2, __i: -1, __u: 0, __source: i2, __self: u3 };
  if ("function" == typeof e2 && (a2 = e2.defaultProps)) for (c2 in a2) void 0 === p2[c2] && (p2[c2] = a2[c2]);
  return l.vnode && l.vnode(l2), l2;
}

// src/components/Graph.tsx
var defaultOptions = {
  localGraph: {
    drag: true,
    zoom: true,
    depth: 1,
    scale: 1,
    fontSize: 0.6,
    showTags: true,
    showExternalLinks: true,
    removeTags: [],
    focusOnHover: false,
    display: defaultDisplayOptions,
    forces: defaultForceOptions
  },
  globalGraph: {
    drag: true,
    zoom: true,
    depth: -1,
    scale: 1,
    fontSize: 0.6,
    showTags: true,
    showExternalLinks: true,
    removeTags: [],
    focusOnHover: true,
    display: defaultDisplayOptions,
    forces: defaultForceOptions
  }
};
function mergeGraphConfig(defaults, overrides) {
  return {
    ...defaults,
    ...overrides,
    display: { ...defaults.display, ...overrides?.display },
    forces: { ...defaults.forces, ...overrides?.forces }
  };
}
var Graph_default = ((userOpts) => {
  const Graph = ({ displayClass, cfg }) => {
    const localGraph = mergeGraphConfig(defaultOptions.localGraph, userOpts?.localGraph);
    const globalGraph = mergeGraphConfig(defaultOptions.globalGraph, userOpts?.globalGraph);
    return /* @__PURE__ */ u2("div", { class: classNames(displayClass, "graph"), children: [
      /* @__PURE__ */ u2("h3", { children: i18n(cfg.locale ?? "en-US").components.graph.title }),
      /* @__PURE__ */ u2("div", { class: "graph-outer", children: [
        /* @__PURE__ */ u2("div", { class: "graph-container", "data-cfg": JSON.stringify(localGraph) }),
        /* @__PURE__ */ u2("button", { class: "global-graph-icon", "aria-label": "Global Graph", children: /* @__PURE__ */ u2(
          "svg",
          {
            version: "1.1",
            xmlns: "http://www.w3.org/2000/svg",
            xmlnsXlink: "http://www.w3.org/1999/xlink",
            x: "0px",
            y: "0px",
            viewBox: "0 0 55 55",
            fill: "currentColor",
            xmlSpace: "preserve",
            children: /* @__PURE__ */ u2(
              "path",
              {
                d: "M49,0c-3.309,0-6,2.691-6,6c0,1.035,0.263,2.009,0.726,2.86l-9.829,9.829C32.542,17.634,30.846,17,29,17\n                s-3.542,0.634-4.898,1.688l-7.669-7.669C16.785,10.424,17,9.74,17,9c0-2.206-1.794-4-4-4S9,6.794,9,9s1.794,4,4,4\n                c0.74,0,1.424-0.215,2.019-0.567l7.669,7.669C21.634,21.458,21,23.154,21,25s0.634,3.542,1.688,4.897L10.024,42.562\n                C8.958,41.595,7.549,41,6,41c-3.309,0-6,2.691-6,6s2.691,6,6,6s6-2.691,6-6c0-1.035-0.263-2.009-0.726-2.86l12.829-12.829\n                c1.106,0.86,2.44,1.436,3.898,1.619v10.16c-2.833,0.478-5,2.942-5,5.91c0,3.309,2.691,6,6,6s6-2.691,6-6c0-2.967-2.167-5.431-5-5.91\n                v-10.16c1.458-0.183,2.792-0.759,3.898-1.619l7.669,7.669C41.215,39.576,41,40.26,41,41c0,2.206,1.794,4,4,4s4-1.794,4-4\n                s-1.794-4-4-4c-0.74,0-1.424,0.215-2.019,0.567l-7.669-7.669C36.366,28.542,37,26.846,37,25s-0.634-3.542-1.688-4.897l9.665-9.665\n                C46.042,11.405,47.451,12,49,12c3.309,0,6-2.691,6-6S52.309,0,49,0z M11,9c0-1.103,0.897-2,2-2s2,0.897,2,2s-0.897,2-2,2\n                S11,10.103,11,9z M6,51c-2.206,0-4-1.794-4-4s1.794-4,4-4s4,1.794,4,4S8.206,51,6,51z M33,49c0,2.206-1.794,4-4,4s-4-1.794-4-4\n                s1.794-4,4-4S33,46.794,33,49z M29,31c-3.309,0-6-2.691-6-6s2.691-6,6-6s6,2.691,6,6S32.309,31,29,31z M47,41c0,1.103-0.897,2-2,2\n                s-2-0.897-2-2s0.897-2,2-2S47,39.897,47,41z M49,10c-2.206,0-4-1.794-4-4s1.794-4,4-4s4,1.794,4,4S51.206,10,49,10z"
              }
            )
          }
        ) })
      ] }),
      /* @__PURE__ */ u2("div", { class: "global-graph-outer", children: /* @__PURE__ */ u2("div", { class: "global-graph-container", "data-cfg": JSON.stringify(globalGraph) }) })
    ] });
  };
  Graph.css = graph_default;
  Graph.afterDOMLoaded = graph_inline_default;
  return Graph;
});

// node_modules/@quartz-community/utils/dist/index.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  __defProp(target, "default", { value: mod, enumerable: true }),
  mod
));
var require_cjs = __commonJS({
  "node_modules/inline-style-parser/cjs/index.js"(exports, module) {
    var COMMENT_REGEX = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g;
    var NEWLINE_REGEX = /\n/g;
    var WHITESPACE_REGEX = /^\s*/;
    var PROPERTY_REGEX = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/;
    var COLON_REGEX = /^:\s*/;
    var VALUE_REGEX = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/;
    var SEMICOLON_REGEX = /^[;\s]*/;
    var TRIM_REGEX = /^\s+|\s+$/g;
    var NEWLINE = "\n";
    var FORWARD_SLASH = "/";
    var ASTERISK = "*";
    var EMPTY_STRING = "";
    var TYPE_COMMENT = "comment";
    var TYPE_DECLARATION = "declaration";
    function index2(style, options) {
      if (typeof style !== "string") {
        throw new TypeError("First argument must be a string");
      }
      if (!style) return [];
      options = options || {};
      var lineno = 1;
      var column = 1;
      function updatePosition(str) {
        var lines = str.match(NEWLINE_REGEX);
        if (lines) lineno += lines.length;
        var i2 = str.lastIndexOf(NEWLINE);
        column = ~i2 ? str.length - i2 : column + str.length;
      }
      function position3() {
        var start2 = { line: lineno, column };
        return function(node) {
          node.position = new Position(start2);
          whitespace2();
          return node;
        };
      }
      function Position(start2) {
        this.start = start2;
        this.end = { line: lineno, column };
        this.source = options.source;
      }
      Position.prototype.content = style;
      function error(msg) {
        var err = new Error(
          options.source + ":" + lineno + ":" + column + ": " + msg
        );
        err.reason = msg;
        err.filename = options.source;
        err.line = lineno;
        err.column = column;
        err.source = style;
        if (options.silent) ;
        else {
          throw err;
        }
      }
      function match(re2) {
        var m2 = re2.exec(style);
        if (!m2) return;
        var str = m2[0];
        updatePosition(str);
        style = style.slice(str.length);
        return m2;
      }
      function whitespace2() {
        match(WHITESPACE_REGEX);
      }
      function comments(rules) {
        var c2;
        rules = rules || [];
        while (c2 = comment()) {
          if (c2 !== false) {
            rules.push(c2);
          }
        }
        return rules;
      }
      function comment() {
        var pos = position3();
        if (FORWARD_SLASH != style.charAt(0) || ASTERISK != style.charAt(1)) return;
        var i2 = 2;
        while (EMPTY_STRING != style.charAt(i2) && (ASTERISK != style.charAt(i2) || FORWARD_SLASH != style.charAt(i2 + 1))) {
          ++i2;
        }
        i2 += 2;
        if (EMPTY_STRING === style.charAt(i2 - 1)) {
          return error("End of comment missing");
        }
        var str = style.slice(2, i2 - 2);
        column += 2;
        updatePosition(str);
        style = style.slice(i2);
        column += 2;
        return pos({
          type: TYPE_COMMENT,
          comment: str
        });
      }
      function declaration() {
        var pos = position3();
        var prop = match(PROPERTY_REGEX);
        if (!prop) return;
        comment();
        if (!match(COLON_REGEX)) return error("property missing ':'");
        var val = match(VALUE_REGEX);
        var ret = pos({
          type: TYPE_DECLARATION,
          property: trim(prop[0].replace(COMMENT_REGEX, EMPTY_STRING)),
          value: val ? trim(val[0].replace(COMMENT_REGEX, EMPTY_STRING)) : EMPTY_STRING
        });
        match(SEMICOLON_REGEX);
        return ret;
      }
      function declarations() {
        var decls = [];
        comments(decls);
        var decl;
        while (decl = declaration()) {
          if (decl !== false) {
            decls.push(decl);
            comments(decls);
          }
        }
        return decls;
      }
      whitespace2();
      return declarations();
    }
    function trim(str) {
      return str ? str.replace(TRIM_REGEX, EMPTY_STRING) : EMPTY_STRING;
    }
    module.exports = index2;
  }
});
var require_cjs2 = __commonJS({
  "node_modules/style-to-object/cjs/index.js"(exports) {
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = StyleToObject;
    var inline_style_parser_1 = __importDefault(require_cjs());
    function StyleToObject(style, iterator) {
      let styleObject = null;
      if (!style || typeof style !== "string") {
        return styleObject;
      }
      const declarations = (0, inline_style_parser_1.default)(style);
      const hasIterator = typeof iterator === "function";
      declarations.forEach((declaration) => {
        if (declaration.type !== "declaration") {
          return;
        }
        const { property, value } = declaration;
        if (hasIterator) {
          iterator(property, value, declaration);
        } else if (value) {
          styleObject = styleObject || {};
          styleObject[property] = value;
        }
      });
      return styleObject;
    }
  }
});
var require_utilities = __commonJS({
  "node_modules/style-to-js/cjs/utilities.js"(exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.camelCase = void 0;
    var CUSTOM_PROPERTY_REGEX = /^--[a-zA-Z0-9_-]+$/;
    var HYPHEN_REGEX = /-([a-z])/g;
    var NO_HYPHEN_REGEX = /^[^-]+$/;
    var VENDOR_PREFIX_REGEX = /^-(webkit|moz|ms|o|khtml)-/;
    var MS_VENDOR_PREFIX_REGEX = /^-(ms)-/;
    var skipCamelCase = function(property) {
      return !property || NO_HYPHEN_REGEX.test(property) || CUSTOM_PROPERTY_REGEX.test(property);
    };
    var capitalize2 = function(match, character) {
      return character.toUpperCase();
    };
    var trimHyphen = function(match, prefix) {
      return "".concat(prefix, "-");
    };
    var camelCase = function(property, options) {
      if (options === void 0) {
        options = {};
      }
      if (skipCamelCase(property)) {
        return property;
      }
      property = property.toLowerCase();
      if (options.reactCompat) {
        property = property.replace(MS_VENDOR_PREFIX_REGEX, trimHyphen);
      } else {
        property = property.replace(VENDOR_PREFIX_REGEX, trimHyphen);
      }
      return property.replace(HYPHEN_REGEX, capitalize2);
    };
    exports.camelCase = camelCase;
  }
});
var require_cjs3 = __commonJS({
  "node_modules/style-to-js/cjs/index.js"(exports, module) {
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    var style_to_object_1 = __importDefault(require_cjs2());
    var utilities_1 = require_utilities();
    function StyleToJS(style, options) {
      var output = {};
      if (!style || typeof style !== "string") {
        return output;
      }
      (0, style_to_object_1.default)(style, function(property, value) {
        if (property && value) {
          output[(0, utilities_1.camelCase)(property, options)] = value;
        }
      });
      return output;
    }
    StyleToJS.default = StyleToJS;
    module.exports = StyleToJS;
  }
});
function joinSegments(...args) {
  if (args.length === 0) {
    return "";
  }
  let joined = args.filter((segment) => segment !== "" && segment !== "/").map((segment) => stripSlashes(segment)).join("/");
  const first = args[0];
  const last = args[args.length - 1];
  if (first?.startsWith("/")) {
    joined = "/" + joined;
  }
  if (last?.endsWith("/")) {
    joined = joined + "/";
  }
  return joined;
}
function stripSlashes(s2, onlyStripPrefix) {
  if (s2.startsWith("/")) {
    s2 = s2.substring(1);
  }
  if (s2.endsWith("/")) {
    s2 = s2.slice(0, -1);
  }
  return s2;
}
var LATIN_FOLDS = {
  \u0142: "l",
  \u0141: "L",
  \u00F8: "o",
  \u00D8: "O",
  \u0111: "d",
  \u0110: "D",
  \u00F0: "d",
  \u00D0: "D",
  \u0127: "h",
  \u0126: "H",
  \u0167: "t",
  \u0166: "T",
  \u0140: "l",
  \u013F: "L",
  \u0131: "i",
  \u019A: "l",
  \u0180: "b",
  \u0268: "i",
  \u0289: "u",
  \u00DF: "ss",
  "\u1E9E": "SS",
  \u00E6: "ae",
  \u00C6: "AE",
  \u0153: "oe",
  \u0152: "OE",
  \u00FE: "th",
  \u00DE: "Th"
};
new RegExp(`[${Object.keys(LATIN_FOLDS).join("")}]`, "gu");
var Schema = class {
  /**
   * @param {SchemaType['property']} property
   *   Property.
   * @param {SchemaType['normal']} normal
   *   Normal.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Schema.
   */
  constructor(property, normal, space) {
    this.normal = normal;
    this.property = property;
    if (space) {
      this.space = space;
    }
  }
};
Schema.prototype.normal = {};
Schema.prototype.property = {};
Schema.prototype.space = void 0;
function merge(definitions, space) {
  const property = {};
  const normal = {};
  for (const definition of definitions) {
    Object.assign(property, definition.property);
    Object.assign(normal, definition.normal);
  }
  return new Schema(property, normal, space);
}
function normalize(value) {
  return value.toLowerCase();
}
var Info = class {
  /**
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @returns
   *   Info.
   */
  constructor(property, attribute) {
    this.attribute = attribute;
    this.property = property;
  }
};
Info.prototype.attribute = "";
Info.prototype.booleanish = false;
Info.prototype.boolean = false;
Info.prototype.commaOrSpaceSeparated = false;
Info.prototype.commaSeparated = false;
Info.prototype.defined = false;
Info.prototype.mustUseProperty = false;
Info.prototype.number = false;
Info.prototype.overloadedBoolean = false;
Info.prototype.property = "";
Info.prototype.spaceSeparated = false;
Info.prototype.space = void 0;
var types_exports = {};
__export(types_exports, {
  boolean: () => boolean,
  booleanish: () => booleanish,
  commaOrSpaceSeparated: () => commaOrSpaceSeparated,
  commaSeparated: () => commaSeparated,
  number: () => number,
  overloadedBoolean: () => overloadedBoolean,
  spaceSeparated: () => spaceSeparated
});
var powers = 0;
var boolean = increment();
var booleanish = increment();
var overloadedBoolean = increment();
var number = increment();
var spaceSeparated = increment();
var commaSeparated = increment();
var commaOrSpaceSeparated = increment();
function increment() {
  return 2 ** ++powers;
}
var checks = (
  /** @type {ReadonlyArray<keyof typeof types>} */
  Object.keys(types_exports)
);
var DefinedInfo = class extends Info {
  /**
   * @constructor
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @param {number | null | undefined} [mask]
   *   Mask.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Info.
   */
  constructor(property, attribute, mask, space) {
    let index2 = -1;
    super(property, attribute);
    mark(this, "space", space);
    if (typeof mask === "number") {
      while (++index2 < checks.length) {
        const check = checks[index2];
        mark(this, checks[index2], (mask & types_exports[check]) === types_exports[check]);
      }
    }
  }
};
DefinedInfo.prototype.defined = true;
function mark(values, key, value) {
  if (value) {
    values[key] = value;
  }
}
function create(definition) {
  const properties = {};
  const normals = {};
  for (const [property, value] of Object.entries(definition.properties)) {
    const info = new DefinedInfo(
      property,
      definition.transform(definition.attributes || {}, property),
      value,
      definition.space
    );
    if (definition.mustUseProperty && definition.mustUseProperty.includes(property)) {
      info.mustUseProperty = true;
    }
    properties[property] = info;
    normals[normalize(property)] = property;
    normals[normalize(info.attribute)] = property;
  }
  return new Schema(properties, normals, definition.space);
}
var aria = create({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: booleanish,
    ariaAutoComplete: null,
    ariaBusy: booleanish,
    ariaChecked: booleanish,
    ariaColCount: number,
    ariaColIndex: number,
    ariaColSpan: number,
    ariaControls: spaceSeparated,
    ariaCurrent: null,
    ariaDescribedBy: spaceSeparated,
    ariaDetails: null,
    ariaDisabled: booleanish,
    ariaDropEffect: spaceSeparated,
    ariaErrorMessage: null,
    ariaExpanded: booleanish,
    ariaFlowTo: spaceSeparated,
    ariaGrabbed: booleanish,
    ariaHasPopup: null,
    ariaHidden: booleanish,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: spaceSeparated,
    ariaLevel: number,
    ariaLive: null,
    ariaModal: booleanish,
    ariaMultiLine: booleanish,
    ariaMultiSelectable: booleanish,
    ariaOrientation: null,
    ariaOwns: spaceSeparated,
    ariaPlaceholder: null,
    ariaPosInSet: number,
    ariaPressed: booleanish,
    ariaReadOnly: booleanish,
    ariaRelevant: null,
    ariaRequired: booleanish,
    ariaRoleDescription: spaceSeparated,
    ariaRowCount: number,
    ariaRowIndex: number,
    ariaRowSpan: number,
    ariaSelected: booleanish,
    ariaSetSize: number,
    ariaSort: null,
    ariaValueMax: number,
    ariaValueMin: number,
    ariaValueNow: number,
    ariaValueText: null,
    role: null
  },
  transform(_2, property) {
    return property === "role" ? property : "aria-" + property.slice(4).toLowerCase();
  }
});
function caseSensitiveTransform(attributes, attribute) {
  return attribute in attributes ? attributes[attribute] : attribute;
}
function caseInsensitiveTransform(attributes, property) {
  return caseSensitiveTransform(attributes, property.toLowerCase());
}
var html = create({
  attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
  },
  mustUseProperty: ["checked", "multiple", "muted", "selected"],
  properties: {
    // Standard Properties.
    abbr: null,
    accept: commaSeparated,
    acceptCharset: spaceSeparated,
    accessKey: spaceSeparated,
    action: null,
    allow: null,
    allowFullScreen: boolean,
    allowPaymentRequest: boolean,
    allowUserMedia: boolean,
    alpha: boolean,
    alt: null,
    as: null,
    async: boolean,
    autoCapitalize: null,
    autoComplete: spaceSeparated,
    autoFocus: boolean,
    autoPlay: boolean,
    blocking: spaceSeparated,
    capture: null,
    charSet: null,
    checked: boolean,
    cite: null,
    className: spaceSeparated,
    closedBy: null,
    colorSpace: null,
    cols: number,
    colSpan: number,
    command: null,
    commandFor: null,
    content: null,
    contentEditable: booleanish,
    controls: boolean,
    controlsList: spaceSeparated,
    coords: number | commaSeparated,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: boolean,
    defer: boolean,
    dir: null,
    dirName: null,
    disabled: boolean,
    download: overloadedBoolean,
    draggable: booleanish,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: boolean,
    formTarget: null,
    headers: spaceSeparated,
    height: number,
    hidden: overloadedBoolean,
    high: number,
    href: null,
    hrefLang: null,
    htmlFor: spaceSeparated,
    httpEquiv: spaceSeparated,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: boolean,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: boolean,
    itemId: null,
    itemProp: spaceSeparated,
    itemRef: spaceSeparated,
    itemScope: boolean,
    itemType: spaceSeparated,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: boolean,
    low: number,
    manifest: null,
    max: null,
    maxLength: number,
    media: null,
    method: null,
    min: null,
    minLength: number,
    multiple: boolean,
    muted: boolean,
    name: null,
    nonce: null,
    noModule: boolean,
    noValidate: boolean,
    onAbort: null,
    onAfterPrint: null,
    onAuxClick: null,
    onBeforeMatch: null,
    onBeforePrint: null,
    onBeforeToggle: null,
    onBeforeUnload: null,
    onBlur: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onContextLost: null,
    onContextMenu: null,
    onContextRestored: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFormData: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLanguageChange: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadEnd: null,
    onLoadStart: null,
    onMessage: null,
    onMessageError: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRejectionHandled: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onScrollEnd: null,
    onSecurityPolicyViolation: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onSlotChange: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnhandledRejection: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onWheel: null,
    open: boolean,
    optimum: number,
    pattern: null,
    ping: spaceSeparated,
    placeholder: null,
    playsInline: boolean,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: boolean,
    referrerPolicy: null,
    rel: spaceSeparated,
    required: boolean,
    reversed: boolean,
    rows: number,
    rowSpan: number,
    sandbox: spaceSeparated,
    scope: null,
    scoped: boolean,
    seamless: boolean,
    selected: boolean,
    shadowRootClonable: boolean,
    shadowRootCustomElementRegistry: boolean,
    shadowRootDelegatesFocus: boolean,
    shadowRootMode: null,
    shadowRootSerializable: boolean,
    shape: null,
    size: number,
    sizes: null,
    slot: null,
    span: number,
    spellCheck: booleanish,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: number,
    step: null,
    style: null,
    tabIndex: number,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: boolean,
    useMap: null,
    value: booleanish,
    width: number,
    wrap: null,
    writingSuggestions: null,
    // Legacy.
    // See: https://html.spec.whatwg.org/#other-elements,-attributes-and-apis
    align: null,
    // Several. Use CSS `text-align` instead,
    aLink: null,
    // `<body>`. Use CSS `a:active {color}` instead
    archive: spaceSeparated,
    // `<object>`. List of URIs to archives
    axis: null,
    // `<td>` and `<th>`. Use `scope` on `<th>`
    background: null,
    // `<body>`. Use CSS `background-image` instead
    bgColor: null,
    // `<body>` and table elements. Use CSS `background-color` instead
    border: number,
    // `<table>`. Use CSS `border-width` instead,
    borderColor: null,
    // `<table>`. Use CSS `border-color` instead,
    bottomMargin: number,
    // `<body>`
    cellPadding: null,
    // `<table>`
    cellSpacing: null,
    // `<table>`
    char: null,
    // Several table elements. When `align=char`, sets the character to align on
    charOff: null,
    // Several table elements. When `char`, offsets the alignment
    classId: null,
    // `<object>`
    clear: null,
    // `<br>`. Use CSS `clear` instead
    code: null,
    // `<object>`
    codeBase: null,
    // `<object>`
    codeType: null,
    // `<object>`
    color: null,
    // `<font>` and `<hr>`. Use CSS instead
    compact: boolean,
    // Lists. Use CSS to reduce space between items instead
    declare: boolean,
    // `<object>`
    event: null,
    // `<script>`
    face: null,
    // `<font>`. Use CSS instead
    frame: null,
    // `<table>`
    frameBorder: null,
    // `<iframe>`. Use CSS `border` instead
    hSpace: number,
    // `<img>` and `<object>`
    leftMargin: number,
    // `<body>`
    link: null,
    // `<body>`. Use CSS `a:link {color: *}` instead
    longDesc: null,
    // `<frame>`, `<iframe>`, and `<img>`. Use an `<a>`
    lowSrc: null,
    // `<img>`. Use a `<picture>`
    marginHeight: number,
    // `<body>`
    marginWidth: number,
    // `<body>`
    noResize: boolean,
    // `<frame>`
    noHref: boolean,
    // `<area>`. Use no href instead of an explicit `nohref`
    noShade: boolean,
    // `<hr>`. Use background-color and height instead of borders
    noWrap: boolean,
    // `<td>` and `<th>`
    object: null,
    // `<applet>`
    profile: null,
    // `<head>`
    prompt: null,
    // `<isindex>`
    rev: null,
    // `<link>`
    rightMargin: number,
    // `<body>`
    rules: null,
    // `<table>`
    scheme: null,
    // `<meta>`
    scrolling: booleanish,
    // `<frame>`. Use overflow in the child context
    standby: null,
    // `<object>`
    summary: null,
    // `<table>`
    text: null,
    // `<body>`. Use CSS `color` instead
    topMargin: number,
    // `<body>`
    valueType: null,
    // `<param>`
    version: null,
    // `<html>`. Use a doctype.
    vAlign: null,
    // Several. Use CSS `vertical-align` instead
    vLink: null,
    // `<body>`. Use CSS `a:visited {color}` instead
    vSpace: number,
    // `<img>` and `<object>`
    // Non-standard Properties.
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    credentialless: boolean,
    disablePictureInPicture: boolean,
    disableRemotePlayback: boolean,
    exportParts: commaSeparated,
    part: spaceSeparated,
    prefix: null,
    property: null,
    results: number,
    security: null,
    unselectable: null
  },
  space: "html",
  transform: caseInsensitiveTransform
});
var svg = create({
  attributes: {
    accentHeight: "accent-height",
    alignmentBaseline: "alignment-baseline",
    arabicForm: "arabic-form",
    baselineShift: "baseline-shift",
    capHeight: "cap-height",
    className: "class",
    clipPath: "clip-path",
    clipRule: "clip-rule",
    colorInterpolation: "color-interpolation",
    colorInterpolationFilters: "color-interpolation-filters",
    colorProfile: "color-profile",
    colorRendering: "color-rendering",
    crossOrigin: "crossorigin",
    dataType: "datatype",
    dominantBaseline: "dominant-baseline",
    enableBackground: "enable-background",
    fillOpacity: "fill-opacity",
    fillRule: "fill-rule",
    floodColor: "flood-color",
    floodOpacity: "flood-opacity",
    fontFamily: "font-family",
    fontSize: "font-size",
    fontSizeAdjust: "font-size-adjust",
    fontStretch: "font-stretch",
    fontStyle: "font-style",
    fontVariant: "font-variant",
    fontWeight: "font-weight",
    glyphName: "glyph-name",
    glyphOrientationHorizontal: "glyph-orientation-horizontal",
    glyphOrientationVertical: "glyph-orientation-vertical",
    hrefLang: "hreflang",
    horizAdvX: "horiz-adv-x",
    horizOriginX: "horiz-origin-x",
    horizOriginY: "horiz-origin-y",
    imageRendering: "image-rendering",
    letterSpacing: "letter-spacing",
    lightingColor: "lighting-color",
    markerEnd: "marker-end",
    markerMid: "marker-mid",
    markerStart: "marker-start",
    maskType: "mask-type",
    navDown: "nav-down",
    navDownLeft: "nav-down-left",
    navDownRight: "nav-down-right",
    navLeft: "nav-left",
    navNext: "nav-next",
    navPrev: "nav-prev",
    navRight: "nav-right",
    navUp: "nav-up",
    navUpLeft: "nav-up-left",
    navUpRight: "nav-up-right",
    onAbort: "onabort",
    onActivate: "onactivate",
    onAfterPrint: "onafterprint",
    onBeforePrint: "onbeforeprint",
    onBegin: "onbegin",
    onCancel: "oncancel",
    onCanPlay: "oncanplay",
    onCanPlayThrough: "oncanplaythrough",
    onChange: "onchange",
    onClick: "onclick",
    onClose: "onclose",
    onCopy: "oncopy",
    onCueChange: "oncuechange",
    onCut: "oncut",
    onDblClick: "ondblclick",
    onDrag: "ondrag",
    onDragEnd: "ondragend",
    onDragEnter: "ondragenter",
    onDragExit: "ondragexit",
    onDragLeave: "ondragleave",
    onDragOver: "ondragover",
    onDragStart: "ondragstart",
    onDrop: "ondrop",
    onDurationChange: "ondurationchange",
    onEmptied: "onemptied",
    onEnd: "onend",
    onEnded: "onended",
    onError: "onerror",
    onFocus: "onfocus",
    onFocusIn: "onfocusin",
    onFocusOut: "onfocusout",
    onHashChange: "onhashchange",
    onInput: "oninput",
    onInvalid: "oninvalid",
    onKeyDown: "onkeydown",
    onKeyPress: "onkeypress",
    onKeyUp: "onkeyup",
    onLoad: "onload",
    onLoadedData: "onloadeddata",
    onLoadedMetadata: "onloadedmetadata",
    onLoadStart: "onloadstart",
    onMessage: "onmessage",
    onMouseDown: "onmousedown",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseMove: "onmousemove",
    onMouseOut: "onmouseout",
    onMouseOver: "onmouseover",
    onMouseUp: "onmouseup",
    onMouseWheel: "onmousewheel",
    onOffline: "onoffline",
    onOnline: "ononline",
    onPageHide: "onpagehide",
    onPageShow: "onpageshow",
    onPaste: "onpaste",
    onPause: "onpause",
    onPlay: "onplay",
    onPlaying: "onplaying",
    onPopState: "onpopstate",
    onProgress: "onprogress",
    onRateChange: "onratechange",
    onRepeat: "onrepeat",
    onReset: "onreset",
    onResize: "onresize",
    onScroll: "onscroll",
    onSeeked: "onseeked",
    onSeeking: "onseeking",
    onSelect: "onselect",
    onShow: "onshow",
    onStalled: "onstalled",
    onStorage: "onstorage",
    onSubmit: "onsubmit",
    onSuspend: "onsuspend",
    onTimeUpdate: "ontimeupdate",
    onToggle: "ontoggle",
    onUnload: "onunload",
    onVolumeChange: "onvolumechange",
    onWaiting: "onwaiting",
    onZoom: "onzoom",
    overlinePosition: "overline-position",
    overlineThickness: "overline-thickness",
    paintOrder: "paint-order",
    panose1: "panose-1",
    pointerEvents: "pointer-events",
    referrerPolicy: "referrerpolicy",
    renderingIntent: "rendering-intent",
    shapeRendering: "shape-rendering",
    stopColor: "stop-color",
    stopOpacity: "stop-opacity",
    strikethroughPosition: "strikethrough-position",
    strikethroughThickness: "strikethrough-thickness",
    strokeDashArray: "stroke-dasharray",
    strokeDashOffset: "stroke-dashoffset",
    strokeLineCap: "stroke-linecap",
    strokeLineJoin: "stroke-linejoin",
    strokeMiterLimit: "stroke-miterlimit",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    tabIndex: "tabindex",
    textAnchor: "text-anchor",
    textDecoration: "text-decoration",
    textRendering: "text-rendering",
    transformOrigin: "transform-origin",
    typeOf: "typeof",
    underlinePosition: "underline-position",
    underlineThickness: "underline-thickness",
    unicodeBidi: "unicode-bidi",
    unicodeRange: "unicode-range",
    unitsPerEm: "units-per-em",
    vAlphabetic: "v-alphabetic",
    vHanging: "v-hanging",
    vIdeographic: "v-ideographic",
    vMathematical: "v-mathematical",
    vectorEffect: "vector-effect",
    vertAdvY: "vert-adv-y",
    vertOriginX: "vert-origin-x",
    vertOriginY: "vert-origin-y",
    wordSpacing: "word-spacing",
    writingMode: "writing-mode",
    xHeight: "x-height",
    // These were camelcased in Tiny. Now lowercased in SVG 2
    playbackOrder: "playbackorder",
    timelineBegin: "timelinebegin"
  },
  properties: {
    about: commaOrSpaceSeparated,
    accentHeight: number,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: number,
    amplitude: number,
    arabicForm: null,
    ascent: number,
    attributeName: null,
    attributeType: null,
    azimuth: number,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: number,
    by: null,
    calcMode: null,
    capHeight: number,
    className: spaceSeparated,
    clip: null,
    clipPath: null,
    clipPathUnits: null,
    clipRule: null,
    color: null,
    colorInterpolation: null,
    colorInterpolationFilters: null,
    colorProfile: null,
    colorRendering: null,
    content: null,
    contentScriptType: null,
    contentStyleType: null,
    crossOrigin: null,
    cursor: null,
    cx: null,
    cy: null,
    d: null,
    dataType: null,
    defaultAction: null,
    descent: number,
    diffuseConstant: number,
    direction: null,
    display: null,
    dur: null,
    divisor: number,
    dominantBaseline: null,
    download: boolean,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: number,
    enableBackground: null,
    end: null,
    event: null,
    exponent: number,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: number,
    fillRule: null,
    filter: null,
    filterRes: null,
    filterUnits: null,
    floodColor: null,
    floodOpacity: null,
    focusable: null,
    focusHighlight: null,
    fontFamily: null,
    fontSize: null,
    fontSizeAdjust: null,
    fontStretch: null,
    fontStyle: null,
    fontVariant: null,
    fontWeight: null,
    format: null,
    fr: null,
    from: null,
    fx: null,
    fy: null,
    g1: commaSeparated,
    g2: commaSeparated,
    glyphName: commaSeparated,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: number,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: number,
    horizOriginX: number,
    horizOriginY: number,
    id: null,
    ideographic: number,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: number,
    k: number,
    k1: number,
    k2: number,
    k3: number,
    k4: number,
    kernelMatrix: commaOrSpaceSeparated,
    kernelUnitLength: null,
    keyPoints: null,
    // SEMI_COLON_SEPARATED
    keySplines: null,
    // SEMI_COLON_SEPARATED
    keyTimes: null,
    // SEMI_COLON_SEPARATED
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: number,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskType: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: number,
    mediaTime: null,
    method: null,
    min: null,
    mode: null,
    name: null,
    navDown: null,
    navDownLeft: null,
    navDownRight: null,
    navLeft: null,
    navNext: null,
    navPrev: null,
    navRight: null,
    navUp: null,
    navUpLeft: null,
    navUpRight: null,
    numOctaves: null,
    observer: null,
    offset: null,
    onAbort: null,
    onActivate: null,
    onAfterPrint: null,
    onBeforePrint: null,
    onBegin: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnd: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFocusIn: null,
    onFocusOut: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadStart: null,
    onMessage: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onMouseWheel: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRepeat: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onShow: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onZoom: null,
    opacity: null,
    operator: null,
    order: null,
    orient: null,
    orientation: null,
    origin: null,
    overflow: null,
    overlay: null,
    overlinePosition: number,
    overlineThickness: number,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: number,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: spaceSeparated,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: number,
    pointsAtY: number,
    pointsAtZ: number,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: commaOrSpaceSeparated,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: commaOrSpaceSeparated,
    rev: commaOrSpaceSeparated,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: commaOrSpaceSeparated,
    requiredFeatures: commaOrSpaceSeparated,
    requiredFonts: commaOrSpaceSeparated,
    requiredFormats: commaOrSpaceSeparated,
    resource: null,
    restart: null,
    result: null,
    rotate: null,
    rx: null,
    ry: null,
    scale: null,
    seed: null,
    shapeRendering: null,
    side: null,
    slope: null,
    snapshotTime: null,
    specularConstant: number,
    specularExponent: number,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: number,
    strikethroughThickness: number,
    string: null,
    stroke: null,
    strokeDashArray: commaOrSpaceSeparated,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: number,
    strokeOpacity: number,
    strokeWidth: null,
    style: null,
    surfaceScale: number,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: commaOrSpaceSeparated,
    tabIndex: number,
    tableValues: null,
    target: null,
    targetX: number,
    targetY: number,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: commaOrSpaceSeparated,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: number,
    underlineThickness: number,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: number,
    values: null,
    vAlphabetic: number,
    vMathematical: number,
    vectorEffect: null,
    vHanging: number,
    vIdeographic: number,
    version: null,
    vertAdvY: number,
    vertOriginX: number,
    vertOriginY: number,
    viewBox: null,
    viewTarget: null,
    visibility: null,
    width: null,
    widths: null,
    wordSpacing: null,
    writingMode: null,
    x: null,
    x1: null,
    x2: null,
    xChannelSelector: null,
    xHeight: number,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
  },
  space: "svg",
  transform: caseSensitiveTransform
});
var xlink = create({
  properties: {
    xLinkActuate: null,
    xLinkArcRole: null,
    xLinkHref: null,
    xLinkRole: null,
    xLinkShow: null,
    xLinkTitle: null,
    xLinkType: null
  },
  space: "xlink",
  transform(_2, property) {
    return "xlink:" + property.slice(5).toLowerCase();
  }
});
var xmlns = create({
  attributes: { xmlnsxlink: "xmlns:xlink" },
  properties: { xmlnsXLink: null, xmlns: null },
  space: "xmlns",
  transform: caseInsensitiveTransform
});
var xml = create({
  properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
  space: "xml",
  transform(_2, property) {
    return "xml:" + property.slice(3).toLowerCase();
  }
});
merge([aria, html, xlink, xmlns, xml], "html");
merge([aria, svg, xlink, xmlns, xml], "svg");
__toESM(require_cjs3());
function stringifyPosition(value) {
  if (!value || typeof value !== "object") {
    return "";
  }
  if ("position" in value || "type" in value) {
    return position2(value.position);
  }
  if ("start" in value || "end" in value) {
    return position2(value);
  }
  if ("line" in value || "column" in value) {
    return point2(value);
  }
  return "";
}
function point2(point3) {
  return index(point3 && point3.line) + ":" + index(point3 && point3.column);
}
function position2(pos) {
  return point2(pos && pos.start) + "-" + point2(pos && pos.end);
}
function index(value) {
  return value && typeof value === "number" ? value : 1;
}
var VFileMessage = class extends Error {
  /**
   * Create a message for `reason`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {Options | null | undefined} [options]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | Options | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns
   *   Instance of `VFileMessage`.
   */
  // eslint-disable-next-line complexity
  constructor(causeOrReason, optionsOrParentOrPlace, origin) {
    super();
    if (typeof optionsOrParentOrPlace === "string") {
      origin = optionsOrParentOrPlace;
      optionsOrParentOrPlace = void 0;
    }
    let reason = "";
    let options = {};
    let legacyCause = false;
    if (optionsOrParentOrPlace) {
      if ("line" in optionsOrParentOrPlace && "column" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("start" in optionsOrParentOrPlace && "end" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("type" in optionsOrParentOrPlace) {
        options = {
          ancestors: [optionsOrParentOrPlace],
          place: optionsOrParentOrPlace.position
        };
      } else {
        options = { ...optionsOrParentOrPlace };
      }
    }
    if (typeof causeOrReason === "string") {
      reason = causeOrReason;
    } else if (!options.cause && causeOrReason) {
      legacyCause = true;
      reason = causeOrReason.message;
      options.cause = causeOrReason;
    }
    if (!options.ruleId && !options.source && typeof origin === "string") {
      const index2 = origin.indexOf(":");
      if (index2 === -1) {
        options.ruleId = origin;
      } else {
        options.source = origin.slice(0, index2);
        options.ruleId = origin.slice(index2 + 1);
      }
    }
    if (!options.place && options.ancestors && options.ancestors) {
      const parent = options.ancestors[options.ancestors.length - 1];
      if (parent) {
        options.place = parent.position;
      }
    }
    const start2 = options.place && "start" in options.place ? options.place.start : options.place;
    this.ancestors = options.ancestors || void 0;
    this.cause = options.cause || void 0;
    this.column = start2 ? start2.column : void 0;
    this.fatal = void 0;
    this.file = "";
    this.message = reason;
    this.line = start2 ? start2.line : void 0;
    this.name = stringifyPosition(options.place) || "1:1";
    this.place = options.place || void 0;
    this.reason = this.message;
    this.ruleId = options.ruleId || void 0;
    this.source = options.source || void 0;
    this.stack = legacyCause && options.cause && typeof options.cause.stack === "string" ? options.cause.stack : "";
    this.actual = void 0;
    this.expected = void 0;
    this.note = void 0;
    this.url = void 0;
  }
};
VFileMessage.prototype.file = "";
VFileMessage.prototype.name = "";
VFileMessage.prototype.reason = "";
VFileMessage.prototype.message = "";
VFileMessage.prototype.stack = "";
VFileMessage.prototype.column = void 0;
VFileMessage.prototype.line = void 0;
VFileMessage.prototype.ancestors = void 0;
VFileMessage.prototype.cause = void 0;
VFileMessage.prototype.fatal = void 0;
VFileMessage.prototype.place = void 0;
VFileMessage.prototype.ruleId = void 0;
VFileMessage.prototype.source = void 0;

// src/emitter.ts
var externalLinksSlug = "static/graphExternalLinks";
var httpUrl = /^https?:\/\//i;
function textContent(node) {
  if (node.type === "text") return node.value;
  if (node.type !== "element") return "";
  return node.children.map(textContent).join("");
}
function fallbackLabel(url) {
  try {
    const parsed = new URL(url);
    return (parsed.hostname + parsed.pathname).replace(/\/+$/, "");
  } catch (_err) {
    return url;
  }
}
function visitElements(nodes, fn) {
  for (const node of nodes) {
    if (node.type !== "element") continue;
    fn(node);
    visitElements(node.children, fn);
  }
}
function collectExternalLinks(tree) {
  const links = /* @__PURE__ */ new Map();
  visitElements(tree.children, (el) => {
    if (el.tagName !== "a") return;
    const href = el.properties?.href;
    if (typeof href !== "string" || !httpUrl.test(href)) return;
    const url = href.split("#")[0] ?? href;
    if (links.has(url)) return;
    const text = textContent(el).replace(/\s+/g, " ").trim();
    links.set(url, text && text !== href && text !== url ? text : fallbackLabel(url));
  });
  return Array.from(links, ([url, text]) => ({ url, text }));
}
function buildExternalLinksIndex(content) {
  const index2 = {};
  for (const [tree, file] of content) {
    const data = file.data ?? {};
    if (data.unlisted === true || !data.slug) continue;
    const links = collectExternalLinks(tree);
    if (links.length > 0) {
      index2[data.slug] = links;
    }
  }
  return index2;
}
var GraphExternalLinks = (opts) => {
  const enabled = opts?.localGraph?.showExternalLinks !== false || opts?.globalGraph?.showExternalLinks !== false;
  const emitAll = async (ctx, content) => {
    if (!enabled) return [];
    const fp = joinSegments(ctx.argv.output, externalLinksSlug + ".json");
    await fs.mkdir(path.dirname(fp), { recursive: true });
    await fs.writeFile(fp, JSON.stringify(buildExternalLinksIndex(content)));
    return [fp];
  };
  return {
    name: "GraphExternalLinks",
    emit: (ctx, content) => emitAll(ctx, content),
    partialEmit: (ctx, content) => emitAll(ctx, content)
  };
};

export { Graph_default as Graph, GraphExternalLinks };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map