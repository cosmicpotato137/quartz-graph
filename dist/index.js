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
var graph_default = ".graph > h3 {\n  font-size: 1rem;\n  margin: 0;\n}\n.graph > .graph-outer {\n  border-radius: 5px;\n  border: 1px solid var(--lightgray);\n  box-sizing: border-box;\n  height: 250px;\n  margin: 0.5em 0;\n  position: relative;\n  overflow: hidden;\n}\n.graph > .graph-outer > .global-graph-icon {\n  cursor: pointer;\n  background: none;\n  border: none;\n  color: var(--dark);\n  opacity: 0.5;\n  width: 24px;\n  height: 24px;\n  position: absolute;\n  padding: 0.2rem;\n  margin: 0.3rem;\n  top: 0;\n  right: 0;\n  border-radius: 4px;\n  background-color: transparent;\n  transition: background-color 0.5s ease;\n}\n.graph > .graph-outer > .global-graph-icon:hover {\n  background-color: var(--lightgray);\n}\n.graph > .global-graph-outer {\n  position: fixed;\n  z-index: 9999;\n  left: 0;\n  top: 0;\n  width: 100vw;\n  height: 100%;\n  backdrop-filter: blur(4px);\n  display: none;\n  overflow: hidden;\n}\n.graph > .global-graph-outer.active {\n  display: inline-block;\n}\n.graph > .global-graph-outer > .global-graph-container {\n  border: 1px solid var(--lightgray);\n  background-color: var(--light);\n  border-radius: 5px;\n  box-sizing: border-box;\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  width: min(80vw, 80vh);\n  height: min(80vw, 80vh);\n}\n@media all and (max-width: 800px) {\n  .graph > .global-graph-outer > .global-graph-container {\n    width: min(90vw, 80vh);\n    height: min(90vw, 80vh);\n  }\n}\n\n.graph-container {\n  width: 100%;\n  height: 100%;\n}";

