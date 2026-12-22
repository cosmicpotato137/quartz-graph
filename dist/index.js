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
var graph_default = ".graph > h3 {\n  font-size: 1rem;\n  margin: 0;\n}\n.graph > .graph-outer {\n  border-radius: 5px;\n  border: 1px solid var(--lightgray);\n  box-sizing: border-box;\n  height: 250px;\n  margin: 0.5em 0;\n  position: relative;\n  overflow: hidden;\n}\n.graph > .graph-outer > .global-graph-icon {\n  cursor: pointer;\n  background: none;\n  border: none;\n  color: var(--dark);\n  opacity: 0.5;\n  width: 24px;\n  height: 24px;\n  position: absolute;\n  padding: 0.2rem;\n  margin: 0.3rem;\n  top: 0;\n  right: 0;\n  border-radius: 4px;\n  background-color: transparent;\n  transition: background-color 0.5s ease;\n}\n.graph > .graph-outer > .global-graph-icon:hover {\n  background-color: var(--lightgray);\n}\n.graph > .graph-outer .graph-tags-toggle {\n  right: calc(24px + 0.3rem);\n}\n.graph > .global-graph-outer {\n  position: fixed;\n  z-index: 9999;\n  left: 0;\n  top: 0;\n  width: 100vw;\n  height: 100%;\n  backdrop-filter: blur(4px);\n  display: none;\n  overflow: hidden;\n}\n.graph > .global-graph-outer.active {\n  display: inline-block;\n}\n.graph > .global-graph-outer > .global-graph-container {\n  border: 1px solid var(--lightgray);\n  background-color: var(--light);\n  border-radius: 5px;\n  box-sizing: border-box;\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  width: min(80vw, 80vh);\n  height: min(80vw, 80vh);\n  max-width: 100vw;\n  max-height: 100vh;\n}\n@media all and (max-width: 800px) {\n  .graph > .global-graph-outer > .global-graph-container {\n    width: min(90vw, 80vh);\n    height: min(90vw, 80vh);\n  }\n}\n\n.graph-container {\n  width: 100%;\n  height: 100%;\n  position: relative;\n}\n\n.graph-tags-toggle {\n  cursor: pointer;\n  background: none;\n  border: none;\n  color: var(--dark);\n  opacity: 0.5;\n  width: 24px;\n  height: 24px;\n  position: absolute;\n  padding: 0.2rem;\n  margin: 0.3rem;\n  top: 0;\n  right: 0;\n  border-radius: 4px;\n  background-color: transparent;\n  transition: background-color 0.5s ease;\n}\n.graph-tags-toggle:hover {\n  background-color: var(--lightgray);\n}\n.graph-tags-toggle > svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.graph-tags-toggle .graph-tags-toggle-slash {\n  display: none;\n}\n.graph-tags-toggle[aria-pressed=true] .graph-tags-toggle-slash {\n  display: inline;\n}";

