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
var graph_inline_default = 'var to=Object.defineProperty;var ro=(e,n,t)=>n in e?to(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var ze=(e,n,t)=>ro(e,typeof n!="symbol"?n+"":n,t);var Lt,U,Rt,oo,xe,St,Tt,Mt,An,on,Xe,Pt,Bn,wn,kn,uo,It={},ln=[],lo=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,sn=Array.isArray;function he(e,n){for(var t in n)e[t]=n[t];return e}function Ln(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Sn(e,n,t,u,o){var l={type:e,props:n,key:t,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++Rt,__i:-1,__u:0};return o==null&&U.vnode!=null&&U.vnode(l),l}function Ne(e){return e.children}function un(e,n){this.props=e,this.context=n}function Ie(e,n){if(n==null)return e.__?Ie(e.__,e.__i+1):null;for(var t;n<e.__k.length;n++)if((t=e.__k[n])!=null&&t.__e!=null)return t.__e;return typeof e.type=="function"?Ie(e):null}function ao(e){if(e.__P&&e.__d){var n=e.__v,t=n.__e,u=[],o=[],l=he({},n);l.__v=n.__v+1,U.vnode&&U.vnode(l),Wt(e.__P,l,n,e.__n,e.__P.namespaceURI,32&n.__u?[t]:null,u,t??Ie(n),!!(32&n.__u),o),l.__v=n.__v,l.__.__k[l.__i]=l,co(u,l,o),n.__e=n.__=null,l.__e!=t&&Nt(l)}}function Nt(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(n){if(n!=null&&n.__e!=null)return e.__e=e.__c.base=n.__e}),Nt(e)}function wt(e){(!e.__d&&(e.__d=!0)&&xe.push(e)&&!an.__r++||St!=U.debounceRendering)&&((St=U.debounceRendering)||Tt)(an)}function an(){try{for(var e,n=1;xe.length;)xe.length>n&&xe.sort(Mt),e=xe.shift(),n=xe.length,ao(e)}finally{xe.length=an.__r=0}}function Ot(e,n,t,u,o,l,i,r,c,s,h){var d,a,D,_,F,C,p,m=u&&u.__k||ln,y=n.length;for(c=io(t,n,m,c,y),d=0;d<y;d++)(D=t.__k[d])!=null&&(a=D.__i!=-1&&m[D.__i]||It,D.__i=d,C=Wt(e,D,a,o,l,i,r,c,s,h),_=D.__e,D.ref&&a.ref!=D.ref&&(a.ref&&Rn(a.ref,null,D),h.push(D.ref,D.__c||_,D)),F==null&&_!=null&&(F=_),(p=!!(4&D.__u))||a.__k===D.__k?(c=Ut(D,c,e,p),p&&a.__e&&(a.__e=null)):typeof D.type=="function"&&C!==void 0?c=C:_&&(c=_.nextSibling),D.__u&=-7);return t.__e=F,c}function io(e,n,t,u,o){var l,i,r,c,s,h=t.length,d=h,a=0;for(e.__k=new Array(o),l=0;l<o;l++)(i=n[l])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=e.__k[l]=Sn(null,i,null,null,null):sn(i)?i=e.__k[l]=Sn(Ne,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=e.__k[l]=Sn(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):e.__k[l]=i,c=l+a,i.__=e,i.__b=e.__b+1,r=null,(s=i.__i=so(i,t,c,d))!=-1&&(d--,(r=t[s])&&(r.__u|=2)),r==null||r.__v==null?(s==-1&&(o>h?a--:o<h&&a++),typeof i.type!="function"&&(i.__u|=4)):s!=c&&(s==c-1?a--:s==c+1?a++:(s>c?a--:a++,i.__u|=4))):e.__k[l]=null;if(d)for(l=0;l<h;l++)(r=t[l])!=null&&(2&r.__u)==0&&(r.__e==u&&(u=Ie(r)),Ht(r,r));return u}function Ut(e,n,t,u){var o,l;if(typeof e.type=="function"){for(o=e.__k,l=0;o&&l<o.length;l++)o[l]&&(o[l].__=e,n=Ut(o[l],n,t,u));return n}e.__e!=n&&(u&&(n&&e.type&&!n.parentNode&&(n=Ie(e)),t.insertBefore(e.__e,n||null)),n=e.__e);do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function so(e,n,t,u){var o,l,i,r=e.key,c=e.type,s=n[t],h=s!=null&&(2&s.__u)==0;if(s===null&&r==null||h&&r==s.key&&c==s.type)return t;if(u>(h?1:0)){for(o=t-1,l=t+1;o>=0||l<n.length;)if((s=n[i=o>=0?o--:l++])!=null&&(2&s.__u)==0&&r==s.key&&c==s.type)return i}return-1}function kt(e,n,t){n[0]=="-"?e.setProperty(n,t??""):e[n]=t==null?"":typeof t!="number"||lo.test(n)?t:t+"px"}function rn(e,n,t,u,o){var l,i;e:if(n=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(n in u)t&&n in t||kt(e.style,n,"");if(t)for(n in t)u&&t[n]==u[n]||kt(e.style,n,t[n])}else if(n[0]=="o"&&n[1]=="n")l=n!=(n=n.replace(Pt,"$1")),i=n.toLowerCase(),n=i in e||n=="onFocusOut"||n=="onFocusIn"?i.slice(2):n.slice(2),e.l||(e.l={}),e.l[n+l]=t,t?u?t[Xe]=u[Xe]:(t[Xe]=Bn,e.addEventListener(n,l?kn:wn,l)):e.removeEventListener(n,l?kn:wn,l);else{if(o=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in e)try{e[n]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&n[4]!="-"?e.removeAttribute(n):e.setAttribute(n,n=="popover"&&t==1?"":t))}}function Bt(e){return function(n){if(this.l){var t=this.l[n.type+e];if(n[on]==null)n[on]=Bn++;else if(n[on]<t[Xe])return;return t(U.event?U.event(n):n)}}}function Wt(e,n,t,u,o,l,i,r,c,s){var h,d,a,D,_,F,C,p,m,y,A,E,k,T,x,M,L=n.type;if(n.constructor!==void 0)return null;128&t.__u&&(c=!!(32&t.__u),l=[r=n.__e=t.__e]),(h=U.__b)&&h(n);e:if(typeof L=="function"){d=i.length;try{if(m=n.props,y=L.prototype&&L.prototype.render,A=(h=L.contextType)&&u[h.__c],E=h?A?A.props.value:h.__:u,t.__c?p=(a=n.__c=t.__c).__=a.__E:(y?n.__c=a=new L(m,E):(n.__c=a=new un(m,E),a.constructor=L,a.render=po),A&&A.sub(a),a.state||(a.state={}),a.__n=u,D=a.__d=!0,a.__h=[],a._sb=[]),y&&a.__s==null&&(a.__s=a.state),y&&L.getDerivedStateFromProps!=null&&(a.__s==a.state&&(a.__s=he({},a.__s)),he(a.__s,L.getDerivedStateFromProps(m,a.__s))),_=a.props,F=a.state,a.__v=n,D)y&&L.getDerivedStateFromProps==null&&a.componentWillMount!=null&&a.componentWillMount(),y&&a.componentDidMount!=null&&a.__h.push(a.componentDidMount);else{if(y&&L.getDerivedStateFromProps==null&&m!==_&&a.componentWillReceiveProps!=null&&a.componentWillReceiveProps(m,E),n.__v==t.__v||!a.__e&&a.shouldComponentUpdate!=null&&a.shouldComponentUpdate(m,a.__s,E)===!1){n.__v!=t.__v&&(a.props=m,a.state=a.__s,a.__d=!1),n.__e=t.__e,n.__k=t.__k,n.__k.some(function(V){V&&(V.__=n)}),ln.push.apply(a.__h,a._sb),a._sb=[],a.__h.length&&i.push(a);break e}a.componentWillUpdate!=null&&a.componentWillUpdate(m,a.__s,E),y&&a.componentDidUpdate!=null&&a.__h.push(function(){a.componentDidUpdate(_,F,C)})}if(a.context=E,a.props=m,a.__P=e,a.__e=!1,k=U.__r,T=0,y)a.state=a.__s,a.__d=!1,k&&k(n),h=a.render(a.props,a.state,a.context),ln.push.apply(a.__h,a._sb),a._sb=[];else do a.__d=!1,k&&k(n),h=a.render(a.props,a.state,a.context),a.state=a.__s;while(a.__d&&++T<25);a.state=a.__s,a.getChildContext!=null&&(u=he(he({},u),a.getChildContext())),y&&!D&&a.getSnapshotBeforeUpdate!=null&&(C=a.getSnapshotBeforeUpdate(_,F)),x=h!=null&&h.type===Ne&&h.key==null?jt(h.props.children):h,r=Ot(e,sn(x)?x:[x],n,t,u,o,l,i,r,c,s),a.base=n.__e,n.__u&=-161,a.__h.length&&i.push(a),p&&(a.__E=a.__=null)}catch(V){if(i.length=d,n.__v=null,c||l!=null){if(V.then){for(n.__u|=c?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;l!=null&&(l[l.indexOf(r)]=null),n.__e=r}else if(l!=null)for(M=l.length;M--;)Ln(l[M])}else n.__e=t.__e;n.__k==null&&(n.__k=t.__k||[]),V.then||Gt(n),U.__e(V,n,t)}}else l==null&&n.__v==t.__v?(n.__k=t.__k,n.__e=t.__e):r=n.__e=fo(t.__e,n,t,u,o,l,i,c,s);return(h=U.diffed)&&h(n),128&n.__u?void 0:r}function Gt(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Gt))}function co(e,n,t){for(var u=0;u<t.length;u++)Rn(t[u],t[++u],t[++u]);U.__c&&U.__c(n,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(l){l.call(o)})}catch(l){U.__e(l,o.__v)}})}function jt(e){return typeof e!="object"||e==null||e.__b>0?e:sn(e)?e.map(jt):e.constructor!==void 0?null:he({},e)}function fo(e,n,t,u,o,l,i,r,c){var s,h,d,a,D,_,F,C=t.props||It,p=n.props,m=n.type;if(m=="svg"?o="http://www.w3.org/2000/svg":m=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),l!=null){for(s=0;s<l.length;s++)if((D=l[s])&&"setAttribute"in D==!!m&&(m?D.localName==m:D.nodeType==3)){e=D,l[s]=null;break}}if(e==null){if(m==null)return document.createTextNode(p);e=document.createElementNS(o,m,p.is&&p),r&&(U.__m&&U.__m(n,l),r=!1),l=null}if(m==null)C===p||r&&e.data==p||(e.data=p);else{if(l=m=="textarea"&&p.defaultValue!=null?null:l&&Lt.call(e.childNodes),!r&&l!=null)for(C={},s=0;s<e.attributes.length;s++)C[(D=e.attributes[s]).name]=D.value;for(s in C)D=C[s],s=="dangerouslySetInnerHTML"?d=D:s=="children"||s in p||s=="value"&&"defaultValue"in p||s=="checked"&&"defaultChecked"in p||rn(e,s,null,D,o);for(s in p)D=p[s],s=="children"?a=D:s=="dangerouslySetInnerHTML"?h=D:s=="value"?_=D:s=="checked"?F=D:r&&typeof D!="function"||C[s]===D||rn(e,s,D,C[s],o);if(h)r||d&&(h.__html==d.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),n.__k=[];else if(d&&(e.innerHTML=""),Ot(n.type=="template"?e.content:e,sn(a)?a:[a],n,t,u,m=="foreignObject"?"http://www.w3.org/1999/xhtml":o,l,i,l?l[0]:t.__k&&Ie(t,0),r,c),l!=null)for(s=l.length;s--;)Ln(l[s]);r&&m!="textarea"||(s="value",m=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[s]||m=="progress"&&!_||m=="option"&&_!=C[s])&&rn(e,s,_,C[s],o),s="checked",F!=null&&F!=e[s]&&rn(e,s,F,C[s],o))}return e}function Rn(e,n,t){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&n==null||(e.__u=e(n))}else e.current=n}catch(o){U.__e(o,t)}}function Ht(e,n,t){var u,o;if(U.unmount&&U.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||Rn(u,null,n)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(l){U.__e(l,n)}u.base=u.__P=u.__n=null}if(u=e.__k)for(o=0;o<u.length;o++)u[o]&&Ht(u[o],n,t||typeof e.type!="function");t||Ln(e.__e),e.__c=e.__=e.__e=void 0}function po(e,n,t){return this.constructor(e,t)}Lt=ln.slice,U={__e:function(e,n,t,u){for(var o,l,i;n=n.__;)if((o=n.__c)&&!o.__)try{if((l=o.constructor)&&l.getDerivedStateFromError!=null&&(o.setState(l.getDerivedStateFromError(e)),i=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,u||{}),i=o.__d),i)return o.__E=o}catch(r){e=r}throw e}},Rt=0,oo=function(e){return e!=null&&e.constructor===void 0},un.prototype.setState=function(e,n){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=he({},this.state),typeof e=="function"&&(e=e(he({},t),this.props)),e&&he(t,e),e!=null&&this.__v&&(n&&this._sb.push(n),wt(this))},un.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),wt(this))},un.prototype.render=Ne,xe=[],Tt=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Mt=function(e,n){return e.__v.__b-n.__v.__b},an.__r=0,An=Math.random().toString(8),on="__d"+An,Xe="__a"+An,Pt=/(PointerCapture)$|Capture$/i,Bn=0,wn=Bt(!1),kn=Bt(!0),uo=0;var mo=Object.create,In=Object.defineProperty,Do=Object.getOwnPropertyDescriptor,$t=Object.getOwnPropertyNames,vo=Object.getPrototypeOf,go=Object.prototype.hasOwnProperty,fn=(e,n)=>function(){return n||(0,e[$t(e)[0]])((n={exports:{}}).exports,n),n.exports},_o=(e,n)=>{for(var t in n)In(e,t,{get:n[t],enumerable:!0})},Fo=(e,n,t,u)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of $t(n))!go.call(e,o)&&o!==t&&In(e,o,{get:()=>n[o],enumerable:!(u=Do(n,o))||u.enumerable});return e},yo=(e,n,t)=>(t=e!=null?mo(vo(e)):{},Fo(In(t,"default",{value:e,enumerable:!0}),e)),Eo=fn({"node_modules/inline-style-parser/cjs/index.js"(e,n){var t=/\\/\\*[^*]*\\*+([^/*][^*]*\\*+)*\\//g,u=/\\n/g,o=/^\\s*/,l=/^(\\*?[-#/*\\\\\\w]+(\\[[0-9a-z_-]+\\])?)\\s*/,i=/^:\\s*/,r=/^((?:\'(?:\\\\\'|.)*?\'|"(?:\\\\"|.)*?"|\\([^)]*?\\)|[^};])+)/,c=/^[;\\s]*/,s=/^\\s+|\\s+$/g,h=`\n`,d="/",a="*",D="",_="comment",F="declaration";function C(m,y){if(typeof m!="string")throw new TypeError("First argument must be a string");if(!m)return[];y=y||{};var A=1,E=1;function k(R){var g=R.match(u);g&&(A+=g.length);var B=R.lastIndexOf(h);E=~B?R.length-B:E+R.length}function T(){var R={line:A,column:E};return function(g){return g.position=new x(R),V(),g}}function x(R){this.start=R,this.end={line:A,column:E},this.source=y.source}x.prototype.content=m;function M(R){var g=new Error(y.source+":"+A+":"+E+": "+R);if(g.reason=R,g.filename=y.source,g.line=A,g.column=E,g.source=m,!y.silent)throw g}function L(R){var g=R.exec(m);if(g){var B=g[0];return k(B),m=m.slice(B.length),g}}function V(){L(o)}function De(R){var g;for(R=R||[];g=Ue();)g!==!1&&R.push(g);return R}function Ue(){var R=T();if(!(d!=m.charAt(0)||a!=m.charAt(1))){for(var g=2;D!=m.charAt(g)&&(a!=m.charAt(g)||d!=m.charAt(g+1));)++g;if(g+=2,D===m.charAt(g-1))return M("End of comment missing");var B=m.slice(2,g-2);return E+=2,k(B),m=m.slice(g),E+=2,R({type:_,comment:B})}}function qe(){var R=T(),g=L(l);if(g){if(Ue(),!L(i))return M("property missing \':\'");var B=L(r),N=R({type:F,property:p(g[0].replace(t,D)),value:B?p(B[0].replace(t,D)):D});return L(c),N}}function Be(){var R=[];De(R);for(var g;g=qe();)g!==!1&&(R.push(g),De(R));return R}return V(),Be()}function p(m){return m?m.replace(s,D):D}n.exports=C}}),xo=fn({"node_modules/style-to-object/cjs/index.js"(e){var n=e&&e.__importDefault||function(o){return o&&o.__esModule?o:{default:o}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=u;var t=n(Eo());function u(o,l){let i=null;if(!o||typeof o!="string")return i;let r=(0,t.default)(o),c=typeof l=="function";return r.forEach(s=>{if(s.type!=="declaration")return;let{property:h,value:d}=s;c?l(h,d,s):d&&(i=i||{},i[h]=d)}),i}}}),bo=fn({"node_modules/style-to-js/cjs/utilities.js"(e){Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var n=/^--[a-zA-Z0-9_-]+$/,t=/-([a-z])/g,u=/^[^-]+$/,o=/^-(webkit|moz|ms|o|khtml)-/,l=/^-(ms)-/,i=function(h){return!h||u.test(h)||n.test(h)},r=function(h,d){return d.toUpperCase()},c=function(h,d){return"".concat(d,"-")},s=function(h,d){return d===void 0&&(d={}),i(h)?h:(h=h.toLowerCase(),d.reactCompat?h=h.replace(l,c):h=h.replace(o,c),h.replace(t,r))};e.camelCase=s}}),Co=fn({"node_modules/style-to-js/cjs/index.js"(e,n){var t=e&&e.__importDefault||function(i){return i&&i.__esModule?i:{default:i}},u=t(xo()),o=bo();function l(i,r){var c={};return!i||typeof i!="string"||(0,u.default)(i,function(s,h){s&&h&&(c[(0,o.camelCase)(s,r)]=h)}),c}l.default=l,n.exports=l}});var qo=Object.hasOwnProperty;function be(e){let n=wo(So(e,"index"),!0);return n.length===0?"/":n}function qt(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Nn(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function On(e,n){let t=n??Nn(),u=e.startsWith("/")?e:"/"+e;return t+u}function Ao(e,n){return e===n||e.endsWith("/"+n)}function So(e,n){return Ao(e,n)&&(e=e.slice(0,-n.length)),e}function wo(e,n){return e.startsWith("/")&&(e=e.substring(1)),!n&&e.endsWith("/")&&(e=e.slice(0,-1)),e}var ko={\\u0142:"l",\\u0141:"L",\\u00F8:"o",\\u00D8:"O",\\u0111:"d",\\u0110:"D",\\u00F0:"d",\\u00D0:"D",\\u0127:"h",\\u0126:"H",\\u0167:"t",\\u0166:"T",\\u0140:"l",\\u013F:"L",\\u0131:"i",\\u019A:"l",\\u0180:"b",\\u0268:"i",\\u0289:"u",\\u00DF:"ss","\\u1E9E":"SS",\\u00E6:"ae",\\u00C6:"AE",\\u0153:"oe",\\u0152:"OE",\\u00FE:"th",\\u00DE:"Th"},Ko=new RegExp(`[${Object.keys(ko).join("")}]`,"gu");function Kt(e){for(;e.firstChild;)e.removeChild(e.firstChild)}var Ve=class{constructor(e,n,t){this.normal=n,this.property=e,t&&(this.space=t)}};Ve.prototype.normal={};Ve.prototype.property={};Ve.prototype.space=void 0;function Jt(e,n){let t={},u={};for(let o of e)Object.assign(t,o.property),Object.assign(u,o.normal);return new Ve(t,u,n)}function zt(e){return e.toLowerCase()}var ne=class{constructor(e,n){this.attribute=n,this.property=e}};ne.prototype.attribute="";ne.prototype.booleanish=!1;ne.prototype.boolean=!1;ne.prototype.commaOrSpaceSeparated=!1;ne.prototype.commaSeparated=!1;ne.prototype.defined=!1;ne.prototype.mustUseProperty=!1;ne.prototype.number=!1;ne.prototype.overloadedBoolean=!1;ne.prototype.property="";ne.prototype.spaceSeparated=!1;ne.prototype.space=void 0;var cn={};_o(cn,{boolean:()=>S,booleanish:()=>H,commaOrSpaceSeparated:()=>ee,commaSeparated:()=>Se,number:()=>v,overloadedBoolean:()=>Mn,spaceSeparated:()=>I});var Bo=0,S=we(),H=we(),Mn=we(),v=we(),I=we(),Se=we(),ee=we();function we(){return 2**++Bo}var Tn=Object.keys(cn),Zt=class extends ne{constructor(e,n,t,u){let o=-1;if(super(e,n),Xt(this,"space",u),typeof t=="number")for(;++o<Tn.length;){let l=Tn[o];Xt(this,Tn[o],(t&cn[l])===cn[l])}}};Zt.prototype.defined=!0;function Xt(e,n,t){t&&(e[n]=t)}function Oe(e){let n={},t={};for(let[u,o]of Object.entries(e.properties)){let l=new Zt(u,e.transform(e.attributes||{},u),o,e.space);e.mustUseProperty&&e.mustUseProperty.includes(u)&&(l.mustUseProperty=!0),n[u]=l,t[zt(u)]=u,t[zt(l.attribute)]=u}return new Ve(n,t,e.space)}var Qt=Oe({properties:{ariaActiveDescendant:null,ariaAtomic:H,ariaAutoComplete:null,ariaBusy:H,ariaChecked:H,ariaColCount:v,ariaColIndex:v,ariaColSpan:v,ariaControls:I,ariaCurrent:null,ariaDescribedBy:I,ariaDetails:null,ariaDisabled:H,ariaDropEffect:I,ariaErrorMessage:null,ariaExpanded:H,ariaFlowTo:I,ariaGrabbed:H,ariaHasPopup:null,ariaHidden:H,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:I,ariaLevel:v,ariaLive:null,ariaModal:H,ariaMultiLine:H,ariaMultiSelectable:H,ariaOrientation:null,ariaOwns:I,ariaPlaceholder:null,ariaPosInSet:v,ariaPressed:H,ariaReadOnly:H,ariaRelevant:null,ariaRequired:H,ariaRoleDescription:I,ariaRowCount:v,ariaRowIndex:v,ariaRowSpan:v,ariaSelected:H,ariaSetSize:v,ariaSort:null,ariaValueMax:v,ariaValueMin:v,ariaValueNow:v,ariaValueText:null,role:null},transform(e,n){return n==="role"?n:"aria-"+n.slice(4).toLowerCase()}});function er(e,n){return n in e?e[n]:n}function nr(e,n){return er(e,n.toLowerCase())}var Lo=Oe({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:Se,acceptCharset:I,accessKey:I,action:null,allow:null,allowFullScreen:S,allowPaymentRequest:S,allowUserMedia:S,alpha:S,alt:null,as:null,async:S,autoCapitalize:null,autoComplete:I,autoFocus:S,autoPlay:S,blocking:I,capture:null,charSet:null,checked:S,cite:null,className:I,closedBy:null,colorSpace:null,cols:v,colSpan:v,command:null,commandFor:null,content:null,contentEditable:H,controls:S,controlsList:I,coords:v|Se,crossOrigin:null,data:null,dateTime:null,decoding:null,default:S,defer:S,dir:null,dirName:null,disabled:S,download:Mn,draggable:H,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:S,formTarget:null,headers:I,height:v,hidden:Mn,high:v,href:null,hrefLang:null,htmlFor:I,httpEquiv:I,id:null,imageSizes:null,imageSrcSet:null,inert:S,inputMode:null,integrity:null,is:null,isMap:S,itemId:null,itemProp:I,itemRef:I,itemScope:S,itemType:I,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:S,low:v,manifest:null,max:null,maxLength:v,media:null,method:null,min:null,minLength:v,multiple:S,muted:S,name:null,nonce:null,noModule:S,noValidate:S,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:S,optimum:v,pattern:null,ping:I,placeholder:null,playsInline:S,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:S,referrerPolicy:null,rel:I,required:S,reversed:S,rows:v,rowSpan:v,sandbox:I,scope:null,scoped:S,seamless:S,selected:S,shadowRootClonable:S,shadowRootCustomElementRegistry:S,shadowRootDelegatesFocus:S,shadowRootMode:null,shadowRootSerializable:S,shape:null,size:v,sizes:null,slot:null,span:v,spellCheck:H,src:null,srcDoc:null,srcLang:null,srcSet:null,start:v,step:null,style:null,tabIndex:v,target:null,title:null,translate:null,type:null,typeMustMatch:S,useMap:null,value:H,width:v,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:I,axis:null,background:null,bgColor:null,border:v,borderColor:null,bottomMargin:v,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:S,declare:S,event:null,face:null,frame:null,frameBorder:null,hSpace:v,leftMargin:v,link:null,longDesc:null,lowSrc:null,marginHeight:v,marginWidth:v,noResize:S,noHref:S,noShade:S,noWrap:S,object:null,profile:null,prompt:null,rev:null,rightMargin:v,rules:null,scheme:null,scrolling:H,standby:null,summary:null,text:null,topMargin:v,valueType:null,version:null,vAlign:null,vLink:null,vSpace:v,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:S,disablePictureInPicture:S,disableRemotePlayback:S,exportParts:Se,part:I,prefix:null,property:null,results:v,security:null,unselectable:null},space:"html",transform:nr}),Ro=Oe({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:ee,accentHeight:v,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:v,amplitude:v,arabicForm:null,ascent:v,attributeName:null,attributeType:null,azimuth:v,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:v,by:null,calcMode:null,capHeight:v,className:I,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:v,diffuseConstant:v,direction:null,display:null,dur:null,divisor:v,dominantBaseline:null,download:S,dx:null,dy:null,edgeMode:null,editable:null,elevation:v,enableBackground:null,end:null,event:null,exponent:v,externalResourcesRequired:null,fill:null,fillOpacity:v,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:Se,g2:Se,glyphName:Se,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:v,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:v,horizOriginX:v,horizOriginY:v,id:null,ideographic:v,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:v,k:v,k1:v,k2:v,k3:v,k4:v,kernelMatrix:ee,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:v,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:v,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:v,overlineThickness:v,paintOrder:null,panose1:null,path:null,pathLength:v,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:I,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:v,pointsAtY:v,pointsAtZ:v,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:ee,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:ee,rev:ee,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:ee,requiredFeatures:ee,requiredFonts:ee,requiredFormats:ee,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:v,specularExponent:v,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:v,strikethroughThickness:v,string:null,stroke:null,strokeDashArray:ee,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:v,strokeOpacity:v,strokeWidth:null,style:null,surfaceScale:v,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:ee,tabIndex:v,tableValues:null,target:null,targetX:v,targetY:v,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:ee,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:v,underlineThickness:v,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:v,values:null,vAlphabetic:v,vMathematical:v,vectorEffect:null,vHanging:v,vIdeographic:v,version:null,vertAdvY:v,vertOriginX:v,vertOriginY:v,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:v,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:er}),tr=Oe({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,n){return"xlink:"+n.slice(5).toLowerCase()}}),rr=Oe({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:nr}),or=Oe({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,n){return"xml:"+n.slice(3).toLowerCase()}});var Jo=Jt([Qt,Lo,tr,rr,or],"html"),Zo=Jt([Qt,Ro,tr,rr,or],"svg");var Qo=yo(Co()),eu=To("start");function To(e){return n;function n(t){let u=t&&t.position&&t.position[e]||{};if(typeof u.line=="number"&&u.line>0&&typeof u.column=="number"&&u.column>0)return{line:u.line,column:u.column,offset:typeof u.offset=="number"&&u.offset>-1?u.offset:void 0}}}function Mo(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?Vt(e.position):"start"in e||"end"in e?Vt(e):"line"in e||"column"in e?Pn(e):""}function Pn(e){return Yt(e&&e.line)+":"+Yt(e&&e.column)}function Vt(e){return Pn(e&&e.start)+"-"+Pn(e&&e.end)}function Yt(e){return e&&typeof e=="number"?e:1}var te=class extends Error{constructor(e,n,t){super(),typeof n=="string"&&(t=n,n=void 0);let u="",o={},l=!1;if(n&&("line"in n&&"column"in n?o={place:n}:"start"in n&&"end"in n?o={place:n}:"type"in n?o={ancestors:[n],place:n.position}:o={...n}),typeof e=="string"?u=e:!o.cause&&e&&(l=!0,u=e.message,o.cause=e),!o.ruleId&&!o.source&&typeof t=="string"){let r=t.indexOf(":");r===-1?o.ruleId=t:(o.source=t.slice(0,r),o.ruleId=t.slice(r+1))}if(!o.place&&o.ancestors&&o.ancestors){let r=o.ancestors[o.ancestors.length-1];r&&(o.place=r.position)}let i=o.place&&"start"in o.place?o.place.start:o.place;this.ancestors=o.ancestors||void 0,this.cause=o.cause||void 0,this.column=i?i.column:void 0,this.fatal=void 0,this.file="",this.message=u,this.line=i?i.line:void 0,this.name=Mo(o.place)||"1:1",this.place=o.place||void 0,this.reason=this.message,this.ruleId=o.ruleId||void 0,this.source=o.source||void 0,this.stack=l&&o.cause&&typeof o.cause.stack=="string"?o.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};te.prototype.file="";te.prototype.name="";te.prototype.reason="";te.prototype.message="";te.prototype.stack="";te.prototype.column=void 0;te.prototype.line=void 0;te.prototype.ancestors=void 0;te.prototype.cause=void 0;te.prototype.fatal=void 0;te.prototype.place=void 0;te.prototype.ruleId=void 0;te.prototype.source=void 0;var nu={}.hasOwnProperty;function ur(e,n=[.5,.5,.5]){let t=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(t)return[Number(t[1])/255,Number(t[2])/255,Number(t[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let o=u[1]??"";return o.length===3&&(o=o.replace(/./g,"$&$&")),[parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255]}return n}function Un(e,n,t){return[e[0]+(n[0]-e[0])*t,e[1]+(n[1]-e[1])*t,e[2]+(n[2]-e[2])*t]}function Po(e,n,t){let u=e.map((h,d)=>d).sort((h,d)=>(n[d]??0)-(n[h]??0)),o=new Array(e.length).fill(0),l=new Array(e.length).fill(0),i=0,r=0,c=0,s=0;for(let h of u){let d=e[h]??0,a=n[h]??0;i>0&&i+d>t&&(r+=c,i=0,c=0),o[h]=i,l[h]=r,i+=d,c=Math.max(c,a),s=Math.max(s,i)}return{x:o,y:l,width:s,height:r+c}}var dn=4;function lr(e,n,t,u,o,l=2){let i=document.createElement("canvas"),r=i.getContext("2d");if(!r)throw new Error("2D canvas unavailable for graph labels");let c=Math.min(4,Math.max(1,l)*Math.max(u,1));for(;;){let s=n*c;r.font=`${s}px ${t}`;let h=r.measureText("Mg"),d=h.fontBoundingBoxAscent||s*.8,a=h.fontBoundingBoxDescent||s*.25,D=Math.ceil(d+a),_=e.map(p=>Math.ceil(r.measureText(p).width)),F=Po(_.map(p=>p+2*dn),_.map(()=>D+2*dn),o);if((F.width>o||F.height>o)&&c>.25){c*=.75;continue}i.width=Math.max(1,Math.min(o,F.width)),i.height=Math.max(1,Math.min(o,F.height)),r.font=`${s}px ${t}`,r.fillStyle="#fff",r.textBaseline="alphabetic";let C=e.map((p,m)=>{let y=(F.x[m]??0)+dn,A=(F.y[m]??0)+dn,E=_[m]??0;return r.fillText(p,y,A+d),{u0:y/i.width,v0:A/i.height,u1:(y+E)/i.width,v1:(A+D)/i.height,w:E/c,h:D/c}});return{canvas:i,rects:C,scale:c}}}var Y={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7},Ye={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250};function re(e,n,t){return Math.min(t,Math.max(n,e))}function Wn(e){return(Math.pow(.01,1-re(e,0,1))-.01)/(1-.01)}function ar(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function ir(e,n){return n*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function sr(e,n){return re(Math.log2(e)+1-n,0,1)}function cr(e){let{data:n,externalLinks:t,slug:u,depth:o,showTags:l,removeTags:i,nodeSize:r}=e,c=[],s=new Set,h=[],d=new Set(n.keys());function a(y,A){let E=y+`\n`+A;y===A||s.has(E)||(s.add(E),c.push({source:y,target:A}))}n.forEach((y,A)=>{for(let E of y.links??[]){let k=be(E);d.has(k)&&a(A,k)}if(l)for(let E of y.tags??[]){if(i.includes(E))continue;let k=be("tags/"+E);h.includes(k)||h.push(k),a(A,k)}});let D=new Map;for(let y in t){let A=be(y);if(d.has(A))for(let E of t[y]??[])!E||typeof E.url!="string"||(D.has(E.url)||D.set(E.url,E.text||E.url),a(A,E.url))}let _=new Map;for(let y of c)_.set(y.source,(_.get(y.source)??0)+1),_.set(y.target,(_.get(y.target)??0)+1);let F=new Set;if(o>=0){let y=[u],A=new Set([u]);for(let E=0;E<=o&&y.length>0;E++){let k=[];for(let T of y){F.add(T);for(let x of c)x.source===T&&!A.has(x.target)&&(A.add(x.target),k.push(x.target)),x.target===T&&!A.has(x.source)&&(A.add(x.source),k.push(x.source))}y=k}}else d.forEach(y=>F.add(y)),h.forEach(y=>F.add(y)),D.forEach((y,A)=>F.add(A));let C=[],p=new Map;F.forEach(y=>{let A=D.has(y),E=!A&&y.startsWith("tags/"),k=A?D.get(y)??y:E?"#"+y.substring(5):n.get(y)?.title||y,T={id:y,text:k,tags:E||A?[]:n.get(y)?.tags??[],external:A,tag:E,radius:ir(_.get(y)??0,r)};C.push(T),p.set(y,T)});let m=[];for(let y of c){let A=p.get(y.source),E=p.get(y.target);A&&E&&m.push({source:A,target:E})}return{nodes:C,links:m,linkKeys:s}}function fr(e,n,t){let u=e.forceLink(n.links).distance(t.linkDistance),o=u.strength();return u.strength((l,i,r)=>t.linkStrength*o(l,i,r)),e.forceSimulation(n.nodes).force("charge",e.forceManyBody().strength(t.chargeStrength).distanceMin(30)).force("x",e.forceX(0).strength(t.centreStrength)).force("y",e.forceY(0).strength(t.centreStrength)).force("link",u).force("collide",e.forceCollide(l=>Math.max(60,l.radius)).strength(.5))}function dr(e,n,t){let u=Math.min(e.margin,e.width/2,e.height/2);return[Math.min(Math.max(n,u),e.width-u),Math.min(Math.max(t,u),e.height-u)]}function pr(e,n,t){let u=Math.min(e.margin,e.width/2,e.height/2),o=1/0;return n>1e-9?o=Math.min(o,(e.width-u-e.cx)/n):n<-1e-9&&(o=Math.min(o,(e.cx-u)/-n)),t>1e-9?o=Math.min(o,(e.height-u-e.cy)/t):t<-1e-9&&(o=Math.min(o,(e.cy-u)/-t)),Math.max(o,1e-6)}function hr(e){return Math.max(e.mode==="focus"?.05:1,e.magnification)}function mr(e,n,t,u={x:0,y:0,scale:1}){let o=hr(e),l=n-e.cx,i=t-e.cy,r=Math.hypot(l,i);if(r<1e-9)return u.x=e.cx,u.y=e.cy,u.scale=Math.max(o,1),u;let c=l/r,s=i/r,h=pr(e,c,s),d=r/h,a,D;if(e.mode==="focus"){d=Math.min(d,1);let _=(o-1)*d+1;a=o*d/_,D=o/(_*_)}else a=Math.tanh(o*d),D=o*(1-a*a);return u.x=e.cx+c*a*h,u.y=e.cy+s*a*h,u.scale=o<1?1:Math.sqrt(D*(a/d)),u}function Dr(e,n,t){let u=hr(e),o=n-e.cx,l=t-e.cy,i=Math.hypot(o,l);if(i<1e-9)return[e.cx,e.cy];let r=o/i,c=l/i,s=pr(e,r,c),h;if(e.mode==="focus"){let d=Math.min(i/s,1);h=d/(u-(u-1)*d)}else{let d=Math.min(i/s,.999999999);h=Math.atanh(d)/u}return[e.cx+r*h*s,e.cy+c*h*s]}function vr(e,n){if(!(n>0))return 1;let t=2/3*n,u=Math.min(1,Math.max(0,(e-t)/(n-t)));return u*u*(3-2*u)}function gr(e,n,t,u,o,l){let i=Math.max(t-e,0,e-o),r=Math.max(u-n,0,n-l);return Math.hypot(i,r)}function _r(e,n){return e<=0?1:n>0?Math.max(0,1-e/n):0}function Fr(e,n){if(!(n>0))return 1;let t=Math.min(1,Math.max(0,(e-n)/(.5*n)));return 1-t*t*(3-2*t)}var $e=`\nuniform vec3 u_view;   // zoom k, translate x, translate y (CSS pixels)\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 world) {\n  vec2 screen = world * u_view.x + u_view.yz;\n  vec2 clip = screen / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var yr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_c0;\nlayout(location = 5) in vec3 a_c1;\nlayout(location = 6) in vec3 a_tone;\nlayout(location = 7) in vec2 a_vis;\n${$e}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_c0;\nflat out vec3 v_c1;\nflat out vec3 v_tone;\nflat out vec2 v_vis;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_c0 = a_c0;\n  v_c1 = a_c1;\n  v_tone = a_tone;\n  v_vis = a_vis;\n}`,Er=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_c0;\nflat in vec3 v_c1;\nflat in vec3 v_tone;\nflat in vec2 v_vis;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  vec3 col;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n    col = v_c0;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    // Node colour at each end, so links grow out of their nodes, easing into the link tone.\n    col = mix(mix(v_c0, v_c1, smoothstep(0.0, 1.0, h)), v_tone, 0.65 * (1.0 - flare));\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  outColor = vec4(col * w, w);\n}`,xr=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,br=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;       // CSS pixels\nuniform float u_pxPerWorld;  // device pixels per scene unit\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_pxPerWorld, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,Cr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${$e}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Ar=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Sr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${$e}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,wr=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,kr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${$e}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,Br=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Lr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${$e}\nout vec2 v_uv;\nflat out float v_alpha;\nvoid main() {\n  gl_Position = toClip(a_rect.xy + a_corner * a_rect.zw);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Rr=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  outColor = vec4(u_color * a, a);\n}`;var ke=class{constructor(n,t=64){ze(this,"stride",n);ze(this,"data");ze(this,"count",0);this.data=new Float32Array(n*t)}reset(){this.count=0}alloc(){let n=this.count*this.stride;if(n+this.stride>this.data.length){let t=new Float32Array(this.data.length*2);t.set(this.data),this.data=t}return this.count++,n}view(){return this.data.subarray(0,this.count*this.stride)}},jn=18,Hn=8,zn=9,Xn=12,Vn=9,Mr=0,Pr=1,me=.001,Io=5;function Yn(){return{view:{k:1,x:0,y:0},membrane:null,lineHalfWidth:0,labelColor:[0,0,0],field:new ke(jn),lines:new ke(Hn),arrows:new ke(zn),nodes:new ke(Xn),labels:new ke(Vn)}}function hn(e){return Math.sqrt(Math.min(e,2))}var No={hideScale:0,labelRadius:0,labelStrength:0};function $n(e,n,t,u=No){let o=hn(n.k);for(let l of e){let i=l.screen,r=(l.sim.x??0)+(l.shift?.x??0),c=(l.sim.y??0)+(l.shift?.y??0);mr(t,r*n.k+n.x,c*n.k+n.y,i),i.visibility=vr(i.scale,u.hideScale),i.scale*=o;let s=Fr(Math.hypot(i.x-t.cx,i.y-t.cy),u.labelRadius);i.labelRange=1+(s-1)*u.labelStrength}}function pn(e){return e<=1?e:Math.sqrt(e)}function Ir(e,n,t,u,o=new Map){if(o.clear(),!(u>0))return o;for(let l of e){if(l.screen.visibility<=me)continue;let i=Math.hypot(l.screen.x-n,l.screen.y-t)-l.sim.radius*l.screen.scale,r=Math.max(0,i)/u;r>=1||o.set(l,1-r*r*(3-2*r))}return o}var Gn=.9;function qn(e,n,t,u){for(let l of e)l.shift?(l.shift.x=0,l.shift.y=0):l.shift={x:0,y:0};if(!(u>0)||t.size===0)return;let o=new Map;for(let[l,i]of t){let r=u*i;if(r>0)for(let c of n.get(l)??[]){if(c===l||c.sim.fx!=null||!c.shift)continue;let s=r*(1-(t.get(c)??0));s>0&&(c.shift.x+=s*((l.sim.x??0)-(c.sim.x??0)),c.shift.y+=s*((l.sim.y??0)-(c.sim.y??0)),o.set(c,(o.get(c)??0)+s))}}for(let[l,i]of o)i>Gn&&l.shift&&(l.shift.x*=Gn/i,l.shift.y*=Gn/i)}function Nr(e,n,t){let u=new Set;for(let o of n)o.active=t!==null&&(o.source.sim.id===t||o.target.sim.id===t),o.active&&(u.add(o.source.sim.id),u.add(o.target.sim.id));t!==null&&u.add(t);for(let o of e)o.active=u.has(o.sim.id)}function mn(e,n,t){let u=null,o=1/0;for(let l of e){if(l.screen.visibility<.5)continue;let i=Math.hypot(n-l.screen.x,t-l.screen.y);i<l.sim.radius*l.screen.scale+4&&i<o&&(u=l,o=i)}return u}function fe(e,n,t){e[n]=t[0],e[n+1]=t[1],e[n+2]=t[2]}function Or(e,n=Yn()){let{nodes:t,links:u,hoveredId:o,options:l,palette:i}=e,r=o!==null,c=d=>d.sim.radius*d.screen.scale;n.labelColor=i.dark,n.field.reset(),n.lines.reset(),n.arrows.reset(),n.nodes.reset(),n.labels.reset();let s=d=>r&&l.focusOnHover&&!d.active;if(l.organic){let d=a=>s(a)?Un(a.color,i.light,.8):a.color;n.membrane={blend:Io*l.organicBlend,edgeWidth:Math.max(l.linkThickness,.5)/2,glow:l.organicGlow},n.lineHalfWidth=0;for(let a of t){let D=a.screen.visibility;if(D<=me)continue;let _=n.field.alloc(),F=n.field.data,C=c(a),p=d(a);F[_]=0,F[_+1]=a.screen.x,F[_+2]=a.screen.y,F[_+3]=a.screen.x,F[_+4]=a.screen.y,F[_+5]=C,F[_+6]=C,fe(F,_+7,p),fe(F,_+10,p),fe(F,_+13,p),F[_+16]=D,F[_+17]=D}for(let a of u){if(!a.drawLine)continue;let D=a.source,_=a.target;if(D.screen.visibility<=me&&_.screen.visibility<=me)continue;let F=a.active?i.gray:i.lightgray;r&&!a.active&&(F=Un(F,i.light,.8));let C=n.field.alloc(),p=n.field.data;p[C]=1,p[C+1]=D.screen.x,p[C+2]=D.screen.y,p[C+3]=_.screen.x,p[C+4]=_.screen.y,p[C+5]=c(D)*.55,p[C+6]=c(_)*.55,fe(p,C+7,d(D)),fe(p,C+10,d(_)),fe(p,C+13,F),p[C+16]=D.screen.visibility,p[C+17]=_.screen.visibility}}else if(n.membrane=null,n.lineHalfWidth=l.linkThickness/2,l.linkThickness>0)for(let d=0;d<2;d++){let a=d===1,D=a?i.gray:i.lightgray,_=r&&!a?.2:1;for(let F of u){if(F.active!==a||!F.drawLine)continue;let C=Math.min(F.source.screen.visibility,F.target.screen.visibility);if(C<=me)continue;let p=n.lines.alloc(),m=n.lines.data;m[p]=F.source.screen.x,m[p+1]=F.source.screen.y,m[p+2]=F.target.screen.x,m[p+3]=F.target.screen.y,fe(m,p+4,D),m[p+7]=_*C}}if(l.arrows){let d=2*Math.sqrt(l.linkThickness);for(let a=0;a<2;a++){let D=a===1,_=r&&!D?.2:1;for(let F of u){if(F.active!==D)continue;let C=F.source.screen,p=F.target.screen,m=Math.min(C.visibility,p.visibility);if(m<=me)continue;let y=p.x-C.x,A=p.y-C.y,E=Math.hypot(y,A),k=c(F.target)+1;if(!(E>k+4*d))continue;let T=y/E,x=A/E,M=n.arrows.alloc(),L=n.arrows.data;L[M]=p.x-T*k,L[M+1]=p.y-x*k,L[M+2]=T,L[M+3]=x,L[M+4]=d,fe(L,M+5,i.gray),L[M+8]=_*m}}}for(let d of t){let a=d.screen.visibility;if(a<=me)continue;let D=c(d),_=n.nodes.alloc(),F=n.nodes.data;F[_]=d.screen.x,F[_+1]=d.screen.y,F[_+2]=D,F[_+3]=d.shape,fe(F,_+4,d.fill),fe(F,_+7,d.stroke),F[_+10]=D*d.strokeFactor,F[_+11]=(s(d)?.2:1)*a}let h=null;for(let d of t){if(d.sim.id===o){h=d;continue}let a=sr(d.screen.scale,l.textFadeThreshold)*(s(d)?.2:1)*d.screen.visibility*d.screen.labelRange;a>me&&Tr(n,d,pn(d.screen.scale),a,e.bounds)}if(h&&h.screen.visibility>me){let d=Math.max(pn(h.screen.scale),1);Tr(n,h,d,1,e.bounds)}return n}function Tr(e,n,t,u,o){let l=n.label;if(!l||l.w<=0)return;let i=l.w*t,r=l.h*t,c=n.sim.radius*n.screen.scale,s=n.screen.x-i/2,h=n.screen.y+c+5*t;if(o){let D=o.padding;s=Math.min(Math.max(s,D),Math.max(D,o.width-D-i)),h+r>o.height-D&&(h=n.screen.y-c-5*t-r),h=Math.max(h,D)}let d=e.labels.alloc(),a=e.labels.data;a[d]=s,a[d+1]=h,a[d+2]=i,a[d+3]=r,a[d+4]=l.u0,a[d+5]=l.v0,a[d+6]=l.u1,a[d+7]=l.v1,a[d+8]=u}var Uo=["u_view","u_size"];function Ur(e,n,t){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");for(let[o,l]of[[e.VERTEX_SHADER,n],[e.FRAGMENT_SHADER,t]]){let i=e.createShader(o);if(!i)throw new Error("could not create a WebGL shader");if(e.shaderSource(i,l),e.compileShader(i),!e.getShaderParameter(i,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(i));e.attachShader(u,i),e.deleteShader(i)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(u));return u}function Wr(e,n,t){let u={};for(let o of t)u[o]=e.getUniformLocation(n,o);return u}function Gr(e,n,t){let u=[];function o(p){let m=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,m),e.bufferData(e.ARRAY_BUFFER,new Float32Array(p),e.STATIC_DRAW),u.push(m),m}let l=o([-1,-1,1,-1,-1,1,1,1]),i=o([0,0,1,0,0,1,1,1]),r=o([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function c(p,m,y,A,E,k){let T=Ur(e,p,m),x=e.createVertexArray();e.bindVertexArray(x),e.bindBuffer(e.ARRAY_BUFFER,y),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let M=e.createBuffer();u.push(M),e.bindBuffer(e.ARRAY_BUFFER,M);for(let[L,V,De]of E)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,V,e.FLOAT,!1,A*4,De*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:T,vao:x,instances:M,u:Wr(e,T,[...Uo,...k])}}let s=c(Cr,Ar,l,Hn,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),h=c(Sr,wr,r,zn,[[1,4,0],[2,1,4],[3,4,5]],[]),d=c(kr,Br,l,Xn,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),a=c(Lr,Rr,i,Vn,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color"]),D=e.createTexture();e.bindTexture(e.TEXTURE_2D,D),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let _=null,F=null,C=null;if(e.getExtension("EXT_color_buffer_float")){let p=e.createTexture();e.bindTexture(e.TEXTURE_2D,p),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,n,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let m=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,m),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,p,0);let y=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),y){F={fbo:m,texture:p},_=c(yr,Er,l,jn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,3,10],[6,3,13],[7,2,16]],["u_pad","u_blend","u_edge"]);let A=Ur(e,xr,br);C={program:A,vao:e.createVertexArray(),u:Wr(e,A,["u_field","u_blend","u_pxPerWorld","u_glow"])}}else e.deleteFramebuffer(m),e.deleteTexture(p)}return{buffers:u,field:_,fieldTarget:F,composite:C,line:s,arrow:h,node:d,label:a,atlas:D}}function Wo(e,n){for(let t of n.buffers)e.deleteBuffer(t);for(let t of[n.field,n.line,n.arrow,n.node,n.label])t&&(e.deleteProgram(t.program),e.deleteVertexArray(t.vao));n.composite&&(e.deleteProgram(n.composite.program),e.deleteVertexArray(n.composite.vao)),n.fieldTarget&&(e.deleteFramebuffer(n.fieldTarget.fbo),e.deleteTexture(n.fieldTarget.texture)),e.deleteTexture(n.atlas)}function jr(e,n,t,u){let o=Math.max(1,Math.round(n*u)),l=Math.max(1,Math.round(t*u));e.width=o,e.height=l,e.style.width=n+"px",e.style.height=t+"px";let i=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!i)return null;let r=i,c=Gr(r,o,l),s=null,h=!1;function d(){!c||!s||(r.bindTexture(r.TEXTURE_2D,c.atlas),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,s),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE))}function a(p){p.preventDefault(),c=null}function D(){if(!h)try{c=Gr(r,o,l),d(),C.onRestored?.()}catch(p){console.error("[Graph] Could not restore WebGL:",p)}}e.addEventListener("webglcontextlost",a),e.addEventListener("webglcontextrestored",D);function _(p,m){r.bindBuffer(r.ARRAY_BUFFER,p.instances),r.bufferData(r.ARRAY_BUFFER,m.view(),r.DYNAMIC_DRAW)}function F(p,m){r.useProgram(p.program),r.uniform3f(p.u.u_view??null,m.view.k,m.view.x,m.view.y),r.uniform2f(p.u.u_size??null,n,t)}let C={canvas:e,get organicSupported(){return!!c?.field},maxTextureSize:Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(p){s=p,d()},render(p){if(h||!c||r.isContextLost())return;let m=c,y=p.view.k,A=1/(y*u);r.viewport(0,0,o,l);let E=p.membrane,k=!!(E&&m.field&&m.fieldTarget&&m.composite)&&p.field.count>0,T=Math.max(E?.blend??0,.001);if(k&&E&&m.field&&m.fieldTarget){r.bindFramebuffer(r.FRAMEBUFFER,m.fieldTarget.fbo),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let x=m.field;_(x,p.field),F(x,p),r.uniform1f(x.u.u_pad??null,7*T+2/y),r.uniform1f(x.u.u_blend??null,T),r.uniform1f(x.u.u_edge??null,E.edgeWidth),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.field.count)}if(r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),k&&E&&m.composite&&m.fieldTarget){let x=m.composite;r.useProgram(x.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,m.fieldTarget.texture),r.uniform1i(x.u.u_field??null,0),r.uniform1f(x.u.u_blend??null,T),r.uniform1f(x.u.u_pxPerWorld??null,y*u),r.uniform1f(x.u.u_glow??null,E.glow),r.bindVertexArray(x.vao),r.drawArrays(r.TRIANGLES,0,3)}if(p.lines.count>0){let x=m.line;_(x,p.lines),F(x,p),r.uniform1f(x.u.u_halfWidth??null,p.lineHalfWidth),r.uniform1f(x.u.u_aa??null,A),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.lines.count)}if(p.arrows.count>0){let x=m.arrow;_(x,p.arrows),F(x,p),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,p.arrows.count)}if(p.nodes.count>0){let x=m.node;_(x,p.nodes),F(x,p),r.uniform1f(x.u.u_aa??null,A),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.nodes.count)}if(p.labels.count>0&&s){let x=m.label;_(x,p.labels),F(x,p),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,m.atlas),r.uniform1i(x.u.u_atlas??null,0);let M=p.labelColor;r.uniform3f(x.u.u_color??null,M[0],M[1],M[2]),r.bindVertexArray(x.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,p.labels.count)}r.bindVertexArray(null),r.disable(r.BLEND)},destroy(){h||(h=!0,e.removeEventListener("webglcontextlost",a),e.removeEventListener("webglcontextrestored",D),c&&!r.isContextLost()&&Wo(r,c),c=null,r.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return C}(function(){var e=.0078125,n=8;function t(i,r){return typeof i=="number"&&isFinite(i)?i:r}function u(){var i=qt(),r=Nn();return r&&i.startsWith(r.replace(/^\\//,""))&&(i=i.slice(r.replace(/^\\//,"").length),i.startsWith("/")&&(i=i.slice(1))),i}function o(i){var r=document.querySelector(\'script[src="\'+i+\'"]\');return r?Promise.resolve():new Promise(function(c,s){var h=document.createElement("script");h.src=i,h.crossOrigin="anonymous",h.onload=c,h.onerror=s,document.head.appendChild(h)})}o("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){l()}).catch(function(i){console.error("[Graph] Failed to load libraries:",i);for(var r=document.querySelectorAll(".graph-container"),c=0;c<r.length;c++)r[c].textContent="Graph could not load. Check your network connection.",r[c].style.display="flex",r[c].style.alignItems="center",r[c].style.justifyContent="center",r[c].style.color="var(--gray)",r[c].style.fontSize="0.9rem"});function l(){var i=window.d3;if(!i){console.error("[Graph] Libraries not loaded");return}var r="graph-visited",c=null;function s(){return c||(c=fetch(On("static/graphExternalLinks.json")).then(function(g){return g.ok?g.json():{}}).catch(function(g){return console.warn("[Graph] Could not load external links:",g),{}})),c}function h(){return new Set(JSON.parse(localStorage.getItem(r)||"[]"))}function d(g){var B=h();B.add(g),localStorage.setItem(r,JSON.stringify(Array.from(B)))}function a(g,B){if(!g)return B;var N=document.createElement("div");N.style.color=g,N.style.position="absolute",N.style.visibility="hidden",document.body.appendChild(N);var O=getComputedStyle(N).color;return N.remove(),O||B}function D(g){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(g).catch(function(){}),new Promise(function(B){setTimeout(B,1500)})])}function _(g,B){g.textContent=B,g.style.display="flex",g.style.alignItems="center",g.style.justifyContent="center",g.style.fontSize="0.9rem"}async function F(g,B,N){var O=be(B);O===""&&(O="index");var ve=h();Kt(g);function oe(){return N!==void 0&&N!==m}if(oe())return function(){};var q=JSON.parse(g.dataset.cfg||"{}"),G=q.display||{},Ke=q.forces||{},Hr=q.drag,Kn=t(q.scale,1),zr=t(q.fontSize,.6),Xr=!!q.focusOnHover,Dn={organic:typeof G.organic=="boolean"?G.organic:Y.organic,organicBlend:re(t(G.organicBlend,Y.organicBlend),.05,10),organicGlow:re(t(G.organicGlow,Y.organicGlow),0,1),linkThickness:Math.max(0,t(G.linkThickness,Y.linkThickness)),arrows:typeof G.arrows=="boolean"?G.arrows:Y.arrows,textFadeThreshold:t(G.textFadeThreshold,Y.textFadeThreshold),focusOnHover:Xr},vn;try{var Jn=await fetchData;vn=new Map;for(var Zn in Jn)vn.set(be(Zn),Jn[Zn])}catch(f){return console.error("[Graph] Error loading data:",f),function(){}}var Qn={};if(q.showExternalLinks!==!1&&(Qn=await s()||{}),oe())return function(){};var ge=cr({data:vn,externalLinks:Qn,slug:O,depth:q.depth,showTags:q.showTags,removeTags:q.removeTags||[],nodeSize:Math.max(0,t(G.nodeSize,Y.nodeSize))}),Ce=ge.nodes,se=fr(i,ge,{centreStrength:Wn(t(Ke.centreForce,Ye.centreForce)),chargeStrength:ar(t(Ke.repelForce,Ye.repelForce)),linkStrength:Wn(t(Ke.linkForce,Ye.linkForce)),linkDistance:Math.max(0,t(Ke.linkDistance,Ye.linkDistance))});se.stop();var et=getComputedStyle(document.documentElement);function Le(f,b){return ur(a(et.getPropertyValue(f).trim(),b))}var Vr=Le("--secondary","#c792ea"),Yr=Le("--tertiary","#82aaff"),gn={gray:Le("--gray","#6c6c6c"),lightgray:Le("--lightgray","#d4d4d4"),dark:Le("--dark","#1a1a1a"),light:Le("--light","#f5f5f5")},nt=et.getPropertyValue("--bodyFont").trim()||"sans-serif",tt=zr*15;if(await D(tt+"px "+nt),oe())return se.stop(),function(){};var K=g.offsetWidth,J=Math.max(g.offsetHeight,250),rt=window.devicePixelRatio||1,j=document.createElement("canvas");j.style.display="block",j.style.touchAction="none",g.appendChild(j);var _e=null;try{_e=jr(j,K,J,rt)}catch(f){console.error("[Graph] Could not set up WebGL2:",f)}if(!_e)return se.stop(),j.remove(),_(g,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Dn.organic=Dn.organic&&_e.organicSupported;var ce=G.lens==="focus"||G.lens==="scroll"?G.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Re=re(t(G.lensMagnification,Y.lensMagnification),1,16),$r=Math.max(0,t(G.lensReach,Y.lensReach)),qr=re(t(G.lensPull,Y.lensPull),0,.9),ot=re(t(G.lensLinkPull,Y.lensLinkPull),0,.9),Kr=Math.max(0,t(G.lensLinkPullRadius,Y.lensLinkPullRadius)),ut=re(t(G.lensInset,Y.lensInset),0,Math.min(K,J)/3),_n={hideScale:re(t(G.lensHideScale,Y.lensHideScale),0,1),labelRadius:Math.max(0,t(G.lensLabelRadius,Y.lensLabelRadius)),labelStrength:1},Jr=1-re(t(G.lensSmoothing,Y.lensSmoothing),0,.95),lt=lr(Ce.map(function(f){return f.text}),tt,nt,rt,_e.maxTextureSize,pn(Re*hn(2)));_e.setLabelAtlas(lt.canvas);for(var ue=[],Fn=new Map,We=null,Je=0;Je<Ce.length;Je++){var le=Ce[Je],yn=le.id===O||le.external?Vr:ve.has(le.id)||le.tag?Yr:gn.gray,at=le.tag||le.external,it={sim:le,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:le.external?Pr:Mr,fill:at?gn.light:yn,stroke:yn,strokeFactor:at?.25:0,color:yn,label:lt.rects[Je],active:!1};ue.push(it),Fn.set(le.id,it),le.id===O&&(We=le)}var En=ge.links.map(function(f){var b=ge.linkKeys.has(f.target.id+`\n`+f.source.id);return{source:Fn.get(f.source.id),target:Fn.get(f.target.id),drawLine:!(b&&f.source.id.localeCompare(f.target.id)<0),active:!1}}),$={mode:ce,width:K,height:J,margin:ut,cx:K/2,cy:J/2,magnification:ce==="focus"?1:Re},Ge=[K/2,J/2],Te=$.magnification,Fe=Te,ye=ce==="focus"?0:1,Ee=ye,de=new Map,Ze=new Map;En.forEach(function(f){f.source!==f.target&&(de.has(f.source)||de.set(f.source,[]),de.has(f.target)||de.set(f.target,[]),de.get(f.source).indexOf(f.target)<0&&(de.get(f.source).push(f.target),de.get(f.target).push(f.source)))});var z={k:1,x:K/2,y:J/2},xn=!0,Ae=null,Z=[0,0];function st(){for(var f={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},b=0;b<Ce.length;b++){var w=Ce[b];w.x<f.minX&&(f.minX=w.x),w.x>f.maxX&&(f.maxX=w.x),w.y<f.minY&&(f.minY=w.y),w.y>f.maxY&&(f.maxY=w.y)}return f}function bn(){if(We&&isFinite(We.x))return[We.x,We.y];var f=st();return isFinite(f.minX)?[(f.minX+f.maxX)/2,(f.minY+f.maxY)/2]:[0,0]}function ct(f,b){var w=2*(ut+Math.min(b,Math.min(K,J)/8)),W=Math.max(K-w,1)/Math.max(f.maxX-f.minX,1),Q=Math.max(J-w,1)/Math.max(f.maxY-f.minY,1);return re(Math.min(W,Q,1)*Kn,e,n)}function Zr(){var f=st();if(!isFinite(f.minX))return{k:1,x:K/2,y:J/2};if(ce==="focus"){for(var b=ct(f,0),w=0,W=0;W<Ce.length;W++)w=Math.max(w,Ce[W].radius);return b=ct(f,w*hn(b)),{k:b,x:K/2-b*(f.minX+f.maxX)/2,y:J/2-b*(f.minY+f.maxY)/2}}for(var Q=0,ie=0;ie<ge.links.length;ie++){var pe=ge.links[ie];Q+=Math.hypot(pe.target.x-pe.source.x,pe.target.y-pe.source.y)}var Me=ge.links.length>0?Q/ge.links.length:100,Pe=re(.25*Math.min(K,J)/(Re*Math.max(Me,1))*Kn,e,n),He=Ae||bn();return{k:Pe,x:K/2-Pe*He[0],y:J/2-Pe*He[1]}}function Qr(f){var b=xn?1:1-Math.pow(1-Jr,f/16.666666666666668),w=Zr(),W=!1;if(xn)z=w,W=!0;else if(!X){var Q=.15,ie=z.k+(w.k-z.k)*Q,pe,Me;if(ce==="scroll"){var Pe=Ae||bn();pe=K/2-ie*Pe[0],Me=J/2-ie*Pe[1]}else pe=z.x+(w.x-z.x)*Q,Me=z.y+(w.y-z.y)*Q;W=Math.abs(ie-z.k)>z.k*1e-4||Math.abs(pe-z.x)>.01||Math.abs(Me-z.y)>.01,z={k:ie,x:pe,y:Me}}if(ce==="focus"){var He=dr($,Ge[0],Ge[1]),xt=X?1:b,bt=$.cx+(He[0]-$.cx)*xt,Ct=$.cy+(He[1]-$.cy)*xt,nn=ye+(Ee-ye)*b;Math.abs(nn-Ee)<.001&&(nn=Ee);var tn=Te+(Fe-Te)*b;Math.abs(tn-Fe)<.001&&(tn=Fe),(Math.abs(bt-$.cx)>.01||Math.abs(Ct-$.cy)>.01||nn!==ye||tn!==Te)&&(W=!0),$.cx=bt,$.cy=Ct,ye=nn,Te=tn,$.magnification=Te,_n.labelStrength=ye}else if(!P&&(Z[0]!==0||Z[1]!==0)){ft(Z[0]*f,Z[1]*f);var At=Math.pow(.94,f/16);Z[0]*=At,Z[1]*=At,Math.hypot(Z[0],Z[1])<.01&&(Z=[0,0]),W=!0}return xn=!1,W}function ft(f,b){Ae||(Ae=bn());var w=1/(z.k*Re);Ae=[Ae[0]-f*w,Ae[1]-b*w]}function dt(f,b){var w=Dr($,f,b);return[(w[0]-z.x)/z.k,(w[1]-z.y)/z.k]}var Qe=null,ae=!0,P=null,X=null;_e.onRestored=function(){ae=!0};function je(f){f!==Qe&&(Qe=f,Nr(ue,En,f),j.style.cursor=f!==null?"pointer":"",ae=!0)}function eo(f){f.external?window.open(f.id,"_blank","noopener,noreferrer"):window.location.href=On(f.id)}function Cn(f){var b=j.getBoundingClientRect();return[f.clientX-b.left,f.clientY-b.top]}function no(f){var b=mn(ue,f[0],f[1]);return b?b.sim.id:null}function pt(f){if(!(P||f.pointerType==="mouse"&&f.button!==0)){var b=Cn(f),w=mn(ue,b[0],b[1]);if(P={id:f.pointerId,start:b,last:b,lastTime:f.timeStamp,startTime:f.timeStamp,moved:!1},Z=[0,0],j.setPointerCapture)try{j.setPointerCapture(f.pointerId)}catch{}ce==="focus"&&(Ge=b,Ee=1,Fe=Re,w&&Hr&&(X=w.sim,X.fx=X.x,X.fy=X.y,se.alpha(Math.max(se.alpha(),.3)).alphaTarget(.3))),je(w?w.sim.id:null)}}function ht(f){var b=Cn(f);if(!P||f.pointerId!==P.id){if(f.pointerType==="touch")return;je(no(b));return}var w=b[0]-P.last[0],W=b[1]-P.last[1],Q=Math.max(f.timeStamp-P.lastTime,1);if(P.last=b,P.lastTime=f.timeStamp,Math.hypot(b[0]-P.start[0],b[1]-P.start[1])>6&&(P.moved=!0),ce==="focus"){if(Ge=b,X){var ie=dt(b[0],b[1]);X.fx=ie[0],X.fy=ie[1]}}else P.moved&&(ft(w,W),Z=[.7*Z[0]+.3*w/Q,.7*Z[1]+.3*W/Q],Qe!==null&&je(null));ae=!0}function en(f){if(!(!P||f.pointerId!==P.id)){var b=Cn(f),w=!P.moved&&f.timeStamp-P.startTime<500;if(f.timeStamp-P.lastTime>80&&(Z=[0,0]),X&&(se.alphaTarget(0),X.fx=null,X.fy=null,X=null),P=null,ce==="focus"&&f.pointerType!=="mouse"&&(Ee=0,Fe=1),f.type==="pointerup"&&w){var W=mn(ue,b[0],b[1]);W&&eo(W.sim)}f.pointerType==="touch"&&je(null),ae=!0}}function mt(f){P||f.pointerType==="touch"||je(null)}function Dt(f){if(!(ce!=="focus"||f.pointerType==="touch")&&!(P&&f.pointerId===P.id)){var b=j.getBoundingClientRect(),w=gr(f.clientX,f.clientY,b.left,b.top,b.left+b.width,b.top+b.height),W=w>0?1-qr*_r(w,$r):Re,Q=w>0?0:1;W===Fe&&W===1&&Q===Ee||(Ge=[f.clientX-b.left,f.clientY-b.top],Fe=W,Ee=Q,ae=!0)}}function vt(){P||(Ee=0,Fe=1,ae=!0)}j.addEventListener("pointerdown",pt),j.addEventListener("pointermove",ht),j.addEventListener("pointerup",en),j.addEventListener("pointercancel",en),j.addEventListener("pointerleave",mt),window.addEventListener("pointermove",Dt,{passive:!0}),document.documentElement.addEventListener("mouseleave",vt);var gt=Yn(),_t={nodes:ue,links:En,hoveredId:null,options:Dn,palette:gn,bounds:{width:K,height:J,padding:4}},Ft=!1,yt=performance.now();function Et(f){if(!Ft){var b=Math.min(Math.max((f||performance.now())-yt,0),50);if(yt=f||performance.now(),se.alpha()>=se.alphaMin()&&(se.tick(),ae=!0),Qr(b)&&(ae=!0),X&&P){var w=dt(P.last[0],P.last[1]);X.fx=X.x=w[0],X.fy=X.y=w[1],ae=!0}ae&&(ae=!1,Ze.clear(),qn(ue,de,Ze,0),ot>0&&ye>0&&($n(ue,z,$,_n),Ir(ue,$.cx,$.cy,Kr,Ze),qn(ue,de,Ze,ot*ye)),$n(ue,z,$,_n),_t.hoveredId=Qe,Or(_t,gt),_e.render(gt)),requestAnimationFrame(Et)}}return Et(),function(){Ft=!0,se.stop(),j.removeEventListener("pointerdown",pt),j.removeEventListener("pointermove",ht),j.removeEventListener("pointerup",en),j.removeEventListener("pointercancel",en),j.removeEventListener("pointerleave",mt),window.removeEventListener("pointermove",Dt),document.documentElement.removeEventListener("mouseleave",vt),_e.destroy()}}var C=[],p=[],m=0;function y(){for(var g=0;g<C.length;g++)C[g]();C=[]}function A(){for(var g=0;g<p.length;g++)p[g]();p=[]}var E=[],k=[],T=null,x=null,M=null;function L(){A();for(var g=0;g<E.length;g++){E[g].classList.remove("active");var B=E[g].closest(".sidebar");B&&(B.style.zIndex="")}}function V(){for(var g=0;g<E.length;g++)if(E[g].classList.contains("active"))return!0;return!1}function De(){A();for(var g=u(),B=0;B<E.length;B++){var N=E[B];N.classList.add("active");var O=N.closest(".sidebar");O&&(O.style.zIndex="1");var ve=N.querySelector(".global-graph-container");ve&&(function(oe){F(oe,g,void 0).then(function(q){p.push(q)}).catch(function(q){console.error("[Graph] Global render error:",q)})})(ve)}}function Ue(){V()?L():De()}function qe(){y();var g=++m,B=u();d(B);for(var N=document.querySelectorAll(".graph-container"),O=0;O<N.length;O++)(function(ve){F(ve,B,g).then(function(oe){g===m&&C.push(oe)}).catch(function(oe){console.error("[Graph] Local render error:",oe)})})(N[O])}function Be(g){var B=g.detail?g.detail.url:u();if(d(be(B)),qe(),E=Array.from(document.querySelectorAll(".global-graph-outer")),M)for(var N=0;N<k.length;N++)k[N].removeEventListener("click",M);k=Array.from(document.querySelectorAll(".global-graph-icon")),M=function(){Ue()};for(var N=0;N<k.length;N++)k[N].addEventListener("click",M);T&&document.removeEventListener("click",T),T=function(O){if(V()){var ve=O.target.closest(".global-graph-container"),oe=O.target.closest(".global-graph-icon");!ve&&!oe&&L()}},document.addEventListener("click",T),x&&document.removeEventListener("keydown",x),x=function(O){if(O.key==="Escape"){V()&&L();return}O.key==="g"&&(O.ctrlKey||O.metaKey)&&!O.shiftKey&&(O.preventDefault(),Ue())},document.addEventListener("keydown",x),V()&&De()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){Be({detail:{url:u()}})}):Be({detail:{url:u()}}),document.addEventListener("prenav",function(){y(),A()}),document.addEventListener("nav",Be),document.addEventListener("render",Be);function R(){qe(),V()&&De()}document.addEventListener("themechange",R)}})();\n';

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