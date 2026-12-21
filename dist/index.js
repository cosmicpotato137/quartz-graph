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
var graph_inline_default = 'var pr=Object.defineProperty;var hr=(e,n,t)=>n in e?pr(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var Ce=(e,n,t)=>hr(e,typeof n!="symbol"?n+"":n,t);var et,O,nt,Dr,le,Yn,tt,rt,on,Ue,be,ot,sn,ln,an,mr,ut={},Ge=[],vr=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,ze=Array.isArray;function ne(e,n){for(var t in n)e[t]=n[t];return e}function cn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function un(e,n,t,u,o){var l={type:e,props:n,key:t,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++nt,__i:-1,__u:0};return o==null&&O.vnode!=null&&O.vnode(l),l}function Ee(e){return e.children}function We(e,n){this.props=e,this.context=n}function Fe(e,n){if(n==null)return e.__?Fe(e.__,e.__i+1):null;for(var t;n<e.__k.length;n++)if((t=e.__k[n])!=null&&t.__e!=null)return t.__e;return typeof e.type=="function"?Fe(e):null}function _r(e){if(e.__P&&e.__d){var n=e.__v,t=n.__e,u=[],o=[],l=ne({},n);l.__v=n.__v+1,O.vnode&&O.vnode(l),st(e.__P,l,n,e.__n,e.__P.namespaceURI,32&n.__u?[t]:null,u,t??Fe(n),!!(32&n.__u),o),l.__v=n.__v,l.__.__k[l.__i]=l,Er(u,l,o),n.__e=n.__=null,l.__e!=t&&lt(l)}}function lt(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(n){if(n!=null&&n.__e!=null)return e.__e=e.__c.base=n.__e}),lt(e)}function Jn(e){(!e.__d&&(e.__d=!0)&&le.push(e)&&!je.__r++||Yn!=O.debounceRendering)&&((Yn=O.debounceRendering)||tt)(je)}function je(){try{for(var e,n=1;le.length;)le.length>n&&le.sort(rt),e=le.shift(),n=le.length,_r(e)}finally{le.length=je.__r=0}}function at(e,n,t,u,o,l,a,r,f,s,h){var b,i,g,_,C,F,c,d=u&&u.__k||Ge,p=n.length;for(f=gr(t,n,d,f,p),b=0;b<p;b++)(g=t.__k[b])!=null&&(i=g.__i!=-1&&d[g.__i]||ut,g.__i=b,F=st(e,g,i,o,l,a,r,f,s,h),_=g.__e,g.ref&&i.ref!=g.ref&&(i.ref&&fn(i.ref,null,g),h.push(g.ref,g.__c||_,g)),C==null&&_!=null&&(C=_),(c=!!(4&g.__u))||i.__k===g.__k?(f=it(g,f,e,c),c&&i.__e&&(i.__e=null)):typeof g.type=="function"&&F!==void 0?f=F:_&&(f=_.nextSibling),g.__u&=-7);return t.__e=C,f}function gr(e,n,t,u,o){var l,a,r,f,s,h=t.length,b=h,i=0;for(e.__k=new Array(o),l=0;l<o;l++)(a=n[l])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[l]=un(null,a,null,null,null):ze(a)?a=e.__k[l]=un(Ee,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[l]=un(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[l]=a,f=l+i,a.__=e,a.__b=e.__b+1,r=null,(s=a.__i=Fr(a,t,f,b))!=-1&&(b--,(r=t[s])&&(r.__u|=2)),r==null||r.__v==null?(s==-1&&(o>h?i--:o<h&&i++),typeof a.type!="function"&&(a.__u|=4)):s!=f&&(s==f-1?i--:s==f+1?i++:(s>f?i--:i++,a.__u|=4))):e.__k[l]=null;if(b)for(l=0;l<h;l++)(r=t[l])!=null&&(2&r.__u)==0&&(r.__e==u&&(u=Fe(r)),dt(r,r));return u}function it(e,n,t,u){var o,l;if(typeof e.type=="function"){for(o=e.__k,l=0;o&&l<o.length;l++)o[l]&&(o[l].__=e,n=it(o[l],n,t,u));return n}e.__e!=n&&(u&&(n&&e.type&&!n.parentNode&&(n=Fe(e)),t.insertBefore(e.__e,n||null)),n=e.__e);do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function Fr(e,n,t,u){var o,l,a,r=e.key,f=e.type,s=n[t],h=s!=null&&(2&s.__u)==0;if(s===null&&r==null||h&&r==s.key&&f==s.type)return t;if(u>(h?1:0)){for(o=t-1,l=t+1;o>=0||l<n.length;)if((s=n[a=o>=0?o--:l++])!=null&&(2&s.__u)==0&&r==s.key&&f==s.type)return a}return-1}function Zn(e,n,t){n[0]=="-"?e.setProperty(n,t??""):e[n]=t==null?"":typeof t!="number"||vr.test(n)?t:t+"px"}function Ne(e,n,t,u,o){var l,a;e:if(n=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(n in u)t&&n in t||Zn(e.style,n,"");if(t)for(n in t)u&&t[n]==u[n]||Zn(e.style,n,t[n])}else if(n[0]=="o"&&n[1]=="n")l=n!=(n=n.replace(ot,"$1")),a=n.toLowerCase(),n=a in e||n=="onFocusOut"||n=="onFocusIn"?a.slice(2):n.slice(2),e.l||(e.l={}),e.l[n+l]=t,t?u?t[be]=u[be]:(t[be]=sn,e.addEventListener(n,l?an:ln,l)):e.removeEventListener(n,l?an:ln,l);else{if(o=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in e)try{e[n]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&n[4]!="-"?e.removeAttribute(n):e.setAttribute(n,n=="popover"&&t==1?"":t))}}function Qn(e){return function(n){if(this.l){var t=this.l[n.type+e];if(n[Ue]==null)n[Ue]=sn++;else if(n[Ue]<t[be])return;return t(O.event?O.event(n):n)}}}function st(e,n,t,u,o,l,a,r,f,s){var h,b,i,g,_,C,F,c,d,p,v,E,S,B,x,N,T=n.type;if(n.constructor!==void 0)return null;128&t.__u&&(f=!!(32&t.__u),l=[r=n.__e=t.__e]),(h=O.__b)&&h(n);e:if(typeof T=="function"){b=a.length;try{if(d=n.props,p=T.prototype&&T.prototype.render,v=(h=T.contextType)&&u[h.__c],E=h?v?v.props.value:h.__:u,t.__c?c=(i=n.__c=t.__c).__=i.__E:(p?n.__c=i=new T(d,E):(n.__c=i=new We(d,E),i.constructor=T,i.render=xr),v&&v.sub(i),i.state||(i.state={}),i.__n=u,g=i.__d=!0,i.__h=[],i._sb=[]),p&&i.__s==null&&(i.__s=i.state),p&&T.getDerivedStateFromProps!=null&&(i.__s==i.state&&(i.__s=ne({},i.__s)),ne(i.__s,T.getDerivedStateFromProps(d,i.__s))),_=i.props,C=i.state,i.__v=n,g)p&&T.getDerivedStateFromProps==null&&i.componentWillMount!=null&&i.componentWillMount(),p&&i.componentDidMount!=null&&i.__h.push(i.componentDidMount);else{if(p&&T.getDerivedStateFromProps==null&&d!==_&&i.componentWillReceiveProps!=null&&i.componentWillReceiveProps(d,E),n.__v==t.__v||!i.__e&&i.shouldComponentUpdate!=null&&i.shouldComponentUpdate(d,i.__s,E)===!1){n.__v!=t.__v&&(i.props=d,i.state=i.__s,i.__d=!1),n.__e=t.__e,n.__k=t.__k,n.__k.some(function(U){U&&(U.__=n)}),Ge.push.apply(i.__h,i._sb),i._sb=[],i.__h.length&&a.push(i);break e}i.componentWillUpdate!=null&&i.componentWillUpdate(d,i.__s,E),p&&i.componentDidUpdate!=null&&i.__h.push(function(){i.componentDidUpdate(_,C,F)})}if(i.context=E,i.props=d,i.__P=e,i.__e=!1,S=O.__r,B=0,p)i.state=i.__s,i.__d=!1,S&&S(n),h=i.render(i.props,i.state,i.context),Ge.push.apply(i.__h,i._sb),i._sb=[];else do i.__d=!1,S&&S(n),h=i.render(i.props,i.state,i.context),i.state=i.__s;while(i.__d&&++B<25);i.state=i.__s,i.getChildContext!=null&&(u=ne(ne({},u),i.getChildContext())),p&&!g&&i.getSnapshotBeforeUpdate!=null&&(F=i.getSnapshotBeforeUpdate(_,C)),x=h!=null&&h.type===Ee&&h.key==null?ft(h.props.children):h,r=at(e,ze(x)?x:[x],n,t,u,o,l,a,r,f,s),i.base=n.__e,n.__u&=-161,i.__h.length&&a.push(i),c&&(i.__E=i.__=null)}catch(U){if(a.length=b,n.__v=null,f||l!=null){if(U.then){for(n.__u|=f?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;l!=null&&(l[l.indexOf(r)]=null),n.__e=r}else if(l!=null)for(N=l.length;N--;)cn(l[N])}else n.__e=t.__e;n.__k==null&&(n.__k=t.__k||[]),U.then||ct(n),O.__e(U,n,t)}}else l==null&&n.__v==t.__v?(n.__k=t.__k,n.__e=t.__e):r=n.__e=yr(t.__e,n,t,u,o,l,a,f,s);return(h=O.diffed)&&h(n),128&n.__u?void 0:r}function ct(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(ct))}function Er(e,n,t){for(var u=0;u<t.length;u++)fn(t[u],t[++u],t[++u]);O.__c&&O.__c(n,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(l){l.call(o)})}catch(l){O.__e(l,o.__v)}})}function ft(e){return typeof e!="object"||e==null||e.__b>0?e:ze(e)?e.map(ft):e.constructor!==void 0?null:ne({},e)}function yr(e,n,t,u,o,l,a,r,f){var s,h,b,i,g,_,C,F=t.props||ut,c=n.props,d=n.type;if(d=="svg"?o="http://www.w3.org/2000/svg":d=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),l!=null){for(s=0;s<l.length;s++)if((g=l[s])&&"setAttribute"in g==!!d&&(d?g.localName==d:g.nodeType==3)){e=g,l[s]=null;break}}if(e==null){if(d==null)return document.createTextNode(c);e=document.createElementNS(o,d,c.is&&c),r&&(O.__m&&O.__m(n,l),r=!1),l=null}if(d==null)F===c||r&&e.data==c||(e.data=c);else{if(l=d=="textarea"&&c.defaultValue!=null?null:l&&et.call(e.childNodes),!r&&l!=null)for(F={},s=0;s<e.attributes.length;s++)F[(g=e.attributes[s]).name]=g.value;for(s in F)g=F[s],s=="dangerouslySetInnerHTML"?b=g:s=="children"||s in c||s=="value"&&"defaultValue"in c||s=="checked"&&"defaultChecked"in c||Ne(e,s,null,g,o);for(s in c)g=c[s],s=="children"?i=g:s=="dangerouslySetInnerHTML"?h=g:s=="value"?_=g:s=="checked"?C=g:r&&typeof g!="function"||F[s]===g||Ne(e,s,g,F[s],o);if(h)r||b&&(h.__html==b.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),n.__k=[];else if(b&&(e.innerHTML=""),at(n.type=="template"?e.content:e,ze(i)?i:[i],n,t,u,d=="foreignObject"?"http://www.w3.org/1999/xhtml":o,l,a,l?l[0]:t.__k&&Fe(t,0),r,f),l!=null)for(s=l.length;s--;)cn(l[s]);r&&d!="textarea"||(s="value",d=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[s]||d=="progress"&&!_||d=="option"&&_!=F[s])&&Ne(e,s,_,F[s],o),s="checked",C!=null&&C!=e[s]&&Ne(e,s,C,F[s],o))}return e}function fn(e,n,t){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&n==null||(e.__u=e(n))}else e.current=n}catch(o){O.__e(o,t)}}function dt(e,n,t){var u,o;if(O.unmount&&O.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||fn(u,null,n)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(l){O.__e(l,n)}u.base=u.__P=u.__n=null}if(u=e.__k)for(o=0;o<u.length;o++)u[o]&&dt(u[o],n,t||typeof e.type!="function");t||cn(e.__e),e.__c=e.__=e.__e=void 0}function xr(e,n,t){return this.constructor(e,t)}et=Ge.slice,O={__e:function(e,n,t,u){for(var o,l,a;n=n.__;)if((o=n.__c)&&!o.__)try{if((l=o.constructor)&&l.getDerivedStateFromError!=null&&(o.setState(l.getDerivedStateFromError(e)),a=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,u||{}),a=o.__d),a)return o.__E=o}catch(r){e=r}throw e}},nt=0,Dr=function(e){return e!=null&&e.constructor===void 0},We.prototype.setState=function(e,n){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ne({},this.state),typeof e=="function"&&(e=e(ne({},t),this.props)),e&&ne(t,e),e!=null&&this.__v&&(n&&this._sb.push(n),Jn(this))},We.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Jn(this))},We.prototype.render=Ee,le=[],tt=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,rt=function(e,n){return e.__v.__b-n.__v.__b},je.__r=0,on=Math.random().toString(8),Ue="__d"+on,be="__a"+on,ot=/(PointerCapture)$|Capture$/i,sn=0,ln=Qn(!1),an=Qn(!0),mr=0;var br=Object.create,Dn=Object.defineProperty,Ar=Object.getOwnPropertyDescriptor,vt=Object.getOwnPropertyNames,Sr=Object.getPrototypeOf,wr=Object.prototype.hasOwnProperty,Ve=(e,n)=>function(){return n||(0,e[vt(e)[0]])((n={exports:{}}).exports,n),n.exports},kr=(e,n)=>{for(var t in n)Dn(e,t,{get:n[t],enumerable:!0})},Br=(e,n,t,u)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of vt(n))!wr.call(e,o)&&o!==t&&Dn(e,o,{get:()=>n[o],enumerable:!(u=Ar(n,o))||u.enumerable});return e},Tr=(e,n,t)=>(t=e!=null?br(Sr(e)):{},Br(Dn(t,"default",{value:e,enumerable:!0}),e)),Lr=Ve({"node_modules/inline-style-parser/cjs/index.js"(e,n){var t=/\\/\\*[^*]*\\*+([^/*][^*]*\\*+)*\\//g,u=/\\n/g,o=/^\\s*/,l=/^(\\*?[-#/*\\\\\\w]+(\\[[0-9a-z_-]+\\])?)\\s*/,a=/^:\\s*/,r=/^((?:\'(?:\\\\\'|.)*?\'|"(?:\\\\"|.)*?"|\\([^)]*?\\)|[^};])+)/,f=/^[;\\s]*/,s=/^\\s+|\\s+$/g,h=`\n`,b="/",i="*",g="",_="comment",C="declaration";function F(d,p){if(typeof d!="string")throw new TypeError("First argument must be a string");if(!d)return[];p=p||{};var v=1,E=1;function S(k){var m=k.match(u);m&&(v+=m.length);var w=k.lastIndexOf(h);E=~w?k.length-w:E+k.length}function B(){var k={line:v,column:E};return function(m){return m.position=new x(k),U(),m}}function x(k){this.start=k,this.end={line:v,column:E},this.source=p.source}x.prototype.content=d;function N(k){var m=new Error(p.source+":"+v+":"+E+": "+k);if(m.reason=k,m.filename=p.source,m.line=v,m.column=E,m.source=d,!p.silent)throw m}function T(k){var m=k.exec(d);if(m){var w=m[0];return S(w),d=d.slice(w.length),m}}function U(){T(o)}function G(k){var m;for(k=k||[];m=H();)m!==!1&&k.push(m);return k}function H(){var k=B();if(!(b!=d.charAt(0)||i!=d.charAt(1))){for(var m=2;g!=d.charAt(m)&&(i!=d.charAt(m)||b!=d.charAt(m+1));)++m;if(m+=2,g===d.charAt(m-1))return N("End of comment missing");var w=d.slice(2,m-2);return E+=2,S(w),d=d.slice(m),E+=2,k({type:_,comment:w})}}function ke(){var k=B(),m=T(l);if(m){if(H(),!T(a))return N("property missing \':\'");var w=T(r),M=k({type:C,property:c(m[0].replace(t,g)),value:w?c(w[0].replace(t,g)):g});return T(f),M}}function he(){var k=[];G(k);for(var m;m=ke();)m!==!1&&(k.push(m),G(k));return k}return U(),he()}function c(d){return d?d.replace(s,g):g}n.exports=F}}),Rr=Ve({"node_modules/style-to-object/cjs/index.js"(e){var n=e&&e.__importDefault||function(o){return o&&o.__esModule?o:{default:o}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=u;var t=n(Lr());function u(o,l){let a=null;if(!o||typeof o!="string")return a;let r=(0,t.default)(o),f=typeof l=="function";return r.forEach(s=>{if(s.type!=="declaration")return;let{property:h,value:b}=s;f?l(h,b,s):b&&(a=a||{},a[h]=b)}),a}}}),Pr=Ve({"node_modules/style-to-js/cjs/utilities.js"(e){Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var n=/^--[a-zA-Z0-9_-]+$/,t=/-([a-z])/g,u=/^[^-]+$/,o=/^-(webkit|moz|ms|o|khtml)-/,l=/^-(ms)-/,a=function(h){return!h||u.test(h)||n.test(h)},r=function(h,b){return b.toUpperCase()},f=function(h,b){return"".concat(b,"-")},s=function(h,b){return b===void 0&&(b={}),a(h)?h:(h=h.toLowerCase(),b.reactCompat?h=h.replace(l,f):h=h.replace(o,f),h.replace(t,r))};e.camelCase=s}}),Mr=Ve({"node_modules/style-to-js/cjs/index.js"(e,n){var t=e&&e.__importDefault||function(a){return a&&a.__esModule?a:{default:a}},u=t(Rr()),o=Pr();function l(a,r){var f={};return!a||typeof a!="string"||(0,u.default)(a,function(s,h){s&&h&&(f[(0,o.camelCase)(s,r)]=h)}),f}l.default=l,n.exports=l}});var ro=Object.hasOwnProperty;function ae(e){let n=Nr(Or(e,"index"),!0);return n.length===0?"/":n}function _t(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function mn(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function vn(e,n){let t=n??mn(),u=e.startsWith("/")?e:"/"+e;return t+u}function Ir(e,n){return e===n||e.endsWith("/"+n)}function Or(e,n){return Ir(e,n)&&(e=e.slice(0,-n.length)),e}function Nr(e,n){return e.startsWith("/")&&(e=e.substring(1)),!n&&e.endsWith("/")&&(e=e.slice(0,-1)),e}var Ur={\\u0142:"l",\\u0141:"L",\\u00F8:"o",\\u00D8:"O",\\u0111:"d",\\u0110:"D",\\u00F0:"d",\\u00D0:"D",\\u0127:"h",\\u0126:"H",\\u0167:"t",\\u0166:"T",\\u0140:"l",\\u013F:"L",\\u0131:"i",\\u019A:"l",\\u0180:"b",\\u0268:"i",\\u0289:"u",\\u00DF:"ss","\\u1E9E":"SS",\\u00E6:"ae",\\u00C6:"AE",\\u0153:"oe",\\u0152:"OE",\\u00FE:"th",\\u00DE:"Th"},oo=new RegExp(`[${Object.keys(Ur).join("")}]`,"gu");function gt(e){for(;e.firstChild;)e.removeChild(e.firstChild)}var Ae=class{constructor(e,n,t){this.normal=n,this.property=e,t&&(this.space=t)}};Ae.prototype.normal={};Ae.prototype.property={};Ae.prototype.space=void 0;function Ft(e,n){let t={},u={};for(let o of e)Object.assign(t,o.property),Object.assign(u,o.normal);return new Ae(t,u,n)}function pt(e){return e.toLowerCase()}var X=class{constructor(e,n){this.attribute=n,this.property=e}};X.prototype.attribute="";X.prototype.booleanish=!1;X.prototype.boolean=!1;X.prototype.commaOrSpaceSeparated=!1;X.prototype.commaSeparated=!1;X.prototype.defined=!1;X.prototype.mustUseProperty=!1;X.prototype.number=!1;X.prototype.overloadedBoolean=!1;X.prototype.property="";X.prototype.spaceSeparated=!1;X.prototype.space=void 0;var He={};kr(He,{boolean:()=>A,booleanish:()=>W,commaOrSpaceSeparated:()=>V,commaSeparated:()=>fe,number:()=>D,overloadedBoolean:()=>pn,spaceSeparated:()=>P});var Wr=0,A=de(),W=de(),pn=de(),D=de(),P=de(),fe=de(),V=de();function de(){return 2**++Wr}var dn=Object.keys(He),Et=class extends X{constructor(e,n,t,u){let o=-1;if(super(e,n),ht(this,"space",u),typeof t=="number")for(;++o<dn.length;){let l=dn[o];ht(this,dn[o],(t&He[l])===He[l])}}};Et.prototype.defined=!0;function ht(e,n,t){t&&(e[n]=t)}function ye(e){let n={},t={};for(let[u,o]of Object.entries(e.properties)){let l=new Et(u,e.transform(e.attributes||{},u),o,e.space);e.mustUseProperty&&e.mustUseProperty.includes(u)&&(l.mustUseProperty=!0),n[u]=l,t[pt(u)]=u,t[pt(l.attribute)]=u}return new Ae(n,t,e.space)}var yt=ye({properties:{ariaActiveDescendant:null,ariaAtomic:W,ariaAutoComplete:null,ariaBusy:W,ariaChecked:W,ariaColCount:D,ariaColIndex:D,ariaColSpan:D,ariaControls:P,ariaCurrent:null,ariaDescribedBy:P,ariaDetails:null,ariaDisabled:W,ariaDropEffect:P,ariaErrorMessage:null,ariaExpanded:W,ariaFlowTo:P,ariaGrabbed:W,ariaHasPopup:null,ariaHidden:W,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:P,ariaLevel:D,ariaLive:null,ariaModal:W,ariaMultiLine:W,ariaMultiSelectable:W,ariaOrientation:null,ariaOwns:P,ariaPlaceholder:null,ariaPosInSet:D,ariaPressed:W,ariaReadOnly:W,ariaRelevant:null,ariaRequired:W,ariaRoleDescription:P,ariaRowCount:D,ariaRowIndex:D,ariaRowSpan:D,ariaSelected:W,ariaSetSize:D,ariaSort:null,ariaValueMax:D,ariaValueMin:D,ariaValueNow:D,ariaValueText:null,role:null},transform(e,n){return n==="role"?n:"aria-"+n.slice(4).toLowerCase()}});function xt(e,n){return n in e?e[n]:n}function Ct(e,n){return xt(e,n.toLowerCase())}var Gr=ye({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:fe,acceptCharset:P,accessKey:P,action:null,allow:null,allowFullScreen:A,allowPaymentRequest:A,allowUserMedia:A,alpha:A,alt:null,as:null,async:A,autoCapitalize:null,autoComplete:P,autoFocus:A,autoPlay:A,blocking:P,capture:null,charSet:null,checked:A,cite:null,className:P,closedBy:null,colorSpace:null,cols:D,colSpan:D,command:null,commandFor:null,content:null,contentEditable:W,controls:A,controlsList:P,coords:D|fe,crossOrigin:null,data:null,dateTime:null,decoding:null,default:A,defer:A,dir:null,dirName:null,disabled:A,download:pn,draggable:W,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:A,formTarget:null,headers:P,height:D,hidden:pn,high:D,href:null,hrefLang:null,htmlFor:P,httpEquiv:P,id:null,imageSizes:null,imageSrcSet:null,inert:A,inputMode:null,integrity:null,is:null,isMap:A,itemId:null,itemProp:P,itemRef:P,itemScope:A,itemType:P,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:A,low:D,manifest:null,max:null,maxLength:D,media:null,method:null,min:null,minLength:D,multiple:A,muted:A,name:null,nonce:null,noModule:A,noValidate:A,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:A,optimum:D,pattern:null,ping:P,placeholder:null,playsInline:A,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:A,referrerPolicy:null,rel:P,required:A,reversed:A,rows:D,rowSpan:D,sandbox:P,scope:null,scoped:A,seamless:A,selected:A,shadowRootClonable:A,shadowRootCustomElementRegistry:A,shadowRootDelegatesFocus:A,shadowRootMode:null,shadowRootSerializable:A,shape:null,size:D,sizes:null,slot:null,span:D,spellCheck:W,src:null,srcDoc:null,srcLang:null,srcSet:null,start:D,step:null,style:null,tabIndex:D,target:null,title:null,translate:null,type:null,typeMustMatch:A,useMap:null,value:W,width:D,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:P,axis:null,background:null,bgColor:null,border:D,borderColor:null,bottomMargin:D,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:A,declare:A,event:null,face:null,frame:null,frameBorder:null,hSpace:D,leftMargin:D,link:null,longDesc:null,lowSrc:null,marginHeight:D,marginWidth:D,noResize:A,noHref:A,noShade:A,noWrap:A,object:null,profile:null,prompt:null,rev:null,rightMargin:D,rules:null,scheme:null,scrolling:W,standby:null,summary:null,text:null,topMargin:D,valueType:null,version:null,vAlign:null,vLink:null,vSpace:D,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:A,disablePictureInPicture:A,disableRemotePlayback:A,exportParts:fe,part:P,prefix:null,property:null,results:D,security:null,unselectable:null},space:"html",transform:Ct}),jr=ye({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:V,accentHeight:D,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:D,amplitude:D,arabicForm:null,ascent:D,attributeName:null,attributeType:null,azimuth:D,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:D,by:null,calcMode:null,capHeight:D,className:P,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:D,diffuseConstant:D,direction:null,display:null,dur:null,divisor:D,dominantBaseline:null,download:A,dx:null,dy:null,edgeMode:null,editable:null,elevation:D,enableBackground:null,end:null,event:null,exponent:D,externalResourcesRequired:null,fill:null,fillOpacity:D,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:fe,g2:fe,glyphName:fe,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:D,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:D,horizOriginX:D,horizOriginY:D,id:null,ideographic:D,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:D,k:D,k1:D,k2:D,k3:D,k4:D,kernelMatrix:V,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:D,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:D,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:D,overlineThickness:D,paintOrder:null,panose1:null,path:null,pathLength:D,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:P,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:D,pointsAtY:D,pointsAtZ:D,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:V,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:V,rev:V,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:V,requiredFeatures:V,requiredFonts:V,requiredFormats:V,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:D,specularExponent:D,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:D,strikethroughThickness:D,string:null,stroke:null,strokeDashArray:V,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:D,strokeOpacity:D,strokeWidth:null,style:null,surfaceScale:D,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:V,tabIndex:D,tableValues:null,target:null,targetX:D,targetY:D,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:V,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:D,underlineThickness:D,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:D,values:null,vAlphabetic:D,vMathematical:D,vectorEffect:null,vHanging:D,vIdeographic:D,version:null,vertAdvY:D,vertOriginX:D,vertOriginY:D,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:D,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:xt}),bt=ye({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,n){return"xlink:"+n.slice(5).toLowerCase()}}),At=ye({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Ct}),St=ye({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,n){return"xml:"+n.slice(3).toLowerCase()}});var uo=Ft([yt,Gr,bt,At,St],"html"),lo=Ft([yt,jr,bt,At,St],"svg");var ao=Tr(Mr()),io=zr("start");function zr(e){return n;function n(t){let u=t&&t.position&&t.position[e]||{};if(typeof u.line=="number"&&u.line>0&&typeof u.column=="number"&&u.column>0)return{line:u.line,column:u.column,offset:typeof u.offset=="number"&&u.offset>-1?u.offset:void 0}}}function Hr(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?Dt(e.position):"start"in e||"end"in e?Dt(e):"line"in e||"column"in e?hn(e):""}function hn(e){return mt(e&&e.line)+":"+mt(e&&e.column)}function Dt(e){return hn(e&&e.start)+"-"+hn(e&&e.end)}function mt(e){return e&&typeof e=="number"?e:1}var $=class extends Error{constructor(e,n,t){super(),typeof n=="string"&&(t=n,n=void 0);let u="",o={},l=!1;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof e=="string"?u=e:!o.cause&&e&&(l=!0,u=e.message,o.cause=e),!o.ruleId&&!o.source&&typeof t=="string"){let r=t.indexOf(":");r===-1?o.ruleId=t:(o.source=t.slice(0,r),o.ruleId=t.slice(r+1))}if(!o.place&&o.ancestors&&o.ancestors){let r=o.ancestors[o.ancestors.length-1];r&&(o.place=r.position)}let a=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=a?a.column:void 0,this.fatal=void 0,this.file="",this.message=u,this.line=a?a.line:void 0,this.name=Hr(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=l&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};$.prototype.file="";$.prototype.name="";$.prototype.reason="";$.prototype.message="";$.prototype.stack="";$.prototype.column=void 0;$.prototype.line=void 0;$.prototype.ancestors=void 0;$.prototype.cause=void 0;$.prototype.fatal=void 0;$.prototype.place=void 0;$.prototype.ruleId=void 0;$.prototype.source=void 0;var so={}.hasOwnProperty;function wt(e,n=[.5,.5,.5]){let t=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(t)return[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let o=u[1]??"";return o.length===3&&(o=o.replace(/./g,"$&$&")),[parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255]}return n}function _n(e,n,t){return[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t]}function Vr(e,n,t){let u=e.map((h,b)=>b).sort((h,b)=>(n[b]??0)-(n[h]??0)),o=new Array(e.length).fill(0),l=new Array(e.length).fill(0),a=0,r=0,f=0,s=0;for(let h of u){let b=e[h]??0,i=n[h]??0;a>0&&a+b>t&&(r+=f,a=0,f=0),o[h]=a,l[h]=r,a+=b,f=Math.max(f,i),s=Math.max(s,a)}return{x:o,y:l,width:s,height:r+f}}var Xe=4;function kt(e,n,t,u,o){let l=document.createElement("canvas"),a=l.getContext("2d");if(!a)throw new Error("2D canvas unavailable for graph labels");let r=Math.min(4,2*Math.max(u,1));for(;;){let f=n*r;a.font=`${f}px ${t}`;let s=a.measureText("Mg"),h=s.fontBoundingBoxAscent||f*.8,b=s.fontBoundingBoxDescent||f*.25,i=Math.ceil(h+b),g=e.map(F=>Math.ceil(a.measureText(F).width)),_=Vr(g.map(F=>F+2*Xe),g.map(()=>i+2*Xe),o);if((_.width>o||_.height>o)&&r>.25){r*=.75;continue}l.width=Math.max(1,Math.min(o,_.width)),l.height=Math.max(1,Math.min(o,_.height)),a.font=`${f}px ${t}`,a.fillStyle="#fff",a.textBaseline="alphabetic";let C=e.map((F,c)=>{let d=(_.x[c]??0)+Xe,p=(_.y[c]??0)+Xe,v=g[c]??0;return a.fillText(F,d,p+h),{u0:d/l.width,v0:p/l.height,u1:(d+v)/l.width,v1:(p+i)/l.height,w:v/r,h:i/r}});return{canvas:l,rects:C,scale:r}}}var ie={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25},Se={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250};function xe(e,n,t){return Math.min(t,Math.max(n,e))}function gn(e){return(Math.pow(.01,1-xe(e,0,1))-.01)/(1-.01)}function Bt(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Tt(e,n){return n*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Fn(e){return Math.sqrt(1/e)}function Lt(e,n){return xe(Math.log2(e)+1-n,0,1)}function Rt(e){let{data:n,externalLinks:t,slug:u,depth:o,showTags:l,removeTags:a,nodeSize:r}=e,f=[],s=new Set,h=[],b=new Set(n.keys());function i(p,v){let E=p+`\n`+v;p===v||s.has(E)||(s.add(E),f.push({source:p,target:v}))}n.forEach((p,v)=>{for(let E of p.links??[]){let S=ae(E);b.has(S)&&i(v,S)}if(l)for(let E of p.tags??[]){if(a.includes(E))continue;let S=ae("tags/"+E);h.includes(S)||h.push(S),i(v,S)}});let g=new Map;for(let p in t){let v=ae(p);if(b.has(v))for(let E of t[p]??[])!E||typeof E.url!="string"||(g.has(E.url)||g.set(E.url,E.text||E.url),i(v,E.url))}let _=new Map;for(let p of f)_.set(p.source,(_.get(p.source)??0)+1),_.set(p.target,(_.get(p.target)??0)+1);let C=new Set;if(o>=0){let p=[u],v=new Set([u]);for(let E=0;E<=o&&p.length>0;E++){let S=[];for(let B of p){C.add(B);for(let x of f)x.source===B&&!v.has(x.target)&&(v.add(x.target),S.push(x.target)),x.target===B&&!v.has(x.source)&&(v.add(x.source),S.push(x.source))}p=S}}else b.forEach(p=>C.add(p)),h.forEach(p=>C.add(p)),g.forEach((p,v)=>C.add(v));let F=[],c=new Map;C.forEach(p=>{let v=g.has(p),E=!v&&p.startsWith("tags/"),S=v?g.get(p)??p:E?"#"+p.substring(5):n.get(p)?.title||p,B={id:p,text:S,tags:E||v?[]:n.get(p)?.tags??[],external:v,tag:E,radius:Tt(_.get(p)??0,r)};F.push(B),c.set(p,B)});let d=[];for(let p of f){let v=c.get(p.source),E=c.get(p.target);v&&E&&d.push({source:v,target:E})}return{nodes:F,links:d,linkKeys:s}}function Pt(e,n,t){let u=e.forceLink(n.links).distance(t.linkDistance),o=u.strength();return u.strength((l,a,r)=>t.linkStrength*o(l,a,r)),e.forceSimulation(n.nodes).force("charge",e.forceManyBody().strength(t.chargeStrength).distanceMin(30)).force("x",e.forceX(0).strength(t.centreStrength)).force("y",e.forceY(0).strength(t.centreStrength)).force("link",u).force("collide",e.forceCollide(l=>Math.max(60,l.radius)).strength(.5))}var we=`\nuniform vec3 u_view;   // zoom k, translate x, translate y (CSS pixels)\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 world) {\n  vec2 screen = world * u_view.x + u_view.yz;\n  vec2 clip = screen / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Mt=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_c0;\nlayout(location = 5) in vec3 a_c1;\nlayout(location = 6) in vec3 a_tone;\n${we}\nuniform float u_pad;   // world-space margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_c0;\nflat out vec3 v_c1;\nflat out vec3 v_tone;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_c0 = a_c0;\n  v_c1 = a_c1;\n  v_tone = a_tone;\n}`,It=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_c0;\nflat in vec3 v_c1;\nflat in vec3 v_tone;\nuniform float u_blend;  // smoothing distance k, world units\nuniform float u_edge;   // link half-width at its thinnest, world units\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  vec3 col;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n    col = v_c0;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    // Node colour at each end, so links grow out of their nodes, easing into the link tone.\n    col = mix(mix(v_c0, v_c1, smoothstep(0.0, 1.0, h)), v_tone, 0.65 * (1.0 - flare));\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  float w = exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  outColor = vec4(col * w, w);\n}`,Ot=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,Nt=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;       // world units\nuniform float u_pxPerWorld;  // device pixels per world unit\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_pxPerWorld, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,Ut=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${we}\nuniform float u_halfWidth;  // world units\nuniform float u_aa;         // world units per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Wt=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Gt=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${we}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,jt=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,zt=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${we}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,Ht=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Vt=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (world)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${we}\nout vec2 v_uv;\nflat out float v_alpha;\nvoid main() {\n  gl_Position = toClip(a_rect.xy + a_corner * a_rect.zw);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Xt=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  outColor = vec4(u_color * a, a);\n}`;var pe=class{constructor(n,t=64){Ce(this,"stride",n);Ce(this,"data");Ce(this,"count",0);this.data=new Float32Array(n*t)}reset(){this.count=0}alloc(){let n=this.count*this.stride;if(n+this.stride>this.data.length){let t=new Float32Array(this.data.length*2);t.set(this.data),this.data=t}return this.count++,n}view(){return this.data.subarray(0,this.count*this.stride)}},En=16,yn=8,xn=9,Cn=12,bn=9,qt=0,Kt=1;function An(){return{view:{k:1,x:0,y:0},membrane:null,lineHalfWidth:0,labelColor:[0,0,0],field:new pe(En),lines:new pe(yn),arrows:new pe(xn),nodes:new pe(Cn),labels:new pe(bn)}}function Yt(e,n,t){let u=new Set;for(let o of n)o.active=t!==null&&(o.source.sim.id===t||o.target.sim.id===t),o.active&&(u.add(o.source.sim.id),u.add(o.target.sim.id));t!==null&&u.add(t);for(let o of e)o.active=u.has(o.sim.id)}function Jt(e,n,t,u){let o=Fn(u),l=null,a=1/0;for(let r of e){let f=Math.hypot(n-(r.x??0),t-(r.y??0));f<r.radius*o+4/u&&f<a&&(l=r,a=f)}return l}function Z(e,n,t){e[n]=t[0],e[n+1]=t[1],e[n+2]=t[2]}function Zt(e,n=An()){let{nodes:t,links:u,hoveredId:o,view:l,options:a,palette:r}=e,f=l.k,s=Fn(f),h=o!==null;n.view.k=f,n.view.x=l.x,n.view.y=l.y,n.labelColor=r.dark,n.field.reset(),n.lines.reset(),n.arrows.reset(),n.nodes.reset(),n.labels.reset();let b=_=>h&&a.focusOnHover&&!_.active;if(a.organic){let _=C=>b(C)?_n(C.color,r.light,.8):C.color;n.membrane={blend:5*a.organicBlend*s,edgeWidth:Math.max(a.linkThickness,.5)/(2*f),glow:a.organicGlow},n.lineHalfWidth=0;for(let C of t){let F=n.field.alloc(),c=n.field.data,d=C.sim.x??0,p=C.sim.y??0,v=C.sim.radius*s,E=_(C);c[F]=0,c[F+1]=d,c[F+2]=p,c[F+3]=d,c[F+4]=p,c[F+5]=v,c[F+6]=v,Z(c,F+7,E),Z(c,F+10,E),Z(c,F+13,E)}for(let C of u){if(!C.drawLine)continue;let F=C.source,c=C.target,d=C.active?r.gray:r.lightgray;h&&!C.active&&(d=_n(d,r.light,.8));let p=n.field.alloc(),v=n.field.data;v[p]=1,v[p+1]=F.sim.x??0,v[p+2]=F.sim.y??0,v[p+3]=c.sim.x??0,v[p+4]=c.sim.y??0,v[p+5]=F.sim.radius*s*.55,v[p+6]=c.sim.radius*s*.55,Z(v,p+7,_(F)),Z(v,p+10,_(c)),Z(v,p+13,d)}}else if(n.membrane=null,n.lineHalfWidth=a.linkThickness/(2*f),a.linkThickness>0)for(let _=0;_<2;_++){let C=_===1,F=C?r.gray:r.lightgray,c=h&&!C?.2:1;for(let d of u){if(d.active!==C||!d.drawLine)continue;let p=n.lines.alloc(),v=n.lines.data;v[p]=d.source.sim.x??0,v[p+1]=d.source.sim.y??0,v[p+2]=d.target.sim.x??0,v[p+3]=d.target.sim.y??0,Z(v,p+4,F),v[p+7]=c}}if(a.arrows){let _=a.linkThickness/f,C=2*Math.sqrt(a.linkThickness)/f;for(let F=0;F<2;F++){let c=F===1,d=h&&!c?.2:1;for(let p of u){if(p.active!==c)continue;let v=p.source.sim,E=p.target.sim,S=(E.x??0)-(v.x??0),B=(E.y??0)-(v.y??0),x=Math.hypot(S,B);if(!(x>_))continue;let N=S/x,T=B/x,U=E.radius*s+1/f,G=n.arrows.alloc(),H=n.arrows.data;H[G]=(E.x??0)-N*U,H[G+1]=(E.y??0)-T*U,H[G+2]=N,H[G+3]=T,H[G+4]=C,Z(H,G+5,r.gray),H[G+8]=d}}}for(let _ of t){let C=_.sim.radius*s,F=n.nodes.alloc(),c=n.nodes.data;c[F]=_.sim.x??0,c[F+1]=_.sim.y??0,c[F+2]=C,c[F+3]=_.shape,Z(c,F+4,_.fill),Z(c,F+7,_.stroke),c[F+10]=C*_.strokeFactor,c[F+11]=b(_)?.2:1}let i=Lt(f,a.textFadeThreshold),g=null;for(let _ of t){if(_.sim.id===o){g=_;continue}let C=i*(b(_)?.2:1);C>.001&&$t(n,_,s,s,C)}return g&&$t(n,g,s,Math.max(s,1/f),1),n}function $t(e,n,t,u,o){let l=n.label;if(!l||l.w<=0)return;let a=l.w*u,r=l.h*u,f=e.labels.alloc(),s=e.labels.data;s[f]=(n.sim.x??0)-a/2,s[f+1]=(n.sim.y??0)+(n.sim.radius+5)*t,s[f+2]=a,s[f+3]=r,s[f+4]=l.u0,s[f+5]=l.v0,s[f+6]=l.u1,s[f+7]=l.v1,s[f+8]=o}var $r=["u_view","u_size"];function Qt(e,n,t){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");for(let[o,l]of[[e.VERTEX_SHADER,n],[e.FRAGMENT_SHADER,t]]){let a=e.createShader(o);if(!a)throw new Error("could not create a WebGL shader");if(e.shaderSource(a,l),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(a));e.attachShader(u,a),e.deleteShader(a)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(u));return u}function er(e,n,t){let u={};for(let o of t)u[o]=e.getUniformLocation(n,o);return u}function nr(e,n,t){let u=[];function o(c){let d=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,new Float32Array(c),e.STATIC_DRAW),u.push(d),d}let l=o([-1,-1,1,-1,-1,1,1,1]),a=o([0,0,1,0,0,1,1,1]),r=o([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function f(c,d,p,v,E,S){let B=Qt(e,c,d),x=e.createVertexArray();e.bindVertexArray(x),e.bindBuffer(e.ARRAY_BUFFER,p),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let N=e.createBuffer();u.push(N),e.bindBuffer(e.ARRAY_BUFFER,N);for(let[T,U,G]of E)e.enableVertexAttribArray(T),e.vertexAttribPointer(T,U,e.FLOAT,!1,v*4,G*4),e.vertexAttribDivisor(T,1);return e.bindVertexArray(null),{program:B,vao:x,instances:N,u:er(e,B,[...$r,...S])}}let s=f(Ut,Wt,l,yn,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),h=f(Gt,jt,r,xn,[[1,4,0],[2,1,4],[3,4,5]],[]),b=f(zt,Ht,l,Cn,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),i=f(Vt,Xt,a,bn,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color"]),g=e.createTexture();e.bindTexture(e.TEXTURE_2D,g),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let _=null,C=null,F=null;if(e.getExtension("EXT_color_buffer_float")){let c=e.createTexture();e.bindTexture(e.TEXTURE_2D,c),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,n,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let d=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,d),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c,0);let p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),p){C={fbo:d,texture:c},_=f(Mt,It,l,En,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,3,10],[6,3,13]],["u_pad","u_blend","u_edge"]);let v=Qt(e,Ot,Nt);F={program:v,vao:e.createVertexArray(),u:er(e,v,["u_field","u_blend","u_pxPerWorld","u_glow"])}}else e.deleteFramebuffer(d),e.deleteTexture(c)}return{buffers:u,field:_,fieldTarget:C,composite:F,line:s,arrow:h,node:b,label:i,atlas:g}}function qr(e,n){for(let t of n.buffers)e.deleteBuffer(t);for(let t of[n.field,n.line,n.arrow,n.node,n.label])t&&(e.deleteProgram(t.program),e.deleteVertexArray(t.vao));n.composite&&(e.deleteProgram(n.composite.program),e.deleteVertexArray(n.composite.vao)),n.fieldTarget&&(e.deleteFramebuffer(n.fieldTarget.fbo),e.deleteTexture(n.fieldTarget.texture)),e.deleteTexture(n.atlas)}function tr(e,n,t,u){let o=Math.max(1,Math.round(n*u)),l=Math.max(1,Math.round(t*u));e.width=o,e.height=l,e.style.width=n+"px",e.style.height=t+"px";let a=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!a)return null;let r=a,f=nr(r,o,l),s=null,h=!1;function b(){!f||!s||(r.bindTexture(r.TEXTURE_2D,f.atlas),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,s),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE))}function i(c){c.preventDefault(),f=null}function g(){if(!h)try{f=nr(r,o,l),b(),F.onRestored?.()}catch(c){console.error("[Graph] Could not restore WebGL:",c)}}e.addEventListener("webglcontextlost",i),e.addEventListener("webglcontextrestored",g);function _(c,d){r.bindBuffer(r.ARRAY_BUFFER,c.instances),r.bufferData(r.ARRAY_BUFFER,d.view(),r.DYNAMIC_DRAW)}function C(c,d){r.useProgram(c.program),r.uniform3f(c.u.u_view??null,d.view.k,d.view.x,d.view.y),r.uniform2f(c.u.u_size??null,n,t)}let F={canvas:e,get organicSupported(){return!!f?.field},maxTextureSize:Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(c){s=c,b()},render(c){if(h||!f||r.isContextLost())return;let d=f,p=c.view.k,v=1/(p*u);r.viewport(0,0,o,l);let E=c.membrane,S=!!(E&&d.field&&d.fieldTarget&&d.composite)&&c.field.count>0,B=Math.max(E?.blend??0,.001);if(S&&E&&d.field&&d.fieldTarget){r.bindFramebuffer(r.FRAMEBUFFER,d.fieldTarget.fbo),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let x=d.field;_(x,c.field),C(x,c),r.uniform1f(x.u.u_pad??null,7*B+2/p),r.uniform1f(x.u.u_blend??null,B),r.uniform1f(x.u.u_edge??null,E.edgeWidth),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,c.field.count)}if(r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),S&&E&&d.composite&&d.fieldTarget){let x=d.composite;r.useProgram(x.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,d.fieldTarget.texture),r.uniform1i(x.u.u_field??null,0),r.uniform1f(x.u.u_blend??null,B),r.uniform1f(x.u.u_pxPerWorld??null,p*u),r.uniform1f(x.u.u_glow??null,E.glow),r.bindVertexArray(x.vao),r.drawArrays(r.TRIANGLES,0,3)}if(c.lines.count>0){let x=d.line;_(x,c.lines),C(x,c),r.uniform1f(x.u.u_halfWidth??null,c.lineHalfWidth),r.uniform1f(x.u.u_aa??null,v),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,c.lines.count)}if(c.arrows.count>0){let x=d.arrow;_(x,c.arrows),C(x,c),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,c.arrows.count)}if(c.nodes.count>0){let x=d.node;_(x,c.nodes),C(x,c),r.uniform1f(x.u.u_aa??null,v),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,c.nodes.count)}if(c.labels.count>0&&s){let x=d.label;_(x,c.labels),C(x,c),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,d.atlas),r.uniform1i(x.u.u_atlas??null,0);let N=c.labelColor;r.uniform3f(x.u.u_color??null,N[0],N[1],N[2]),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,c.labels.count)}r.bindVertexArray(null),r.disable(r.BLEND)},destroy(){h||(h=!0,e.removeEventListener("webglcontextlost",i),e.removeEventListener("webglcontextrestored",g),f&&!r.isContextLost()&&qr(r,f),f=null,r.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return F}(function(){var e=.0078125,n=8;function t(a,r){return typeof a=="number"&&isFinite(a)?a:r}function u(){var a=_t(),r=mn();return r&&a.startsWith(r.replace(/^\\//,""))&&(a=a.slice(r.replace(/^\\//,"").length),a.startsWith("/")&&(a=a.slice(1))),a}function o(a){var r=document.querySelector(\'script[src="\'+a+\'"]\');return r?Promise.resolve():new Promise(function(f,s){var h=document.createElement("script");h.src=a,h.crossOrigin="anonymous",h.onload=f,h.onerror=s,document.head.appendChild(h)})}o("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){l()}).catch(function(a){console.error("[Graph] Failed to load libraries:",a);for(var r=document.querySelectorAll(".graph-container"),f=0;f<r.length;f++)r[f].textContent="Graph could not load. Check your network connection.",r[f].style.display="flex",r[f].style.alignItems="center",r[f].style.justifyContent="center",r[f].style.color="var(--gray)",r[f].style.fontSize="0.9rem"});function l(){var a=window.d3;if(!a){console.error("[Graph] Libraries not loaded");return}var r="graph-visited",f=null;function s(){return f||(f=fetch(vn("static/graphExternalLinks.json")).then(function(m){return m.ok?m.json():{}}).catch(function(m){return console.warn("[Graph] Could not load external links:",m),{}})),f}function h(){return new Set(JSON.parse(localStorage.getItem(r)||"[]"))}function b(m){var w=h();w.add(m),localStorage.setItem(r,JSON.stringify(Array.from(w)))}function i(m,w){if(!m)return w;var M=document.createElement("div");M.style.color=m,M.style.position="absolute",M.style.visibility="hidden",document.body.appendChild(M);var I=getComputedStyle(M).color;return M.remove(),I||w}function g(m){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(m).catch(function(){}),new Promise(function(w){setTimeout(w,1500)})])}function _(m,w){m.textContent=w,m.style.display="flex",m.style.alignItems="center",m.style.justifyContent="center",m.style.fontSize="0.9rem"}async function C(m,w,M){var I=ae(w);I===""&&(I="index");var te=h();gt(m);function K(){return M!==void 0&&M!==d}if(K())return function(){};var j=JSON.parse(m.dataset.cfg||"{}"),Q=j.display||{},Be=j.forces||{},rr=j.drag,or=j.zoom,ur=t(j.scale,1),lr=t(j.fontSize,.6),ar=!!j.focusOnHover,$e={organic:typeof Q.organic=="boolean"?Q.organic:ie.organic,organicBlend:xe(t(Q.organicBlend,ie.organicBlend),.05,10),organicGlow:xe(t(Q.organicGlow,ie.organicGlow),0,1),linkThickness:Math.max(0,t(Q.linkThickness,ie.linkThickness)),arrows:typeof Q.arrows=="boolean"?Q.arrows:ie.arrows,textFadeThreshold:t(Q.textFadeThreshold,ie.textFadeThreshold),focusOnHover:ar},qe;try{var Sn=await fetchData;qe=new Map;for(var wn in Sn)qe.set(ae(wn),Sn[wn])}catch(y){return console.error("[Graph] Error loading data:",y),function(){}}var kn={};if(j.showExternalLinks!==!1&&(kn=await s()||{}),K())return function(){};var Te=Rt({data:qe,externalLinks:kn,slug:I,depth:j.depth,showTags:j.showTags,removeTags:j.removeTags||[],nodeSize:Math.max(0,t(Q.nodeSize,ie.nodeSize))}),De=Te.nodes,J=Pt(a,Te,{centreStrength:gn(t(Be.centreForce,Se.centreForce)),chargeStrength:Bt(t(Be.repelForce,Se.repelForce)),linkStrength:gn(t(Be.linkForce,Se.linkForce)),linkDistance:Math.max(0,t(Be.linkDistance,Se.linkDistance))});J.stop();var Bn=getComputedStyle(document.documentElement);function me(y,L){return wt(i(Bn.getPropertyValue(y).trim(),L))}var ir=me("--secondary","#c792ea"),sr=me("--tertiary","#82aaff"),Ke={gray:me("--gray","#6c6c6c"),lightgray:me("--lightgray","#d4d4d4"),dark:me("--dark","#1a1a1a"),light:me("--light","#f5f5f5")},Tn=Bn.getPropertyValue("--bodyFont").trim()||"sans-serif",Ln=lr*15;if(await g(Ln+"px "+Tn),K())return J.stop(),function(){};var re=m.offsetWidth,oe=Math.max(m.offsetHeight,250),Rn=window.devicePixelRatio||1,z=document.createElement("canvas");z.style.display="block",z.style.touchAction="none",m.appendChild(z);var ue=null;try{ue=tr(z,re,oe,Rn)}catch(y){console.error("[Graph] Could not set up WebGL2:",y)}if(!ue)return J.stop(),z.remove(),_(m,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};$e.organic=$e.organic&&ue.organicSupported;var Pn=kt(De.map(function(y){return y.text}),Ln,Tn,Rn,ue.maxTextureSize);ue.setLabelAtlas(Pn.canvas);for(var Ye=[],Je=new Map,Le=0;Le<De.length;Le++){var ee=De[Le],Ze=ee.id===I||ee.external?ir:te.has(ee.id)||ee.tag?sr:Ke.gray,Mn=ee.tag||ee.external,In={sim:ee,shape:ee.external?Kt:qt,fill:Mn?Ke.light:Ze,stroke:Ze,strokeFactor:Mn?.25:0,color:Ze,label:Pn.rects[Le],active:!1};Ye.push(In),Je.set(ee.id,In)}var On=Te.links.map(function(y){var L=Te.linkKeys.has(y.target.id+`\n`+y.source.id);return{source:Je.get(y.source.id),target:Je.get(y.target.id),drawLine:!(L&&y.source.id.localeCompare(y.target.id)<0),active:!1}}),Re=null,Nn=0,Pe=!1,ve=!0,Qe=!0,se=a.zoomIdentity,Me=null,Ie=a.select(z);ue.onRestored=function(){ve=!0};function Oe(y){Re=y,Yt(Ye,On,y),z.style.cursor=y!==null?"pointer":"",ve=!0}function Un(y){y.external?window.open(y.id,"_blank","noopener,noreferrer"):window.location.href=vn(y.id)}function en(y,L){var R=se;return Jt(De,(y-R.x)/R.k,(L-R.y)/R.k,R.k)}function Wn(y){var L=z.getBoundingClientRect();return[y.clientX-L.left,y.clientY-L.top]}function Gn(y){if(!(Pe||y.buttons!==0)){var L=Wn(y),R=en(L[0],L[1]),Y=R?R.id:null;Y!==Re&&Oe(Y)}}function jn(){!Pe&&Re!==null&&Oe(null)}function zn(y){var L=Wn(y),R=en(L[0],L[1]);R&&Un(R)}z.addEventListener("pointermove",Gn),z.addEventListener("pointerleave",jn);function Hn(y){se=y,ve=!0}function Vn(y){Me?Ie.call(Me.transform,y):Hn(y)}function cr(){for(var y=1/0,L=1/0,R=-1/0,Y=-1/0,ce=0;ce<De.length;ce++){var q=De[ce];q.x<y&&(y=q.x),q.x>R&&(R=q.x),q.y<L&&(L=q.y),q.y>Y&&(Y=q.y)}if(!isFinite(y)||!isFinite(L))return a.zoomIdentity.translate(re/2,oe/2);var _e=24,ge=Math.max(re-2*_e,1)/Math.max(R-y,1),tn=Math.max(oe-2*_e,1)/Math.max(Y-L,1),rn=xe(Math.min(ge,tn,1)*ur,e,n);return a.zoomIdentity.translate(re/2-rn*(y+R)/2,oe/2-rn*(L+Y)/2).scale(rn)}function fr(y){var L=cr();if(y){Vn(L);return}var R=se,Y=.15,ce=R.k+(L.k-R.k)*Y,q=(re/2-R.x)/R.k,_e=(oe/2-R.y)/R.k;q+=((re/2-L.x)/L.k-q)*Y,_e+=((oe/2-L.y)/L.k-_e)*Y;var ge=a.zoomIdentity.translate(re/2-ce*q,oe/2-ce*_e).scale(ce),tn=Math.abs(ge.k-R.k)<R.k*1e-4&&Math.abs(ge.x-R.x)<.05&&Math.abs(ge.y-R.y)<.05;tn||Vn(ge)}if(rr){var dr=a.drag().container(z).subject(function(y){return en(y.x,y.y)}).on("start",function(y){y.active||J.alpha(Math.max(J.alpha(),.3)).alphaTarget(.3),y.subject.fx=y.subject.x,y.subject.fy=y.subject.y,Nn=Date.now(),Pe=!0,Qe=!1,Oe(y.subject.id)}).on("drag",function(y){y.subject.fx+=y.dx/se.k,y.subject.fy+=y.dy/se.k}).on("end",function(y){y.active||J.alphaTarget(0),y.subject.fx=null,y.subject.fy=null,Pe=!1,Oe(null),Date.now()-Nn<500&&Un(y.subject)});Ie.call(dr)}else z.addEventListener("click",zn);or&&(Me=a.zoom().extent([[0,0],[re,oe]]).scaleExtent([e,n]).on("zoom",function(y){y.sourceEvent&&(Qe=!1),Hn(y.transform)}),Ie.call(Me));var Xn=An(),nn={nodes:Ye,links:On,hoveredId:null,view:se,options:$e,palette:Ke},$n=!1,qn=!0;function Kn(){$n||(J.alpha()>=J.alphaMin()&&(J.tick(),ve=!0),Qe&&fr(qn),qn=!1,ve&&(ve=!1,nn.hoveredId=Re,nn.view=se,Zt(nn,Xn),ue.render(Xn)),requestAnimationFrame(Kn))}return Kn(),function(){$n=!0,J.stop(),Ie.on(".zoom",null).on(".drag",null),z.removeEventListener("pointermove",Gn),z.removeEventListener("pointerleave",jn),z.removeEventListener("click",zn),ue.destroy()}}var F=[],c=[],d=0;function p(){for(var m=0;m<F.length;m++)F[m]();F=[]}function v(){for(var m=0;m<c.length;m++)c[m]();c=[]}var E=[],S=[],B=null,x=null,N=null;function T(){v();for(var m=0;m<E.length;m++){E[m].classList.remove("active");var w=E[m].closest(".sidebar");w&&(w.style.zIndex="")}}function U(){for(var m=0;m<E.length;m++)if(E[m].classList.contains("active"))return!0;return!1}function G(){v();for(var m=u(),w=0;w<E.length;w++){var M=E[w];M.classList.add("active");var I=M.closest(".sidebar");I&&(I.style.zIndex="1");var te=M.querySelector(".global-graph-container");te&&(function(K){C(K,m,void 0).then(function(j){c.push(j)}).catch(function(j){console.error("[Graph] Global render error:",j)})})(te)}}function H(){U()?T():G()}function ke(){p();var m=++d,w=u();b(w);for(var M=document.querySelectorAll(".graph-container"),I=0;I<M.length;I++)(function(te){C(te,w,m).then(function(K){m===d&&F.push(K)}).catch(function(K){console.error("[Graph] Local render error:",K)})})(M[I])}function he(m){var w=m.detail?m.detail.url:u();if(b(ae(w)),ke(),E=Array.from(document.querySelectorAll(".global-graph-outer")),N)for(var M=0;M<S.length;M++)S[M].removeEventListener("click",N);S=Array.from(document.querySelectorAll(".global-graph-icon")),N=function(){H()};for(var M=0;M<S.length;M++)S[M].addEventListener("click",N);B&&document.removeEventListener("click",B),B=function(I){if(U()){var te=I.target.closest(".global-graph-container"),K=I.target.closest(".global-graph-icon");!te&&!K&&T()}},document.addEventListener("click",B),x&&document.removeEventListener("keydown",x),x=function(I){if(I.key==="Escape"){U()&&T();return}I.key==="g"&&(I.ctrlKey||I.metaKey)&&!I.shiftKey&&(I.preventDefault(),H())},document.addEventListener("keydown",x),U()&&G()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){he({detail:{url:u()}})}):he({detail:{url:u()}}),document.addEventListener("prenav",function(){p(),v()}),document.addEventListener("nav",he),document.addEventListener("render",he);function k(){ke(),U()&&G()}document.addEventListener("themechange",k)}})();\n';

// src/components/scripts/obsidian.ts
var defaultDisplayOptions = {
  arrows: false,
  textFadeThreshold: 0,
  nodeSize: 1,
  linkThickness: 1,
  organic: true,
  organicBlend: 1,
  organicGlow: 0.25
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