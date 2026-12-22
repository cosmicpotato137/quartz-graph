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
var graph_inline_default = 'var Kr=Object.defineProperty;var Jr=(e,t,n)=>t in e?Kr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var tt=(e,t,n)=>Jr(e,typeof t!="symbol"?t+"":t,n);var Eu=Object.hasOwnProperty;var Tn,P,Rn,Zr,me,Bn,kn,Mn,yt,rt,Ge,Pn,St,Ct,Bt,Qr,In={},ot=[],eu=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,it=Array.isArray;function le(e,t){for(var n in t)e[n]=t[n];return e}function wt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function At(e,t,n,i,o){var a={type:e,props:t,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++Rn,__i:-1,__u:0};return o==null&&P.vnode!=null&&P.vnode(a),a}function Le(e){return e.children}function ut(e,t){this.props=e,this.context=t}function we(e,t){if(t==null)return e.__?we(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?we(e):null}function tu(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,i=[],o=[],a=le({},t);a.__v=t.__v+1,P.vnode&&P.vnode(a),Un(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,i,n??we(t),!!(32&t.__u),o),a.__v=t.__v,a.__.__k[a.__i]=a,uu(i,a,o),t.__e=t.__=null,a.__e!=n&&Gn(a)}}function Gn(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Gn(e)}function Sn(e){(!e.__d&&(e.__d=!0)&&me.push(e)&&!at.__r++||Bn!=P.debounceRendering)&&((Bn=P.debounceRendering)||kn)(at)}function at(){try{for(var e,t=1;me.length;)me.length>t&&me.sort(Mn),e=me.shift(),t=me.length,tu(e)}finally{me.length=at.__r=0}}function Wn(e,t,n,i,o,a,l,r,D,s,h){var c,u,p,m,_,x,f,F=i&&i.__k||ot,v=t.length;for(D=nu(n,t,F,D,v),c=0;c<v;c++)(p=n.__k[c])!=null&&(u=p.__i!=-1&&F[p.__i]||In,p.__i=c,x=Un(e,p,u,o,a,l,r,D,s,h),m=p.__e,p.ref&&u.ref!=p.ref&&(u.ref&&Lt(u.ref,null,p),h.push(p.ref,p.__c||m,p)),_==null&&m!=null&&(_=m),(f=!!(4&p.__u))||u.__k===p.__k?(D=Nn(p,D,e,f),f&&u.__e&&(u.__e=null)):typeof p.type=="function"&&x!==void 0?D=x:m&&(D=m.nextSibling),p.__u&=-7);return n.__e=_,D}function nu(e,t,n,i,o){var a,l,r,D,s,h=n.length,c=h,u=0;for(e.__k=new Array(o),a=0;a<o;a++)(l=t[a])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[a]=At(null,l,null,null,null):it(l)?l=e.__k[a]=At(Le,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[a]=At(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[a]=l,D=a+u,l.__=e,l.__b=e.__b+1,r=null,(s=l.__i=ru(l,n,D,c))!=-1&&(c--,(r=n[s])&&(r.__u|=2)),r==null||r.__v==null?(s==-1&&(o>h?u--:o<h&&u++),typeof l.type!="function"&&(l.__u|=4)):s!=D&&(s==D-1?u--:s==D+1?u++:(s>D?u--:u++,l.__u|=4))):e.__k[a]=null;if(c)for(a=0;a<h;a++)(r=n[a])!=null&&(2&r.__u)==0&&(r.__e==i&&(i=we(r)),Xn(r,r));return i}function Nn(e,t,n,i){var o,a;if(typeof e.type=="function"){for(o=e.__k,a=0;o&&a<o.length;a++)o[a]&&(o[a].__=e,t=Nn(o[a],t,n,i));return t}e.__e!=t&&(i&&(t&&e.type&&!t.parentNode&&(t=we(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function ru(e,t,n,i){var o,a,l,r=e.key,D=e.type,s=t[n],h=s!=null&&(2&s.__u)==0;if(s===null&&r==null||h&&r==s.key&&D==s.type)return n;if(i>(h?1:0)){for(o=n-1,a=n+1;o>=0||a<t.length;)if((s=t[l=o>=0?o--:a++])!=null&&(2&s.__u)==0&&r==s.key&&D==s.type)return l}return-1}function wn(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||eu.test(t)?n:n+"px"}function nt(e,t,n,i,o){var a,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof i=="string"&&(e.style.cssText=i=""),i)for(t in i)n&&t in n||wn(e.style,t,"");if(n)for(t in n)i&&n[t]==i[t]||wn(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(Pn,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?i?n[Ge]=i[Ge]:(n[Ge]=St,e.addEventListener(t,a?Bt:Ct,a)):e.removeEventListener(t,a?Bt:Ct,a);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Ln(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[rt]==null)t[rt]=St++;else if(t[rt]<n[Ge])return;return n(P.event?P.event(t):t)}}}function Un(e,t,n,i,o,a,l,r,D,s){var h,c,u,p,m,_,x,f,F,v,A,y,S,G,E,M,L=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(D=!!(32&n.__u),a=[r=t.__e=n.__e]),(h=P.__b)&&h(t);e:if(typeof L=="function"){c=l.length;try{if(F=t.props,v=L.prototype&&L.prototype.render,A=(h=L.contextType)&&i[h.__c],y=h?A?A.props.value:h.__:i,n.__c?f=(u=t.__c=n.__c).__=u.__E:(v?t.__c=u=new L(F,y):(t.__c=u=new ut(F,y),u.constructor=L,u.render=au),A&&A.sub(u),u.state||(u.state={}),u.__n=i,p=u.__d=!0,u.__h=[],u._sb=[]),v&&u.__s==null&&(u.__s=u.state),v&&L.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=le({},u.__s)),le(u.__s,L.getDerivedStateFromProps(F,u.__s))),m=u.props,_=u.state,u.__v=t,p)v&&L.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),v&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(v&&L.getDerivedStateFromProps==null&&F!==m&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(F,y),t.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(F,u.__s,y)===!1){t.__v!=n.__v&&(u.props=F,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(Z){Z&&(Z.__=t)}),ot.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&l.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(F,u.__s,y),v&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(m,_,x)})}if(u.context=y,u.props=F,u.__P=e,u.__e=!1,S=P.__r,G=0,v)u.state=u.__s,u.__d=!1,S&&S(t),h=u.render(u.props,u.state,u.context),ot.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,S&&S(t),h=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++G<25);u.state=u.__s,u.getChildContext!=null&&(i=le(le({},i),u.getChildContext())),v&&!p&&u.getSnapshotBeforeUpdate!=null&&(x=u.getSnapshotBeforeUpdate(m,_)),E=h!=null&&h.type===Le&&h.key==null?Hn(h.props.children):h,r=Wn(e,it(E)?E:[E],t,n,i,o,a,l,r,D,s),u.base=t.__e,t.__u&=-161,u.__h.length&&l.push(u),f&&(u.__E=u.__=null)}catch(Z){if(l.length=c,t.__v=null,D||a!=null){if(Z.then){for(t.__u|=D?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;a!=null&&(a[a.indexOf(r)]=null),t.__e=r}else if(a!=null)for(M=a.length;M--;)wt(a[M])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),Z.then||On(t),P.__e(Z,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):r=t.__e=ou(n.__e,t,n,i,o,a,l,D,s);return(h=P.diffed)&&h(t),128&t.__u?void 0:r}function On(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(On))}function uu(e,t,n){for(var i=0;i<n.length;i++)Lt(n[i],n[++i],n[++i]);P.__c&&P.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(a){a.call(o)})}catch(a){P.__e(a,o.__v)}})}function Hn(e){return typeof e!="object"||e==null||e.__b>0?e:it(e)?e.map(Hn):e.constructor!==void 0?null:le({},e)}function ou(e,t,n,i,o,a,l,r,D){var s,h,c,u,p,m,_,x=n.props||In,f=t.props,F=t.type;if(F=="svg"?o="http://www.w3.org/2000/svg":F=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),a!=null){for(s=0;s<a.length;s++)if((p=a[s])&&"setAttribute"in p==!!F&&(F?p.localName==F:p.nodeType==3)){e=p,a[s]=null;break}}if(e==null){if(F==null)return document.createTextNode(f);e=document.createElementNS(o,F,f.is&&f),r&&(P.__m&&P.__m(t,a),r=!1),a=null}if(F==null)x===f||r&&e.data==f||(e.data=f);else{if(a=F=="textarea"&&f.defaultValue!=null?null:a&&Tn.call(e.childNodes),!r&&a!=null)for(x={},s=0;s<e.attributes.length;s++)x[(p=e.attributes[s]).name]=p.value;for(s in x)p=x[s],s=="dangerouslySetInnerHTML"?c=p:s=="children"||s in f||s=="value"&&"defaultValue"in f||s=="checked"&&"defaultChecked"in f||nt(e,s,null,p,o);for(s in f)p=f[s],s=="children"?u=p:s=="dangerouslySetInnerHTML"?h=p:s=="value"?m=p:s=="checked"?_=p:r&&typeof p!="function"||x[s]===p||nt(e,s,p,x[s],o);if(h)r||c&&(h.__html==c.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(c&&(e.innerHTML=""),Wn(t.type=="template"?e.content:e,it(u)?u:[u],t,n,i,F=="foreignObject"?"http://www.w3.org/1999/xhtml":o,a,l,a?a[0]:n.__k&&we(n,0),r,D),a!=null)for(s=a.length;s--;)wt(a[s]);r&&F!="textarea"||(s="value",F=="progress"&&m==null?e.removeAttribute("value"):m!=null&&(m!==e[s]||F=="progress"&&!m||F=="option"&&m!=x[s])&&nt(e,s,m,x[s],o),s="checked",_!=null&&_!=e[s]&&nt(e,s,_,x[s],o))}return e}function Lt(e,t,n){try{if(typeof e=="function"){var i=typeof e.__u=="function";i&&e.__u(),i&&t==null||(e.__u=e(t))}else e.current=t}catch(o){P.__e(o,n)}}function Xn(e,t,n){var i,o;if(P.unmount&&P.unmount(e),(i=e.ref)&&(i.current&&i.current!=e.__e||Lt(i,null,t)),(i=e.__c)!=null){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(a){P.__e(a,t)}i.base=i.__P=i.__n=null}if(i=e.__k)for(o=0;o<i.length;o++)i[o]&&Xn(i[o],t,n||typeof e.type!="function");n||wt(e.__e),e.__c=e.__=e.__e=void 0}function au(e,t,n){return this.constructor(e,n)}Tn=ot.slice,P={__e:function(e,t,n,i){for(var o,a,l;t=t.__;)if((o=t.__c)&&!o.__)try{if((a=o.constructor)&&a.getDerivedStateFromError!=null&&(o.setState(a.getDerivedStateFromError(e)),l=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,i||{}),l=o.__d),l)return o.__E=o}catch(r){e=r}throw e}},Rn=0,Zr=function(e){return e!=null&&e.constructor===void 0},ut.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=le({},this.state),typeof e=="function"&&(e=e(le({},n),this.props)),e&&le(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Sn(this))},ut.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Sn(this))},ut.prototype.render=Le,me=[],kn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Mn=function(e,t){return e.__v.__b-t.__v.__b},at.__r=0,yt=Math.random().toString(8),rt="__d"+yt,Ge="__a"+yt,Pn=/(PointerCapture)$|Capture$/i,St=0,Ct=Ln(!1),Bt=Ln(!0),Qr=0;function _e(e){let t=cu(su(e,"index"),!0);return t.length===0?"/":t}function jn(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Tt(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Rt(e,t){let n=t??Tt(),i=e.startsWith("/")?e:"/"+e;return n+i}function lu(e,t){return e===t||e.endsWith("/"+t)}function su(e,t){return lu(e,t)&&(e=e.slice(0,-t.length)),e}function cu(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Vn(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function zn(e,t=[.5,.5,.5]){let n=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(n)return[Number(n[1])/255,Number(n[2])/255,Number(n[3])/255];let i=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(i){let o=i[1]??"";return o.length===3&&(o=o.replace(/./g,"$&$&")),[parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255]}return t}function kt(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function fu(e,t,n){let i=e.map((h,c)=>c).sort((h,c)=>(t[c]??0)-(t[h]??0)),o=new Array(e.length).fill(0),a=new Array(e.length).fill(0),l=0,r=0,D=0,s=0;for(let h of i){let c=e[h]??0,u=t[h]??0;l>0&&l+c>n&&(r+=D,l=0,D=0),o[h]=l,a[h]=r,l+=c,D=Math.max(D,u),s=Math.max(s,l)}return{x:o,y:a,width:s,height:r+D}}var lt=4;function $n(e,t,n,i,o,a=2){let l=document.createElement("canvas"),r=l.getContext("2d");if(!r)throw new Error("2D canvas unavailable for graph labels");let D=Math.min(4,Math.max(1,a)*Math.max(i,1));for(;;){let s=t*D;r.font=`${s}px ${n}`;let h=r.measureText("Mg"),c=h.fontBoundingBoxAscent||s*.8,u=h.fontBoundingBoxDescent||s*.25,p=Math.ceil(c+u),m=e.map(f=>Math.ceil(r.measureText(f).width)),_=fu(m.map(f=>f+2*lt),m.map(()=>p+2*lt),o);if((_.width>o||_.height>o)&&D>.25){D*=.75;continue}l.width=Math.max(1,Math.min(o,_.width)),l.height=Math.max(1,Math.min(o,_.height)),r.font=`${s}px ${n}`,r.fillStyle="#fff",r.textBaseline="alphabetic";let x=e.map((f,F)=>{let v=(_.x[F]??0)+lt,A=(_.y[F]??0)+lt,y=m[F]??0;return r.fillText(f,v,A+c),{u0:v/l.width,v0:A/l.height,u1:(v+y)/l.width,v1:(A+p)/l.height,w:y/D,h:p/D}});return{canvas:l,rects:x,scale:D}}}var X={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7},We={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250};function J(e,t,n){return Math.min(n,Math.max(t,e))}function Mt(e){return(Math.pow(.01,1-J(e,0,1))-.01)/(1-.01)}function Yn(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function qn(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Kn(e,t){return J(Math.log2(e)+1-t,0,1)}function Jn(e){let{data:t,externalLinks:n,slug:i,depth:o,showTags:a,removeTags:l,nodeSize:r}=e,D=[],s=new Set,h=[],c=new Set(t.keys());function u(v,A){let y=v+`\n`+A;v===A||s.has(y)||(s.add(y),D.push({source:v,target:A}))}t.forEach((v,A)=>{for(let y of v.links??[]){let S=_e(y);c.has(S)&&u(A,S)}if(a)for(let y of v.tags??[]){if(l.includes(y))continue;let S=_e("tags/"+y);h.includes(S)||h.push(S),u(A,S)}});let p=new Map;for(let v in n){let A=_e(v);if(c.has(A))for(let y of n[v]??[])!y||typeof y.url!="string"||(p.has(y.url)||p.set(y.url,y.text||y.url),u(A,y.url))}let m=new Map;for(let v of D)m.set(v.source,(m.get(v.source)??0)+1),m.set(v.target,(m.get(v.target)??0)+1);let _=new Set;if(o>=0){let v=[i],A=new Set([i]);for(let y=0;y<=o&&v.length>0;y++){let S=[];for(let G of v){_.add(G);for(let E of D)E.source===G&&!A.has(E.target)&&(A.add(E.target),S.push(E.target)),E.target===G&&!A.has(E.source)&&(A.add(E.source),S.push(E.source))}v=S}}else c.forEach(v=>_.add(v)),h.forEach(v=>_.add(v)),p.forEach((v,A)=>_.add(A));let x=[],f=new Map;_.forEach(v=>{let A=p.has(v),y=!A&&v.startsWith("tags/"),S=A?p.get(v)??v:y?"#"+v.substring(5):t.get(v)?.title||v,G={id:v,text:S,tags:y||A?[]:t.get(v)?.tags??[],external:A,tag:y,radius:qn(m.get(v)??0,r)};x.push(G),f.set(v,G)});let F=[];for(let v of D){let A=f.get(v.source),y=f.get(v.target);A&&y&&F.push({source:A,target:y})}return{nodes:x,links:F,linkKeys:s}}function Pt(e,t,n,i){return e*(1-t*Math.max(n,i))}function Zn(e,t,n,i,o){if(t.size===0||!(n>0)||!(i>0))return;let a=e.filter(l=>t.has(l.id));for(let l=0;l<e.length;l++){let r=e[l];if(t.has(r.id))continue;let D=r.x??0,s=r.y??0,h,c=1/0,u=0,p=0;for(let _ of a){let x=D-(_.x??0),f=s-(_.y??0),F=Math.hypot(x,f);F<c&&(h=_,c=F,u=x,p=f)}if(!h||c>=i)continue;c<1e-6&&(u=Math.cos(l+1),p=Math.sin(l+1),c=1);let m=n*o*(1-Math.min(c/i,1));r.vx=(r.vx??0)+u/c*m,r.vy=(r.vy??0)+p/c*m}}function Qn(e,t,n){let i=e.forceLink(t.links).distance(n.linkDistance),o=i.strength();return i.strength((a,l,r)=>n.linkStrength*o(a,l,r)),e.forceSimulation(t.nodes).force("charge",e.forceManyBody().strength(n.chargeStrength).distanceMin(30)).force("x",e.forceX(0).strength(n.centreStrength)).force("y",e.forceY(0).strength(n.centreStrength)).force("link",i).force("collide",e.forceCollide(a=>Math.max(60,a.radius)).strength(.5))}function er(e,t,n){let i=Math.min(e.margin,e.width/2,e.height/2);return[Math.min(Math.max(t,i),e.width-i),Math.min(Math.max(n,i),e.height-i)]}function tr(e,t,n){let i=Math.min(e.margin,e.width/2,e.height/2),o=1/0;return t>1e-9?o=Math.min(o,(e.width-i-e.cx)/t):t<-1e-9&&(o=Math.min(o,(e.cx-i)/-t)),n>1e-9?o=Math.min(o,(e.height-i-e.cy)/n):n<-1e-9&&(o=Math.min(o,(e.cy-i)/-n)),Math.max(o,1e-6)}function nr(e){return Math.max(e.mode==="focus"?.05:1,e.magnification)}function rr(e,t,n,i={x:0,y:0,scale:1}){let o=nr(e),a=t-e.cx,l=n-e.cy,r=Math.hypot(a,l);if(r<1e-9)return i.x=e.cx,i.y=e.cy,i.scale=o<1?1/o:o,i;let D=a/r,s=l/r,h=tr(e,D,s),c=r/h,u,p;if(e.mode==="focus"){c=Math.min(c,1);let m=(o-1)*c+1;u=o*c/m,p=o/(m*m)}else u=Math.tanh(o*c),p=o*(1-u*u);return i.x=e.cx+D*u*h,i.y=e.cy+s*u*h,i.scale=o<1?Math.pow(o,c-1):Math.sqrt(p*(u/c)),i}function ur(e,t,n){let i=nr(e),o=t-e.cx,a=n-e.cy,l=Math.hypot(o,a);if(l<1e-9)return[e.cx,e.cy];let r=o/l,D=a/l,s=tr(e,r,D),h;if(e.mode==="focus"){let c=Math.min(l/s,1);h=c/(i-(i-1)*c)}else{let c=Math.min(l/s,.999999999);h=Math.atanh(c)/i}return[e.cx+r*h*s,e.cy+D*h*s]}function or(e,t){if(!(t>0))return 1;let n=2/3*t,i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)}function ar(e,t,n,i,o,a){let l=Math.max(n-e,0,e-o),r=Math.max(i-t,0,t-a);return Math.hypot(l,r)}function ir(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}function lr(e,t){if(!(t>0))return 1;let n=Math.min(1,Math.max(0,(e-t)/(.5*t)));return 1-n*n*(3-2*n)}var Ne=`\nuniform vec3 u_view;   // zoom k, translate x, translate y (CSS pixels)\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 world) {\n  vec2 screen = world * u_view.x + u_view.yz;\n  vec2 clip = screen / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var sr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_c0;\nlayout(location = 5) in vec3 a_c1;\nlayout(location = 6) in vec3 a_tone;\nlayout(location = 7) in vec2 a_vis;\n${Ne}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_c0;\nflat out vec3 v_c1;\nflat out vec3 v_tone;\nflat out vec2 v_vis;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_c0 = a_c0;\n  v_c1 = a_c1;\n  v_tone = a_tone;\n  v_vis = a_vis;\n}`,cr=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_c0;\nflat in vec3 v_c1;\nflat in vec3 v_tone;\nflat in vec2 v_vis;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  vec3 col;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n    col = v_c0;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    // Node colour at each end, so links grow out of their nodes, easing into the link tone.\n    col = mix(mix(v_c0, v_c1, smoothstep(0.0, 1.0, h)), v_tone, 0.65 * (1.0 - flare));\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  outColor = vec4(col * w, w);\n}`,fr=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,dr=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;       // CSS pixels\nuniform float u_pxPerWorld;  // device pixels per scene unit\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_pxPerWorld, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,Dr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Ne}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,hr=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,pr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Ne}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Fr=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,mr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${Ne}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,_r=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,vr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Ne}\nout vec2 v_uv;\nflat out float v_alpha;\nvoid main() {\n  gl_Position = toClip(a_rect.xy + a_corner * a_rect.zw);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,gr=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  outColor = vec4(u_color * a, a);\n}`;var ye=class{constructor(t,n=64){tt(this,"stride",t);tt(this,"data");tt(this,"count",0);this.data=new Float32Array(t*n)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let n=new Float32Array(this.data.length*2);n.set(this.data),this.data=n}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Gt=18,Wt=8,Nt=9,Ut=12,Ot=9,Er=0,xr=1,ve=.001,du=5;function Ht(){return{view:{k:1,x:0,y:0},membrane:null,lineHalfWidth:0,labelColor:[0,0,0],field:new ye(Gt),lines:new ye(Wt),arrows:new ye(Nt),nodes:new ye(Ut),labels:new ye(Ot)}}function st(e){return Math.sqrt(Math.min(e,2))}var Du={hideScale:0,labelRadius:0,labelStrength:0};function Xt(e,t,n,i=Du){let o=st(t.k);for(let a of e){let l=a.screen;rr(n,(a.sim.x??0)*t.k+t.x,(a.sim.y??0)*t.k+t.y,l),l.visibility=or(l.scale,i.hideScale),l.scale*=o;let r=lr(Math.hypot(l.x-n.cx,l.y-n.cy),i.labelRadius);l.labelRange=1+(r-1)*i.labelStrength}}function Ue(e){return e<=1?e:Math.sqrt(e)}function br(e,t,n,i,o=new Map){if(o.clear(),!(i>0))return o;for(let a of e){if(a.screen.visibility<=ve)continue;let l=Math.hypot(a.screen.x-t,a.screen.y-n)-a.sim.radius*a.screen.scale,r=Math.max(0,l)/i;r>=1||o.set(a.sim.id,1-r*r*(3-2*r))}return o}function yr(e,t,n){let i=new Set;for(let o of t)o.active=n!==null&&(o.source.sim.id===n||o.target.sim.id===n),o.active&&(i.add(o.source.sim.id),i.add(o.target.sim.id));n!==null&&i.add(n);for(let o of e)o.active=i.has(o.sim.id)}function ct(e,t,n){let i=null,o=1/0;for(let a of e){if(a.screen.visibility<.5)continue;let l=Math.hypot(t-a.screen.x,n-a.screen.y);l<a.sim.radius*a.screen.scale+4&&l<o&&(i=a,o=l)}return i}function ie(e,t,n){e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2]}function Ar(e,t=Ht()){let{nodes:n,links:i,hoveredId:o,options:a,palette:l}=e,r=o!==null,D=c=>c.sim.radius*c.screen.scale;t.labelColor=l.dark,t.field.reset(),t.lines.reset(),t.arrows.reset(),t.nodes.reset(),t.labels.reset();let s=c=>r&&a.focusOnHover&&!c.active;if(a.organic){let c=u=>s(u)?kt(u.color,l.light,.8):u.color;t.membrane={blend:du*a.organicBlend,edgeWidth:Math.max(a.linkThickness,.5)/2,glow:a.organicGlow},t.lineHalfWidth=0;for(let u of n){let p=u.screen.visibility;if(p<=ve)continue;let m=t.field.alloc(),_=t.field.data,x=D(u),f=c(u);_[m]=0,_[m+1]=u.screen.x,_[m+2]=u.screen.y,_[m+3]=u.screen.x,_[m+4]=u.screen.y,_[m+5]=x,_[m+6]=x,ie(_,m+7,f),ie(_,m+10,f),ie(_,m+13,f),_[m+16]=p,_[m+17]=p}for(let u of i){if(!u.drawLine)continue;let p=u.source,m=u.target;if(p.screen.visibility<=ve&&m.screen.visibility<=ve)continue;let _=u.active?l.gray:l.lightgray;r&&!u.active&&(_=kt(_,l.light,.8));let x=t.field.alloc(),f=t.field.data;f[x]=1,f[x+1]=p.screen.x,f[x+2]=p.screen.y,f[x+3]=m.screen.x,f[x+4]=m.screen.y,f[x+5]=D(p)*.55,f[x+6]=D(m)*.55,ie(f,x+7,c(p)),ie(f,x+10,c(m)),ie(f,x+13,_),f[x+16]=p.screen.visibility,f[x+17]=m.screen.visibility}}else if(t.membrane=null,t.lineHalfWidth=a.linkThickness/2,a.linkThickness>0)for(let c=0;c<2;c++){let u=c===1,p=u?l.gray:l.lightgray,m=r&&!u?.2:1;for(let _ of i){if(_.active!==u||!_.drawLine)continue;let x=Math.min(_.source.screen.visibility,_.target.screen.visibility);if(x<=ve)continue;let f=t.lines.alloc(),F=t.lines.data;F[f]=_.source.screen.x,F[f+1]=_.source.screen.y,F[f+2]=_.target.screen.x,F[f+3]=_.target.screen.y,ie(F,f+4,p),F[f+7]=m*x}}if(a.arrows){let c=2*Math.sqrt(a.linkThickness);for(let u=0;u<2;u++){let p=u===1,m=r&&!p?.2:1;for(let _ of i){if(_.active!==p)continue;let x=_.source.screen,f=_.target.screen,F=Math.min(x.visibility,f.visibility);if(F<=ve)continue;let v=f.x-x.x,A=f.y-x.y,y=Math.hypot(v,A),S=D(_.target)+1;if(!(y>S+4*c))continue;let G=v/y,E=A/y,M=t.arrows.alloc(),L=t.arrows.data;L[M]=f.x-G*S,L[M+1]=f.y-E*S,L[M+2]=G,L[M+3]=E,L[M+4]=c,ie(L,M+5,l.gray),L[M+8]=m*F}}}for(let c of n){let u=c.screen.visibility;if(u<=ve)continue;let p=D(c),m=t.nodes.alloc(),_=t.nodes.data;_[m]=c.screen.x,_[m+1]=c.screen.y,_[m+2]=p,_[m+3]=c.shape,ie(_,m+4,c.fill),ie(_,m+7,c.stroke),_[m+10]=p*c.strokeFactor,_[m+11]=(s(c)?.2:1)*u}let h=null;for(let c of n){if(c.sim.id===o){h=c;continue}if(r){c.active&&It(t,c,Math.max(Ue(c.screen.scale),1),1,e.bounds);continue}let u=Kn(c.screen.scale,a.textFadeThreshold)*c.screen.visibility*c.screen.labelRange;u>ve&&It(t,c,Ue(c.screen.scale),u,e.bounds)}if(h){let c=Math.max(Ue(h.screen.scale),1);It(t,h,c,1,e.bounds)}return t}function It(e,t,n,i,o){let a=t.label;if(!a||a.w<=0)return;let l=a.w*n,r=a.h*n,D=t.sim.radius*t.screen.scale,s=t.screen.x-l/2,h=t.screen.y+D+5*n;if(o){let p=o.padding;s=Math.min(Math.max(s,p),Math.max(p,o.width-p-l)),h+r>o.height-p&&(h=t.screen.y-D-5*n-r),h=Math.max(h,p)}let c=e.labels.alloc(),u=e.labels.data;u[c]=s,u[c+1]=h,u[c+2]=l,u[c+3]=r,u[c+4]=a.u0,u[c+5]=a.v0,u[c+6]=a.u1,u[c+7]=a.v1,u[c+8]=i}var pu=["u_view","u_size"];function Cr(e,t,n){let i=e.createProgram();if(!i)throw new Error("could not create a WebGL program");for(let[o,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let l=e.createShader(o);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,a),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(i,l),e.deleteShader(l)}if(e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(i));return i}function Br(e,t,n){let i={};for(let o of n)i[o]=e.getUniformLocation(t,o);return i}function Sr(e,t,n){let i=[];function o(f){let F=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,F),e.bufferData(e.ARRAY_BUFFER,new Float32Array(f),e.STATIC_DRAW),i.push(F),F}let a=o([-1,-1,1,-1,-1,1,1,1]),l=o([0,0,1,0,0,1,1,1]),r=o([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function D(f,F,v,A,y,S){let G=Cr(e,f,F),E=e.createVertexArray();e.bindVertexArray(E),e.bindBuffer(e.ARRAY_BUFFER,v),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let M=e.createBuffer();i.push(M),e.bindBuffer(e.ARRAY_BUFFER,M);for(let[L,Z,Oe]of y)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,Z,e.FLOAT,!1,A*4,Oe*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:G,vao:E,instances:M,u:Br(e,G,[...pu,...S])}}let s=D(Dr,hr,a,Wt,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),h=D(pr,Fr,r,Nt,[[1,4,0],[2,1,4],[3,4,5]],[]),c=D(mr,_r,a,Ut,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),u=D(vr,gr,l,Ot,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color"]),p=e.createTexture();e.bindTexture(e.TEXTURE_2D,p),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let m=null,_=null,x=null;if(e.getExtension("EXT_color_buffer_float")){let f=e.createTexture();e.bindTexture(e.TEXTURE_2D,f),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let F=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,F),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,f,0);let v=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),v){_={fbo:F,texture:f},m=D(sr,cr,a,Gt,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,3,10],[6,3,13],[7,2,16]],["u_pad","u_blend","u_edge"]);let A=Cr(e,fr,dr);x={program:A,vao:e.createVertexArray(),u:Br(e,A,["u_field","u_blend","u_pxPerWorld","u_glow"])}}else e.deleteFramebuffer(F),e.deleteTexture(f)}return{buffers:i,field:m,fieldTarget:_,composite:x,line:s,arrow:h,node:c,label:u,atlas:p}}function Fu(e,t){for(let n of t.buffers)e.deleteBuffer(n);for(let n of[t.field,t.line,t.arrow,t.node,t.label])n&&(e.deleteProgram(n.program),e.deleteVertexArray(n.vao));t.composite&&(e.deleteProgram(t.composite.program),e.deleteVertexArray(t.composite.vao)),t.fieldTarget&&(e.deleteFramebuffer(t.fieldTarget.fbo),e.deleteTexture(t.fieldTarget.texture)),e.deleteTexture(t.atlas)}function wr(e,t,n,i){let o=Math.max(1,Math.round(t*i)),a=Math.max(1,Math.round(n*i));e.width=o,e.height=a,e.style.width=t+"px",e.style.height=n+"px";let l=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!l)return null;let r=l,D=Sr(r,o,a),s=null,h=!1;function c(){!D||!s||(r.bindTexture(r.TEXTURE_2D,D.atlas),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,s),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE))}function u(f){f.preventDefault(),D=null}function p(){if(!h)try{D=Sr(r,o,a),c(),x.onRestored?.()}catch(f){console.error("[Graph] Could not restore WebGL:",f)}}e.addEventListener("webglcontextlost",u),e.addEventListener("webglcontextrestored",p);function m(f,F){r.bindBuffer(r.ARRAY_BUFFER,f.instances),r.bufferData(r.ARRAY_BUFFER,F.view(),r.DYNAMIC_DRAW)}function _(f,F){r.useProgram(f.program),r.uniform3f(f.u.u_view??null,F.view.k,F.view.x,F.view.y),r.uniform2f(f.u.u_size??null,t,n)}let x={canvas:e,get organicSupported(){return!!D?.field},maxTextureSize:Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(f){s=f,c()},render(f){if(h||!D||r.isContextLost())return;let F=D,v=f.view.k,A=1/(v*i);r.viewport(0,0,o,a);let y=f.membrane,S=!!(y&&F.field&&F.fieldTarget&&F.composite)&&f.field.count>0,G=Math.max(y?.blend??0,.001);if(S&&y&&F.field&&F.fieldTarget){r.bindFramebuffer(r.FRAMEBUFFER,F.fieldTarget.fbo),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let E=F.field;m(E,f.field),_(E,f),r.uniform1f(E.u.u_pad??null,7*G+2/v),r.uniform1f(E.u.u_blend??null,G),r.uniform1f(E.u.u_edge??null,y.edgeWidth),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),r.bindVertexArray(E.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,f.field.count)}if(r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),S&&y&&F.composite&&F.fieldTarget){let E=F.composite;r.useProgram(E.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,F.fieldTarget.texture),r.uniform1i(E.u.u_field??null,0),r.uniform1f(E.u.u_blend??null,G),r.uniform1f(E.u.u_pxPerWorld??null,v*i),r.uniform1f(E.u.u_glow??null,y.glow),r.bindVertexArray(E.vao),r.drawArrays(r.TRIANGLES,0,3)}if(f.lines.count>0){let E=F.line;m(E,f.lines),_(E,f),r.uniform1f(E.u.u_halfWidth??null,f.lineHalfWidth),r.uniform1f(E.u.u_aa??null,A),r.bindVertexArray(E.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,f.lines.count)}if(f.arrows.count>0){let E=F.arrow;m(E,f.arrows),_(E,f),r.bindVertexArray(E.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,f.arrows.count)}if(f.nodes.count>0){let E=F.node;m(E,f.nodes),_(E,f),r.uniform1f(E.u.u_aa??null,A),r.bindVertexArray(E.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,f.nodes.count)}if(f.labels.count>0&&s){let E=F.label;m(E,f.labels),_(E,f),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,F.atlas),r.uniform1i(E.u.u_atlas??null,0);let M=f.labelColor;r.uniform3f(E.u.u_color??null,M[0],M[1],M[2]),r.bindVertexArray(E.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,f.labels.count)}r.bindVertexArray(null),r.disable(r.BLEND)},destroy(){h||(h=!0,e.removeEventListener("webglcontextlost",u),e.removeEventListener("webglcontextrestored",p),D&&!r.isContextLost()&&Fu(r,D),D=null,r.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return x}(function(){var e=.0078125,t=8,n=.01,i=.1;function o(D,s){return typeof D=="number"&&isFinite(D)?D:s}function a(){var D=jn(),s=Tt();return s&&D.startsWith(s.replace(/^\\//,""))&&(D=D.slice(s.replace(/^\\//,"").length),D.startsWith("/")&&(D=D.slice(1))),D}function l(D){var s=document.querySelector(\'script[src="\'+D+\'"]\');return s?Promise.resolve():new Promise(function(h,c){var u=document.createElement("script");u.src=D,u.crossOrigin="anonymous",u.onload=h,u.onerror=c,document.head.appendChild(u)})}l("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){r()}).catch(function(D){console.error("[Graph] Failed to load libraries:",D);for(var s=document.querySelectorAll(".graph-container"),h=0;h<s.length;h++)s[h].textContent="Graph could not load. Check your network connection.",s[h].style.display="flex",s[h].style.alignItems="center",s[h].style.justifyContent="center",s[h].style.color="var(--gray)",s[h].style.fontSize="0.9rem"});function r(){var D=window.d3;if(!D){console.error("[Graph] Libraries not loaded");return}var s="graph-visited",h="graph-hide-tags",c=!1;try{c=localStorage.getItem(h)==="true"}catch{}function u(){return c}function p(b){c=b;try{localStorage.setItem(h,b?"true":"false")}catch{}}function m(){Dt(),Ae()&&Ve()}var _=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function x(b,T){var B=document.createElement("button");B.type="button",B.className="graph-tags-toggle",B.innerHTML=_,B.setAttribute("aria-pressed",T?"true":"false"),B.setAttribute("aria-label","Hide tags"),B.title=T?"Show tags":"Hide tags",B.addEventListener("click",function(k){k.stopPropagation(),p(!u()),m()}),b.appendChild(B)}var f=null;function F(){return f||(f=fetch(Rt("static/graphExternalLinks.json")).then(function(b){return b.ok?b.json():{}}).catch(function(b){return console.warn("[Graph] Could not load external links:",b),{}})),f}function v(){return new Set(JSON.parse(localStorage.getItem(s)||"[]"))}function A(b){var T=v();T.add(b),localStorage.setItem(s,JSON.stringify(Array.from(T)))}function y(b,T){if(!b)return T;var B=document.createElement("div");B.style.color=b,B.style.position="absolute",B.style.visibility="hidden",document.body.appendChild(B);var k=getComputedStyle(B).color;return B.remove(),k||T}function S(b){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(b).catch(function(){}),new Promise(function(T){setTimeout(T,1500)})])}function G(b,T){b.textContent=T,b.style.display="flex",b.style.alignItems="center",b.style.justifyContent="center",b.style.fontSize="0.9rem"}async function E(b,T,B){var k=_e(T);k===""&&(k="index");var ce=v();Vn(b);function ee(){return B!==void 0&&B!==Z}if(ee())return function(){};var j=JSON.parse(b.dataset.cfg||"{}"),W=j.display||{},$e=j.forces||{},Tr=j.drag,Vt=o(j.scale,1),Rr=o(j.fontSize,.6),kr=!!j.focusOnHover,ht={organic:typeof W.organic=="boolean"?W.organic:X.organic,organicBlend:J(o(W.organicBlend,X.organicBlend),.05,10),organicGlow:J(o(W.organicGlow,X.organicGlow),0,1),linkThickness:Math.max(0,o(W.linkThickness,X.linkThickness)),arrows:typeof W.arrows=="boolean"?W.arrows:X.arrows,textFadeThreshold:o(W.textFadeThreshold,X.textFadeThreshold),focusOnHover:kr},pt;try{var zt=await fetchData;pt=new Map;for(var $t in zt)pt.set(_e($t),zt[$t])}catch(d){return console.error("[Graph] Error loading data:",d),function(){}}var Yt=!!j.showTags&&j.tagToggle!==!1,qt=Yt&&u(),Kt={};if(j.showExternalLinks!==!1&&(Kt=await F()||{}),ee())return function(){};var te=Jn({data:pt,externalLinks:Kt,slug:k,depth:j.depth,showTags:j.showTags&&!qt,removeTags:j.removeTags||[],nodeSize:Math.max(0,o(W.nodeSize,X.nodeSize))}),fe=te.nodes,ge=Math.max(0,o($e.linkDistance,We.linkDistance)),Jt=Yn(o($e.repelForce,We.repelForce)),H=Qn(D,te,{centreStrength:Mt(o($e.centreForce,We.centreForce)),chargeStrength:Jt,linkStrength:Mt(o($e.linkForce,We.linkForce)),linkDistance:ge}),Mr=H.force("link");H.stop();var Zt=getComputedStyle(document.documentElement);function Ce(d,g){return zn(y(Zt.getPropertyValue(d).trim(),g))}var Pr=Ce("--secondary","#c792ea"),Ir=Ce("--tertiary","#82aaff"),Ft={gray:Ce("--gray","#6c6c6c"),lightgray:Ce("--lightgray","#d4d4d4"),dark:Ce("--dark","#1a1a1a"),light:Ce("--light","#f5f5f5")},Qt=Zt.getPropertyValue("--bodyFont").trim()||"sans-serif",en=Rr*15;if(await S(en+"px "+Qt),ee())return H.stop(),function(){};var Y=b.offsetWidth,q=b.offsetHeight||250,tn=window.devicePixelRatio||1,N=document.createElement("canvas");N.style.display="block",N.style.touchAction="none",b.appendChild(N);var de=null;try{de=wr(N,Y,q,tn)}catch(d){console.error("[Graph] Could not set up WebGL2:",d)}if(!de)return H.stop(),N.remove(),G(b,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};ht.organic=ht.organic&&de.organicSupported,Yt&&x(b,qt);var ae=W.lens==="focus"||W.lens==="scroll"?W.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Be=J(o(W.lensMagnification,X.lensMagnification),1,16),Gr=Math.max(0,o(W.lensReach,X.lensReach)),Wr=J(o(W.lensPull,X.lensPull),0,.9),mt=J(o(W.lensLinkPull,X.lensLinkPull),0,.9),Nr=Math.max(0,o(W.lensLinkPullRadius,X.lensLinkPullRadius)),Ur=Math.min(.9,mt*1.8),Or=J(-Jt/80,6,24),Hr=Math.max(200,ge*3),nn=J(o(W.lensInset,X.lensInset),0,Math.min(Y,q)/3),_t={hideScale:J(o(W.lensHideScale,X.lensHideScale),0,1),labelRadius:Math.max(0,o(W.lensLabelRadius,X.lensLabelRadius)),labelStrength:1},Xr=1-J(o(W.lensSmoothing,X.lensSmoothing),0,.95),rn=$n(fe.map(function(d){return d.text}),en,Qt,tn,de.maxTextureSize,Ue(Be*st(2)));de.setLabelAtlas(rn.canvas);for(var Q=[],Ye=new Map,Re=null,qe=0;qe<fe.length;qe++){var ne=fe[qe],vt=ne.id===k||ne.external?Pr:ce.has(ne.id)||ne.tag?Ir:Ft.gray,un=ne.tag||ne.external,on={sim:ne,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:ne.external?xr:Er,fill:un?Ft.light:vt,stroke:vt,strokeFactor:un?.25:0,color:vt,label:rn.rects[qe],active:!1};Q.push(on),Ye.set(ne.id,on),ne.id===k&&(Re=ne)}var an=te.links.map(function(d){var g=te.linkKeys.has(d.target.id+`\n`+d.source.id);return{source:Ye.get(d.source.id),target:Ye.get(d.target.id),drawLine:!(g&&d.source.id.localeCompare(d.target.id)<0),active:!1}}),V={mode:ae,width:Y,height:q,margin:nn,cx:Y/2,cy:q/2,magnification:ae==="focus"?1:Be},ke=[Y/2,q/2],Se=V.magnification,De=Se,he=ae==="focus"?0:1,pe=he,Ke=new Map,Me=te.links.map(function(){return ge}),gt=Me.slice(),Pe=!0,U={k:1,x:Y/2,y:q/2},Et=!0,Ee=null,K=[0,0];function ln(){for(var d={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},g=0;g<fe.length;g++){var C=fe[g];C.x<d.minX&&(d.minX=C.x),C.x>d.maxX&&(d.maxX=C.x),C.y<d.minY&&(d.minY=C.y),C.y>d.maxY&&(d.maxY=C.y)}return d}function xt(){if(Re&&isFinite(Re.x))return[Re.x,Re.y];var d=ln();return isFinite(d.minX)?[(d.minX+d.maxX)/2,(d.minY+d.maxY)/2]:[0,0]}function sn(d,g){var C=2*(nn+Math.min(g,Math.min(Y,q)/8)),w=Math.max(Y-C,1)/Math.max(d.maxX-d.minX,1),O=Math.max(q-C,1)/Math.max(d.maxY-d.minY,1);return J(Math.min(w,O,1)*Vt,e,t)}function jr(){var d=ln();if(!isFinite(d.minX))return{k:1,x:Y/2,y:q/2};if(ae==="focus"){for(var g=sn(d,0),C=0,w=0;w<fe.length;w++)C=Math.max(C,fe[w].radius);return g=sn(d,C*st(g)),{k:g,x:Y/2-g*(d.minX+d.maxX)/2,y:q/2-g*(d.minY+d.maxY)/2}}for(var O=0,z=0;z<te.links.length;z++){var oe=te.links[z];O+=Math.hypot(oe.target.x-oe.source.x,oe.target.y-oe.source.y)}var Fe=te.links.length>0?O/te.links.length:100,xe=J(.25*Math.min(Y,q)/(Be*Math.max(Fe,1))*Vt,e,t),be=Ee||xt();return{k:xe,x:Y/2-xe*be[0],y:q/2-xe*be[1]}}function Vr(d){var g=Et?1:1-Math.pow(1-Xr,d/16.666666666666668),C=jr(),w=!1;if(Et)U=C,w=!0;else if(!(I||re!==null)){var O=.15,z=U.k+(C.k-U.k)*O,oe,Fe;if(ae==="scroll"){var xe=Ee||xt();oe=Y/2-z*xe[0],Fe=q/2-z*xe[1]}else oe=U.x+(C.x-U.x)*O,Fe=U.y+(C.y-U.y)*O;w=Math.abs(z-U.k)>U.k*1e-4||Math.abs(oe-U.x)>.01||Math.abs(Fe-U.y)>.01,U={k:z,x:oe,y:Fe}}if(ae==="focus"){var be=er(V,ke[0],ke[1]),bn=I?1:g,yn=V.cx+(be[0]-V.cx)*bn,An=V.cy+(be[1]-V.cy)*bn,Qe=he+(pe-he)*g;Math.abs(Qe-pe)<.001&&(Qe=pe);var et=Se+(De-Se)*g;Math.abs(et-De)<.001&&(et=De),(Math.abs(yn-V.cx)>.01||Math.abs(An-V.cy)>.01||Qe!==he||et!==Se)&&(w=!0),V.cx=yn,V.cy=An,he=Qe,Se=et,V.magnification=Se,_t.labelStrength=he}else if(!R&&(K[0]!==0||K[1]!==0)){cn(K[0]*d,K[1]*d);var Cn=Math.pow(.94,d/16);K[0]*=Cn,K[1]*=Cn,Math.hypot(K[0],K[1])<.01&&(K=[0,0]),w=!0}return Et=!1,w}function cn(d,g){Ee||(Ee=xt());var C=1/(U.k*Be);Ee=[Ee[0]-d*C,Ee[1]-g*C]}function fn(d,g){var C=ur(V,d,g);return[(C[0]-U.x)/U.k,(C[1]-U.y)/U.k]}var re=null,ue=!0,R=null,I=null,$=null,Je=new Set;H.force("hoverRepel",function(d){Zn(fe,Je,Or,Hr,d)}),de.onRestored=function(){ue=!0};function zr(){$&&$!==I&&($.fx=null,$.fy=null),$=null}function dn(){if(re!==null){var d=Ye.get(re);$=d?d.sim:null}$&&$!==I&&($.fx=$.x,$.fy=$.y)}function Ie(d){if(d!==re){zr(),re=d,dn(),yr(Q,an,d),Je.clear();for(var g=0;g<Q.length;g++)Q[g].active&&Je.add(Q[g].sim.id);H.alpha(Math.max(H.alpha(),.2)),I||H.alphaTarget(d!==null?.18:0),Pe=!0,N.style.cursor=d!==null?"pointer":"",ue=!0}}function $r(d){d.external?window.open(d.id,"_blank","noopener,noreferrer"):window.location.href=Rt(d.id)}function bt(d){var g=N.getBoundingClientRect();return[d.clientX-g.left,d.clientY-g.top]}function Yr(d){var g=ct(Q,d[0],d[1]);return g?g.sim.id:null}function Dn(d){if(!(R||d.pointerType==="mouse"&&d.button!==0)){var g=bt(d),C=ct(Q,g[0],g[1]);if(R={id:d.pointerId,start:g,last:g,lastTime:d.timeStamp,startTime:d.timeStamp,moved:!1},K=[0,0],N.setPointerCapture)try{N.setPointerCapture(d.pointerId)}catch{}ae==="focus"&&(ke=g,pe=1,De=Be,C&&Tr&&(I=C.sim,I.fx=I.x,I.fy=I.y,H.alpha(Math.max(H.alpha(),.3)).alphaTarget(.3))),Ie(C?C.sim.id:null)}}function hn(d){var g=bt(d);if(!R||d.pointerId!==R.id){if(d.pointerType==="touch")return;Ie(Yr(g));return}var C=g[0]-R.last[0],w=g[1]-R.last[1],O=Math.max(d.timeStamp-R.lastTime,1);if(R.last=g,R.lastTime=d.timeStamp,Math.hypot(g[0]-R.start[0],g[1]-R.start[1])>6&&(R.moved=!0),ae==="focus"){if(ke=g,I){var z=fn(g[0],g[1]);I.fx=z[0],I.fy=z[1]}}else R.moved&&(cn(C,w),K=[.7*K[0]+.3*C/O,.7*K[1]+.3*w/O],re!==null&&Ie(null));ue=!0}function Ze(d){if(!(!R||d.pointerId!==R.id)){var g=bt(d),C=!R.moved&&d.timeStamp-R.startTime<500;if(d.timeStamp-R.lastTime>80&&(K=[0,0]),I&&(H.alphaTarget(0),I.fx=null,I.fy=null,I=null),dn(),re!==null&&H.alphaTarget(.18),R=null,ae==="focus"&&d.pointerType!=="mouse"&&(pe=0,De=1),d.type==="pointerup"&&C){var w=ct(Q,g[0],g[1]);w&&$r(w.sim)}d.pointerType==="touch"&&Ie(null),ue=!0}}function pn(d){R||d.pointerType==="touch"||Ie(null)}function Fn(d){if(!(ae!=="focus"||d.pointerType==="touch")&&!(R&&d.pointerId===R.id)){var g=N.getBoundingClientRect(),C=ar(d.clientX,d.clientY,g.left,g.top,g.left+g.width,g.top+g.height),w=C>0?1-Wr*ir(C,Gr):Be,O=C>0?0:1;w===De&&w===1&&O===pe||(ke=[d.clientX-g.left,d.clientY-g.top],De=w,pe=O,ue=!0)}}function mn(){R||(pe=0,De=1,ue=!0)}N.addEventListener("pointerdown",Dn),N.addEventListener("pointermove",hn),N.addEventListener("pointerup",Ze),N.addEventListener("pointercancel",Ze),N.addEventListener("pointerleave",pn),window.addEventListener("pointermove",Fn,{passive:!0}),document.documentElement.addEventListener("mouseleave",mn);var _n=Ht(),vn={nodes:Q,links:an,hoveredId:null,options:ht,palette:Ft,bounds:{width:Y,height:q,padding:4}};function qr(){if(Pe){Pe=!1;var d=re!==null;Ke.clear(),!d&&mt>0&&he>0&&(Xt(Q,U,V,_t),br(Q,V.cx,V.cy,Nr,Ke));for(var g=mt*he,C=0,w=0;w<te.links.length;w++){var O=te.links[w],z=ge;if(d){var oe=O.source.id===re||O.target.id===re;oe&&(z=Pt(ge,Ur,1,0))}else z=Pt(ge,g,Ke.get(O.source.id)||0,Ke.get(O.target.id)||0);gt[w]=z,C=Math.max(C,Math.abs(z-Me[w]))}if(C>n*Math.max(ge,1)){var Fe=Me;Me=gt,gt=Fe,Mr.distance(function(xe,be){return Me[be]}),H.alpha()<i&&H.alpha(i)}}}var gn=!1,En=performance.now();function xn(d){if(!gn){var g=Math.min(Math.max((d||performance.now())-En,0),50);if(En=d||performance.now(),Vr(g)&&(ue=!0,Pe=!0),qr(),H.alpha()>=H.alphaMin()&&(H.tick(),ue=!0,Pe=!0),I&&R){var C=fn(R.last[0],R.last[1]);I.fx=I.x=C[0],I.fy=I.y=C[1],ue=!0}ue&&(ue=!1,Xt(Q,U,V,_t),vn.hoveredId=re,Ar(vn,_n),de.render(_n)),requestAnimationFrame(xn)}}return xn(),function(){gn=!0,$&&($.fx=null,$.fy=null),Je.clear(),H.stop(),N.removeEventListener("pointerdown",Dn),N.removeEventListener("pointermove",hn),N.removeEventListener("pointerup",Ze),N.removeEventListener("pointercancel",Ze),N.removeEventListener("pointerleave",pn),window.removeEventListener("pointermove",Fn),document.documentElement.removeEventListener("mouseleave",mn),de.destroy()}}var M=[],L=[],Z=0;function Oe(){for(var b=0;b<M.length;b++)M[b]();M=[]}function ft(){for(var b=0;b<L.length;b++)L[b]();L=[]}var se=[],Te=[],He=null,Xe=null,je=null;function dt(){ft();for(var b=0;b<se.length;b++){se[b].classList.remove("active");var T=se[b].closest(".sidebar");T&&(T.style.zIndex="")}}function Ae(){for(var b=0;b<se.length;b++)if(se[b].classList.contains("active"))return!0;return!1}function Ve(){ft();for(var b=a(),T=0;T<se.length;T++){var B=se[T];B.classList.add("active");var k=B.closest(".sidebar");k&&(k.style.zIndex="1");var ce=B.querySelector(".global-graph-container");ce&&(function(ee){E(ee,b,void 0).then(function(j){L.push(j)}).catch(function(j){console.error("[Graph] Global render error:",j)})})(ce)}}function jt(){Ae()?dt():Ve()}function Dt(){Oe();var b=++Z,T=a();A(T);for(var B=document.querySelectorAll(".graph-container"),k=0;k<B.length;k++)(function(ce){E(ce,T,b).then(function(ee){b===Z&&M.push(ee)}).catch(function(ee){console.error("[Graph] Local render error:",ee)})})(B[k])}function ze(b){var T=b.detail?b.detail.url:a();if(A(_e(T)),Dt(),se=Array.from(document.querySelectorAll(".global-graph-outer")),je)for(var B=0;B<Te.length;B++)Te[B].removeEventListener("click",je);Te=Array.from(document.querySelectorAll(".global-graph-icon")),je=function(){jt()};for(var B=0;B<Te.length;B++)Te[B].addEventListener("click",je);He&&document.removeEventListener("click",He),He=function(k){if(Ae()){var ce=k.target.closest(".global-graph-container"),ee=k.target.closest(".global-graph-icon");!ce&&!ee&&dt()}},document.addEventListener("click",He),Xe&&document.removeEventListener("keydown",Xe),Xe=function(k){if(k.key==="Escape"){Ae()&&dt();return}k.key==="g"&&(k.ctrlKey||k.metaKey)&&!k.shiftKey&&(k.preventDefault(),jt())},document.addEventListener("keydown",Xe),Ae()&&Ve()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){ze({detail:{url:a()}})}):ze({detail:{url:a()}}),document.addEventListener("prenav",function(){Oe(),ft()}),document.addEventListener("nav",ze),document.addEventListener("render",ze);function Lr(){Dt(),Ae()&&Ve()}document.addEventListener("themechange",Lr)}})();\n';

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