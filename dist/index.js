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
var graph_inline_default = 'var cr=Object.hasOwnProperty;var et,B,tt,Jt,tu,Ze,rt,nt,fe,Nu,bu,ot,pe,de,he,Xt,at={},Hu=[],Zt=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,qu=Array.isArray;function J(u,e){for(var t in e)u[t]=e[t];return u}function ve(u){u&&u.parentNode&&u.parentNode.removeChild(u)}function _e(u,e,t,i,l){var o={type:u,props:e,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:l??++tt,__i:-1,__u:0};return l==null&&B.vnode!=null&&B.vnode(o),o}function vu(u){return u.children}function $u(u,e){this.props=u,this.context=e}function pu(u,e){if(e==null)return u.__?pu(u.__,u.__i+1):null;for(var t;e<u.__k.length;e++)if((t=u.__k[e])!=null&&t.__e!=null)return t.__e;return typeof u.type=="function"?pu(u):null}function Yt(u){if(u.__P&&u.__d){var e=u.__v,t=e.__e,i=[],l=[],o=J({},e);o.__v=e.__v+1,B.vnode&&B.vnode(o),st(u.__P,o,e,u.__n,u.__P.namespaceURI,32&e.__u?[t]:null,i,t??pu(e),!!(32&e.__u),l),o.__v=e.__v,o.__.__k[o.__i]=o,er(i,o,l),e.__e=e.__=null,o.__e!=t&&it(o)}}function it(u){if((u=u.__)!=null&&u.__c!=null)return u.__e=u.__c.base=null,u.__k.some(function(e){if(e!=null&&e.__e!=null)return u.__e=u.__c.base=e.__e}),it(u)}function Ye(u){(!u.__d&&(u.__d=!0)&&tu.push(u)&&!Vu.__r++||Ze!=B.debounceRendering)&&((Ze=B.debounceRendering)||rt)(Vu)}function Vu(){try{for(var u,e=1;tu.length;)tu.length>e&&tu.sort(nt),u=tu.shift(),e=tu.length,Yt(u)}finally{tu.length=Vu.__r=0}}function lt(u,e,t,i,l,o,a,D,_,s,d){var k,r,F,x,j,b,m,C=i&&i.__k||Hu,W=e.length;for(_=Qt(t,e,C,_,W),k=0;k<W;k++)(F=t.__k[k])!=null&&(r=F.__i!=-1&&C[F.__i]||at,F.__i=k,b=st(u,F,r,l,o,a,D,_,s,d),x=F.__e,F.ref&&r.ref!=F.ref&&(r.ref&&Ce(r.ref,null,F),d.push(F.ref,F.__c||x,F)),j==null&&x!=null&&(j=x),(m=!!(4&F.__u))||r.__k===F.__k?(_=Dt(F,_,u,m),m&&r.__e&&(r.__e=null)):typeof F.type=="function"&&b!==void 0?_=b:x&&(_=x.nextSibling),F.__u&=-7);return t.__e=j,_}function Qt(u,e,t,i,l){var o,a,D,_,s,d=t.length,k=d,r=0;for(u.__k=new Array(l),o=0;o<l;o++)(a=e[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=u.__k[o]=_e(null,a,null,null,null):qu(a)?a=u.__k[o]=_e(vu,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=u.__k[o]=_e(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):u.__k[o]=a,_=o+r,a.__=u,a.__b=u.__b+1,D=null,(s=a.__i=ur(a,t,_,k))!=-1&&(k--,(D=t[s])&&(D.__u|=2)),D==null||D.__v==null?(s==-1&&(l>d?r--:l<d&&r++),typeof a.type!="function"&&(a.__u|=4)):s!=_&&(s==_-1?r--:s==_+1?r++:(s>_?r--:r++,a.__u|=4))):u.__k[o]=null;if(k)for(o=0;o<d;o++)(D=t[o])!=null&&(2&D.__u)==0&&(D.__e==i&&(i=pu(D)),ft(D,D));return i}function Dt(u,e,t,i){var l,o;if(typeof u.type=="function"){for(l=u.__k,o=0;l&&o<l.length;o++)l[o]&&(l[o].__=u,e=Dt(l[o],e,t,i));return e}u.__e!=e&&(i&&(e&&u.type&&!e.parentNode&&(e=pu(u)),t.insertBefore(u.__e,e||null)),e=u.__e);do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function ur(u,e,t,i){var l,o,a,D=u.key,_=u.type,s=e[t],d=s!=null&&(2&s.__u)==0;if(s===null&&D==null||d&&D==s.key&&_==s.type)return t;if(i>(d?1:0)){for(l=t-1,o=t+1;l>=0||o<e.length;)if((s=e[a=l>=0?l--:o++])!=null&&(2&s.__u)==0&&D==s.key&&_==s.type)return a}return-1}function Qe(u,e,t){e[0]=="-"?u.setProperty(e,t??""):u[e]=t==null?"":typeof t!="number"||Zt.test(e)?t:t+"px"}function zu(u,e,t,i,l){var o,a;u:if(e=="style")if(typeof t=="string")u.style.cssText=t;else{if(typeof i=="string"&&(u.style.cssText=i=""),i)for(e in i)t&&e in t||Qe(u.style,e,"");if(t)for(e in t)i&&t[e]==i[e]||Qe(u.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")o=e!=(e=e.replace(ot,"$1")),a=e.toLowerCase(),e=a in u||e=="onFocusOut"||e=="onFocusIn"?a.slice(2):e.slice(2),u.l||(u.l={}),u.l[e+o]=t,t?i?t[bu]=i[bu]:(t[bu]=pe,u.addEventListener(e,o?he:de,o)):u.removeEventListener(e,o?he:de,o);else{if(l=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in u)try{u[e]=t??"";break u}catch{}typeof t=="function"||(t==null||t===!1&&e[4]!="-"?u.removeAttribute(e):u.setAttribute(e,e=="popover"&&t==1?"":t))}}function ut(u){return function(e){if(this.l){var t=this.l[e.type+u];if(e[Nu]==null)e[Nu]=pe++;else if(e[Nu]<t[bu])return;return t(B.event?B.event(e):e)}}}function st(u,e,t,i,l,o,a,D,_,s){var d,k,r,F,x,j,b,m,C,W,U,O,z,ru,V,nu,I=e.type;if(e.constructor!==void 0)return null;128&t.__u&&(_=!!(32&t.__u),o=[D=e.__e=t.__e]),(d=B.__b)&&d(e);u:if(typeof I=="function"){k=a.length;try{if(C=e.props,W=I.prototype&&I.prototype.render,U=(d=I.contextType)&&i[d.__c],O=d?U?U.props.value:d.__:i,t.__c?m=(r=e.__c=t.__c).__=r.__E:(W?e.__c=r=new I(C,O):(e.__c=r=new $u(C,O),r.constructor=I,r.render=rr),U&&U.sub(r),r.state||(r.state={}),r.__n=i,F=r.__d=!0,r.__h=[],r._sb=[]),W&&r.__s==null&&(r.__s=r.state),W&&I.getDerivedStateFromProps!=null&&(r.__s==r.state&&(r.__s=J({},r.__s)),J(r.__s,I.getDerivedStateFromProps(C,r.__s))),x=r.props,j=r.state,r.__v=e,F)W&&I.getDerivedStateFromProps==null&&r.componentWillMount!=null&&r.componentWillMount(),W&&r.componentDidMount!=null&&r.__h.push(r.componentDidMount);else{if(W&&I.getDerivedStateFromProps==null&&C!==x&&r.componentWillReceiveProps!=null&&r.componentWillReceiveProps(C,O),e.__v==t.__v||!r.__e&&r.shouldComponentUpdate!=null&&r.shouldComponentUpdate(C,r.__s,O)===!1){e.__v!=t.__v&&(r.props=C,r.state=r.__s,r.__d=!1),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(N){N&&(N.__=e)}),Hu.push.apply(r.__h,r._sb),r._sb=[],r.__h.length&&a.push(r);break u}r.componentWillUpdate!=null&&r.componentWillUpdate(C,r.__s,O),W&&r.componentDidUpdate!=null&&r.__h.push(function(){r.componentDidUpdate(x,j,b)})}if(r.context=O,r.props=C,r.__P=u,r.__e=!1,z=B.__r,ru=0,W)r.state=r.__s,r.__d=!1,z&&z(e),d=r.render(r.props,r.state,r.context),Hu.push.apply(r.__h,r._sb),r._sb=[];else do r.__d=!1,z&&z(e),d=r.render(r.props,r.state,r.context),r.state=r.__s;while(r.__d&&++ru<25);r.state=r.__s,r.getChildContext!=null&&(i=J(J({},i),r.getChildContext())),W&&!F&&r.getSnapshotBeforeUpdate!=null&&(b=r.getSnapshotBeforeUpdate(x,j)),V=d!=null&&d.type===vu&&d.key==null?Ft(d.props.children):d,D=lt(u,qu(V)?V:[V],e,t,i,l,o,a,D,_,s),r.base=e.__e,e.__u&=-161,r.__h.length&&a.push(r),m&&(r.__E=r.__=null)}catch(N){if(a.length=k,e.__v=null,_||o!=null){if(N.then){for(e.__u|=_?160:128;D&&D.nodeType==8&&D.nextSibling;)D=D.nextSibling;o!=null&&(o[o.indexOf(D)]=null),e.__e=D}else if(o!=null)for(nu=o.length;nu--;)ve(o[nu])}else e.__e=t.__e;e.__k==null&&(e.__k=t.__k||[]),N.then||ct(e),B.__e(N,e,t)}}else o==null&&e.__v==t.__v?(e.__k=t.__k,e.__e=t.__e):D=e.__e=tr(t.__e,e,t,i,l,o,a,_,s);return(d=B.diffed)&&d(e),128&e.__u?void 0:D}function ct(u){u&&(u.__c&&(u.__c.__e=!0),u.__k&&u.__k.some(ct))}function er(u,e,t){for(var i=0;i<t.length;i++)Ce(t[i],t[++i],t[++i]);B.__c&&B.__c(e,u),u.some(function(l){try{u=l.__h,l.__h=[],u.some(function(o){o.call(l)})}catch(o){B.__e(o,l.__v)}})}function Ft(u){return typeof u!="object"||u==null||u.__b>0?u:qu(u)?u.map(Ft):u.constructor!==void 0?null:J({},u)}function tr(u,e,t,i,l,o,a,D,_){var s,d,k,r,F,x,j,b=t.props||at,m=e.props,C=e.type;if(C=="svg"?l="http://www.w3.org/2000/svg":C=="math"?l="http://www.w3.org/1998/Math/MathML":l||(l="http://www.w3.org/1999/xhtml"),o!=null){for(s=0;s<o.length;s++)if((F=o[s])&&"setAttribute"in F==!!C&&(C?F.localName==C:F.nodeType==3)){u=F,o[s]=null;break}}if(u==null){if(C==null)return document.createTextNode(m);u=document.createElementNS(l,C,m.is&&m),D&&(B.__m&&B.__m(e,o),D=!1),o=null}if(C==null)b===m||D&&u.data==m||(u.data=m);else{if(o=C=="textarea"&&m.defaultValue!=null?null:o&&et.call(u.childNodes),!D&&o!=null)for(b={},s=0;s<u.attributes.length;s++)b[(F=u.attributes[s]).name]=F.value;for(s in b)F=b[s],s=="dangerouslySetInnerHTML"?k=F:s=="children"||s in m||s=="value"&&"defaultValue"in m||s=="checked"&&"defaultChecked"in m||zu(u,s,null,F,l);for(s in m)F=m[s],s=="children"?r=F:s=="dangerouslySetInnerHTML"?d=F:s=="value"?x=F:s=="checked"?j=F:D&&typeof F!="function"||b[s]===F||zu(u,s,F,b[s],l);if(d)D||k&&(d.__html==k.__html||d.__html==u.innerHTML)||(u.innerHTML=d.__html),e.__k=[];else if(k&&(u.innerHTML=""),lt(e.type=="template"?u.content:u,qu(r)?r:[r],e,t,i,C=="foreignObject"?"http://www.w3.org/1999/xhtml":l,o,a,o?o[0]:t.__k&&pu(t,0),D,_),o!=null)for(s=o.length;s--;)ve(o[s]);D&&C!="textarea"||(s="value",C=="progress"&&x==null?u.removeAttribute("value"):x!=null&&(x!==u[s]||C=="progress"&&!x||C=="option"&&x!=b[s])&&zu(u,s,x,b[s],l),s="checked",j!=null&&j!=u[s]&&zu(u,s,j,b[s],l))}return u}function Ce(u,e,t){try{if(typeof u=="function"){var i=typeof u.__u=="function";i&&u.__u(),i&&e==null||(u.__u=u(e))}else u.current=e}catch(l){B.__e(l,t)}}function ft(u,e,t){var i,l;if(B.unmount&&B.unmount(u),(i=u.ref)&&(i.current&&i.current!=u.__e||Ce(i,null,e)),(i=u.__c)!=null){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(o){B.__e(o,e)}i.base=i.__P=i.__n=null}if(i=u.__k)for(l=0;l<i.length;l++)i[l]&&ft(i[l],e,t||typeof u.type!="function");t||ve(u.__e),u.__c=u.__=u.__e=void 0}function rr(u,e,t){return this.constructor(u,t)}et=Hu.slice,B={__e:function(u,e,t,i){for(var l,o,a;e=e.__;)if((l=e.__c)&&!l.__)try{if((o=l.constructor)&&o.getDerivedStateFromError!=null&&(l.setState(o.getDerivedStateFromError(u)),a=l.__d),l.componentDidCatch!=null&&(l.componentDidCatch(u,i||{}),a=l.__d),a)return l.__E=l}catch(D){u=D}throw u}},tt=0,Jt=function(u){return u!=null&&u.constructor===void 0},$u.prototype.setState=function(u,e){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=J({},this.state),typeof u=="function"&&(u=u(J({},t),this.props)),u&&J(t,u),u!=null&&this.__v&&(e&&this._sb.push(e),Ye(this))},$u.prototype.forceUpdate=function(u){this.__v&&(this.__e=!0,u&&this.__h.push(u),Ye(this))},$u.prototype.render=vu,tu=[],rt=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,nt=function(u,e){return u.__v.__b-e.__v.__b},Vu.__r=0,fe=Math.random().toString(8),Nu="__d"+fe,bu="__a"+fe,ot=/(PointerCapture)$|Capture$/i,pe=0,de=ut(!1),he=ut(!0),Xt=0;function cu(u){let e=ir(ar(u,"index"),!0);return e.length===0?"/":e}function _t(){let u=decodeURI(window.location.pathname);return u.endsWith("/")&&(u=u.slice(0,-1)),u.startsWith("/")&&(u=u.slice(1)),u}function Ee(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Ae(u,e){let t=e??Ee(),i=u.startsWith("/")?u:"/"+u;return t+i}function or(u,e){return u===e||u.endsWith("/"+e)}function ar(u,e){return or(u,e)&&(u=u.slice(0,-e.length)),u}function ir(u,e){return u.startsWith("/")&&(u=u.substring(1)),!e&&u.endsWith("/")&&(u=u.slice(0,-1)),u}function dt(u){for(;u.firstChild;)u.removeChild(u.firstChild)}var ku={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1},wu={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250};function Ku(u,e,t){return Math.min(t,Math.max(e,u))}function ge(u){return(Math.pow(.01,1-Ku(u,0,1))-.01)/(1-.01)}function ht(u){return-Math.max(1,Math.pow(Math.max(0,u),3))}function pt(u,e){return e*Math.max(8,Math.min(3*Math.sqrt(u+1),30))}function Ju(u){return Math.sqrt(1/u)}function vt(u,e){return Ku(Math.log2(u)+1-e,0,1)}(function(){var u=.0078125,e=8;function t(a,D){return typeof a=="number"&&isFinite(a)?a:D}function i(){var a=_t(),D=Ee();return D&&a.startsWith(D.replace(/^\\//,""))&&(a=a.slice(D.replace(/^\\//,"").length),a.startsWith("/")&&(a=a.slice(1))),a}function l(a){var D=document.querySelector(\'script[src="\'+a+\'"]\');return D?Promise.resolve():new Promise(function(_,s){var d=document.createElement("script");d.src=a,d.crossOrigin="anonymous",d.onload=_,d.onerror=s,document.head.appendChild(d)})}Promise.all([l("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"),l("https://cdn.jsdelivr.net/npm/pixi.js@8/dist/pixi.js")]).then(function(){o()}).catch(function(a){console.error("[Graph] Failed to load libraries:",a);for(var D=document.querySelectorAll(".graph-container"),_=0;_<D.length;_++)D[_].textContent="Graph could not load. Check your network connection.",D[_].style.display="flex",D[_].style.alignItems="center",D[_].style.justifyContent="center",D[_].style.color="var(--gray)",D[_].style.fontSize="0.9rem"});function o(){var a=window.d3,D=window.PIXI;if(!a||!D){console.error("[Graph] Libraries not loaded");return}var _="graph-visited",s=null;function d(){return s||(s=fetch(Ae("static/graphExternalLinks.json")).then(function(h){return h.ok?h.json():{}}).catch(function(h){return console.warn("[Graph] Could not load external links:",h),{}})),s}function k(){return new Set(JSON.parse(localStorage.getItem(_)||"[]"))}function r(h){var S=k();S.add(h),localStorage.setItem(_,JSON.stringify(Array.from(S)))}function F(h,S){if(!h)return S;var g=document.createElement("div");g.style.color=h,g.style.position="absolute",g.style.visibility="hidden",document.body.appendChild(g);var y=getComputedStyle(g).color;return g.remove(),y||S}async function x(h,S,g){var y=cu(S);y===""&&(y="index");var X=k();if(dt(h),g!==void 0&&g!==m)return console.log("[Graph] Stale render, skipping"),function(){};var T=JSON.parse(h.dataset.cfg||"{}"),q=T.display||{},Tu=T.forces||{},Et=T.drag,At=T.zoom,Be=T.depth,gt=t(T.scale,1),mt=t(T.fontSize,.6),yt=T.removeTags||[],Bt=T.showTags,xt=T.showExternalLinks!==!1,bt=T.focusOnHover,kt=typeof q.arrows=="boolean"?q.arrows:ku.arrows,wt=t(q.textFadeThreshold,ku.textFadeThreshold),St=Math.max(0,t(q.nodeSize,ku.nodeSize)),xe=Math.max(0,t(q.linkThickness,ku.linkThickness)),be=ge(t(Tu.centreForce,wu.centreForce)),Tt=ht(t(Tu.repelForce,wu.repelForce)),Mt=ge(t(Tu.linkForce,wu.linkForce)),Lt=Math.max(0,t(Tu.linkDistance,wu.linkDistance)),Fu;try{var ke=await fetchData;Fu=new Map;for(var we in ke)Fu.set(cu(we),ke[we])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var Xu={};if(xt&&(Xu=await d()||{}),g!==void 0&&g!==m)return function(){};var Z=h.offsetWidth,Y=Math.max(h.offsetHeight,250),$=[],Zu=new Set,Mu=[],Yu=new Set(Fu.keys());function Qu(n,c){var f=n+`\n`+c;n===c||Zu.has(f)||(Zu.add(f),$.push({source:n,target:c}))}Fu.forEach(function(n,c){for(var f=n.links||[],p=0;p<f.length;p++){var E=cu(f[p]);Yu.has(E)&&Qu(c,E)}if(Bt)for(var v=n.tags||[],p=0;p<v.length;p++){var L=v[p];if(yt.indexOf(L)===-1){var w=cu("tags/"+L);Mu.indexOf(w)===-1&&Mu.push(w),Qu(c,w)}}});var Cu=new Map;for(var Se in Xu){var Te=cu(Se);if(Yu.has(Te))for(var Me=Xu[Se]||[],A=0;A<Me.length;A++){var ou=Me[A];!ou||typeof ou.url!="string"||(Cu.has(ou.url)||Cu.set(ou.url,ou.text||ou.url),Qu(Te,ou.url))}}for(var Eu=new Map,A=0;A<$.length;A++)Eu.set($[A].source,(Eu.get($[A].source)||0)+1),Eu.set($[A].target,(Eu.get($[A].target)||0)+1);var au=new Set;if(Be>=0)for(var Lu=[y],Pu=new Set([y]),Le=0;Le<=Be&&Lu.length>0;Le++){for(var ue=[],ee=0;ee<Lu.length;ee++){var te=Lu[ee];au.add(te);for(var re=0;re<$.length;re++){var M=$[re];M.source===te&&!Pu.has(M.target)&&(Pu.add(M.target),ue.push(M.target)),M.target===te&&!Pu.has(M.source)&&(Pu.add(M.source),ue.push(M.source))}}Lu=ue}else{Yu.forEach(function(n){au.add(n)});for(var A=0;A<Mu.length;A++)au.add(Mu[A]);Cu.forEach(function(n,c){au.add(c)})}var Q=[],ne=new Map;au.forEach(function(n){var c=Cu.has(n),f=!c&&n.startsWith("tags/"),p=c?Cu.get(n):f?"#"+n.substring(5):Fu.get(n)?.title||n,E=f||c?[]:Fu.get(n)?.tags||[],v={id:n,text:p,tags:E,external:c,radius:pt(Eu.get(n)||0,St)};Q.push(v),ne.set(n,v)});for(var ju=[],A=0;A<$.length;A++){var M=$[A];if(au.has(M.source)&&au.has(M.target)){var Pe=ne.get(M.source),je=ne.get(M.target);Pe&&je&&ju.push({source:Pe,target:je})}}var iu=getComputedStyle(document.documentElement),We=F(iu.getPropertyValue("--secondary").trim(),"#c792ea"),Ie=F(iu.getPropertyValue("--tertiary").trim(),"#82aaff"),oe=F(iu.getPropertyValue("--gray").trim(),"#6c6c6c"),Pt=F(iu.getPropertyValue("--lightgray").trim(),"#d4d4d4"),jt=F(iu.getPropertyValue("--dark").trim(),"#1a1a1a"),Ue=F(iu.getPropertyValue("--light").trim(),"#f5f5f5"),Wt=iu.getPropertyValue("--bodyFont").trim()||"inherit",fu=new D.Application;await fu.init({width:Z,height:Y,antialias:!0,backgroundAlpha:0,resolution:window.devicePixelRatio||1,autoDensity:!0,eventMode:"static"}),h.appendChild(fu.canvas);var lu=new D.Container;fu.stage.addChild(lu);var ae=a.forceLink(ju).distance(Lt),It=ae.strength();ae.strength(function(n,c,f){return Mt*It(n,c,f)});var Au=a.forceSimulation(Q).force("charge",a.forceManyBody().strength(Tt).distanceMin(30)).force("x",a.forceX(0).strength(be)).force("y",a.forceY(0).strength(be)).force("link",ae).force("collide",a.forceCollide(function(n){return Math.max(60,n.radius)}).strength(.5)),gu=new D.Graphics,mu=new D.Graphics,Oe=new D.Container,ie=new D.Container;gu.eventMode="none",mu.eventMode="none",ie.eventMode="none",lu.addChild(gu),lu.addChild(mu),lu.addChild(Oe),lu.addChild(ie);var uu=[],_u=[],Wu=null,Re=0,Iu=!1,yu=!0,le=!0,K=a.zoomIdentity,Uu=null,De=a.select(fu.canvas);function Ut(n){var c=n.id===y;return c||n.external?We:X.has(n.id)||n.id.startsWith("tags/")?Ie:oe}function Ou(n){Wu=n,yu=!0;for(var c=new Set,f=0;f<_u.length;f++){var p=_u[f].simulationData,E=n!==null&&(p.source.id===n||p.target.id===n);_u[f].active=E,E&&(c.add(p.source.id),c.add(p.target.id))}n!==null&&c.add(n);for(var f=0;f<uu.length;f++)uu[f].active=c.has(uu[f].simulationData.id)}function Ge(n){n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Ae(n.id)}for(var A=0;A<Q.length;A++){var G=Q[A],ze=!G.external&&G.id.startsWith("tags/"),Ne=Ut(G),Bu=new D.Text({text:G.text,style:{fontSize:mt*15,fill:jt,fontFamily:Wt},resolution:window.devicePixelRatio*4});Bu.anchor.set(.5,0),Bu.alpha=0,Bu.visible=!1,ie.addChild(Bu);var R=new D.Graphics;if(G.external){var xu=G.radius;R.poly([0,-xu,xu,0,0,xu,-xu,0]),R.fill({color:Ue}),R.stroke({width:xu/4,color:Ne})}else R.circle(0,0,G.radius),R.fill({color:ze?Ue:Ne}),ze&&R.stroke({width:G.radius/4,color:Ie});R.eventMode="static",R.cursor="pointer",R.label=G.id,(function(c,f){f.on("pointerover",function(){Iu||Ou(c.id)}),f.on("pointerleave",function(){Iu||Ou(null)})})(G,R),Oe.addChild(R),uu.push({simulationData:G,gfx:R,label:Bu,active:!1})}for(var A=0;A<ju.length;A++){var M=ju[A],Ot=Zu.has(M.target.id+`\n`+M.source.id);_u.push({simulationData:M,drawLine:!(Ot&&M.source.id.localeCompare(M.target.id)<0),active:!1})}function $e(n){K=n,lu.scale.set(n.k,n.k),lu.position.set(n.x,n.y),yu=!0}function He(n){Uu?De.call(Uu.transform,n):$e(n)}function Rt(){for(var n=1/0,c=1/0,f=-1/0,p=-1/0,E=0;E<Q.length;E++){var v=Q[E];v.x<n&&(n=v.x),v.x>f&&(f=v.x),v.y<c&&(c=v.y),v.y>p&&(p=v.y)}if(!isFinite(n)||!isFinite(c))return a.zoomIdentity.translate(Z/2,Y/2);var L=24,w=Math.max(Z-2*L,1)/Math.max(f-n,1),P=Math.max(Y-2*L,1)/Math.max(p-c,1),H=Ku(Math.min(w,P,1)*gt,u,e);return a.zoomIdentity.translate(Z/2-H*(n+f)/2,Y/2-H*(c+p)/2).scale(H)}function Gt(n){var c=Rt();if(n){He(c);return}var f=K,p=.15,E=f.k+(c.k-f.k)*p,v=(Z/2-f.x)/f.k,L=(Y/2-f.y)/f.k;v+=((Z/2-c.x)/c.k-v)*p,L+=((Y/2-c.y)/c.k-L)*p;var w=a.zoomIdentity.translate(Z/2-E*v,Y/2-E*L).scale(E),P=Math.abs(w.k-f.k)<f.k*1e-4&&Math.abs(w.x-f.x)<.05&&Math.abs(w.y-f.y)<.05;P||He(w)}if(Et){var zt=function(n){for(var c=K.k,f=(n.x-K.x)/c,p=(n.y-K.y)/c,E=Ju(c),v=null,L=1/0,w=0;w<Q.length;w++){var P=Q[w],H=f-P.x,Du=p-P.y,eu=Math.sqrt(H*H+Du*Du);eu<P.radius*E+4/c&&eu<L&&(v=P,L=eu)}return v},Nt=function(n){n.active||Au.alpha(Math.max(Au.alpha(),.3)).alphaTarget(.3).restart(),n.subject.fx=n.subject.x,n.subject.fy=n.subject.y,Re=Date.now(),Iu=!0,le=!1,Ou(n.subject.id)},$t=function(n){n.subject.fx+=n.dx/K.k,n.subject.fy+=n.dy/K.k},Ht=function(n){n.active||Au.alphaTarget(0),n.subject.fx=null,n.subject.fy=null,Iu=!1,Ou(null),Date.now()-Re<500&&Ge(n.subject)},Vt=a.drag().container(fu.canvas).subject(zt).on("start",Nt).on("drag",$t).on("end",Ht);De.call(Vt)}else for(var A=0;A<uu.length;A++)(function(c){c.gfx.on("click",function(){Ge(c.simulationData)})})(uu[A]);At&&(Uu=a.zoom().extent([[0,0],[Z,Y]]).scaleExtent([u,e]).on("zoom",function(n){n.sourceEvent&&(le=!1),$e(n.transform)}),De.call(Uu));function qt(n){for(var c=Ju(n),f=vt(n,wt),p=0;p<uu.length;p++){var E=uu[p],v=E.simulationData,L=v.id===Wu,w=Wu!==null&&bt&&!E.active?.2:1;E.gfx.position.set(v.x,v.y),E.gfx.scale.set(c),E.gfx.alpha=w;var P=E.label;P.alpha=L?1:f*w,P.visible=P.alpha>.001,P.visible&&(P.scale.set(L?Math.max(c,1/n):c),P.position.set(v.x,v.y+(v.radius+5)*c))}}function Kt(n){var c=Ju(n),f=Wu!==null,p=xe/n,E=2*Math.sqrt(xe)/n;gu.clear(),mu.clear();for(var v=0;v<2;v++){for(var L=v===1,w=!1,P=!1,H=0;H<_u.length;H++){var Du=_u[H];if(Du.active===L){var eu=Du.simulationData.source,su=Du.simulationData.target;if(Du.drawLine&&(gu.moveTo(eu.x,eu.y).lineTo(su.x,su.y),w=!0),!!kt){var se=su.x-eu.x,ce=su.y-eu.y,Fe=Math.sqrt(se*se+ce*ce);if(Fe>p){var du=se/Fe,hu=ce/Fe,Je=su.radius*c+1/n,Ru=su.x-du*Je,Gu=su.y-hu*Je;mu.moveTo(Ru,Gu).lineTo(Ru+E*(-4*du+2*hu),Gu+E*(-4*hu-2*du)).lineTo(Ru-E*3*du,Gu-E*3*hu).lineTo(Ru+E*(-4*du-2*hu),Gu+E*(-4*hu+2*du)).closePath(),P=!0}}}}var Xe=f&&!L?.2:1;w&&gu.stroke({width:p,color:L?oe:Pt,alpha:Xe}),P&&mu.fill({color:oe,alpha:Xe})}}var Ve=!1,qe=!0;function Ke(){Ve||(le&&Gt(qe),qe=!1,yu&&(yu=!1,qt(K.k),Kt(K.k)),requestAnimationFrame(Ke))}return Au.on("tick",function(){yu=!0}),Ke(),function(){Ve=!0,Au.stop();try{fu.destroy(!0)}catch{}}}var j=[],b=[],m=0;function C(){for(var h=0;h<j.length;h++)j[h]();j=[]}function W(){for(var h=0;h<b.length;h++)b[h]();b=[]}var U=[],O=[],z=null,ru=null,V=null;function nu(){W();for(var h=0;h<U.length;h++){U[h].classList.remove("active");var S=U[h].closest(".sidebar");S&&(S.style.zIndex="")}}function I(){for(var h=0;h<U.length;h++)if(U[h].classList.contains("active"))return!0;return!1}function N(){W();for(var h=i(),S=0;S<U.length;S++){var g=U[S];g.classList.add("active");var y=g.closest(".sidebar");y&&(y.style.zIndex="1");var X=g.querySelector(".global-graph-container");X&&(function(T){x(T,h,void 0).then(function(q){b.push(q)}).catch(function(q){console.error("[Graph] Global render error:",q)})})(X)}}function me(){I()?nu():N()}function ye(){C();var h=++m,S=i();r(S);for(var g=document.querySelectorAll(".graph-container"),y=0;y<g.length;y++)(function(X){x(X,S,h).then(function(T){h===m&&j.push(T)}).catch(function(T){console.error("[Graph] Local render error:",T)})})(g[y])}function Su(h){var S=h.detail?h.detail.url:i();if(r(cu(S)),ye(),U=Array.from(document.querySelectorAll(".global-graph-outer")),V)for(var g=0;g<O.length;g++)O[g].removeEventListener("click",V);O=Array.from(document.querySelectorAll(".global-graph-icon")),V=function(){me()};for(var g=0;g<O.length;g++)O[g].addEventListener("click",V);z&&document.removeEventListener("click",z),z=function(y){if(I()){var X=y.target.closest(".global-graph-container"),T=y.target.closest(".global-graph-icon");!X&&!T&&nu()}},document.addEventListener("click",z),ru&&document.removeEventListener("keydown",ru),ru=function(y){if(y.key==="Escape"){I()&&nu();return}y.key==="g"&&(y.ctrlKey||y.metaKey)&&!y.shiftKey&&(y.preventDefault(),me())},document.addEventListener("keydown",ru),I()&&N()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){Su({detail:{url:i()}})}):Su({detail:{url:i()}}),document.addEventListener("prenav",function(){C(),W()}),document.addEventListener("nav",Su),document.addEventListener("render",Su);function Ct(){ye(),I()&&N()}document.addEventListener("themechange",Ct)}})();\n';

// src/components/scripts/obsidian.ts
var defaultDisplayOptions = {
  arrows: false,
  textFadeThreshold: 0,
  nodeSize: 1,
  linkThickness: 1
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
  const index = {};
  for (const [tree, file] of content) {
    const data = file.data ?? {};
    if (data.unlisted === true || !data.slug) continue;
    const links = collectExternalLinks(tree);
    if (links.length > 0) {
      index[data.slug] = links;
    }
  }
  return index;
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