// src/components/scripts/graph.inline.ts
var graph_inline_default = 'var zr=Object.defineProperty;var Xr=(e,n,t)=>n in e?zr(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var We=(e,n,t)=>Xr(e,typeof n!="symbol"?n+"":n,t);var yt,U,Et,Vr,ge,vt,xt,bt,_n,Qe,Ge,Ct,xn,yn,En,Yr,At={},nn=[],$r=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,rn=Array.isArray;function de(e,n){for(var t in n)e[t]=n[t];return e}function bn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Fn(e,n,t,u,o){var a={type:e,props:n,key:t,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++Et,__i:-1,__u:0};return o==null&&U.vnode!=null&&U.vnode(a),a}function Te(e){return e.children}function en(e,n){this.props=e,this.context=n}function Re(e,n){if(n==null)return e.__?Re(e.__,e.__i+1):null;for(var t;n<e.__k.length;n++)if((t=e.__k[n])!=null&&t.__e!=null)return t.__e;return typeof e.type=="function"?Re(e):null}function qr(e){if(e.__P&&e.__d){var n=e.__v,t=n.__e,u=[],o=[],a=de({},n);a.__v=n.__v+1,U.vnode&&U.vnode(a),Bt(e.__P,a,n,e.__n,e.__P.namespaceURI,32&n.__u?[t]:null,u,t??Re(n),!!(32&n.__u),o),a.__v=n.__v,a.__.__k[a.__i]=a,Zr(u,a,o),n.__e=n.__=null,a.__e!=t&&St(a)}}function St(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(n){if(n!=null&&n.__e!=null)return e.__e=e.__c.base=n.__e}),St(e)}function gt(e){(!e.__d&&(e.__d=!0)&&ge.push(e)&&!tn.__r++||vt!=U.debounceRendering)&&((vt=U.debounceRendering)||xt)(tn)}function tn(){try{for(var e,n=1;ge.length;)ge.length>n&&ge.sort(bt),e=ge.shift(),n=ge.length,qr(e)}finally{ge.length=tn.__r=0}}function wt(e,n,t,u,o,a,i,r,p,f,d){var s,l,D,_,F,C,c,h=u&&u.__k||nn,y=n.length;for(p=Kr(t,n,h,p,y),s=0;s<y;s++)(D=t.__k[s])!=null&&(l=D.__i!=-1&&h[D.__i]||At,D.__i=s,C=Bt(e,D,l,o,a,i,r,p,f,d),_=D.__e,D.ref&&l.ref!=D.ref&&(l.ref&&Cn(l.ref,null,D),d.push(D.ref,D.__c||_,D)),F==null&&_!=null&&(F=_),(c=!!(4&D.__u))||l.__k===D.__k?(p=kt(D,p,e,c),c&&l.__e&&(l.__e=null)):typeof D.type=="function"&&C!==void 0?p=C:_&&(p=_.nextSibling),D.__u&=-7);return t.__e=F,p}function Kr(e,n,t,u,o){var a,i,r,p,f,d=t.length,s=d,l=0;for(e.__k=new Array(o),a=0;a<o;a++)(i=n[a])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[a]=Fn(null,i,null,null,null):rn(i)?i=e.__k[a]=Fn(Te,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[a]=Fn(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[a]=i,p=a+l,i.__=e,i.__b=e.__b+1,r=null,(f=i.__i=Jr(i,t,p,s))!=-1&&(s--,(r=t[f])&&(r.__u|=2)),r==null||r.__v==null?(f==-1&&(o>d?l--:o<d&&l++),typeof i.type!="function"&&(i.__u|=4)):f!=p&&(f==p-1?l--:f==p+1?l++:(f>p?l--:l++,i.__u|=4))):e.__k[a]=null;if(s)for(a=0;a<d;a++)(r=t[a])!=null&&(2&r.__u)==0&&(r.__e==u&&(u=Re(r)),Tt(r,r));return u}function kt(e,n,t,u){var o,a;if(typeof e.type=="function"){for(o=e.__k,a=0;o&&a<o.length;a++)o[a]&&(o[a].__=e,n=kt(o[a],n,t,u));return n}e.__e!=n&&(u&&(n&&e.type&&!n.parentNode&&(n=Re(e)),t.insertBefore(e.__e,n||null)),n=e.__e);do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function Jr(e,n,t,u){var o,a,i,r=e.key,p=e.type,f=n[t],d=f!=null&&(2&f.__u)==0;if(f===null&&r==null||d&&r==f.key&&p==f.type)return t;if(u>(d?1:0)){for(o=t-1,a=t+1;o>=0||a<n.length;)if((f=n[i=o>=0?o--:a++])!=null&&(2&f.__u)==0&&r==f.key&&p==f.type)return i}return-1}function _t(e,n,t){n[0]=="-"?e.setProperty(n,t??""):e[n]=t==null?"":typeof t!="number"||$r.test(n)?t:t+"px"}function Ze(e,n,t,u,o){var a,i;e:if(n=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(n in u)t&&n in t||_t(e.style,n,"");if(t)for(n in t)u&&t[n]==u[n]||_t(e.style,n,t[n])}else if(n[0]=="o"&&n[1]=="n")a=n!=(n=n.replace(Ct,"$1")),i=n.toLowerCase(),n=i in e||n=="onFocusOut"||n=="onFocusIn"?i.slice(2):n.slice(2),e.l||(e.l={}),e.l[n+a]=t,t?u?t[Ge]=u[Ge]:(t[Ge]=xn,e.addEventListener(n,a?En:yn,a)):e.removeEventListener(n,a?En:yn,a);else{if(o=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in e)try{e[n]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&n[4]!="-"?e.removeAttribute(n):e.setAttribute(n,n=="popover"&&t==1?"":t))}}function Ft(e){return function(n){if(this.l){var t=this.l[n.type+e];if(n[Qe]==null)n[Qe]=xn++;else if(n[Qe]<t[Ge])return;return t(U.event?U.event(n):n)}}}function Bt(e,n,t,u,o,a,i,r,p,f){var d,s,l,D,_,F,C,c,h,y,A,E,k,T,x,M,L=n.type;if(n.constructor!==void 0)return null;128&t.__u&&(p=!!(32&t.__u),a=[r=n.__e=t.__e]),(d=U.__b)&&d(n);e:if(typeof L=="function"){s=i.length;try{if(h=n.props,y=L.prototype&&L.prototype.render,A=(d=L.contextType)&&u[d.__c],E=d?A?A.props.value:d.__:u,t.__c?c=(l=n.__c=t.__c).__=l.__E:(y?n.__c=l=new L(h,E):(n.__c=l=new en(h,E),l.constructor=L,l.render=eo),A&&A.sub(l),l.state||(l.state={}),l.__n=u,D=l.__d=!0,l.__h=[],l._sb=[]),y&&l.__s==null&&(l.__s=l.state),y&&L.getDerivedStateFromProps!=null&&(l.__s==l.state&&(l.__s=de({},l.__s)),de(l.__s,L.getDerivedStateFromProps(h,l.__s))),_=l.props,F=l.state,l.__v=n,D)y&&L.getDerivedStateFromProps==null&&l.componentWillMount!=null&&l.componentWillMount(),y&&l.componentDidMount!=null&&l.__h.push(l.componentDidMount);else{if(y&&L.getDerivedStateFromProps==null&&h!==_&&l.componentWillReceiveProps!=null&&l.componentWillReceiveProps(h,E),n.__v==t.__v||!l.__e&&l.shouldComponentUpdate!=null&&l.shouldComponentUpdate(h,l.__s,E)===!1){n.__v!=t.__v&&(l.props=h,l.state=l.__s,l.__d=!1),n.__e=t.__e,n.__k=t.__k,n.__k.some(function(X){X&&(X.__=n)}),nn.push.apply(l.__h,l._sb),l._sb=[],l.__h.length&&i.push(l);break e}l.componentWillUpdate!=null&&l.componentWillUpdate(h,l.__s,E),y&&l.componentDidUpdate!=null&&l.__h.push(function(){l.componentDidUpdate(_,F,C)})}if(l.context=E,l.props=h,l.__P=e,l.__e=!1,k=U.__r,T=0,y)l.state=l.__s,l.__d=!1,k&&k(n),d=l.render(l.props,l.state,l.context),nn.push.apply(l.__h,l._sb),l._sb=[];else do l.__d=!1,k&&k(n),d=l.render(l.props,l.state,l.context),l.state=l.__s;while(l.__d&&++T<25);l.state=l.__s,l.getChildContext!=null&&(u=de(de({},u),l.getChildContext())),y&&!D&&l.getSnapshotBeforeUpdate!=null&&(C=l.getSnapshotBeforeUpdate(_,F)),x=d!=null&&d.type===Te&&d.key==null?Rt(d.props.children):d,r=wt(e,rn(x)?x:[x],n,t,u,o,a,i,r,p,f),l.base=n.__e,n.__u&=-161,l.__h.length&&i.push(l),c&&(l.__E=l.__=null)}catch(X){if(i.length=s,n.__v=null,p||a!=null){if(X.then){for(n.__u|=p?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;a!=null&&(a[a.indexOf(r)]=null),n.__e=r}else if(a!=null)for(M=a.length;M--;)bn(a[M])}else n.__e=t.__e;n.__k==null&&(n.__k=t.__k||[]),X.then||Lt(n),U.__e(X,n,t)}}else a==null&&n.__v==t.__v?(n.__k=t.__k,n.__e=t.__e):r=n.__e=Qr(t.__e,n,t,u,o,a,i,p,f);return(d=U.diffed)&&d(n),128&n.__u?void 0:r}function Lt(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Lt))}function Zr(e,n,t){for(var u=0;u<t.length;u++)Cn(t[u],t[++u],t[++u]);U.__c&&U.__c(n,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){U.__e(a,o.__v)}})}function Rt(e){return typeof e!="object"||e==null||e.__b>0?e:rn(e)?e.map(Rt):e.constructor!==void 0?null:de({},e)}function Qr(e,n,t,u,o,a,i,r,p){var f,d,s,l,D,_,F,C=t.props||At,c=n.props,h=n.type;if(h=="svg"?o="http://www.w3.org/2000/svg":h=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a!=null){for(f=0;f<a.length;f++)if((D=a[f])&&"setAttribute"in D==!!h&&(h?D.localName==h:D.nodeType==3)){e=D,a[f]=null;break}}if(e==null){if(h==null)return document.createTextNode(c);e=document.createElementNS(o,h,c.is&&c),r&&(U.__m&&U.__m(n,a),r=!1),a=null}if(h==null)C===c||r&&e.data==c||(e.data=c);else{if(a=h=="textarea"&&c.defaultValue!=null?null:a&&yt.call(e.childNodes),!r&&a!=null)for(C={},f=0;f<e.attributes.length;f++)C[(D=e.attributes[f]).name]=D.value;for(f in C)D=C[f],f=="dangerouslySetInnerHTML"?s=D:f=="children"||f in c||f=="value"&&"defaultValue"in c||f=="checked"&&"defaultChecked"in c||Ze(e,f,null,D,o);for(f in c)D=c[f],f=="children"?l=D:f=="dangerouslySetInnerHTML"?d=D:f=="value"?_=D:f=="checked"?F=D:r&&typeof D!="function"||C[f]===D||Ze(e,f,D,C[f],o);if(d)r||s&&(d.__html==s.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),n.__k=[];else if(s&&(e.innerHTML=""),wt(n.type=="template"?e.content:e,rn(l)?l:[l],n,t,u,h=="foreignObject"?"http://www.w3.org/1999/xhtml":o,a,i,a?a[0]:t.__k&&Re(t,0),r,p),a!=null)for(f=a.length;f--;)bn(a[f]);r&&h!="textarea"||(f="value",h=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[f]||h=="progress"&&!_||h=="option"&&_!=C[f])&&Ze(e,f,_,C[f],o),f="checked",F!=null&&F!=e[f]&&Ze(e,f,F,C[f],o))}return e}function Cn(e,n,t){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&n==null||(e.__u=e(n))}else e.current=n}catch(o){U.__e(o,t)}}function Tt(e,n,t){var u,o;if(U.unmount&&U.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||Cn(u,null,n)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(a){U.__e(a,n)}u.base=u.__P=u.__n=null}if(u=e.__k)for(o=0;o<u.length;o++)u[o]&&Tt(u[o],n,t||typeof e.type!="function");t||bn(e.__e),e.__c=e.__=e.__e=void 0}function eo(e,n,t){return this.constructor(e,t)}yt=nn.slice,U={__e:function(e,n,t,u){for(var o,a,i;n=n.__;)if((o=n.__c)&&!o.__)try{if((a=o.constructor)&&a.getDerivedStateFromError!=null&&(o.setState(a.getDerivedStateFromError(e)),i=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,u||{}),i=o.__d),i)return o.__E=o}catch(r){e=r}throw e}},Et=0,Vr=function(e){return e!=null&&e.constructor===void 0},en.prototype.setState=function(e,n){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=de({},this.state),typeof e=="function"&&(e=e(de({},t),this.props)),e&&de(t,e),e!=null&&this.__v&&(n&&this._sb.push(n),gt(this))},en.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),gt(this))},en.prototype.render=Te,ge=[],xt=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,bt=function(e,n){return e.__v.__b-n.__v.__b},tn.__r=0,_n=Math.random().toString(8),Qe="__d"+_n,Ge="__a"+_n,Ct=/(PointerCapture)$|Capture$/i,xn=0,yn=Ft(!1),En=Ft(!0),Yr=0;var to=Object.create,kn=Object.defineProperty,ro=Object.getOwnPropertyDescriptor,Nt=Object.getOwnPropertyNames,oo=Object.getPrototypeOf,uo=Object.prototype.hasOwnProperty,un=(e,n)=>function(){return n||(0,e[Nt(e)[0]])((n={exports:{}}).exports,n),n.exports},lo=(e,n)=>{for(var t in n)kn(e,t,{get:n[t],enumerable:!0})},ao=(e,n,t,u)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Nt(n))!uo.call(e,o)&&o!==t&&kn(e,o,{get:()=>n[o],enumerable:!(u=ro(n,o))||u.enumerable});return e},io=(e,n,t)=>(t=e!=null?to(oo(e)):{},ao(kn(t,"default",{value:e,enumerable:!0}),e)),so=un({"node_modules/inline-style-parser/cjs/index.js"(e,n){var t=/\\/\\*[^*]*\\*+([^/*][^*]*\\*+)*\\//g,u=/\\n/g,o=/^\\s*/,a=/^(\\*?[-#/*\\\\\\w]+(\\[[0-9a-z_-]+\\])?)\\s*/,i=/^:\\s*/,r=/^((?:\'(?:\\\\\'|.)*?\'|"(?:\\\\"|.)*?"|\\([^)]*?\\)|[^};])+)/,p=/^[;\\s]*/,f=/^\\s+|\\s+$/g,d=`\n`,s="/",l="*",D="",_="comment",F="declaration";function C(h,y){if(typeof h!="string")throw new TypeError("First argument must be a string");if(!h)return[];y=y||{};var A=1,E=1;function k(R){var g=R.match(u);g&&(A+=g.length);var B=R.lastIndexOf(d);E=~B?R.length-B:E+R.length}function T(){var R={line:A,column:E};return function(g){return g.position=new x(R),X(),g}}function x(R){this.start=R,this.end={line:A,column:E},this.source=y.source}x.prototype.content=h;function M(R){var g=new Error(y.source+":"+A+":"+E+": "+R);if(g.reason=R,g.filename=y.source,g.line=A,g.column=E,g.source=h,!y.silent)throw g}function L(R){var g=R.exec(h);if(g){var B=g[0];return k(B),h=h.slice(B.length),g}}function X(){L(o)}function pe(R){var g;for(R=R||[];g=Pe();)g!==!1&&R.push(g);return R}function Pe(){var R=T();if(!(s!=h.charAt(0)||l!=h.charAt(1))){for(var g=2;D!=h.charAt(g)&&(l!=h.charAt(g)||s!=h.charAt(g+1));)++g;if(g+=2,D===h.charAt(g-1))return M("End of comment missing");var B=h.slice(2,g-2);return E+=2,k(B),h=h.slice(g),E+=2,R({type:_,comment:B})}}function Xe(){var R=T(),g=L(a);if(g){if(Pe(),!L(i))return M("property missing \':\'");var B=L(r),O=R({type:F,property:c(g[0].replace(t,D)),value:B?c(B[0].replace(t,D)):D});return L(p),O}}function we(){var R=[];pe(R);for(var g;g=Xe();)g!==!1&&(R.push(g),pe(R));return R}return X(),we()}function c(h){return h?h.replace(f,D):D}n.exports=C}}),co=un({"node_modules/style-to-object/cjs/index.js"(e){var n=e&&e.__importDefault||function(o){return o&&o.__esModule?o:{default:o}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=u;var t=n(so());function u(o,a){let i=null;if(!o||typeof o!="string")return i;let r=(0,t.default)(o),p=typeof a=="function";return r.forEach(f=>{if(f.type!=="declaration")return;let{property:d,value:s}=f;p?a(d,s,f):s&&(i=i||{},i[d]=s)}),i}}}),fo=un({"node_modules/style-to-js/cjs/utilities.js"(e){Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var n=/^--[a-zA-Z0-9_-]+$/,t=/-([a-z])/g,u=/^[^-]+$/,o=/^-(webkit|moz|ms|o|khtml)-/,a=/^-(ms)-/,i=function(d){return!d||u.test(d)||n.test(d)},r=function(d,s){return s.toUpperCase()},p=function(d,s){return"".concat(s,"-")},f=function(d,s){return s===void 0&&(s={}),i(d)?d:(d=d.toLowerCase(),s.reactCompat?d=d.replace(a,p):d=d.replace(o,p),d.replace(t,r))};e.camelCase=f}}),po=un({"node_modules/style-to-js/cjs/index.js"(e,n){var t=e&&e.__importDefault||function(i){return i&&i.__esModule?i:{default:i}},u=t(co()),o=fo();function a(i,r){var p={};return!i||typeof i!="string"||(0,u.default)(i,function(f,d){f&&d&&(p[(0,o.camelCase)(f,r)]=d)}),p}a.default=a,n.exports=a}});var Oo=Object.hasOwnProperty;function _e(e){let n=Do(mo(e,"index"),!0);return n.length===0?"/":n}function Ut(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Bn(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Ln(e,n){let t=n??Bn(),u=e.startsWith("/")?e:"/"+e;return t+u}function ho(e,n){return e===n||e.endsWith("/"+n)}function mo(e,n){return ho(e,n)&&(e=e.slice(0,-n.length)),e}function Do(e,n){return e.startsWith("/")&&(e=e.substring(1)),!n&&e.endsWith("/")&&(e=e.slice(0,-1)),e}var vo={\\u0142:"l",\\u0141:"L",\\u00F8:"o",\\u00D8:"O",\\u0111:"d",\\u0110:"D",\\u00F0:"d",\\u00D0:"D",\\u0127:"h",\\u0126:"H",\\u0167:"t",\\u0166:"T",\\u0140:"l",\\u013F:"L",\\u0131:"i",\\u019A:"l",\\u0180:"b",\\u0268:"i",\\u0289:"u",\\u00DF:"ss","\\u1E9E":"SS",\\u00E6:"ae",\\u00C6:"AE",\\u0153:"oe",\\u0152:"OE",\\u00FE:"th",\\u00DE:"Th"},No=new RegExp(`[${Object.keys(vo).join("")}]`,"gu");function Wt(e){for(;e.firstChild;)e.removeChild(e.firstChild)}var je=class{constructor(e,n,t){this.normal=n,this.property=e,t&&(this.space=t)}};je.prototype.normal={};je.prototype.property={};je.prototype.space=void 0;function Gt(e,n){let t={},u={};for(let o of e)Object.assign(t,o.property),Object.assign(u,o.normal);return new je(t,u,n)}function Mt(e){return e.toLowerCase()}var Q=class{constructor(e,n){this.attribute=n,this.property=e}};Q.prototype.attribute="";Q.prototype.booleanish=!1;Q.prototype.boolean=!1;Q.prototype.commaOrSpaceSeparated=!1;Q.prototype.commaSeparated=!1;Q.prototype.defined=!1;Q.prototype.mustUseProperty=!1;Q.prototype.number=!1;Q.prototype.overloadedBoolean=!1;Q.prototype.property="";Q.prototype.spaceSeparated=!1;Q.prototype.space=void 0;var on={};lo(on,{boolean:()=>S,booleanish:()=>G,commaOrSpaceSeparated:()=>Z,commaSeparated:()=>Ce,number:()=>v,overloadedBoolean:()=>Sn,spaceSeparated:()=>I});var go=0,S=Ae(),G=Ae(),Sn=Ae(),v=Ae(),I=Ae(),Ce=Ae(),Z=Ae();function Ae(){return 2**++go}var An=Object.keys(on),jt=class extends Q{constructor(e,n,t,u){let o=-1;if(super(e,n),Pt(this,"space",u),typeof t=="number")for(;++o<An.length;){let a=An[o];Pt(this,An[o],(t&on[a])===on[a])}}};jt.prototype.defined=!0;function Pt(e,n,t){t&&(e[n]=t)}function Me(e){let n={},t={};for(let[u,o]of Object.entries(e.properties)){let a=new jt(u,e.transform(e.attributes||{},u),o,e.space);e.mustUseProperty&&e.mustUseProperty.includes(u)&&(a.mustUseProperty=!0),n[u]=a,t[Mt(u)]=u,t[Mt(a.attribute)]=u}return new je(n,t,e.space)}var Ht=Me({properties:{ariaActiveDescendant:null,ariaAtomic:G,ariaAutoComplete:null,ariaBusy:G,ariaChecked:G,ariaColCount:v,ariaColIndex:v,ariaColSpan:v,ariaControls:I,ariaCurrent:null,ariaDescribedBy:I,ariaDetails:null,ariaDisabled:G,ariaDropEffect:I,ariaErrorMessage:null,ariaExpanded:G,ariaFlowTo:I,ariaGrabbed:G,ariaHasPopup:null,ariaHidden:G,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:I,ariaLevel:v,ariaLive:null,ariaModal:G,ariaMultiLine:G,ariaMultiSelectable:G,ariaOrientation:null,ariaOwns:I,ariaPlaceholder:null,ariaPosInSet:v,ariaPressed:G,ariaReadOnly:G,ariaRelevant:null,ariaRequired:G,ariaRoleDescription:I,ariaRowCount:v,ariaRowIndex:v,ariaRowSpan:v,ariaSelected:G,ariaSetSize:v,ariaSort:null,ariaValueMax:v,ariaValueMin:v,ariaValueNow:v,ariaValueText:null,role:null},transform(e,n){return n==="role"?n:"aria-"+n.slice(4).toLowerCase()}});function zt(e,n){return n in e?e[n]:n}function Xt(e,n){return zt(e,n.toLowerCase())}var _o=Me({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:Ce,acceptCharset:I,accessKey:I,action:null,allow:null,allowFullScreen:S,allowPaymentRequest:S,allowUserMedia:S,alpha:S,alt:null,as:null,async:S,autoCapitalize:null,autoComplete:I,autoFocus:S,autoPlay:S,blocking:I,capture:null,charSet:null,checked:S,cite:null,className:I,closedBy:null,colorSpace:null,cols:v,colSpan:v,command:null,commandFor:null,content:null,contentEditable:G,controls:S,controlsList:I,coords:v|Ce,crossOrigin:null,data:null,dateTime:null,decoding:null,default:S,defer:S,dir:null,dirName:null,disabled:S,download:Sn,draggable:G,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:S,formTarget:null,headers:I,height:v,hidden:Sn,high:v,href:null,hrefLang:null,htmlFor:I,httpEquiv:I,id:null,imageSizes:null,imageSrcSet:null,inert:S,inputMode:null,integrity:null,is:null,isMap:S,itemId:null,itemProp:I,itemRef:I,itemScope:S,itemType:I,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:S,low:v,manifest:null,max:null,maxLength:v,media:null,method:null,min:null,minLength:v,multiple:S,muted:S,name:null,nonce:null,noModule:S,noValidate:S,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:S,optimum:v,pattern:null,ping:I,placeholder:null,playsInline:S,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:S,referrerPolicy:null,rel:I,required:S,reversed:S,rows:v,rowSpan:v,sandbox:I,scope:null,scoped:S,seamless:S,selected:S,shadowRootClonable:S,shadowRootCustomElementRegistry:S,shadowRootDelegatesFocus:S,shadowRootMode:null,shadowRootSerializable:S,shape:null,size:v,sizes:null,slot:null,span:v,spellCheck:G,src:null,srcDoc:null,srcLang:null,srcSet:null,start:v,step:null,style:null,tabIndex:v,target:null,title:null,translate:null,type:null,typeMustMatch:S,useMap:null,value:G,width:v,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:I,axis:null,background:null,bgColor:null,border:v,borderColor:null,bottomMargin:v,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:S,declare:S,event:null,face:null,frame:null,frameBorder:null,hSpace:v,leftMargin:v,link:null,longDesc:null,lowSrc:null,marginHeight:v,marginWidth:v,noResize:S,noHref:S,noShade:S,noWrap:S,object:null,profile:null,prompt:null,rev:null,rightMargin:v,rules:null,scheme:null,scrolling:G,standby:null,summary:null,text:null,topMargin:v,valueType:null,version:null,vAlign:null,vLink:null,vSpace:v,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:S,disablePictureInPicture:S,disableRemotePlayback:S,exportParts:Ce,part:I,prefix:null,property:null,results:v,security:null,unselectable:null},space:"html",transform:Xt}),Fo=Me({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:Z,accentHeight:v,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:v,amplitude:v,arabicForm:null,ascent:v,attributeName:null,attributeType:null,azimuth:v,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:v,by:null,calcMode:null,capHeight:v,className:I,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:v,diffuseConstant:v,direction:null,display:null,dur:null,divisor:v,dominantBaseline:null,download:S,dx:null,dy:null,edgeMode:null,editable:null,elevation:v,enableBackground:null,end:null,event:null,exponent:v,externalResourcesRequired:null,fill:null,fillOpacity:v,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Ce,g2:Ce,glyphName:Ce,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:v,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:v,horizOriginX:v,horizOriginY:v,id:null,ideographic:v,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:v,k:v,k1:v,k2:v,k3:v,k4:v,kernelMatrix:Z,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:v,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:v,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:v,overlineThickness:v,paintOrder:null,panose1:null,path:null,pathLength:v,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:I,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:v,pointsAtY:v,pointsAtZ:v,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:Z,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:Z,rev:Z,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:Z,requiredFeatures:Z,requiredFonts:Z,requiredFormats:Z,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:v,specularExponent:v,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:v,strikethroughThickness:v,string:null,stroke:null,strokeDashArray:Z,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:v,strokeOpacity:v,strokeWidth:null,style:null,surfaceScale:v,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:Z,tabIndex:v,tableValues:null,target:null,targetX:v,targetY:v,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:Z,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:v,underlineThickness:v,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:v,values:null,vAlphabetic:v,vMathematical:v,vectorEffect:null,vHanging:v,vIdeographic:v,version:null,vertAdvY:v,vertOriginX:v,vertOriginY:v,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:v,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:zt}),Vt=Me({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,n){return"xlink:"+n.slice(5).toLowerCase()}}),Yt=Me({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:Xt}),$t=Me({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,n){return"xml:"+n.slice(3).toLowerCase()}});var Uo=Gt([Ht,_o,Vt,Yt,$t],"html"),Wo=Gt([Ht,Fo,Vt,Yt,$t],"svg");var Go=io(po()),jo=yo("start");function yo(e){return n;function n(t){let u=t&&t.position&&t.position[e]||{};if(typeof u.line=="number"&&u.line>0&&typeof u.column=="number"&&u.column>0)return{line:u.line,column:u.column,offset:typeof u.offset=="number"&&u.offset>-1?u.offset:void 0}}}function Eo(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?It(e.position):"start"in e||"end"in e?It(e):"line"in e||"column"in e?wn(e):""}function wn(e){return Ot(e&&e.line)+":"+Ot(e&&e.column)}function It(e){return wn(e&&e.start)+"-"+wn(e&&e.end)}function Ot(e){return e&&typeof e=="number"?e:1}var ee=class extends Error{constructor(e,n,t){super(),typeof n=="string"&&(t=n,n=void 0);let u="",o={},a=!1;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof e=="string"?u=e:!o.cause&&e&&(a=!0,u=e.message,o.cause=e),!o.ruleId&&!o.source&&typeof t=="string"){let r=t.indexOf(":");r===-1?o.ruleId=t:(o.source=t.slice(0,r),o.ruleId=t.slice(r+1))}if(!o.place&&o.ancestors&&o.ancestors){let r=o.ancestors[o.ancestors.length-1];r&&(o.place=r.position)}let i=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=i?i.column:void 0,this.fatal=void 0,this.file="",this.message=u,this.line=i?i.line:void 0,this.name=Eo(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=a&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};ee.prototype.file="";ee.prototype.name="";ee.prototype.reason="";ee.prototype.message="";ee.prototype.stack="";ee.prototype.column=void 0;ee.prototype.line=void 0;ee.prototype.ancestors=void 0;ee.prototype.cause=void 0;ee.prototype.fatal=void 0;ee.prototype.place=void 0;ee.prototype.ruleId=void 0;ee.prototype.source=void 0;var Ho={}.hasOwnProperty;function qt(e,n=[.5,.5,.5]){let t=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(t)return[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let o=u[1]??"";return o.length===3&&(o=o.replace(/./g,"$&$&")),[parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255]}return n}function Rn(e,n,t){return[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t]}function xo(e,n,t){let u=e.map((d,s)=>s).sort((d,s)=>(n[s]??0)-(n[d]??0)),o=new Array(e.length).fill(0),a=new Array(e.length).fill(0),i=0,r=0,p=0,f=0;for(let d of u){let s=e[d]??0,l=n[d]??0;i>0&&i+s>t&&(r+=p,i=0,p=0),o[d]=i,a[d]=r,i+=s,p=Math.max(p,l),f=Math.max(f,i)}return{x:o,y:a,width:f,height:r+p}}var ln=4;function Kt(e,n,t,u,o,a=2){let i=document.createElement("canvas"),r=i.getContext("2d");if(!r)throw new Error("2D canvas unavailable for graph labels");let p=Math.min(4,Math.max(1,a)*Math.max(u,1));for(;;){let f=n*p;r.font=`${f}px ${t}`;let d=r.measureText("Mg"),s=d.fontBoundingBoxAscent||f*.8,l=d.fontBoundingBoxDescent||f*.25,D=Math.ceil(s+l),_=e.map(c=>Math.ceil(r.measureText(c).width)),F=xo(_.map(c=>c+2*ln),_.map(()=>D+2*ln),o);if((F.width>o||F.height>o)&&p>.25){p*=.75;continue}i.width=Math.max(1,Math.min(o,F.width)),i.height=Math.max(1,Math.min(o,F.height)),r.font=`${f}px ${t}`,r.fillStyle="#fff",r.textBaseline="alphabetic";let C=e.map((c,h)=>{let y=(F.x[h]??0)+ln,A=(F.y[h]??0)+ln,E=_[h]??0;return r.fillText(c,y,A+s),{u0:y/i.width,v0:A/i.height,u1:(y+E)/i.width,v1:(A+D)/i.height,w:E/p,h:D/p}});return{canvas:i,rects:C,scale:p}}}var J={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7},He={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250};function ae(e,n,t){return Math.min(t,Math.max(n,e))}function Tn(e){return(Math.pow(.01,1-ae(e,0,1))-.01)/(1-.01)}function Jt(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Zt(e,n){return n*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Qt(e,n){return ae(Math.log2(e)+1-n,0,1)}function er(e){let{data:n,externalLinks:t,slug:u,depth:o,showTags:a,removeTags:i,nodeSize:r}=e,p=[],f=new Set,d=[],s=new Set(n.keys());function l(y,A){let E=y+`\n`+A;y===A||f.has(E)||(f.add(E),p.push({source:y,target:A}))}n.forEach((y,A)=>{for(let E of y.links??[]){let k=_e(E);s.has(k)&&l(A,k)}if(a)for(let E of y.tags??[]){if(i.includes(E))continue;let k=_e("tags/"+E);d.includes(k)||d.push(k),l(A,k)}});let D=new Map;for(let y in t){let A=_e(y);if(s.has(A))for(let E of t[y]??[])!E||typeof E.url!="string"||(D.has(E.url)||D.set(E.url,E.text||E.url),l(A,E.url))}let _=new Map;for(let y of p)_.set(y.source,(_.get(y.source)??0)+1),_.set(y.target,(_.get(y.target)??0)+1);let F=new Set;if(o>=0){let y=[u],A=new Set([u]);for(let E=0;E<=o&&y.length>0;E++){let k=[];for(let T of y){F.add(T);for(let x of p)x.source===T&&!A.has(x.target)&&(A.add(x.target),k.push(x.target)),x.target===T&&!A.has(x.source)&&(A.add(x.source),k.push(x.source))}y=k}}else s.forEach(y=>F.add(y)),d.forEach(y=>F.add(y)),D.forEach((y,A)=>F.add(A));let C=[],c=new Map;F.forEach(y=>{let A=D.has(y),E=!A&&y.startsWith("tags/"),k=A?D.get(y)??y:E?"#"+y.substring(5):n.get(y)?.title||y,T={id:y,text:k,tags:E||A?[]:n.get(y)?.tags??[],external:A,tag:E,radius:Zt(_.get(y)??0,r)};C.push(T),c.set(y,T)});let h=[];for(let y of p){let A=c.get(y.source),E=c.get(y.target);A&&E&&h.push({source:A,target:E})}return{nodes:C,links:h,linkKeys:f}}function nr(e,n,t){let u=e.forceLink(n.links).distance(t.linkDistance),o=u.strength();return u.strength((a,i,r)=>t.linkStrength*o(a,i,r)),e.forceSimulation(n.nodes).force("charge",e.forceManyBody().strength(t.chargeStrength).distanceMin(30)).force("x",e.forceX(0).strength(t.centreStrength)).force("y",e.forceY(0).strength(t.centreStrength)).force("link",u).force("collide",e.forceCollide(a=>Math.max(60,a.radius)).strength(.5))}function tr(e,n,t){let u=Math.min(e.margin,e.width/2,e.height/2);return[Math.min(Math.max(n,u),e.width-u),Math.min(Math.max(t,u),e.height-u)]}function rr(e,n,t){let u=Math.min(e.margin,e.width/2,e.height/2),o=1/0;return n>1e-9?o=Math.min(o,(e.width-u-e.cx)/n):n<-1e-9&&(o=Math.min(o,(e.cx-u)/-n)),t>1e-9?o=Math.min(o,(e.height-u-e.cy)/t):t<-1e-9&&(o=Math.min(o,(e.cy-u)/-t)),Math.max(o,1e-6)}function or(e){return Math.max(1,e.magnification)}function ur(e,n,t,u={x:0,y:0,scale:1}){let o=or(e),a=n-e.cx,i=t-e.cy,r=Math.hypot(a,i);if(r<1e-9)return u.x=e.cx,u.y=e.cy,u.scale=o,u;let p=a/r,f=i/r,d=rr(e,p,f),s=r/d,l,D;if(e.mode==="focus"){s=Math.min(s,1);let _=(o-1)*s+1;l=o*s/_,D=o/(_*_)}else l=Math.tanh(o*s),D=o*(1-l*l);return u.x=e.cx+p*l*d,u.y=e.cy+f*l*d,u.scale=Math.sqrt(D*(l/s)),u}function lr(e,n,t){let u=or(e),o=n-e.cx,a=t-e.cy,i=Math.hypot(o,a);if(i<1e-9)return[e.cx,e.cy];let r=o/i,p=a/i,f=rr(e,r,p),d;if(e.mode==="focus"){let s=Math.min(i/f,1);d=s/(u-(u-1)*s)}else{let s=Math.min(i/f,.999999999);d=Math.atanh(s)/u}return[e.cx+r*d*f,e.cy+p*d*f]}function ar(e,n){if(!(n>0))return 1;let t=2/3*n,u=Math.min(1,Math.max(0,(e-t)/(n-t)));return u*u*(3-2*u)}function ir(e,n,t,u,o,a){let i=Math.max(t-e,0,e-o),r=Math.max(u-n,0,n-a);return Math.hypot(i,r)}function sr(e,n){return e<=0?1:n>0?Math.max(0,1-e/n):0}function cr(e,n){if(!(n>0))return 1;let t=Math.min(1,Math.max(0,(e-n)/(.5*n)));return 1-t*t*(3-2*t)}var ze=`\nuniform vec3 u_view;   // zoom k, translate x, translate y (CSS pixels)\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 world) {\n  vec2 screen = world * u_view.x + u_view.yz;\n  vec2 clip = screen / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var fr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_c0;\nlayout(location = 5) in vec3 a_c1;\nlayout(location = 6) in vec3 a_tone;\nlayout(location = 7) in vec2 a_vis;\n${ze}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_c0;\nflat out vec3 v_c1;\nflat out vec3 v_tone;\nflat out vec2 v_vis;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_c0 = a_c0;\n  v_c1 = a_c1;\n  v_tone = a_tone;\n  v_vis = a_vis;\n}`,dr=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_c0;\nflat in vec3 v_c1;\nflat in vec3 v_tone;\nflat in vec2 v_vis;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  vec3 col;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n    col = v_c0;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    // Node colour at each end, so links grow out of their nodes, easing into the link tone.\n    col = mix(mix(v_c0, v_c1, smoothstep(0.0, 1.0, h)), v_tone, 0.65 * (1.0 - flare));\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  outColor = vec4(col * w, w);\n}`,pr=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,hr=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;       // CSS pixels\nuniform float u_pxPerWorld;  // device pixels per scene unit\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_pxPerWorld, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,mr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${ze}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Dr=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,vr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${ze}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,gr=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,_r=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${ze}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,Fr=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,yr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${ze}\nout vec2 v_uv;\nflat out float v_alpha;\nvoid main() {\n  gl_Position = toClip(a_rect.xy + a_corner * a_rect.zw);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Er=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  outColor = vec4(u_color * a, a);\n}`;var Se=class{constructor(n,t=64){We(this,"stride",n);We(this,"data");We(this,"count",0);this.data=new Float32Array(n*t)}reset(){this.count=0}alloc(){let n=this.count*this.stride;if(n+this.stride>this.data.length){let t=new Float32Array(this.data.length*2);t.set(this.data),this.data=t}return this.count++,n}view(){return this.data.subarray(0,this.count*this.stride)}},Mn=18,Pn=8,In=9,On=12,Nn=9,br=0,Cr=1,bo=5;function Un(){return{view:{k:1,x:0,y:0},membrane:null,lineHalfWidth:0,labelColor:[0,0,0],field:new Se(Mn),lines:new Se(Pn),arrows:new Se(In),nodes:new Se(On),labels:new Se(Nn)}}function sn(e){return Math.sqrt(Math.min(e,2))}var Co={hideScale:0,labelRadius:0,labelStrength:0};function Ar(e,n,t,u=Co){let o=sn(n.k);for(let a of e){let i=a.screen;ur(t,(a.sim.x??0)*n.k+n.x,(a.sim.y??0)*n.k+n.y,i),i.visibility=ar(i.scale,u.hideScale),i.scale*=o;let r=cr(Math.hypot(i.x-t.cx,i.y-t.cy),u.labelRadius);i.labelRange=1+(r-1)*u.labelStrength}}function an(e){return e<=1?e:Math.sqrt(e)}function Sr(e,n,t){let u=new Set;for(let o of n)o.active=t!==null&&(o.source.sim.id===t||o.target.sim.id===t),o.active&&(u.add(o.source.sim.id),u.add(o.target.sim.id));t!==null&&u.add(t);for(let o of e)o.active=u.has(o.sim.id)}function cn(e,n,t){let u=null,o=1/0;for(let a of e){if(a.screen.visibility<.5)continue;let i=Math.hypot(n-a.screen.x,t-a.screen.y);i<a.sim.radius*a.screen.scale+4&&i<o&&(u=a,o=i)}return u}function ce(e,n,t){e[n]=t[0],e[n+1]=t[1],e[n+2]=t[2]}var Fe=.001;function wr(e,n=Un()){let{nodes:t,links:u,hoveredId:o,options:a,palette:i}=e,r=o!==null,p=s=>s.sim.radius*s.screen.scale;n.labelColor=i.dark,n.field.reset(),n.lines.reset(),n.arrows.reset(),n.nodes.reset(),n.labels.reset();let f=s=>r&&a.focusOnHover&&!s.active;if(a.organic){let s=l=>f(l)?Rn(l.color,i.light,.8):l.color;n.membrane={blend:bo*a.organicBlend,edgeWidth:Math.max(a.linkThickness,.5)/2,glow:a.organicGlow},n.lineHalfWidth=0;for(let l of t){let D=l.screen.visibility;if(D<=Fe)continue;let _=n.field.alloc(),F=n.field.data,C=p(l),c=s(l);F[_]=0,F[_+1]=l.screen.x,F[_+2]=l.screen.y,F[_+3]=l.screen.x,F[_+4]=l.screen.y,F[_+5]=C,F[_+6]=C,ce(F,_+7,c),ce(F,_+10,c),ce(F,_+13,c),F[_+16]=D,F[_+17]=D}for(let l of u){if(!l.drawLine)continue;let D=l.source,_=l.target;if(D.screen.visibility<=Fe&&_.screen.visibility<=Fe)continue;let F=l.active?i.gray:i.lightgray;r&&!l.active&&(F=Rn(F,i.light,.8));let C=n.field.alloc(),c=n.field.data;c[C]=1,c[C+1]=D.screen.x,c[C+2]=D.screen.y,c[C+3]=_.screen.x,c[C+4]=_.screen.y,c[C+5]=p(D)*.55,c[C+6]=p(_)*.55,ce(c,C+7,s(D)),ce(c,C+10,s(_)),ce(c,C+13,F),c[C+16]=D.screen.visibility,c[C+17]=_.screen.visibility}}else if(n.membrane=null,n.lineHalfWidth=a.linkThickness/2,a.linkThickness>0)for(let s=0;s<2;s++){let l=s===1,D=l?i.gray:i.lightgray,_=r&&!l?.2:1;for(let F of u){if(F.active!==l||!F.drawLine)continue;let C=Math.min(F.source.screen.visibility,F.target.screen.visibility);if(C<=Fe)continue;let c=n.lines.alloc(),h=n.lines.data;h[c]=F.source.screen.x,h[c+1]=F.source.screen.y,h[c+2]=F.target.screen.x,h[c+3]=F.target.screen.y,ce(h,c+4,D),h[c+7]=_*C}}if(a.arrows){let s=2*Math.sqrt(a.linkThickness);for(let l=0;l<2;l++){let D=l===1,_=r&&!D?.2:1;for(let F of u){if(F.active!==D)continue;let C=F.source.screen,c=F.target.screen,h=Math.min(C.visibility,c.visibility);if(h<=Fe)continue;let y=c.x-C.x,A=c.y-C.y,E=Math.hypot(y,A),k=p(F.target)+1;if(!(E>k+4*s))continue;let T=y/E,x=A/E,M=n.arrows.alloc(),L=n.arrows.data;L[M]=c.x-T*k,L[M+1]=c.y-x*k,L[M+2]=T,L[M+3]=x,L[M+4]=s,ce(L,M+5,i.gray),L[M+8]=_*h}}}for(let s of t){let l=s.screen.visibility;if(l<=Fe)continue;let D=p(s),_=n.nodes.alloc(),F=n.nodes.data;F[_]=s.screen.x,F[_+1]=s.screen.y,F[_+2]=D,F[_+3]=s.shape,ce(F,_+4,s.fill),ce(F,_+7,s.stroke),F[_+10]=D*s.strokeFactor,F[_+11]=(f(s)?.2:1)*l}let d=null;for(let s of t){if(s.sim.id===o){d=s;continue}let l=Qt(s.screen.scale,a.textFadeThreshold)*(f(s)?.2:1)*s.screen.visibility*s.screen.labelRange;l>Fe&&xr(n,s,an(s.screen.scale),l,e.bounds)}if(d&&d.screen.visibility>Fe){let s=Math.max(an(d.screen.scale),1);xr(n,d,s,1,e.bounds)}return n}function xr(e,n,t,u,o){let a=n.label;if(!a||a.w<=0)return;let i=a.w*t,r=a.h*t,p=n.sim.radius*n.screen.scale,f=n.screen.x-i/2,d=n.screen.y+p+5*t;if(o){let D=o.padding;f=Math.min(Math.max(f,D),Math.max(D,o.width-D-i)),d+r>o.height-D&&(d=n.screen.y-p-5*t-r),d=Math.max(d,D)}let s=e.labels.alloc(),l=e.labels.data;l[s]=f,l[s+1]=d,l[s+2]=i,l[s+3]=r,l[s+4]=a.u0,l[s+5]=a.v0,l[s+6]=a.u1,l[s+7]=a.v1,l[s+8]=u}var So=["u_view","u_size"];function kr(e,n,t){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");for(let[o,a]of[[e.VERTEX_SHADER,n],[e.FRAGMENT_SHADER,t]]){let i=e.createShader(o);if(!i)throw new Error("could not create a WebGL shader");if(e.shaderSource(i,a),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(i));e.attachShader(u,i),e.deleteShader(i)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(u));return u}function Br(e,n,t){let u={};for(let o of t)u[o]=e.getUniformLocation(n,o);return u}function Lr(e,n,t){let u=[];function o(c){let h=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,new Float32Array(c),e.STATIC_DRAW),u.push(h),h}let a=o([-1,-1,1,-1,-1,1,1,1]),i=o([0,0,1,0,0,1,1,1]),r=o([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function p(c,h,y,A,E,k){let T=kr(e,c,h),x=e.createVertexArray();e.bindVertexArray(x),e.bindBuffer(e.ARRAY_BUFFER,y),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let M=e.createBuffer();u.push(M),e.bindBuffer(e.ARRAY_BUFFER,M);for(let[L,X,pe]of E)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,X,e.FLOAT,!1,A*4,pe*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:T,vao:x,instances:M,u:Br(e,T,[...So,...k])}}let f=p(mr,Dr,a,Pn,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),d=p(vr,gr,r,In,[[1,4,0],[2,1,4],[3,4,5]],[]),s=p(_r,Fr,a,On,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),l=p(yr,Er,i,Nn,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color"]),D=e.createTexture();e.bindTexture(e.TEXTURE_2D,D),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let _=null,F=null,C=null;if(e.getExtension("EXT_color_buffer_float")){let c=e.createTexture();e.bindTexture(e.TEXTURE_2D,c),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,n,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let h=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,h),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c,0);let y=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),y){F={fbo:h,texture:c},_=p(fr,dr,a,Mn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,3,10],[6,3,13],[7,2,16]],["u_pad","u_blend","u_edge"]);let A=kr(e,pr,hr);C={program:A,vao:e.createVertexArray(),u:Br(e,A,["u_field","u_blend","u_pxPerWorld","u_glow"])}}else e.deleteFramebuffer(h),e.deleteTexture(c)}return{buffers:u,field:_,fieldTarget:F,composite:C,line:f,arrow:d,node:s,label:l,atlas:D}}function wo(e,n){for(let t of n.buffers)e.deleteBuffer(t);for(let t of[n.field,n.line,n.arrow,n.node,n.label])t&&(e.deleteProgram(t.program),e.deleteVertexArray(t.vao));n.composite&&(e.deleteProgram(n.composite.program),e.deleteVertexArray(n.composite.vao)),n.fieldTarget&&(e.deleteFramebuffer(n.fieldTarget.fbo),e.deleteTexture(n.fieldTarget.texture)),e.deleteTexture(n.atlas)}function Rr(e,n,t,u){let o=Math.max(1,Math.round(n*u)),a=Math.max(1,Math.round(t*u));e.width=o,e.height=a,e.style.width=n+"px",e.style.height=t+"px";let i=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!i)return null;let r=i,p=Lr(r,o,a),f=null,d=!1;function s(){!p||!f||(r.bindTexture(r.TEXTURE_2D,p.atlas),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,f),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE))}function l(c){c.preventDefault(),p=null}function D(){if(!d)try{p=Lr(r,o,a),s(),C.onRestored?.()}catch(c){console.error("[Graph] Could not restore WebGL:",c)}}e.addEventListener("webglcontextlost",l),e.addEventListener("webglcontextrestored",D);function _(c,h){r.bindBuffer(r.ARRAY_BUFFER,c.instances),r.bufferData(r.ARRAY_BUFFER,h.view(),r.DYNAMIC_DRAW)}function F(c,h){r.useProgram(c.program),r.uniform3f(c.u.u_view??null,h.view.k,h.view.x,h.view.y),r.uniform2f(c.u.u_size??null,n,t)}let C={canvas:e,get organicSupported(){return!!p?.field},maxTextureSize:Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(c){f=c,s()},render(c){if(d||!p||r.isContextLost())return;let h=p,y=c.view.k,A=1/(y*u);r.viewport(0,0,o,a);let E=c.membrane,k=!!(E&&h.field&&h.fieldTarget&&h.composite)&&c.field.count>0,T=Math.max(E?.blend??0,.001);if(k&&E&&h.field&&h.fieldTarget){r.bindFramebuffer(r.FRAMEBUFFER,h.fieldTarget.fbo),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let x=h.field;_(x,c.field),F(x,c),r.uniform1f(x.u.u_pad??null,7*T+2/y),r.uniform1f(x.u.u_blend??null,T),r.uniform1f(x.u.u_edge??null,E.edgeWidth),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,c.field.count)}if(r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),k&&E&&h.composite&&h.fieldTarget){let x=h.composite;r.useProgram(x.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,h.fieldTarget.texture),r.uniform1i(x.u.u_field??null,0),r.uniform1f(x.u.u_blend??null,T),r.uniform1f(x.u.u_pxPerWorld??null,y*u),r.uniform1f(x.u.u_glow??null,E.glow),r.bindVertexArray(x.vao),r.drawArrays(r.TRIANGLES,0,3)}if(c.lines.count>0){let x=h.line;_(x,c.lines),F(x,c),r.uniform1f(x.u.u_halfWidth??null,c.lineHalfWidth),r.uniform1f(x.u.u_aa??null,A),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,c.lines.count)}if(c.arrows.count>0){let x=h.arrow;_(x,c.arrows),F(x,c),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,c.arrows.count)}if(c.nodes.count>0){let x=h.node;_(x,c.nodes),F(x,c),r.uniform1f(x.u.u_aa??null,A),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,c.nodes.count)}if(c.labels.count>0&&f){let x=h.label;_(x,c.labels),F(x,c),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,h.atlas),r.uniform1i(x.u.u_atlas??null,0);let M=c.labelColor;r.uniform3f(x.u.u_color??null,M[0],M[1],M[2]),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,c.labels.count)}r.bindVertexArray(null),r.disable(r.BLEND)},destroy(){d||(d=!0,e.removeEventListener("webglcontextlost",l),e.removeEventListener("webglcontextrestored",D),p&&!r.isContextLost()&&wo(r,p),p=null,r.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return C}(function(){var e=.0078125,n=8;function t(i,r){return typeof i=="number"&&isFinite(i)?i:r}function u(){var i=Ut(),r=Bn();return r&&i.startsWith(r.replace(/^\\//,""))&&(i=i.slice(r.replace(/^\\//,"").length),i.startsWith("/")&&(i=i.slice(1))),i}function o(i){var r=document.querySelector(\'script[src="\'+i+\'"]\');return r?Promise.resolve():new Promise(function(p,f){var d=document.createElement("script");d.src=i,d.crossOrigin="anonymous",d.onload=p,d.onerror=f,document.head.appendChild(d)})}o("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){a()}).catch(function(i){console.error("[Graph] Failed to load libraries:",i);for(var r=document.querySelectorAll(".graph-container"),p=0;p<r.length;p++)r[p].textContent="Graph could not load. Check your network connection.",r[p].style.display="flex",r[p].style.alignItems="center",r[p].style.justifyContent="center",r[p].style.color="var(--gray)",r[p].style.fontSize="0.9rem"});function a(){var i=window.d3;if(!i){console.error("[Graph] Libraries not loaded");return}var r="graph-visited",p=null;function f(){return p||(p=fetch(Ln("static/graphExternalLinks.json")).then(function(g){return g.ok?g.json():{}}).catch(function(g){return console.warn("[Graph] Could not load external links:",g),{}})),p}function d(){return new Set(JSON.parse(localStorage.getItem(r)||"[]"))}function s(g){var B=d();B.add(g),localStorage.setItem(r,JSON.stringify(Array.from(B)))}function l(g,B){if(!g)return B;var O=document.createElement("div");O.style.color=g,O.style.position="absolute",O.style.visibility="hidden",document.body.appendChild(O);var N=getComputedStyle(O).color;return O.remove(),N||B}function D(g){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(g).catch(function(){}),new Promise(function(B){setTimeout(B,1500)})])}function _(g,B){g.textContent=B,g.style.display="flex",g.style.alignItems="center",g.style.justifyContent="center",g.style.fontSize="0.9rem"}async function F(g,B,O){var N=_e(B);N===""&&(N="index");var he=d();Wt(g);function re(){return O!==void 0&&O!==h}if(re())return function(){};var Y=JSON.parse(g.dataset.cfg||"{}"),H=Y.display||{},Ve=Y.forces||{},Tr=Y.drag,Wn=t(Y.scale,1),Mr=t(Y.fontSize,.6),Pr=!!Y.focusOnHover,fn={organic:typeof H.organic=="boolean"?H.organic:J.organic,organicBlend:ae(t(H.organicBlend,J.organicBlend),.05,10),organicGlow:ae(t(H.organicGlow,J.organicGlow),0,1),linkThickness:Math.max(0,t(H.linkThickness,J.linkThickness)),arrows:typeof H.arrows=="boolean"?H.arrows:J.arrows,textFadeThreshold:t(H.textFadeThreshold,J.textFadeThreshold),focusOnHover:Pr},dn;try{var Gn=await fetchData;dn=new Map;for(var jn in Gn)dn.set(_e(jn),Gn[jn])}catch(m){return console.error("[Graph] Error loading data:",m),function(){}}var Hn={};if(Y.showExternalLinks!==!1&&(Hn=await f()||{}),re())return function(){};var me=er({data:dn,externalLinks:Hn,slug:N,depth:Y.depth,showTags:Y.showTags,removeTags:Y.removeTags||[],nodeSize:Math.max(0,t(H.nodeSize,J.nodeSize))}),ye=me.nodes,ie=nr(i,me,{centreStrength:Tn(t(Ve.centreForce,He.centreForce)),chargeStrength:Jt(t(Ve.repelForce,He.repelForce)),linkStrength:Tn(t(Ve.linkForce,He.linkForce)),linkDistance:Math.max(0,t(Ve.linkDistance,He.linkDistance))});ie.stop();var zn=getComputedStyle(document.documentElement);function ke(m,b){return qt(l(zn.getPropertyValue(m).trim(),b))}var Ir=ke("--secondary","#c792ea"),Or=ke("--tertiary","#82aaff"),pn={gray:ke("--gray","#6c6c6c"),lightgray:ke("--lightgray","#d4d4d4"),dark:ke("--dark","#1a1a1a"),light:ke("--light","#f5f5f5")},Xn=zn.getPropertyValue("--bodyFont").trim()||"sans-serif",Vn=Mr*15;if(await D(Vn+"px "+Xn),re())return ie.stop(),function(){};var $=g.offsetWidth,q=Math.max(g.offsetHeight,250),Yn=window.devicePixelRatio||1,W=document.createElement("canvas");W.style.display="block",W.style.touchAction="none",g.appendChild(W);var De=null;try{De=Rr(W,$,q,Yn)}catch(m){console.error("[Graph] Could not set up WebGL2:",m)}if(!De)return ie.stop(),W.remove(),_(g,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};fn.organic=fn.organic&&De.organicSupported;var se=H.lens==="focus"||H.lens==="scroll"?H.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Ie=ae(t(H.lensMagnification,J.lensMagnification),1,16),Nr=Math.max(0,t(H.lensReach,J.lensReach)),$n=ae(t(H.lensInset,J.lensInset),0,Math.min($,q)/3),qn={hideScale:ae(t(H.lensHideScale,J.lensHideScale),0,1),labelRadius:Math.max(0,t(H.lensLabelRadius,J.lensLabelRadius)),labelStrength:1},Ur=1-ae(t(H.lensSmoothing,J.lensSmoothing),0,.95),Kn=Kt(ye.map(function(m){return m.text}),Vn,Xn,Yn,De.maxTextureSize,an(Ie*sn(2)));De.setLabelAtlas(Kn.canvas);for(var Ee=[],hn=new Map,Oe=null,Ye=0;Ye<ye.length;Ye++){var oe=ye[Ye],mn=oe.id===N||oe.external?Ir:he.has(oe.id)||oe.tag?Or:pn.gray,Jn=oe.tag||oe.external,Zn={sim:oe,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:oe.external?Cr:br,fill:Jn?pn.light:mn,stroke:mn,strokeFactor:Jn?.25:0,color:mn,label:Kn.rects[Ye],active:!1};Ee.push(Zn),hn.set(oe.id,Zn),oe.id===N&&(Oe=oe)}var Qn=me.links.map(function(m){var b=me.linkKeys.has(m.target.id+`\n`+m.source.id);return{source:hn.get(m.source.id),target:hn.get(m.target.id),drawLine:!(b&&m.source.id.localeCompare(m.target.id)<0),active:!1}}),ne={mode:se,width:$,height:q,margin:$n,cx:$/2,cy:q/2,magnification:se==="focus"?1:Ie},Ne=[$/2,q/2],xe=se==="focus"?0:1,ve=xe,z={k:1,x:$/2,y:q/2},Dn=!0,be=null,K=[0,0];function et(){for(var m={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},b=0;b<ye.length;b++){var w=ye[b];w.x<m.minX&&(m.minX=w.x),w.x>m.maxX&&(m.maxX=w.x),w.y<m.minY&&(m.minY=w.y),w.y>m.maxY&&(m.maxY=w.y)}return m}function vn(){if(Oe&&isFinite(Oe.x))return[Oe.x,Oe.y];var m=et();return isFinite(m.minX)?[(m.minX+m.maxX)/2,(m.minY+m.maxY)/2]:[0,0]}function nt(m,b){var w=2*($n+Math.min(b,Math.min($,q)/8)),V=Math.max($-w,1)/Math.max(m.maxX-m.minX,1),te=Math.max(q-w,1)/Math.max(m.maxY-m.minY,1);return ae(Math.min(V,te,1)*Wn,e,n)}function Wr(){var m=et();if(!isFinite(m.minX))return{k:1,x:$/2,y:q/2};if(se==="focus"){for(var b=nt(m,0),w=0,V=0;V<ye.length;V++)w=Math.max(w,ye[V].radius);return b=nt(m,w*sn(b)),{k:b,x:$/2-b*(m.minX+m.maxX)/2,y:q/2-b*(m.minY+m.maxY)/2}}for(var te=0,le=0;le<me.links.length;le++){var fe=me.links[le];te+=Math.hypot(fe.target.x-fe.source.x,fe.target.y-fe.source.y)}var Ke=me.links.length>0?te/me.links.length:100,Be=ae(.25*Math.min($,q)/(Ie*Math.max(Ke,1))*Wn,e,n),Le=be||vn();return{k:Be,x:$/2-Be*Le[0],y:q/2-Be*Le[1]}}function Gr(m){var b=Wr(),w=!1;if(Dn)z=b,w=!0;else if(!j){var V=.15,te=z.k+(b.k-z.k)*V,le,fe;if(se==="scroll"){var Ke=be||vn();le=$/2-te*Ke[0],fe=q/2-te*Ke[1]}else le=z.x+(b.x-z.x)*V,fe=z.y+(b.y-z.y)*V;w=Math.abs(te-z.k)>z.k*1e-4||Math.abs(le-z.x)>.01||Math.abs(fe-z.y)>.01,z={k:te,x:le,y:fe}}if(se==="focus"){var Be=tr(ne,Ne[0],Ne[1]),Le=Dn||j?1:1-Math.pow(1-Ur,m/(1e3/60)),ht=ne.cx+(Be[0]-ne.cx)*Le,mt=ne.cy+(Be[1]-ne.cy)*Le,Je=xe+(ve-xe)*Le;Math.abs(Je-ve)<.001&&(Je=ve),(Math.abs(ht-ne.cx)>.01||Math.abs(mt-ne.cy)>.01||Je!==xe)&&(w=!0),ne.cx=ht,ne.cy=mt,xe=Je,ne.magnification=1+(Ie-1)*xe,qn.labelStrength=xe}else if(!P&&(K[0]!==0||K[1]!==0)){tt(K[0]*m,K[1]*m);var Dt=Math.pow(.94,m/16);K[0]*=Dt,K[1]*=Dt,Math.hypot(K[0],K[1])<.01&&(K=[0,0]),w=!0}return Dn=!1,w}function tt(m,b){be||(be=vn());var w=1/(z.k*Ie);be=[be[0]-m*w,be[1]-b*w]}function rt(m,b){var w=lr(ne,m,b);return[(w[0]-z.x)/z.k,(w[1]-z.y)/z.k]}var $e=null,ue=!0,P=null,j=null;De.onRestored=function(){ue=!0};function Ue(m){m!==$e&&($e=m,Sr(Ee,Qn,m),W.style.cursor=m!==null?"pointer":"",ue=!0)}function jr(m){m.external?window.open(m.id,"_blank","noopener,noreferrer"):window.location.href=Ln(m.id)}function gn(m){var b=W.getBoundingClientRect();return[m.clientX-b.left,m.clientY-b.top]}function Hr(m){var b=cn(Ee,m[0],m[1]);return b?b.sim.id:null}function ot(m){if(!(P||m.pointerType==="mouse"&&m.button!==0)){var b=gn(m),w=cn(Ee,b[0],b[1]);if(P={id:m.pointerId,start:b,last:b,lastTime:m.timeStamp,startTime:m.timeStamp,moved:!1},K=[0,0],W.setPointerCapture)try{W.setPointerCapture(m.pointerId)}catch{}se==="focus"&&(Ne=b,ve=1,w&&Tr&&(j=w.sim,j.fx=j.x,j.fy=j.y,ie.alpha(Math.max(ie.alpha(),.3)).alphaTarget(.3))),Ue(w?w.sim.id:null)}}function ut(m){var b=gn(m);if(!P||m.pointerId!==P.id){if(m.pointerType==="touch")return;Ue(Hr(b));return}var w=b[0]-P.last[0],V=b[1]-P.last[1],te=Math.max(m.timeStamp-P.lastTime,1);if(P.last=b,P.lastTime=m.timeStamp,Math.hypot(b[0]-P.start[0],b[1]-P.start[1])>6&&(P.moved=!0),se==="focus"){if(Ne=b,j){var le=rt(b[0],b[1]);j.fx=le[0],j.fy=le[1]}}else P.moved&&(tt(w,V),K=[.7*K[0]+.3*w/te,.7*K[1]+.3*V/te],$e!==null&&Ue(null));ue=!0}function qe(m){if(!(!P||m.pointerId!==P.id)){var b=gn(m),w=!P.moved&&m.timeStamp-P.startTime<500;if(m.timeStamp-P.lastTime>80&&(K=[0,0]),j&&(ie.alphaTarget(0),j.fx=null,j.fy=null,j=null),P=null,se==="focus"&&m.pointerType!=="mouse"&&(ve=0),m.type==="pointerup"&&w){var V=cn(Ee,b[0],b[1]);V&&jr(V.sim)}m.pointerType==="touch"&&Ue(null),ue=!0}}function lt(m){P||m.pointerType==="touch"||Ue(null)}function at(m){if(!(se!=="focus"||m.pointerType==="touch")&&!(P&&m.pointerId===P.id)){var b=W.getBoundingClientRect(),w=sr(ir(m.clientX,m.clientY,b.left,b.top,b.left+b.width,b.top+b.height),Nr);w===0&&ve===0||(Ne=[m.clientX-b.left,m.clientY-b.top],ve=w,ue=!0)}}function it(){P||(ve=0,ue=!0)}W.addEventListener("pointerdown",ot),W.addEventListener("pointermove",ut),W.addEventListener("pointerup",qe),W.addEventListener("pointercancel",qe),W.addEventListener("pointerleave",lt),window.addEventListener("pointermove",at,{passive:!0}),document.documentElement.addEventListener("mouseleave",it);var st=Un(),ct={nodes:Ee,links:Qn,hoveredId:null,options:fn,palette:pn,bounds:{width:$,height:q,padding:4}},ft=!1,dt=performance.now();function pt(m){if(!ft){var b=Math.min(Math.max((m||performance.now())-dt,0),50);if(dt=m||performance.now(),ie.alpha()>=ie.alphaMin()&&(ie.tick(),ue=!0),Gr(b)&&(ue=!0),j&&P){var w=rt(P.last[0],P.last[1]);j.fx=j.x=w[0],j.fy=j.y=w[1],ue=!0}ue&&(ue=!1,Ar(Ee,z,ne,qn),ct.hoveredId=$e,wr(ct,st),De.render(st)),requestAnimationFrame(pt)}}return pt(),function(){ft=!0,ie.stop(),W.removeEventListener("pointerdown",ot),W.removeEventListener("pointermove",ut),W.removeEventListener("pointerup",qe),W.removeEventListener("pointercancel",qe),W.removeEventListener("pointerleave",lt),window.removeEventListener("pointermove",at),document.documentElement.removeEventListener("mouseleave",it),De.destroy()}}var C=[],c=[],h=0;function y(){for(var g=0;g<C.length;g++)C[g]();C=[]}function A(){for(var g=0;g<c.length;g++)c[g]();c=[]}var E=[],k=[],T=null,x=null,M=null;function L(){A();for(var g=0;g<E.length;g++){E[g].classList.remove("active");var B=E[g].closest(".sidebar");B&&(B.style.zIndex="")}}function X(){for(var g=0;g<E.length;g++)if(E[g].classList.contains("active"))return!0;return!1}function pe(){A();for(var g=u(),B=0;B<E.length;B++){var O=E[B];O.classList.add("active");var N=O.closest(".sidebar");N&&(N.style.zIndex="1");var he=O.querySelector(".global-graph-container");he&&(function(re){F(re,g,void 0).then(function(Y){c.push(Y)}).catch(function(Y){console.error("[Graph] Global render error:",Y)})})(he)}}function Pe(){X()?L():pe()}function Xe(){y();var g=++h,B=u();s(B);for(var O=document.querySelectorAll(".graph-container"),N=0;N<O.length;N++)(function(he){F(he,B,g).then(function(re){g===h&&C.push(re)}).catch(function(re){console.error("[Graph] Local render error:",re)})})(O[N])}function we(g){var B=g.detail?g.detail.url:u();if(s(_e(B)),Xe(),E=Array.from(document.querySelectorAll(".global-graph-outer")),M)for(var O=0;O<k.length;O++)k[O].removeEventListener("click",M);k=Array.from(document.querySelectorAll(".global-graph-icon")),M=function(){Pe()};for(var O=0;O<k.length;O++)k[O].addEventListener("click",M);T&&document.removeEventListener("click",T),T=function(N){if(X()){var he=N.target.closest(".global-graph-container"),re=N.target.closest(".global-graph-icon");!he&&!re&&L()}},document.addEventListener("click",T),x&&document.removeEventListener("keydown",x),x=function(N){if(N.key==="Escape"){X()&&L();return}N.key==="g"&&(N.ctrlKey||N.metaKey)&&!N.shiftKey&&(N.preventDefault(),Pe())},document.addEventListener("keydown",x),X()&&pe()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){we({detail:{url:u()}})}):we({detail:{url:u()}}),document.addEventListener("prenav",function(){y(),A()}),document.addEventListener("nav",we),document.addEventListener("render",we);function R(){Xe(),X()&&pe()}document.addEventListener("themechange",R)}})();\n';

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
  lensMagnification: 5,
  lensReach: 50,
  lensInset: 24,
  lensHideScale: 0.9,
  lensLabelRadius: 160,
  lensSmoothing: 0.7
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