// src/components/scripts/graph.inline.ts
var graph_inline_default = 'var Jr=Object.defineProperty;var Zr=(e,t,r)=>t in e?Jr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var nt=(e,t,r)=>Zr(e,typeof t!="symbol"?t+"":t,r);var Au=Object.hasOwnProperty;var Rn,P,kn,Qr,Fe,Sn,Mn,Pn,Ct,ut,Ne,In,Lt,St,wt,eu,Gn={},at=[],tu=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,lt=Array.isArray;function le(e,t){for(var r in t)e[r]=t[r];return e}function Tt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Bt(e,t,r,i,u){var o={type:e,props:t,key:r,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:u??++kn,__i:-1,__u:0};return u==null&&P.vnode!=null&&P.vnode(o),o}function Le(e){return e.children}function ot(e,t){this.props=e,this.context=t}function we(e,t){if(t==null)return e.__?we(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?we(e):null}function nu(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,i=[],u=[],o=le({},t);o.__v=t.__v+1,P.vnode&&P.vnode(o),On(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,i,r??we(t),!!(32&t.__u),u),o.__v=t.__v,o.__.__k[o.__i]=o,ou(i,o,u),t.__e=t.__=null,o.__e!=r&&Nn(o)}}function Nn(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Nn(e)}function wn(e){(!e.__d&&(e.__d=!0)&&Fe.push(e)&&!it.__r++||Sn!=P.debounceRendering)&&((Sn=P.debounceRendering)||Mn)(it)}function it(){try{for(var e,t=1;Fe.length;)Fe.length>t&&Fe.sort(Pn),e=Fe.shift(),t=Fe.length,nu(e)}finally{Fe.length=it.__r=0}}function Wn(e,t,r,i,u,o,l,n,c,s,h){var f,a,p,m,_,x,d,F=i&&i.__k||at,v=t.length;for(c=ru(r,t,F,c,v),f=0;f<v;f++)(p=r.__k[f])!=null&&(a=p.__i!=-1&&F[p.__i]||Gn,p.__i=f,x=On(e,p,a,u,o,l,n,c,s,h),m=p.__e,p.ref&&a.ref!=p.ref&&(a.ref&&Rt(a.ref,null,p),h.push(p.ref,p.__c||m,p)),_==null&&m!=null&&(_=m),(d=!!(4&p.__u))||a.__k===p.__k?(c=Un(p,c,e,d),d&&a.__e&&(a.__e=null)):typeof p.type=="function"&&x!==void 0?c=x:m&&(c=m.nextSibling),p.__u&=-7);return r.__e=_,c}function ru(e,t,r,i,u){var o,l,n,c,s,h=r.length,f=h,a=0;for(e.__k=new Array(u),o=0;o<u;o++)(l=t[o])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[o]=Bt(null,l,null,null,null):lt(l)?l=e.__k[o]=Bt(Le,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[o]=Bt(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[o]=l,c=o+a,l.__=e,l.__b=e.__b+1,n=null,(s=l.__i=uu(l,r,c,f))!=-1&&(f--,(n=r[s])&&(n.__u|=2)),n==null||n.__v==null?(s==-1&&(u>h?a--:u<h&&a++),typeof l.type!="function"&&(l.__u|=4)):s!=c&&(s==c-1?a--:s==c+1?a++:(s>c?a--:a++,l.__u|=4))):e.__k[o]=null;if(f)for(o=0;o<h;o++)(n=r[o])!=null&&(2&n.__u)==0&&(n.__e==i&&(i=we(n)),jn(n,n));return i}function Un(e,t,r,i){var u,o;if(typeof e.type=="function"){for(u=e.__k,o=0;u&&o<u.length;o++)u[o]&&(u[o].__=e,t=Un(u[o],t,r,i));return t}e.__e!=t&&(i&&(t&&e.type&&!t.parentNode&&(t=we(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function uu(e,t,r,i){var u,o,l,n=e.key,c=e.type,s=t[r],h=s!=null&&(2&s.__u)==0;if(s===null&&n==null||h&&n==s.key&&c==s.type)return r;if(i>(h?1:0)){for(u=r-1,o=r+1;u>=0||o<t.length;)if((s=t[l=u>=0?u--:o++])!=null&&(2&s.__u)==0&&n==s.key&&c==s.type)return l}return-1}function Ln(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||tu.test(t)?r:r+"px"}function rt(e,t,r,i,u){var o,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(t in i)r&&t in r||Ln(e.style,t,"");if(r)for(t in r)i&&r[t]==i[t]||Ln(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(In,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=r,r?i?r[Ne]=i[Ne]:(r[Ne]=Lt,e.addEventListener(t,o?wt:St,o)):e.removeEventListener(t,o?wt:St,o);else{if(u=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Tn(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[ut]==null)t[ut]=Lt++;else if(t[ut]<r[Ne])return;return r(P.event?P.event(t):t)}}}function On(e,t,r,i,u,o,l,n,c,s){var h,f,a,p,m,_,x,d,F,v,y,A,S,G,E,M,L=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(c=!!(32&r.__u),o=[n=t.__e=r.__e]),(h=P.__b)&&h(t);e:if(typeof L=="function"){f=l.length;try{if(F=t.props,v=L.prototype&&L.prototype.render,y=(h=L.contextType)&&i[h.__c],A=h?y?y.props.value:h.__:i,r.__c?d=(a=t.__c=r.__c).__=a.__E:(v?t.__c=a=new L(F,A):(t.__c=a=new ot(F,A),a.constructor=L,a.render=iu),y&&y.sub(a),a.state||(a.state={}),a.__n=i,p=a.__d=!0,a.__h=[],a._sb=[]),v&&a.__s==null&&(a.__s=a.state),v&&L.getDerivedStateFromProps!=null&&(a.__s==a.state&&(a.__s=le({},a.__s)),le(a.__s,L.getDerivedStateFromProps(F,a.__s))),m=a.props,_=a.state,a.__v=t,p)v&&L.getDerivedStateFromProps==null&&a.componentWillMount!=null&&a.componentWillMount(),v&&a.componentDidMount!=null&&a.__h.push(a.componentDidMount);else{if(v&&L.getDerivedStateFromProps==null&&F!==m&&a.componentWillReceiveProps!=null&&a.componentWillReceiveProps(F,A),t.__v==r.__v||!a.__e&&a.shouldComponentUpdate!=null&&a.shouldComponentUpdate(F,a.__s,A)===!1){t.__v!=r.__v&&(a.props=F,a.state=a.__s,a.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(Q){Q&&(Q.__=t)}),at.push.apply(a.__h,a._sb),a._sb=[],a.__h.length&&l.push(a);break e}a.componentWillUpdate!=null&&a.componentWillUpdate(F,a.__s,A),v&&a.componentDidUpdate!=null&&a.__h.push(function(){a.componentDidUpdate(m,_,x)})}if(a.context=A,a.props=F,a.__P=e,a.__e=!1,S=P.__r,G=0,v)a.state=a.__s,a.__d=!1,S&&S(t),h=a.render(a.props,a.state,a.context),at.push.apply(a.__h,a._sb),a._sb=[];else do a.__d=!1,S&&S(t),h=a.render(a.props,a.state,a.context),a.state=a.__s;while(a.__d&&++G<25);a.state=a.__s,a.getChildContext!=null&&(i=le(le({},i),a.getChildContext())),v&&!p&&a.getSnapshotBeforeUpdate!=null&&(x=a.getSnapshotBeforeUpdate(m,_)),E=h!=null&&h.type===Le&&h.key==null?Xn(h.props.children):h,n=Wn(e,lt(E)?E:[E],t,r,i,u,o,l,n,c,s),a.base=t.__e,t.__u&=-161,a.__h.length&&l.push(a),d&&(a.__E=a.__=null)}catch(Q){if(l.length=f,t.__v=null,c||o!=null){if(Q.then){for(t.__u|=c?160:128;n&&n.nodeType==8&&n.nextSibling;)n=n.nextSibling;o!=null&&(o[o.indexOf(n)]=null),t.__e=n}else if(o!=null)for(M=o.length;M--;)Tt(o[M])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),Q.then||Hn(t),P.__e(Q,t,r)}}else o==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):n=t.__e=au(r.__e,t,r,i,u,o,l,c,s);return(h=P.diffed)&&h(t),128&t.__u?void 0:n}function Hn(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Hn))}function ou(e,t,r){for(var i=0;i<r.length;i++)Rt(r[i],r[++i],r[++i]);P.__c&&P.__c(t,e),e.some(function(u){try{e=u.__h,u.__h=[],e.some(function(o){o.call(u)})}catch(o){P.__e(o,u.__v)}})}function Xn(e){return typeof e!="object"||e==null||e.__b>0?e:lt(e)?e.map(Xn):e.constructor!==void 0?null:le({},e)}function au(e,t,r,i,u,o,l,n,c){var s,h,f,a,p,m,_,x=r.props||Gn,d=t.props,F=t.type;if(F=="svg"?u="http://www.w3.org/2000/svg":F=="math"?u="http://www.w3.org/1998/Math/MathML":u||(u="http://www.w3.org/1999/xhtml"),o!=null){for(s=0;s<o.length;s++)if((p=o[s])&&"setAttribute"in p==!!F&&(F?p.localName==F:p.nodeType==3)){e=p,o[s]=null;break}}if(e==null){if(F==null)return document.createTextNode(d);e=document.createElementNS(u,F,d.is&&d),n&&(P.__m&&P.__m(t,o),n=!1),o=null}if(F==null)x===d||n&&e.data==d||(e.data=d);else{if(o=F=="textarea"&&d.defaultValue!=null?null:o&&Rn.call(e.childNodes),!n&&o!=null)for(x={},s=0;s<e.attributes.length;s++)x[(p=e.attributes[s]).name]=p.value;for(s in x)p=x[s],s=="dangerouslySetInnerHTML"?f=p:s=="children"||s in d||s=="value"&&"defaultValue"in d||s=="checked"&&"defaultChecked"in d||rt(e,s,null,p,u);for(s in d)p=d[s],s=="children"?a=p:s=="dangerouslySetInnerHTML"?h=p:s=="value"?m=p:s=="checked"?_=p:n&&typeof p!="function"||x[s]===p||rt(e,s,p,x[s],u);if(h)n||f&&(h.__html==f.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(f&&(e.innerHTML=""),Wn(t.type=="template"?e.content:e,lt(a)?a:[a],t,r,i,F=="foreignObject"?"http://www.w3.org/1999/xhtml":u,o,l,o?o[0]:r.__k&&we(r,0),n,c),o!=null)for(s=o.length;s--;)Tt(o[s]);n&&F!="textarea"||(s="value",F=="progress"&&m==null?e.removeAttribute("value"):m!=null&&(m!==e[s]||F=="progress"&&!m||F=="option"&&m!=x[s])&&rt(e,s,m,x[s],u),s="checked",_!=null&&_!=e[s]&&rt(e,s,_,x[s],u))}return e}function Rt(e,t,r){try{if(typeof e=="function"){var i=typeof e.__u=="function";i&&e.__u(),i&&t==null||(e.__u=e(t))}else e.current=t}catch(u){P.__e(u,r)}}function jn(e,t,r){var i,u;if(P.unmount&&P.unmount(e),(i=e.ref)&&(i.current&&i.current!=e.__e||Rt(i,null,t)),(i=e.__c)!=null){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(o){P.__e(o,t)}i.base=i.__P=i.__n=null}if(i=e.__k)for(u=0;u<i.length;u++)i[u]&&jn(i[u],t,r||typeof e.type!="function");r||Tt(e.__e),e.__c=e.__=e.__e=void 0}function iu(e,t,r){return this.constructor(e,r)}Rn=at.slice,P={__e:function(e,t,r,i){for(var u,o,l;t=t.__;)if((u=t.__c)&&!u.__)try{if((o=u.constructor)&&o.getDerivedStateFromError!=null&&(u.setState(o.getDerivedStateFromError(e)),l=u.__d),u.componentDidCatch!=null&&(u.componentDidCatch(e,i||{}),l=u.__d),l)return u.__E=u}catch(n){e=n}throw e}},kn=0,Qr=function(e){return e!=null&&e.constructor===void 0},ot.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=le({},this.state),typeof e=="function"&&(e=e(le({},r),this.props)),e&&le(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),wn(this))},ot.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),wn(this))},ot.prototype.render=Le,Fe=[],Mn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Pn=function(e,t){return e.__v.__b-t.__v.__b},it.__r=0,Ct=Math.random().toString(8),ut="__d"+Ct,Ne="__a"+Ct,In=/(PointerCapture)$|Capture$/i,Lt=0,St=Tn(!1),wt=Tn(!0),eu=0;function me(e){let t=fu(cu(e,"index"),!0);return t.length===0?"/":t}function zn(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function kt(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Mt(e,t){let r=t??kt(),i=e.startsWith("/")?e:"/"+e;return r+i}function su(e,t){return e===t||e.endsWith("/"+t)}function cu(e,t){return su(e,t)&&(e=e.slice(0,-t.length)),e}function fu(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Vn(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function $n(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let i=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(i){let u=i[1]??"";return u.length===3&&(u=u.replace(/./g,"$&$&")),[parseInt(u.slice(0,2),16)/255,parseInt(u.slice(2,4),16)/255,parseInt(u.slice(4,6),16)/255]}return t}function Pt(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function du(e,t,r){let i=e.map((h,f)=>f).sort((h,f)=>(t[f]??0)-(t[h]??0)),u=new Array(e.length).fill(0),o=new Array(e.length).fill(0),l=0,n=0,c=0,s=0;for(let h of i){let f=e[h]??0,a=t[h]??0;l>0&&l+f>r&&(n+=c,l=0,c=0),u[h]=l,o[h]=n,l+=f,c=Math.max(c,a),s=Math.max(s,l)}return{x:u,y:o,width:s,height:n+c}}var st=4;function Yn(e,t,r,i,u,o=2){let l=document.createElement("canvas"),n=l.getContext("2d");if(!n)throw new Error("2D canvas unavailable for graph labels");let c=Math.min(4,Math.max(1,o)*Math.max(i,1));for(;;){let s=t*c;n.font=`${s}px ${r}`;let h=n.measureText("Mg"),f=h.fontBoundingBoxAscent||s*.8,a=h.fontBoundingBoxDescent||s*.25,p=Math.ceil(f+a),m=e.map(d=>Math.ceil(n.measureText(d).width)),_=du(m.map(d=>d+2*st),m.map(()=>p+2*st),u);if((_.width>u||_.height>u)&&c>.25){c*=.75;continue}l.width=Math.max(1,Math.min(u,_.width)),l.height=Math.max(1,Math.min(u,_.height)),n.font=`${s}px ${r}`,n.fillStyle="#fff",n.textBaseline="alphabetic";let x=e.map((d,F)=>{let v=(_.x[F]??0)+st,y=(_.y[F]??0)+st,A=m[F]??0;return n.fillText(d,v,y+f),{u0:v/l.width,v0:y/l.height,u1:(v+A)/l.width,v1:(y+p)/l.height,w:A/c,h:p/c}});return{canvas:l,rects:x,scale:c}}}var X={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7},We={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250};function Z(e,t,r){return Math.min(r,Math.max(t,e))}function It(e){return(Math.pow(.01,1-Z(e,0,1))-.01)/(1-.01)}function qn(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Kn(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Jn(e,t){return Z(Math.log2(e)+1-t,0,1)}function er(e){let{data:t,externalLinks:r,slug:i,depth:u,showTags:o,removeTags:l,nodeSize:n}=e,c=[],s=new Set,h=[],f=new Set(t.keys());function a(v,y){let A=v+`\n`+y;v===y||s.has(A)||(s.add(A),c.push({source:v,target:y}))}t.forEach((v,y)=>{for(let A of v.links??[]){let S=me(A);f.has(S)&&a(y,S)}if(o)for(let A of v.tags??[]){if(l.includes(A))continue;let S=me("tags/"+A);h.includes(S)||h.push(S),a(y,S)}});let p=new Map;for(let v in r){let y=me(v);if(f.has(y))for(let A of r[v]??[])!A||typeof A.url!="string"||(p.has(A.url)||p.set(A.url,A.text||A.url),a(y,A.url))}let m=new Map;for(let v of c)m.set(v.source,(m.get(v.source)??0)+1),m.set(v.target,(m.get(v.target)??0)+1);let _=new Set;if(u>=0){let v=[i],y=new Set([i]);for(let A=0;A<=u&&v.length>0;A++){let S=[];for(let G of v){_.add(G);for(let E of c)E.source===G&&!y.has(E.target)&&(y.add(E.target),S.push(E.target)),E.target===G&&!y.has(E.source)&&(y.add(E.source),S.push(E.source))}v=S}}else f.forEach(v=>_.add(v)),h.forEach(v=>_.add(v)),p.forEach((v,y)=>_.add(y));let x=[],d=new Map;_.forEach(v=>{let y=p.has(v),A=!y&&v.startsWith("tags/"),S=y?p.get(v)??v:A?"#"+v.substring(5):t.get(v)?.title||v,G={id:v,text:S,tags:A||y?[]:t.get(v)?.tags??[],external:y,tag:A,radius:Kn(m.get(v)??0,n)};x.push(G),d.set(v,G)});let F=[];for(let v of c){let y=d.get(v.source),A=d.get(v.target);y&&A&&F.push({source:y,target:A})}return{nodes:x,links:F,linkKeys:s}}function Gt(e,t,r,i){return e*(1-t*Math.max(r,i))}function Du(e,t){if(t.size===0)return[e];let r=[],i=[];for(let u of e)(t.has(u.id)?r:i).push(u);return[r,i].filter(u=>u.length>0)}function Zn(e,t,r){let i=e.map(o=>t.size===0||t.has(o.source.id)===t.has(o.target.id)),u=new Map;return e.forEach((o,l)=>{i[l]&&(u.set(o.source.id,(u.get(o.source.id)??0)+1),u.set(o.target.id,(u.get(o.target.id)??0)+1))}),e.map((o,l)=>i[l]?r/Math.min(u.get(o.source.id)??1,u.get(o.target.id)??1):0)}function Qn(e){let t=[],r=null,i=Math.random,u=[];function o(){u=(r??[t]).filter(n=>n.length>0).map(n=>{let c=e();return c.initialize?.(n,i),c})}let l=(n=>{for(let c of u)c(n)});return l.initialize=(n,c)=>{t=n,c&&(i=c),o()},l.setGroups=n=>{r=n,o()},l}function hu(e){let t=[],r=new Set,i=null,u=(o=>{let l=e*o;for(let n of t){let c=i!==null&&r.has(n.id)?i:null;n.vx=(n.vx??0)+((c?c[0]:0)-(n.x??0))*l,n.vy=(n.vy??0)+((c?c[1]:0)-(n.y??0))*l}});return u.initialize=o=>{t=o},u.setFocus=(o,l)=>{r=o,i=o.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},u}function tr(e,t,r){let i=Zn(t.links,new Set,r.linkStrength),u=e.forceLink(t.links).distance(r.linkDistance).strength((h,f)=>i[f]),o=Qn(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=hu(r.centreStrength),n=new Set,c=Qn(()=>e.forceCollide(h=>Math.max(60,h.radius)).strength(.5)),s=e.forceSimulation(t.nodes).force("charge",o).force("centre",l).force("link",u).force("collide",c);return s.isolate=h=>{n=new Set(h),l.setFocus(n,null);let f=h.size>0?Du(t.nodes,h):null;o.setGroups(f),c.setGroups(f),i=Zn(t.links,h,r.linkStrength),u.strength((a,p)=>i[p])},s.focusCentre=h=>{l.setFocus(n,h)},s}function nr(e,t,r){let i=Math.min(e.margin,e.width/2,e.height/2);return[Math.min(Math.max(t,i),e.width-i),Math.min(Math.max(r,i),e.height-i)]}function rr(e,t,r){let i=Math.min(e.margin,e.width/2,e.height/2),u=1/0;return t>1e-9?u=Math.min(u,(e.width-i-e.cx)/t):t<-1e-9&&(u=Math.min(u,(e.cx-i)/-t)),r>1e-9?u=Math.min(u,(e.height-i-e.cy)/r):r<-1e-9&&(u=Math.min(u,(e.cy-i)/-r)),Math.max(u,1e-6)}function ur(e){return Math.max(e.mode==="focus"?.05:1,e.magnification)}function or(e,t,r,i={x:0,y:0,scale:1}){let u=ur(e),o=t-e.cx,l=r-e.cy,n=Math.hypot(o,l);if(n<1e-9)return i.x=e.cx,i.y=e.cy,i.scale=u<1?1/u:u,i;let c=o/n,s=l/n,h=rr(e,c,s),f=n/h,a,p;if(e.mode==="focus"){f=Math.min(f,1);let m=(u-1)*f+1;a=u*f/m,p=u/(m*m)}else a=Math.tanh(u*f),p=u*(1-a*a);return i.x=e.cx+c*a*h,i.y=e.cy+s*a*h,i.scale=u<1?Math.pow(u,f-1):Math.sqrt(p*(a/f)),i}function ar(e,t,r){let i=ur(e),u=t-e.cx,o=r-e.cy,l=Math.hypot(u,o);if(l<1e-9)return[e.cx,e.cy];let n=u/l,c=o/l,s=rr(e,n,c),h;if(e.mode==="focus"){let f=Math.min(l/s,1);h=f/(i-(i-1)*f)}else{let f=Math.min(l/s,.999999999);h=Math.atanh(f)/i}return[e.cx+n*h*s,e.cy+c*h*s]}function ir(e,t){if(!(t>0))return 1;let r=2/3*t,i=Math.min(1,Math.max(0,(e-r)/(t-r)));return i*i*(3-2*i)}function lr(e,t,r,i,u,o){let l=Math.max(r-e,0,e-u),n=Math.max(i-t,0,t-o);return Math.hypot(l,n)}function sr(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}function cr(e,t){if(!(t>0))return 1;let r=Math.min(1,Math.max(0,(e-t)/(.5*t)));return 1-r*r*(3-2*r)}var Ue=`\nuniform vec3 u_view;   // zoom k, translate x, translate y (CSS pixels)\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 world) {\n  vec2 screen = world * u_view.x + u_view.yz;\n  vec2 clip = screen / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var fr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_c0;\nlayout(location = 5) in vec3 a_c1;\nlayout(location = 6) in vec3 a_tone;\nlayout(location = 7) in vec2 a_vis;\n${Ue}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_c0;\nflat out vec3 v_c1;\nflat out vec3 v_tone;\nflat out vec2 v_vis;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_c0 = a_c0;\n  v_c1 = a_c1;\n  v_tone = a_tone;\n  v_vis = a_vis;\n}`,dr=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_c0;\nflat in vec3 v_c1;\nflat in vec3 v_tone;\nflat in vec2 v_vis;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  vec3 col;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n    col = v_c0;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    // Node colour at each end, so links grow out of their nodes, easing into the link tone.\n    col = mix(mix(v_c0, v_c1, smoothstep(0.0, 1.0, h)), v_tone, 0.65 * (1.0 - flare));\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  outColor = vec4(col * w, w);\n}`,Dr=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,hr=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;       // CSS pixels\nuniform float u_pxPerWorld;  // device pixels per scene unit\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_pxPerWorld, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,pr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Ue}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Fr=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,mr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Ue}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,_r=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,vr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${Ue}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,gr=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Er=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Ue}\nout vec2 v_uv;\nflat out float v_alpha;\nvoid main() {\n  gl_Position = toClip(a_rect.xy + a_corner * a_rect.zw);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,br=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  outColor = vec4(u_color * a, a);\n}`;var xe=class{constructor(t,r=64){nt(this,"stride",t);nt(this,"data");nt(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Wt=18,Ut=8,Ot=9,Ht=12,Xt=9,xr=0,Ar=1,_e=.001,pu=5;function jt(){return{view:{k:1,x:0,y:0},membrane:null,lineHalfWidth:0,labelColor:[0,0,0],field:new xe(Wt),lines:new xe(Ut),arrows:new xe(Ot),nodes:new xe(Ht),labels:new xe(Xt)}}function ct(e){return Math.sqrt(Math.min(e,2))}var Fu={hideScale:0,labelRadius:0,labelStrength:0};function zt(e,t,r,i=Fu){let u=ct(t.k);for(let o of e){let l=o.screen;or(r,(o.sim.x??0)*t.k+t.x,(o.sim.y??0)*t.k+t.y,l),l.visibility=ir(l.scale,i.hideScale),l.scale*=u;let n=cr(Math.hypot(l.x-r.cx,l.y-r.cy),i.labelRadius);l.labelRange=1+(n-1)*i.labelStrength}}function Oe(e){return e<=1?e:Math.sqrt(e)}function yr(e,t,r,i,u=new Map){if(u.clear(),!(i>0))return u;for(let o of e){if(o.screen.visibility<=_e)continue;let l=Math.hypot(o.screen.x-t,o.screen.y-r)-o.sim.radius*o.screen.scale,n=Math.max(0,l)/i;n>=1||u.set(o.sim.id,1-n*n*(3-2*n))}return u}function Cr(e,t,r){let i=new Set;for(let u of t)u.active=r!==null&&(u.source.sim.id===r||u.target.sim.id===r),u.active&&(i.add(u.source.sim.id),i.add(u.target.sim.id));r!==null&&i.add(r);for(let u of e)u.active=i.has(u.sim.id)}function ft(e,t,r){let i=null,u=1/0;for(let o of e){if(o.screen.visibility<.5)continue;let l=Math.hypot(t-o.screen.x,r-o.screen.y);l<o.sim.radius*o.screen.scale+4&&l<u&&(i=o,u=l)}return i}function ie(e,t,r){e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2]}function Br(e,t=jt()){let{nodes:r,links:i,hoveredId:u,options:o,palette:l}=e,n=u!==null,c=f=>f.sim.radius*f.screen.scale;t.labelColor=l.dark,t.field.reset(),t.lines.reset(),t.arrows.reset(),t.nodes.reset(),t.labels.reset();let s=f=>n&&o.focusOnHover&&!f.active;if(o.organic){let f=a=>s(a)?Pt(a.color,l.light,.8):a.color;t.membrane={blend:pu*o.organicBlend,edgeWidth:Math.max(o.linkThickness,.5)/2,glow:o.organicGlow},t.lineHalfWidth=0;for(let a of r){let p=a.screen.visibility;if(p<=_e)continue;let m=t.field.alloc(),_=t.field.data,x=c(a),d=f(a);_[m]=0,_[m+1]=a.screen.x,_[m+2]=a.screen.y,_[m+3]=a.screen.x,_[m+4]=a.screen.y,_[m+5]=x,_[m+6]=x,ie(_,m+7,d),ie(_,m+10,d),ie(_,m+13,d),_[m+16]=p,_[m+17]=p}for(let a of i){if(!a.drawLine)continue;let p=a.source,m=a.target;if(p.screen.visibility<=_e&&m.screen.visibility<=_e)continue;let _=a.active?l.gray:l.lightgray;n&&!a.active&&(_=Pt(_,l.light,.8));let x=t.field.alloc(),d=t.field.data;d[x]=1,d[x+1]=p.screen.x,d[x+2]=p.screen.y,d[x+3]=m.screen.x,d[x+4]=m.screen.y,d[x+5]=c(p)*.55,d[x+6]=c(m)*.55,ie(d,x+7,f(p)),ie(d,x+10,f(m)),ie(d,x+13,_),d[x+16]=p.screen.visibility,d[x+17]=m.screen.visibility}}else if(t.membrane=null,t.lineHalfWidth=o.linkThickness/2,o.linkThickness>0)for(let f=0;f<2;f++){let a=f===1,p=a?l.gray:l.lightgray,m=n&&!a?.2:1;for(let _ of i){if(_.active!==a||!_.drawLine)continue;let x=Math.min(_.source.screen.visibility,_.target.screen.visibility);if(x<=_e)continue;let d=t.lines.alloc(),F=t.lines.data;F[d]=_.source.screen.x,F[d+1]=_.source.screen.y,F[d+2]=_.target.screen.x,F[d+3]=_.target.screen.y,ie(F,d+4,p),F[d+7]=m*x}}if(o.arrows){let f=2*Math.sqrt(o.linkThickness);for(let a=0;a<2;a++){let p=a===1,m=n&&!p?.2:1;for(let _ of i){if(_.active!==p)continue;let x=_.source.screen,d=_.target.screen,F=Math.min(x.visibility,d.visibility);if(F<=_e)continue;let v=d.x-x.x,y=d.y-x.y,A=Math.hypot(v,y),S=c(_.target)+1;if(!(A>S+4*f))continue;let G=v/A,E=y/A,M=t.arrows.alloc(),L=t.arrows.data;L[M]=d.x-G*S,L[M+1]=d.y-E*S,L[M+2]=G,L[M+3]=E,L[M+4]=f,ie(L,M+5,l.gray),L[M+8]=m*F}}}for(let f of r){let a=f.screen.visibility;if(a<=_e)continue;let p=c(f),m=t.nodes.alloc(),_=t.nodes.data;_[m]=f.screen.x,_[m+1]=f.screen.y,_[m+2]=p,_[m+3]=f.shape,ie(_,m+4,f.fill),ie(_,m+7,f.stroke),_[m+10]=p*f.strokeFactor,_[m+11]=(s(f)?.2:1)*a}let h=null;for(let f of r){if(f.sim.id===u){h=f;continue}if(n){f.active&&Nt(t,f,Math.max(Oe(f.screen.scale),1),1,e.bounds);continue}let a=Jn(f.screen.scale,o.textFadeThreshold)*f.screen.visibility*f.screen.labelRange;a>_e&&Nt(t,f,Oe(f.screen.scale),a,e.bounds)}if(h){let f=Math.max(Oe(h.screen.scale),1);Nt(t,h,f,1,e.bounds)}return t}function Nt(e,t,r,i,u){let o=t.label;if(!o||o.w<=0)return;let l=o.w*r,n=o.h*r,c=t.sim.radius*t.screen.scale,s=t.screen.x-l/2,h=t.screen.y+c+5*r;if(u){let p=u.padding;s=Math.min(Math.max(s,p),Math.max(p,u.width-p-l)),h+n>u.height-p&&(h=t.screen.y-c-5*r-n),h=Math.max(h,p)}let f=e.labels.alloc(),a=e.labels.data;a[f]=s,a[f+1]=h,a[f+2]=l,a[f+3]=n,a[f+4]=o.u0,a[f+5]=o.v0,a[f+6]=o.u1,a[f+7]=o.v1,a[f+8]=i}var _u=["u_view","u_size"];function Sr(e,t,r){let i=e.createProgram();if(!i)throw new Error("could not create a WebGL program");for(let[u,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let l=e.createShader(u);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,o),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(i,l),e.deleteShader(l)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(i));return i}function wr(e,t,r){let i={};for(let u of r)i[u]=e.getUniformLocation(t,u);return i}function Lr(e,t,r){let i=[];function u(d){let F=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,F),e.bufferData(e.ARRAY_BUFFER,new Float32Array(d),e.STATIC_DRAW),i.push(F),F}let o=u([-1,-1,1,-1,-1,1,1,1]),l=u([0,0,1,0,0,1,1,1]),n=u([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function c(d,F,v,y,A,S){let G=Sr(e,d,F),E=e.createVertexArray();e.bindVertexArray(E),e.bindBuffer(e.ARRAY_BUFFER,v),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let M=e.createBuffer();i.push(M),e.bindBuffer(e.ARRAY_BUFFER,M);for(let[L,Q,He]of A)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,Q,e.FLOAT,!1,y*4,He*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:G,vao:E,instances:M,u:wr(e,G,[..._u,...S])}}let s=c(pr,Fr,o,Ut,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),h=c(mr,_r,n,Ot,[[1,4,0],[2,1,4],[3,4,5]],[]),f=c(vr,gr,o,Ht,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),a=c(Er,br,l,Xt,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color"]),p=e.createTexture();e.bindTexture(e.TEXTURE_2D,p),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let m=null,_=null,x=null;if(e.getExtension("EXT_color_buffer_float")){let d=e.createTexture();e.bindTexture(e.TEXTURE_2D,d),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let F=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,F),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,d,0);let v=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),v){_={fbo:F,texture:d},m=c(fr,dr,o,Wt,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,3,10],[6,3,13],[7,2,16]],["u_pad","u_blend","u_edge"]);let y=Sr(e,Dr,hr);x={program:y,vao:e.createVertexArray(),u:wr(e,y,["u_field","u_blend","u_pxPerWorld","u_glow"])}}else e.deleteFramebuffer(F),e.deleteTexture(d)}return{buffers:i,field:m,fieldTarget:_,composite:x,line:s,arrow:h,node:f,label:a,atlas:p}}function vu(e,t){for(let r of t.buffers)e.deleteBuffer(r);for(let r of[t.field,t.line,t.arrow,t.node,t.label])r&&(e.deleteProgram(r.program),e.deleteVertexArray(r.vao));t.composite&&(e.deleteProgram(t.composite.program),e.deleteVertexArray(t.composite.vao)),t.fieldTarget&&(e.deleteFramebuffer(t.fieldTarget.fbo),e.deleteTexture(t.fieldTarget.texture)),e.deleteTexture(t.atlas)}function Tr(e,t,r,i){let u=Math.max(1,Math.round(t*i)),o=Math.max(1,Math.round(r*i));e.width=u,e.height=o,e.style.width=t+"px",e.style.height=r+"px";let l=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!l)return null;let n=l,c=Lr(n,u,o),s=null,h=!1;function f(){!c||!s||(n.bindTexture(n.TEXTURE_2D,c.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,s),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE))}function a(d){d.preventDefault(),c=null}function p(){if(!h)try{c=Lr(n,u,o),f(),x.onRestored?.()}catch(d){console.error("[Graph] Could not restore WebGL:",d)}}e.addEventListener("webglcontextlost",a),e.addEventListener("webglcontextrestored",p);function m(d,F){n.bindBuffer(n.ARRAY_BUFFER,d.instances),n.bufferData(n.ARRAY_BUFFER,F.view(),n.DYNAMIC_DRAW)}function _(d,F){n.useProgram(d.program),n.uniform3f(d.u.u_view??null,F.view.k,F.view.x,F.view.y),n.uniform2f(d.u.u_size??null,t,r)}let x={canvas:e,get organicSupported(){return!!c?.field},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(d){s=d,f()},render(d){if(h||!c||n.isContextLost())return;let F=c,v=d.view.k,y=1/(v*i);n.viewport(0,0,u,o);let A=d.membrane,S=!!(A&&F.field&&F.fieldTarget&&F.composite)&&d.field.count>0,G=Math.max(A?.blend??0,.001);if(S&&A&&F.field&&F.fieldTarget){n.bindFramebuffer(n.FRAMEBUFFER,F.fieldTarget.fbo),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT);let E=F.field;m(E,d.field),_(E,d),n.uniform1f(E.u.u_pad??null,7*G+2/v),n.uniform1f(E.u.u_blend??null,G),n.uniform1f(E.u.u_edge??null,A.edgeWidth),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(E.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,d.field.count)}if(n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),S&&A&&F.composite&&F.fieldTarget){let E=F.composite;n.useProgram(E.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,F.fieldTarget.texture),n.uniform1i(E.u.u_field??null,0),n.uniform1f(E.u.u_blend??null,G),n.uniform1f(E.u.u_pxPerWorld??null,v*i),n.uniform1f(E.u.u_glow??null,A.glow),n.bindVertexArray(E.vao),n.drawArrays(n.TRIANGLES,0,3)}if(d.lines.count>0){let E=F.line;m(E,d.lines),_(E,d),n.uniform1f(E.u.u_halfWidth??null,d.lineHalfWidth),n.uniform1f(E.u.u_aa??null,y),n.bindVertexArray(E.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,d.lines.count)}if(d.arrows.count>0){let E=F.arrow;m(E,d.arrows),_(E,d),n.bindVertexArray(E.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,d.arrows.count)}if(d.nodes.count>0){let E=F.node;m(E,d.nodes),_(E,d),n.uniform1f(E.u.u_aa??null,y),n.bindVertexArray(E.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,d.nodes.count)}if(d.labels.count>0&&s){let E=F.label;m(E,d.labels),_(E,d),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,F.atlas),n.uniform1i(E.u.u_atlas??null,0);let M=d.labelColor;n.uniform3f(E.u.u_color??null,M[0],M[1],M[2]),n.bindVertexArray(E.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,d.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){h||(h=!0,e.removeEventListener("webglcontextlost",a),e.removeEventListener("webglcontextrestored",p),c&&!n.isContextLost()&&vu(n,c),c=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return x}(function(){var e=.0078125,t=8,r=.01,i=.1;function u(c,s){return typeof c=="number"&&isFinite(c)?c:s}function o(){var c=zn(),s=kt();return s&&c.startsWith(s.replace(/^\\//,""))&&(c=c.slice(s.replace(/^\\//,"").length),c.startsWith("/")&&(c=c.slice(1))),c}function l(c){var s=document.querySelector(\'script[src="\'+c+\'"]\');return s?Promise.resolve():new Promise(function(h,f){var a=document.createElement("script");a.src=c,a.crossOrigin="anonymous",a.onload=h,a.onerror=f,document.head.appendChild(a)})}l("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){n()}).catch(function(c){console.error("[Graph] Failed to load libraries:",c);for(var s=document.querySelectorAll(".graph-container"),h=0;h<s.length;h++)s[h].textContent="Graph could not load. Check your network connection.",s[h].style.display="flex",s[h].style.alignItems="center",s[h].style.justifyContent="center",s[h].style.color="var(--gray)",s[h].style.fontSize="0.9rem"});function n(){var c=window.d3;if(!c){console.error("[Graph] Libraries not loaded");return}var s="graph-visited",h="graph-hide-tags",f=!1;try{f=localStorage.getItem(h)==="true"}catch{}function a(){return f}function p(b){f=b;try{localStorage.setItem(h,b?"true":"false")}catch{}}function m(){ht(),Ae()&&Ve()}var _=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function x(b,T){var B=document.createElement("button");B.type="button",B.className="graph-tags-toggle",B.innerHTML=_,B.setAttribute("aria-pressed",T?"true":"false"),B.setAttribute("aria-label","Hide tags"),B.title=T?"Show tags":"Hide tags",B.addEventListener("click",function(k){k.stopPropagation(),p(!a()),m()}),b.appendChild(B)}var d=null;function F(){return d||(d=fetch(Mt("static/graphExternalLinks.json")).then(function(b){return b.ok?b.json():{}}).catch(function(b){return console.warn("[Graph] Could not load external links:",b),{}})),d}function v(){return new Set(JSON.parse(localStorage.getItem(s)||"[]"))}function y(b){var T=v();T.add(b),localStorage.setItem(s,JSON.stringify(Array.from(T)))}function A(b,T){if(!b)return T;var B=document.createElement("div");B.style.color=b,B.style.position="absolute",B.style.visibility="hidden",document.body.appendChild(B);var k=getComputedStyle(B).color;return B.remove(),k||T}function S(b){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(b).catch(function(){}),new Promise(function(T){setTimeout(T,1500)})])}function G(b,T){b.textContent=T,b.style.display="flex",b.style.alignItems="center",b.style.justifyContent="center",b.style.fontSize="0.9rem"}async function E(b,T,B){var k=me(T);k===""&&(k="index");var ce=v();Vn(b);function te(){return B!==void 0&&B!==Q}if(te())return function(){};var j=JSON.parse(b.dataset.cfg||"{}"),N=j.display||{},Ye=j.forces||{},kr=j.drag,$t=u(j.scale,1),Mr=u(j.fontSize,.6),Pr=!!j.focusOnHover,pt={organic:typeof N.organic=="boolean"?N.organic:X.organic,organicBlend:Z(u(N.organicBlend,X.organicBlend),.05,10),organicGlow:Z(u(N.organicGlow,X.organicGlow),0,1),linkThickness:Math.max(0,u(N.linkThickness,X.linkThickness)),arrows:typeof N.arrows=="boolean"?N.arrows:X.arrows,textFadeThreshold:u(N.textFadeThreshold,X.textFadeThreshold),focusOnHover:Pr},Ft;try{var Yt=await fetchData;Ft=new Map;for(var qt in Yt)Ft.set(me(qt),Yt[qt])}catch(D){return console.error("[Graph] Error loading data:",D),function(){}}var Kt=!!j.showTags&&j.tagToggle!==!1,Jt=Kt&&a(),Zt={};if(j.showExternalLinks!==!1&&(Zt=await F()||{}),te())return function(){};var ne=er({data:Ft,externalLinks:Zt,slug:k,depth:j.depth,showTags:j.showTags&&!Jt,removeTags:j.removeTags||[],nodeSize:Math.max(0,u(N.nodeSize,X.nodeSize))}),ve=ne.nodes,ye=Math.max(0,u(Ye.linkDistance,We.linkDistance)),Ir=qn(u(Ye.repelForce,We.repelForce)),W=tr(c,ne,{centreStrength:It(u(Ye.centreForce,We.centreForce)),chargeStrength:Ir,linkStrength:It(u(Ye.linkForce,We.linkForce)),linkDistance:ye}),Gr=W.force("link");W.stop();var Qt=getComputedStyle(document.documentElement);function Ce(D,g){return $n(A(Qt.getPropertyValue(D).trim(),g))}var Nr=Ce("--secondary","#c792ea"),Wr=Ce("--tertiary","#82aaff"),mt={gray:Ce("--gray","#6c6c6c"),lightgray:Ce("--lightgray","#d4d4d4"),dark:Ce("--dark","#1a1a1a"),light:Ce("--light","#f5f5f5")},en=Qt.getPropertyValue("--bodyFont").trim()||"sans-serif",tn=Mr*15;if(await S(tn+"px "+en),te())return W.stop(),function(){};var Y=b.offsetWidth,q=b.offsetHeight||250,nn=window.devicePixelRatio||1,U=document.createElement("canvas");U.style.display="block",U.style.touchAction="none",b.appendChild(U);var fe=null;try{fe=Tr(U,Y,q,nn)}catch(D){console.error("[Graph] Could not set up WebGL2:",D)}if(!fe)return W.stop(),U.remove(),G(b,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};pt.organic=pt.organic&&fe.organicSupported,Kt&&x(b,Jt);var ae=N.lens==="focus"||N.lens==="scroll"?N.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Be=Z(u(N.lensMagnification,X.lensMagnification),1,16),Ur=Math.max(0,u(N.lensReach,X.lensReach)),Or=Z(u(N.lensPull,X.lensPull),0,.9),_t=Z(u(N.lensLinkPull,X.lensLinkPull),0,.9),Hr=Math.max(0,u(N.lensLinkPullRadius,X.lensLinkPullRadius)),Xr=Math.min(.9,_t*1.8),rn=Z(u(N.lensInset,X.lensInset),0,Math.min(Y,q)/3),vt={hideScale:Z(u(N.lensHideScale,X.lensHideScale),0,1),labelRadius:Math.max(0,u(N.lensLabelRadius,X.lensLabelRadius)),labelStrength:1},jr=1-Z(u(N.lensSmoothing,X.lensSmoothing),0,.95),un=Yn(ve.map(function(D){return D.text}),tn,en,nn,fe.maxTextureSize,Oe(Be*ct(2)));fe.setLabelAtlas(un.canvas);for(var ee=[],qe=new Map,Re=null,Ke=0;Ke<ve.length;Ke++){var re=ve[Ke],gt=re.id===k||re.external?Nr:ce.has(re.id)||re.tag?Wr:mt.gray,on=re.tag||re.external,an={sim:re,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:re.external?Ar:xr,fill:on?mt.light:gt,stroke:gt,strokeFactor:on?.25:0,color:gt,label:un.rects[Ke],active:!1};ee.push(an),qe.set(re.id,an),re.id===k&&(Re=re)}var ln=ne.links.map(function(D){var g=ne.linkKeys.has(D.target.id+`\n`+D.source.id);return{source:qe.get(D.source.id),target:qe.get(D.target.id),drawLine:!(g&&D.source.id.localeCompare(D.target.id)<0),active:!1}}),z={mode:ae,width:Y,height:q,margin:rn,cx:Y/2,cy:q/2,magnification:ae==="focus"?1:Be},ke=[Y/2,q/2],Se=z.magnification,de=Se,De=ae==="focus"?0:1,he=De,Je=new Map,Me=ne.links.map(function(){return ye}),Et=Me.slice(),Pe=!0,O={k:1,x:Y/2,y:q/2},bt=!0,ge=null,K=[0,0];function sn(){for(var D={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},g=0;g<ve.length;g++){var C=ve[g];C.x<D.minX&&(D.minX=C.x),C.x>D.maxX&&(D.maxX=C.x),C.y<D.minY&&(D.minY=C.y),C.y>D.maxY&&(D.maxY=C.y)}return D}function xt(){if(Re&&isFinite(Re.x))return[Re.x,Re.y];var D=sn();return isFinite(D.minX)?[(D.minX+D.maxX)/2,(D.minY+D.maxY)/2]:[0,0]}function cn(D,g){var C=2*(rn+Math.min(g,Math.min(Y,q)/8)),w=Math.max(Y-C,1)/Math.max(D.maxX-D.minX,1),H=Math.max(q-C,1)/Math.max(D.maxY-D.minY,1);return Z(Math.min(w,H,1)*$t,e,t)}function zr(){var D=sn();if(!isFinite(D.minX))return{k:1,x:Y/2,y:q/2};if(ae==="focus"){for(var g=cn(D,0),C=0,w=0;w<ve.length;w++)C=Math.max(C,ve[w].radius);return g=cn(D,C*ct(g)),{k:g,x:Y/2-g*(D.minX+D.maxX)/2,y:q/2-g*(D.minY+D.maxY)/2}}for(var H=0,V=0;V<ne.links.length;V++){var oe=ne.links[V];H+=Math.hypot(oe.target.x-oe.source.x,oe.target.y-oe.source.y)}var pe=ne.links.length>0?H/ne.links.length:100,Ee=Z(.25*Math.min(Y,q)/(Be*Math.max(pe,1))*$t,e,t),be=ge||xt();return{k:Ee,x:Y/2-Ee*be[0],y:q/2-Ee*be[1]}}function Vr(D){var g=bt?1:1-Math.pow(1-jr,D/16.666666666666668),C=zr(),w=!1;if(bt)O=C,w=!0;else if(!(I||J!==null)){var H=.15,V=O.k+(C.k-O.k)*H,oe,pe;if(ae==="scroll"){var Ee=ge||xt();oe=Y/2-V*Ee[0],pe=q/2-V*Ee[1]}else oe=O.x+(C.x-O.x)*H,pe=O.y+(C.y-O.y)*H;w=Math.abs(V-O.k)>O.k*1e-4||Math.abs(oe-O.x)>.01||Math.abs(pe-O.y)>.01,O={k:V,x:oe,y:pe}}if(ae==="focus"){var be=nr(z,ke[0],ke[1]),An=I?1:g,yn=z.cx+(be[0]-z.cx)*An,Cn=z.cy+(be[1]-z.cy)*An,et=De+(he-De)*g;Math.abs(et-he)<.001&&(et=he);var tt=Se+(de-Se)*g;Math.abs(tt-de)<.001&&(tt=de),(Math.abs(yn-z.cx)>.01||Math.abs(Cn-z.cy)>.01||et!==De||tt!==Se)&&(w=!0),z.cx=yn,z.cy=Cn,De=et,Se=tt,z.magnification=Se,vt.labelStrength=De}else if(!R&&(K[0]!==0||K[1]!==0)){fn(K[0]*D,K[1]*D);var Bn=Math.pow(.94,D/16);K[0]*=Bn,K[1]*=Bn,Math.hypot(K[0],K[1])<.01&&(K=[0,0]),w=!0}return bt=!1,w}function fn(D,g){ge||(ge=xt());var C=1/(O.k*Be);ge=[ge[0]-D*C,ge[1]-g*C]}function At(D,g){var C=ar(z,D,g);return[(C[0]-O.x)/O.k,(C[1]-O.y)/O.k]}var J=null,ue=!0,R=null,I=null,$=null,Ze=new Set,Ie=null;fe.onRestored=function(){ue=!0};function $r(){$&&$!==I&&($.fx=null,$.fy=null),$=null}function dn(){if(J!==null){var D=qe.get(J);$=D?D.sim:null}$&&$!==I&&($.fx=$.x,$.fy=$.y)}function Ge(D){if(D!==J){$r(),J=D,dn(),Cr(ee,ln,D),Ze.clear();for(var g=0;g<ee.length;g++)ee[g].active&&Ze.add(ee[g].sim.id);W.isolate(Ze),Dn(),W.alpha(Math.max(W.alpha(),.2)),I||W.alphaTarget(D!==null?.18:0),Pe=!0,U.style.cursor=D!==null?"pointer":"",ue=!0}}function Dn(){if(J===null||!Ie){W.focusCentre(null);return}W.focusCentre(At(Ie[0],Ie[1]))}function Yr(D){D.external?window.open(D.id,"_blank","noopener,noreferrer"):window.location.href=Mt(D.id)}function yt(D){var g=U.getBoundingClientRect();return[D.clientX-g.left,D.clientY-g.top]}function qr(D){var g=ft(ee,D[0],D[1]);return g?g.sim.id:null}function hn(D){if(!(R||D.pointerType==="mouse"&&D.button!==0)){var g=yt(D);Ie=g;var C=ft(ee,g[0],g[1]);if(R={id:D.pointerId,start:g,last:g,lastTime:D.timeStamp,startTime:D.timeStamp,moved:!1},K=[0,0],U.setPointerCapture)try{U.setPointerCapture(D.pointerId)}catch{}ae==="focus"&&(ke=g,he=1,de=Be,C&&kr&&(I=C.sim,I.fx=I.x,I.fy=I.y,W.alpha(Math.max(W.alpha(),.3)).alphaTarget(.3))),Ge(C?C.sim.id:null)}}function pn(D){var g=yt(D);if(Ie=g,!R||D.pointerId!==R.id){if(D.pointerType==="touch")return;Ge(qr(g));return}var C=g[0]-R.last[0],w=g[1]-R.last[1],H=Math.max(D.timeStamp-R.lastTime,1);if(R.last=g,R.lastTime=D.timeStamp,Math.hypot(g[0]-R.start[0],g[1]-R.start[1])>6&&(R.moved=!0),ae==="focus"){if(ke=g,I){var V=At(g[0],g[1]);I.fx=V[0],I.fy=V[1]}}else R.moved&&(fn(C,w),K=[.7*K[0]+.3*C/H,.7*K[1]+.3*w/H],J!==null&&Ge(null));ue=!0}function Qe(D){if(!(!R||D.pointerId!==R.id)){var g=yt(D),C=!R.moved&&D.timeStamp-R.startTime<500;if(D.timeStamp-R.lastTime>80&&(K=[0,0]),I&&(W.alphaTarget(0),I.fx=null,I.fy=null,I=null),dn(),J!==null&&W.alphaTarget(.18),R=null,ae==="focus"&&D.pointerType!=="mouse"&&(he=0,de=1),D.type==="pointerup"&&C){var w=ft(ee,g[0],g[1]);w&&Yr(w.sim)}D.pointerType==="touch"&&Ge(null),ue=!0}}function Fn(D){R||D.pointerType==="touch"||Ge(null)}function mn(D){if(!(ae!=="focus"||D.pointerType==="touch")&&!(R&&D.pointerId===R.id)){var g=U.getBoundingClientRect(),C=lr(D.clientX,D.clientY,g.left,g.top,g.left+g.width,g.top+g.height),w=C>0?1-Or*sr(C,Ur):Be,H=C>0?0:1;w===de&&w===1&&H===he||(ke=[D.clientX-g.left,D.clientY-g.top],de=w,he=H,ue=!0)}}function _n(){R||(he=0,de=1,ue=!0)}U.addEventListener("pointerdown",hn),U.addEventListener("pointermove",pn),U.addEventListener("pointerup",Qe),U.addEventListener("pointercancel",Qe),U.addEventListener("pointerleave",Fn),window.addEventListener("pointermove",mn,{passive:!0}),document.documentElement.addEventListener("mouseleave",_n);var vn=jt(),gn={nodes:ee,links:ln,hoveredId:null,options:pt,palette:mt,bounds:{width:Y,height:q,padding:4}};function Kr(){if(Pe){Pe=!1;var D=J!==null;Je.clear(),!D&&_t>0&&De>0&&(zt(ee,O,z,vt),yr(ee,z.cx,z.cy,Hr,Je));for(var g=_t*De,C=0,w=0;w<ne.links.length;w++){var H=ne.links[w],V=ye;if(D){var oe=H.source.id===J||H.target.id===J;oe&&(V=Gt(ye,Xr,1,0))}else V=Gt(ye,g,Je.get(H.source.id)||0,Je.get(H.target.id)||0);Et[w]=V,C=Math.max(C,Math.abs(V-Me[w]))}if(C>r*Math.max(ye,1)){var pe=Me;Me=Et,Et=pe,Gr.distance(function(Ee,be){return Me[be]}),W.alpha()<i&&W.alpha(i)}}}var En=!1,bn=performance.now();function xn(D){if(!En){var g=Math.min(Math.max((D||performance.now())-bn,0),50);if(bn=D||performance.now(),Vr(g)&&(ue=!0,Pe=!0),Kr(),J!==null&&Dn(),W.alpha()>=W.alphaMin()&&(W.tick(),ue=!0,Pe=!0),I&&R){var C=At(R.last[0],R.last[1]);I.fx=I.x=C[0],I.fy=I.y=C[1],ue=!0}ue&&(ue=!1,zt(ee,O,z,vt),gn.hoveredId=J,Br(gn,vn),fe.render(vn)),requestAnimationFrame(xn)}}return xn(),function(){En=!0,$&&($.fx=null,$.fy=null),Ze.clear(),W.stop(),U.removeEventListener("pointerdown",hn),U.removeEventListener("pointermove",pn),U.removeEventListener("pointerup",Qe),U.removeEventListener("pointercancel",Qe),U.removeEventListener("pointerleave",Fn),window.removeEventListener("pointermove",mn),document.documentElement.removeEventListener("mouseleave",_n),fe.destroy()}}var M=[],L=[],Q=0;function He(){for(var b=0;b<M.length;b++)M[b]();M=[]}function dt(){for(var b=0;b<L.length;b++)L[b]();L=[]}var se=[],Te=[],Xe=null,je=null,ze=null;function Dt(){dt();for(var b=0;b<se.length;b++){se[b].classList.remove("active");var T=se[b].closest(".sidebar");T&&(T.style.zIndex="")}}function Ae(){for(var b=0;b<se.length;b++)if(se[b].classList.contains("active"))return!0;return!1}function Ve(){dt();for(var b=o(),T=0;T<se.length;T++){var B=se[T];B.classList.add("active");var k=B.closest(".sidebar");k&&(k.style.zIndex="1");var ce=B.querySelector(".global-graph-container");ce&&(function(te){E(te,b,void 0).then(function(j){L.push(j)}).catch(function(j){console.error("[Graph] Global render error:",j)})})(ce)}}function Vt(){Ae()?Dt():Ve()}function ht(){He();var b=++Q,T=o();y(T);for(var B=document.querySelectorAll(".graph-container"),k=0;k<B.length;k++)(function(ce){E(ce,T,b).then(function(te){b===Q&&M.push(te)}).catch(function(te){console.error("[Graph] Local render error:",te)})})(B[k])}function $e(b){var T=b.detail?b.detail.url:o();if(y(me(T)),ht(),se=Array.from(document.querySelectorAll(".global-graph-outer")),ze)for(var B=0;B<Te.length;B++)Te[B].removeEventListener("click",ze);Te=Array.from(document.querySelectorAll(".global-graph-icon")),ze=function(){Vt()};for(var B=0;B<Te.length;B++)Te[B].addEventListener("click",ze);Xe&&document.removeEventListener("click",Xe),Xe=function(k){if(Ae()){var ce=k.target.closest(".global-graph-container"),te=k.target.closest(".global-graph-icon");!ce&&!te&&Dt()}},document.addEventListener("click",Xe),je&&document.removeEventListener("keydown",je),je=function(k){if(k.key==="Escape"){Ae()&&Dt();return}k.key==="g"&&(k.ctrlKey||k.metaKey)&&!k.shiftKey&&(k.preventDefault(),Vt())},document.addEventListener("keydown",je),Ae()&&Ve()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){$e({detail:{url:o()}})}):$e({detail:{url:o()}}),document.addEventListener("prenav",function(){He(),dt()}),document.addEventListener("nav",$e),document.addEventListener("render",$e);function Rr(){ht(),Ae()&&Ve()}document.addEventListener("themechange",Rr)}})();\n';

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
  lensPull: 0.4,
  lensLinkPull: 0.5,
  lensLinkPullRadius: 100,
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
    tagToggle: true,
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
    tagToggle: true,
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
function cssLength(value) {
  if (typeof value === "number")
    return Number.isFinite(value) && value > 0 ? value + "px" : void 0;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (/^\d+(\.\d+)?$/.test(trimmed)) return trimmed + "px";
    if (trimmed && !/[;{}<>"]/.test(trimmed)) return trimmed;
  }
  return void 0;
}
function sizeStyle(config) {
  const declarations = [];
  const width = cssLength(config.width);
  const height = cssLength(config.height);
  if (width) declarations.push("width: " + width);
  if (height) declarations.push("height: " + height);
  return declarations.length > 0 ? declarations.join("; ") : void 0;
}
var Graph_default = ((userOpts) => {
  const Graph = ({ displayClass, cfg }) => {
    const localGraph = mergeGraphConfig(defaultOptions.localGraph, userOpts?.localGraph);
    const globalGraph = mergeGraphConfig(defaultOptions.globalGraph, userOpts?.globalGraph);
    return /* @__PURE__ */ u2("div", { class: classNames(displayClass, "graph"), children: [
      /* @__PURE__ */ u2("h3", { children: i18n(cfg.locale ?? "en-US").components.graph.title }),
      /* @__PURE__ */ u2("div", { class: "graph-outer", style: sizeStyle(localGraph), children: [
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
      /* @__PURE__ */ u2("div", { class: "global-graph-outer", children: /* @__PURE__ */ u2(
        "div",
        {
          class: "global-graph-container",
          style: sizeStyle(globalGraph),
          "data-cfg": JSON.stringify(globalGraph)
        }
      ) })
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