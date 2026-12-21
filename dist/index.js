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
var graph_inline_default = 'var Sr=Object.defineProperty;var wr=(e,t,n)=>t in e?Sr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Xe=(e,t,n)=>wr(e,typeof t!="symbol"?t+"":t,n);var Qr=Object.hasOwnProperty;var dn,P,Fn,Lr,De,sn,hn,pn,at,je,Re,_n,ft,st,ct,Rr,mn={},ze=[],Tr=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Ye=Array.isArray;function oe(e,t){for(var n in t)e[n]=t[n];return e}function Dt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function lt(e,t,n,a,o){var i={type:e,props:t,key:n,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++Fn,__i:-1,__u:0};return o==null&&P.vnode!=null&&P.vnode(i),i}function Ae(e){return e.children}function Ve(e,t){this.props=e,this.context=t}function xe(e,t){if(t==null)return e.__?xe(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?xe(e):null}function kr(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,a=[],o=[],i=oe({},t);i.__v=t.__v+1,P.vnode&&P.vnode(i),bn(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,a,n??xe(t),!!(32&t.__u),o),i.__v=t.__v,i.__.__k[i.__i]=i,Ir(a,i,o),t.__e=t.__=null,i.__e!=n&&vn(i)}}function vn(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),vn(e)}function cn(e){(!e.__d&&(e.__d=!0)&&De.push(e)&&!$e.__r++||sn!=P.debounceRendering)&&((sn=P.debounceRendering)||hn)($e)}function $e(){try{for(var e,t=1;De.length;)De.length>t&&De.sort(pn),e=De.shift(),t=De.length,kr(e)}finally{De.length=$e.__r=0}}function En(e,t,n,a,o,i,l,r,d,D,h){var f,u,F,_,m,x,s,p=a&&a.__k||ze,v=t.length;for(d=Mr(n,t,p,d,v),f=0;f<v;f++)(F=n.__k[f])!=null&&(u=F.__i!=-1&&p[F.__i]||mn,F.__i=f,x=bn(e,F,u,o,i,l,r,d,D,h),_=F.__e,F.ref&&u.ref!=F.ref&&(u.ref&&dt(u.ref,null,F),h.push(F.ref,F.__c||_,F)),m==null&&_!=null&&(m=_),(s=!!(4&F.__u))||u.__k===F.__k?(d=gn(F,d,e,s),s&&u.__e&&(u.__e=null)):typeof F.type=="function"&&x!==void 0?d=x:_&&(d=_.nextSibling),F.__u&=-7);return n.__e=m,d}function Mr(e,t,n,a,o){var i,l,r,d,D,h=n.length,f=h,u=0;for(e.__k=new Array(o),i=0;i<o;i++)(l=t[i])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[i]=lt(null,l,null,null,null):Ye(l)?l=e.__k[i]=lt(Ae,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[i]=lt(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[i]=l,d=i+u,l.__=e,l.__b=e.__b+1,r=null,(D=l.__i=Pr(l,n,d,f))!=-1&&(f--,(r=n[D])&&(r.__u|=2)),r==null||r.__v==null?(D==-1&&(o>h?u--:o<h&&u++),typeof l.type!="function"&&(l.__u|=4)):D!=d&&(D==d-1?u--:D==d+1?u++:(D>d?u--:u++,l.__u|=4))):e.__k[i]=null;if(f)for(i=0;i<h;i++)(r=n[i])!=null&&(2&r.__u)==0&&(r.__e==a&&(a=xe(r)),yn(r,r));return a}function gn(e,t,n,a){var o,i;if(typeof e.type=="function"){for(o=e.__k,i=0;o&&i<o.length;i++)o[i]&&(o[i].__=e,t=gn(o[i],t,n,a));return t}e.__e!=t&&(a&&(t&&e.type&&!t.parentNode&&(t=xe(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Pr(e,t,n,a){var o,i,l,r=e.key,d=e.type,D=t[n],h=D!=null&&(2&D.__u)==0;if(D===null&&r==null||h&&r==D.key&&d==D.type)return n;if(a>(h?1:0)){for(o=n-1,i=n+1;o>=0||i<t.length;)if((D=t[l=o>=0?o--:i++])!=null&&(2&D.__u)==0&&r==D.key&&d==D.type)return l}return-1}function fn(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Tr.test(t)?n:n+"px"}function He(e,t,n,a,o){var i,l;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof a=="string"&&(e.style.cssText=a=""),a)for(t in a)n&&t in n||fn(e.style,t,"");if(n)for(t in n)a&&n[t]==a[t]||fn(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(_n,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=n,n?a?n[Re]=a[Re]:(n[Re]=ft,e.addEventListener(t,i?ct:st,i)):e.removeEventListener(t,i?ct:st,i);else{if(o=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Dn(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[je]==null)t[je]=ft++;else if(t[je]<n[Re])return;return n(P.event?P.event(t):t)}}}function bn(e,t,n,a,o,i,l,r,d,D){var h,f,u,F,_,m,x,s,p,v,A,b,B,L,g,R,w=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(d=!!(32&n.__u),i=[r=t.__e=n.__e]),(h=P.__b)&&h(t);e:if(typeof w=="function"){f=l.length;try{if(p=t.props,v=w.prototype&&w.prototype.render,A=(h=w.contextType)&&a[h.__c],b=h?A?A.props.value:h.__:a,n.__c?s=(u=t.__c=n.__c).__=u.__E:(v?t.__c=u=new w(p,b):(t.__c=u=new Ve(p,b),u.constructor=w,u.render=Wr),A&&A.sub(u),u.state||(u.state={}),u.__n=a,F=u.__d=!0,u.__h=[],u._sb=[]),v&&u.__s==null&&(u.__s=u.state),v&&w.getDerivedStateFromProps!=null&&(u.__s==u.state&&(u.__s=oe({},u.__s)),oe(u.__s,w.getDerivedStateFromProps(p,u.__s))),_=u.props,m=u.state,u.__v=t,F)v&&w.getDerivedStateFromProps==null&&u.componentWillMount!=null&&u.componentWillMount(),v&&u.componentDidMount!=null&&u.__h.push(u.componentDidMount);else{if(v&&w.getDerivedStateFromProps==null&&p!==_&&u.componentWillReceiveProps!=null&&u.componentWillReceiveProps(p,b),t.__v==n.__v||!u.__e&&u.shouldComponentUpdate!=null&&u.shouldComponentUpdate(p,u.__s,b)===!1){t.__v!=n.__v&&(u.props=p,u.state=u.__s,u.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(H){H&&(H.__=t)}),ze.push.apply(u.__h,u._sb),u._sb=[],u.__h.length&&l.push(u);break e}u.componentWillUpdate!=null&&u.componentWillUpdate(p,u.__s,b),v&&u.componentDidUpdate!=null&&u.__h.push(function(){u.componentDidUpdate(_,m,x)})}if(u.context=b,u.props=p,u.__P=e,u.__e=!1,B=P.__r,L=0,v)u.state=u.__s,u.__d=!1,B&&B(t),h=u.render(u.props,u.state,u.context),ze.push.apply(u.__h,u._sb),u._sb=[];else do u.__d=!1,B&&B(t),h=u.render(u.props,u.state,u.context),u.state=u.__s;while(u.__d&&++L<25);u.state=u.__s,u.getChildContext!=null&&(a=oe(oe({},a),u.getChildContext())),v&&!F&&u.getSnapshotBeforeUpdate!=null&&(x=u.getSnapshotBeforeUpdate(_,m)),g=h!=null&&h.type===Ae&&h.key==null?An(h.props.children):h,r=En(e,Ye(g)?g:[g],t,n,a,o,i,l,r,d,D),u.base=t.__e,t.__u&=-161,u.__h.length&&l.push(u),s&&(u.__E=u.__=null)}catch(H){if(l.length=f,t.__v=null,d||i!=null){if(H.then){for(t.__u|=d?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;i!=null&&(i[i.indexOf(r)]=null),t.__e=r}else if(i!=null)for(R=i.length;R--;)Dt(i[R])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),H.then||xn(t),P.__e(H,t,n)}}else i==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):r=t.__e=Gr(n.__e,t,n,a,o,i,l,d,D);return(h=P.diffed)&&h(t),128&t.__u?void 0:r}function xn(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(xn))}function Ir(e,t,n){for(var a=0;a<n.length;a++)dt(n[a],n[++a],n[++a]);P.__c&&P.__c(t,e),e.some(function(o){try{e=o.__h,o.__h=[],e.some(function(i){i.call(o)})}catch(i){P.__e(i,o.__v)}})}function An(e){return typeof e!="object"||e==null||e.__b>0?e:Ye(e)?e.map(An):e.constructor!==void 0?null:oe({},e)}function Gr(e,t,n,a,o,i,l,r,d){var D,h,f,u,F,_,m,x=n.props||mn,s=t.props,p=t.type;if(p=="svg"?o="http://www.w3.org/2000/svg":p=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),i!=null){for(D=0;D<i.length;D++)if((F=i[D])&&"setAttribute"in F==!!p&&(p?F.localName==p:F.nodeType==3)){e=F,i[D]=null;break}}if(e==null){if(p==null)return document.createTextNode(s);e=document.createElementNS(o,p,s.is&&s),r&&(P.__m&&P.__m(t,i),r=!1),i=null}if(p==null)x===s||r&&e.data==s||(e.data=s);else{if(i=p=="textarea"&&s.defaultValue!=null?null:i&&dn.call(e.childNodes),!r&&i!=null)for(x={},D=0;D<e.attributes.length;D++)x[(F=e.attributes[D]).name]=F.value;for(D in x)F=x[D],D=="dangerouslySetInnerHTML"?f=F:D=="children"||D in s||D=="value"&&"defaultValue"in s||D=="checked"&&"defaultChecked"in s||He(e,D,null,F,o);for(D in s)F=s[D],D=="children"?u=F:D=="dangerouslySetInnerHTML"?h=F:D=="value"?_=F:D=="checked"?m=F:r&&typeof F!="function"||x[D]===F||He(e,D,F,x[D],o);if(h)r||f&&(h.__html==f.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(f&&(e.innerHTML=""),En(t.type=="template"?e.content:e,Ye(u)?u:[u],t,n,a,p=="foreignObject"?"http://www.w3.org/1999/xhtml":o,i,l,i?i[0]:n.__k&&xe(n,0),r,d),i!=null)for(D=i.length;D--;)Dt(i[D]);r&&p!="textarea"||(D="value",p=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[D]||p=="progress"&&!_||p=="option"&&_!=x[D])&&He(e,D,_,x[D],o),D="checked",m!=null&&m!=e[D]&&He(e,D,m,x[D],o))}return e}function dt(e,t,n){try{if(typeof e=="function"){var a=typeof e.__u=="function";a&&e.__u(),a&&t==null||(e.__u=e(t))}else e.current=t}catch(o){P.__e(o,n)}}function yn(e,t,n){var a,o;if(P.unmount&&P.unmount(e),(a=e.ref)&&(a.current&&a.current!=e.__e||dt(a,null,t)),(a=e.__c)!=null){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(i){P.__e(i,t)}a.base=a.__P=a.__n=null}if(a=e.__k)for(o=0;o<a.length;o++)a[o]&&yn(a[o],t,n||typeof e.type!="function");n||Dt(e.__e),e.__c=e.__=e.__e=void 0}function Wr(e,t,n){return this.constructor(e,n)}dn=ze.slice,P={__e:function(e,t,n,a){for(var o,i,l;t=t.__;)if((o=t.__c)&&!o.__)try{if((i=o.constructor)&&i.getDerivedStateFromError!=null&&(o.setState(i.getDerivedStateFromError(e)),l=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(e,a||{}),l=o.__d),l)return o.__E=o}catch(r){e=r}throw e}},Fn=0,Lr=function(e){return e!=null&&e.constructor===void 0},Ve.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=oe({},this.state),typeof e=="function"&&(e=e(oe({},n),this.props)),e&&oe(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),cn(this))},Ve.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),cn(this))},Ve.prototype.render=Ae,De=[],hn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,pn=function(e,t){return e.__v.__b-t.__v.__b},$e.__r=0,at=Math.random().toString(8),je="__d"+at,Re="__a"+at,_n=/(PointerCapture)$|Capture$/i,ft=0,st=Dn(!1),ct=Dn(!0),Rr=0;function de(e){let t=Xr(Or(e,"index"),!0);return t.length===0?"/":t}function Cn(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Ft(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function ht(e,t){let n=t??Ft(),a=e.startsWith("/")?e:"/"+e;return n+a}function Ur(e,t){return e===t||e.endsWith("/"+t)}function Or(e,t){return Ur(e,t)&&(e=e.slice(0,-t.length)),e}function Xr(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Bn(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Sn(e,t=[.5,.5,.5]){let n=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(n)return[Number(n[1])/255,Number(n[2])/255,Number(n[3])/255];let a=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(a){let o=a[1]??"";return o.length===3&&(o=o.replace(/./g,"$&$&")),[parseInt(o.slice(0,2),16)/255,parseInt(o.slice(2,4),16)/255,parseInt(o.slice(4,6),16)/255]}return t}function pt(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function Hr(e,t,n){let a=e.map((h,f)=>f).sort((h,f)=>(t[f]??0)-(t[h]??0)),o=new Array(e.length).fill(0),i=new Array(e.length).fill(0),l=0,r=0,d=0,D=0;for(let h of a){let f=e[h]??0,u=t[h]??0;l>0&&l+f>n&&(r+=d,l=0,d=0),o[h]=l,i[h]=r,l+=f,d=Math.max(d,u),D=Math.max(D,l)}return{x:o,y:i,width:D,height:r+d}}var qe=4;function wn(e,t,n,a,o,i=2){let l=document.createElement("canvas"),r=l.getContext("2d");if(!r)throw new Error("2D canvas unavailable for graph labels");let d=Math.min(4,Math.max(1,i)*Math.max(a,1));for(;;){let D=t*d;r.font=`${D}px ${n}`;let h=r.measureText("Mg"),f=h.fontBoundingBoxAscent||D*.8,u=h.fontBoundingBoxDescent||D*.25,F=Math.ceil(f+u),_=e.map(s=>Math.ceil(r.measureText(s).width)),m=Hr(_.map(s=>s+2*qe),_.map(()=>F+2*qe),o);if((m.width>o||m.height>o)&&d>.25){d*=.75;continue}l.width=Math.max(1,Math.min(o,m.width)),l.height=Math.max(1,Math.min(o,m.height)),r.font=`${D}px ${n}`,r.fillStyle="#fff",r.textBaseline="alphabetic";let x=e.map((s,p)=>{let v=(m.x[p]??0)+qe,A=(m.y[p]??0)+qe,b=_[p]??0;return r.fillText(s,v,A+f),{u0:v/l.width,v0:A/l.height,u1:(v+b)/l.width,v1:(A+F)/l.height,w:b/d,h:F/d}});return{canvas:l,rects:x,scale:d}}}var O={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7},Te={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250};function q(e,t,n){return Math.min(n,Math.max(t,e))}function _t(e){return(Math.pow(.01,1-q(e,0,1))-.01)/(1-.01)}function Ln(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Rn(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Tn(e,t){return q(Math.log2(e)+1-t,0,1)}function kn(e){let{data:t,externalLinks:n,slug:a,depth:o,showTags:i,removeTags:l,nodeSize:r}=e,d=[],D=new Set,h=[],f=new Set(t.keys());function u(v,A){let b=v+`\n`+A;v===A||D.has(b)||(D.add(b),d.push({source:v,target:A}))}t.forEach((v,A)=>{for(let b of v.links??[]){let B=de(b);f.has(B)&&u(A,B)}if(i)for(let b of v.tags??[]){if(l.includes(b))continue;let B=de("tags/"+b);h.includes(B)||h.push(B),u(A,B)}});let F=new Map;for(let v in n){let A=de(v);if(f.has(A))for(let b of n[v]??[])!b||typeof b.url!="string"||(F.has(b.url)||F.set(b.url,b.text||b.url),u(A,b.url))}let _=new Map;for(let v of d)_.set(v.source,(_.get(v.source)??0)+1),_.set(v.target,(_.get(v.target)??0)+1);let m=new Set;if(o>=0){let v=[a],A=new Set([a]);for(let b=0;b<=o&&v.length>0;b++){let B=[];for(let L of v){m.add(L);for(let g of d)g.source===L&&!A.has(g.target)&&(A.add(g.target),B.push(g.target)),g.target===L&&!A.has(g.source)&&(A.add(g.source),B.push(g.source))}v=B}}else f.forEach(v=>m.add(v)),h.forEach(v=>m.add(v)),F.forEach((v,A)=>m.add(A));let x=[],s=new Map;m.forEach(v=>{let A=F.has(v),b=!A&&v.startsWith("tags/"),B=A?F.get(v)??v:b?"#"+v.substring(5):t.get(v)?.title||v,L={id:v,text:B,tags:b||A?[]:t.get(v)?.tags??[],external:A,tag:b,radius:Rn(_.get(v)??0,r)};x.push(L),s.set(v,L)});let p=[];for(let v of d){let A=s.get(v.source),b=s.get(v.target);A&&b&&p.push({source:A,target:b})}return{nodes:x,links:p,linkKeys:D}}function Mn(e,t,n,a){return e*(1-t*Math.max(n,a))}function Pn(e,t,n){let a=e.forceLink(t.links).distance(n.linkDistance),o=a.strength();return a.strength((i,l,r)=>n.linkStrength*o(i,l,r)),e.forceSimulation(t.nodes).force("charge",e.forceManyBody().strength(n.chargeStrength).distanceMin(30)).force("x",e.forceX(0).strength(n.centreStrength)).force("y",e.forceY(0).strength(n.centreStrength)).force("link",a).force("collide",e.forceCollide(i=>Math.max(60,i.radius)).strength(.5))}function In(e,t,n){let a=Math.min(e.margin,e.width/2,e.height/2);return[Math.min(Math.max(t,a),e.width-a),Math.min(Math.max(n,a),e.height-a)]}function Gn(e,t,n){let a=Math.min(e.margin,e.width/2,e.height/2),o=1/0;return t>1e-9?o=Math.min(o,(e.width-a-e.cx)/t):t<-1e-9&&(o=Math.min(o,(e.cx-a)/-t)),n>1e-9?o=Math.min(o,(e.height-a-e.cy)/n):n<-1e-9&&(o=Math.min(o,(e.cy-a)/-n)),Math.max(o,1e-6)}function Wn(e){return Math.max(e.mode==="focus"?.05:1,e.magnification)}function Nn(e,t,n,a={x:0,y:0,scale:1}){let o=Wn(e),i=t-e.cx,l=n-e.cy,r=Math.hypot(i,l);if(r<1e-9)return a.x=e.cx,a.y=e.cy,a.scale=o<1?1/o:o,a;let d=i/r,D=l/r,h=Gn(e,d,D),f=r/h,u,F;if(e.mode==="focus"){f=Math.min(f,1);let _=(o-1)*f+1;u=o*f/_,F=o/(_*_)}else u=Math.tanh(o*f),F=o*(1-u*u);return a.x=e.cx+d*u*h,a.y=e.cy+D*u*h,a.scale=o<1?Math.pow(o,f-1):Math.sqrt(F*(u/f)),a}function Un(e,t,n){let a=Wn(e),o=t-e.cx,i=n-e.cy,l=Math.hypot(o,i);if(l<1e-9)return[e.cx,e.cy];let r=o/l,d=i/l,D=Gn(e,r,d),h;if(e.mode==="focus"){let f=Math.min(l/D,1);h=f/(a-(a-1)*f)}else{let f=Math.min(l/D,.999999999);h=Math.atanh(f)/a}return[e.cx+r*h*D,e.cy+d*h*D]}function On(e,t){if(!(t>0))return 1;let n=2/3*t,a=Math.min(1,Math.max(0,(e-n)/(t-n)));return a*a*(3-2*a)}function Xn(e,t,n,a,o,i){let l=Math.max(n-e,0,e-o),r=Math.max(a-t,0,t-i);return Math.hypot(l,r)}function Hn(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}function jn(e,t){if(!(t>0))return 1;let n=Math.min(1,Math.max(0,(e-t)/(.5*t)));return 1-n*n*(3-2*n)}var ke=`\nuniform vec3 u_view;   // zoom k, translate x, translate y (CSS pixels)\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 world) {\n  vec2 screen = world * u_view.x + u_view.yz;\n  vec2 clip = screen / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Vn=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_c0;\nlayout(location = 5) in vec3 a_c1;\nlayout(location = 6) in vec3 a_tone;\nlayout(location = 7) in vec2 a_vis;\n${ke}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_c0;\nflat out vec3 v_c1;\nflat out vec3 v_tone;\nflat out vec2 v_vis;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_c0 = a_c0;\n  v_c1 = a_c1;\n  v_tone = a_tone;\n  v_vis = a_vis;\n}`,zn=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_c0;\nflat in vec3 v_c1;\nflat in vec3 v_tone;\nflat in vec2 v_vis;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  vec3 col;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n    col = v_c0;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    // Node colour at each end, so links grow out of their nodes, easing into the link tone.\n    col = mix(mix(v_c0, v_c1, smoothstep(0.0, 1.0, h)), v_tone, 0.65 * (1.0 - flare));\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  outColor = vec4(col * w, w);\n}`,$n=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`,Yn=`#version 300 es\nprecision highp float;\nuniform sampler2D u_field;\nuniform float u_blend;       // CSS pixels\nuniform float u_pxPerWorld;  // device pixels per scene unit\nuniform float u_glow;\nout vec4 outColor;\nvoid main() {\n  vec4 acc = texelFetch(u_field, ivec2(gl_FragCoord.xy), 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_pxPerWorld, 0.0, 1.0);\n  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  float depth = clamp(-d / (1.5 * u_blend), 0.0, 1.0);\n  col *= mix(0.86, 1.0, sqrt(depth));\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float alpha = fill + halo;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`,qn=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${ke}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Kn=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Jn=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${ke}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Zn=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Qn=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${ke}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,er=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,tr=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${ke}\nout vec2 v_uv;\nflat out float v_alpha;\nvoid main() {\n  gl_Position = toClip(a_rect.xy + a_corner * a_rect.zw);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,nr=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  outColor = vec4(u_color * a, a);\n}`;var _e=class{constructor(t,n=64){Xe(this,"stride",t);Xe(this,"data");Xe(this,"count",0);this.data=new Float32Array(t*n)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let n=new Float32Array(this.data.length*2);n.set(this.data),this.data=n}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},vt=18,Et=8,gt=9,bt=12,xt=9,rr=0,ur=1,Fe=.001,jr=5;function At(){return{view:{k:1,x:0,y:0},membrane:null,lineHalfWidth:0,labelColor:[0,0,0],field:new _e(vt),lines:new _e(Et),arrows:new _e(gt),nodes:new _e(bt),labels:new _e(xt)}}function Ke(e){return Math.sqrt(Math.min(e,2))}var Vr={hideScale:0,labelRadius:0,labelStrength:0};function yt(e,t,n,a=Vr){let o=Ke(t.k);for(let i of e){let l=i.screen;Nn(n,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,l),l.visibility=On(l.scale,a.hideScale),l.scale*=o;let r=jn(Math.hypot(l.x-n.cx,l.y-n.cy),a.labelRadius);l.labelRange=1+(r-1)*a.labelStrength}}function Me(e){return e<=1?e:Math.sqrt(e)}function or(e,t,n,a,o=new Map){if(o.clear(),!(a>0))return o;for(let i of e){if(i.screen.visibility<=Fe)continue;let l=Math.hypot(i.screen.x-t,i.screen.y-n)-i.sim.radius*i.screen.scale,r=Math.max(0,l)/a;r>=1||o.set(i.sim.id,1-r*r*(3-2*r))}return o}function ir(e,t,n){let a=new Set;for(let o of t)o.active=n!==null&&(o.source.sim.id===n||o.target.sim.id===n),o.active&&(a.add(o.source.sim.id),a.add(o.target.sim.id));n!==null&&a.add(n);for(let o of e)o.active=a.has(o.sim.id)}function Je(e,t,n){let a=null,o=1/0;for(let i of e){if(i.screen.visibility<.5)continue;let l=Math.hypot(t-i.screen.x,n-i.screen.y);l<i.sim.radius*i.screen.scale+4&&l<o&&(a=i,o=l)}return a}function ne(e,t,n){e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2]}function ar(e,t=At()){let{nodes:n,links:a,hoveredId:o,options:i,palette:l}=e,r=o!==null,d=f=>f.sim.radius*f.screen.scale;t.labelColor=l.dark,t.field.reset(),t.lines.reset(),t.arrows.reset(),t.nodes.reset(),t.labels.reset();let D=f=>r&&i.focusOnHover&&!f.active;if(i.organic){let f=u=>D(u)?pt(u.color,l.light,.8):u.color;t.membrane={blend:jr*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2,glow:i.organicGlow},t.lineHalfWidth=0;for(let u of n){let F=u.screen.visibility;if(F<=Fe)continue;let _=t.field.alloc(),m=t.field.data,x=d(u),s=f(u);m[_]=0,m[_+1]=u.screen.x,m[_+2]=u.screen.y,m[_+3]=u.screen.x,m[_+4]=u.screen.y,m[_+5]=x,m[_+6]=x,ne(m,_+7,s),ne(m,_+10,s),ne(m,_+13,s),m[_+16]=F,m[_+17]=F}for(let u of a){if(!u.drawLine)continue;let F=u.source,_=u.target;if(F.screen.visibility<=Fe&&_.screen.visibility<=Fe)continue;let m=u.active?l.gray:l.lightgray;r&&!u.active&&(m=pt(m,l.light,.8));let x=t.field.alloc(),s=t.field.data;s[x]=1,s[x+1]=F.screen.x,s[x+2]=F.screen.y,s[x+3]=_.screen.x,s[x+4]=_.screen.y,s[x+5]=d(F)*.55,s[x+6]=d(_)*.55,ne(s,x+7,f(F)),ne(s,x+10,f(_)),ne(s,x+13,m),s[x+16]=F.screen.visibility,s[x+17]=_.screen.visibility}}else if(t.membrane=null,t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let f=0;f<2;f++){let u=f===1,F=u?l.gray:l.lightgray,_=r&&!u?.2:1;for(let m of a){if(m.active!==u||!m.drawLine)continue;let x=Math.min(m.source.screen.visibility,m.target.screen.visibility);if(x<=Fe)continue;let s=t.lines.alloc(),p=t.lines.data;p[s]=m.source.screen.x,p[s+1]=m.source.screen.y,p[s+2]=m.target.screen.x,p[s+3]=m.target.screen.y,ne(p,s+4,F),p[s+7]=_*x}}if(i.arrows){let f=2*Math.sqrt(i.linkThickness);for(let u=0;u<2;u++){let F=u===1,_=r&&!F?.2:1;for(let m of a){if(m.active!==F)continue;let x=m.source.screen,s=m.target.screen,p=Math.min(x.visibility,s.visibility);if(p<=Fe)continue;let v=s.x-x.x,A=s.y-x.y,b=Math.hypot(v,A),B=d(m.target)+1;if(!(b>B+4*f))continue;let L=v/b,g=A/b,R=t.arrows.alloc(),w=t.arrows.data;w[R]=s.x-L*B,w[R+1]=s.y-g*B,w[R+2]=L,w[R+3]=g,w[R+4]=f,ne(w,R+5,l.gray),w[R+8]=_*p}}}for(let f of n){let u=f.screen.visibility;if(u<=Fe)continue;let F=d(f),_=t.nodes.alloc(),m=t.nodes.data;m[_]=f.screen.x,m[_+1]=f.screen.y,m[_+2]=F,m[_+3]=f.shape,ne(m,_+4,f.fill),ne(m,_+7,f.stroke),m[_+10]=F*f.strokeFactor,m[_+11]=(D(f)?.2:1)*u}let h=null;for(let f of n){if(f.sim.id===o){h=f;continue}if(r){f.active&&mt(t,f,Math.max(Me(f.screen.scale),1),1,e.bounds);continue}let u=Tn(f.screen.scale,i.textFadeThreshold)*f.screen.visibility*f.screen.labelRange;u>Fe&&mt(t,f,Me(f.screen.scale),u,e.bounds)}if(h){let f=Math.max(Me(h.screen.scale),1);mt(t,h,f,1,e.bounds)}return t}function mt(e,t,n,a,o){let i=t.label;if(!i||i.w<=0)return;let l=i.w*n,r=i.h*n,d=t.sim.radius*t.screen.scale,D=t.screen.x-l/2,h=t.screen.y+d+5*n;if(o){let F=o.padding;D=Math.min(Math.max(D,F),Math.max(F,o.width-F-l)),h+r>o.height-F&&(h=t.screen.y-d-5*n-r),h=Math.max(h,F)}let f=e.labels.alloc(),u=e.labels.data;u[f]=D,u[f+1]=h,u[f+2]=l,u[f+3]=r,u[f+4]=i.u0,u[f+5]=i.v0,u[f+6]=i.u1,u[f+7]=i.v1,u[f+8]=a}var $r=["u_view","u_size"];function lr(e,t,n){let a=e.createProgram();if(!a)throw new Error("could not create a WebGL program");for(let[o,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let l=e.createShader(o);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,i),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(a,l),e.deleteShader(l)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(a));return a}function sr(e,t,n){let a={};for(let o of n)a[o]=e.getUniformLocation(t,o);return a}function cr(e,t,n){let a=[];function o(s){let p=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,p),e.bufferData(e.ARRAY_BUFFER,new Float32Array(s),e.STATIC_DRAW),a.push(p),p}let i=o([-1,-1,1,-1,-1,1,1,1]),l=o([0,0,1,0,0,1,1,1]),r=o([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function d(s,p,v,A,b,B){let L=lr(e,s,p),g=e.createVertexArray();e.bindVertexArray(g),e.bindBuffer(e.ARRAY_BUFFER,v),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let R=e.createBuffer();a.push(R),e.bindBuffer(e.ARRAY_BUFFER,R);for(let[w,H,ye]of b)e.enableVertexAttribArray(w),e.vertexAttribPointer(w,H,e.FLOAT,!1,A*4,ye*4),e.vertexAttribDivisor(w,1);return e.bindVertexArray(null),{program:L,vao:g,instances:R,u:sr(e,L,[...$r,...B])}}let D=d(qn,Kn,i,Et,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),h=d(Jn,Zn,r,gt,[[1,4,0],[2,1,4],[3,4,5]],[]),f=d(Qn,er,i,bt,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),u=d(tr,nr,l,xt,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color"]),F=e.createTexture();e.bindTexture(e.TEXTURE_2D,F),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let _=null,m=null,x=null;if(e.getExtension("EXT_color_buffer_float")){let s=e.createTexture();e.bindTexture(e.TEXTURE_2D,s),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA16F,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let p=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,p),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0);let v=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),v){m={fbo:p,texture:s},_=d(Vn,zn,i,vt,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,3,10],[6,3,13],[7,2,16]],["u_pad","u_blend","u_edge"]);let A=lr(e,$n,Yn);x={program:A,vao:e.createVertexArray(),u:sr(e,A,["u_field","u_blend","u_pxPerWorld","u_glow"])}}else e.deleteFramebuffer(p),e.deleteTexture(s)}return{buffers:a,field:_,fieldTarget:m,composite:x,line:D,arrow:h,node:f,label:u,atlas:F}}function Yr(e,t){for(let n of t.buffers)e.deleteBuffer(n);for(let n of[t.field,t.line,t.arrow,t.node,t.label])n&&(e.deleteProgram(n.program),e.deleteVertexArray(n.vao));t.composite&&(e.deleteProgram(t.composite.program),e.deleteVertexArray(t.composite.vao)),t.fieldTarget&&(e.deleteFramebuffer(t.fieldTarget.fbo),e.deleteTexture(t.fieldTarget.texture)),e.deleteTexture(t.atlas)}function fr(e,t,n,a){let o=Math.max(1,Math.round(t*a)),i=Math.max(1,Math.round(n*a));e.width=o,e.height=i,e.style.width=t+"px",e.style.height=n+"px";let l=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!l)return null;let r=l,d=cr(r,o,i),D=null,h=!1;function f(){!d||!D||(r.bindTexture(r.TEXTURE_2D,d.atlas),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,D),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE))}function u(s){s.preventDefault(),d=null}function F(){if(!h)try{d=cr(r,o,i),f(),x.onRestored?.()}catch(s){console.error("[Graph] Could not restore WebGL:",s)}}e.addEventListener("webglcontextlost",u),e.addEventListener("webglcontextrestored",F);function _(s,p){r.bindBuffer(r.ARRAY_BUFFER,s.instances),r.bufferData(r.ARRAY_BUFFER,p.view(),r.DYNAMIC_DRAW)}function m(s,p){r.useProgram(s.program),r.uniform3f(s.u.u_view??null,p.view.k,p.view.x,p.view.y),r.uniform2f(s.u.u_size??null,t,n)}let x={canvas:e,get organicSupported(){return!!d?.field},maxTextureSize:Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(s){D=s,f()},render(s){if(h||!d||r.isContextLost())return;let p=d,v=s.view.k,A=1/(v*a);r.viewport(0,0,o,i);let b=s.membrane,B=!!(b&&p.field&&p.fieldTarget&&p.composite)&&s.field.count>0,L=Math.max(b?.blend??0,.001);if(B&&b&&p.field&&p.fieldTarget){r.bindFramebuffer(r.FRAMEBUFFER,p.fieldTarget.fbo),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let g=p.field;_(g,s.field),m(g,s),r.uniform1f(g.u.u_pad??null,7*L+2/v),r.uniform1f(g.u.u_blend??null,L),r.uniform1f(g.u.u_edge??null,b.edgeWidth),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,s.field.count)}if(r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),B&&b&&p.composite&&p.fieldTarget){let g=p.composite;r.useProgram(g.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,p.fieldTarget.texture),r.uniform1i(g.u.u_field??null,0),r.uniform1f(g.u.u_blend??null,L),r.uniform1f(g.u.u_pxPerWorld??null,v*a),r.uniform1f(g.u.u_glow??null,b.glow),r.bindVertexArray(g.vao),r.drawArrays(r.TRIANGLES,0,3)}if(s.lines.count>0){let g=p.line;_(g,s.lines),m(g,s),r.uniform1f(g.u.u_halfWidth??null,s.lineHalfWidth),r.uniform1f(g.u.u_aa??null,A),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,s.lines.count)}if(s.arrows.count>0){let g=p.arrow;_(g,s.arrows),m(g,s),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,s.arrows.count)}if(s.nodes.count>0){let g=p.node;_(g,s.nodes),m(g,s),r.uniform1f(g.u.u_aa??null,A),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,s.nodes.count)}if(s.labels.count>0&&D){let g=p.label;_(g,s.labels),m(g,s),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,p.atlas),r.uniform1i(g.u.u_atlas??null,0);let R=s.labelColor;r.uniform3f(g.u.u_color??null,R[0],R[1],R[2]),r.bindVertexArray(g.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,s.labels.count)}r.bindVertexArray(null),r.disable(r.BLEND)},destroy(){h||(h=!0,e.removeEventListener("webglcontextlost",u),e.removeEventListener("webglcontextrestored",F),d&&!r.isContextLost()&&Yr(r,d),d=null,r.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return x}(function(){var e=.0078125,t=8;function n(l,r){return typeof l=="number"&&isFinite(l)?l:r}function a(){var l=Cn(),r=Ft();return r&&l.startsWith(r.replace(/^\\//,""))&&(l=l.slice(r.replace(/^\\//,"").length),l.startsWith("/")&&(l=l.slice(1))),l}function o(l){var r=document.querySelector(\'script[src="\'+l+\'"]\');return r?Promise.resolve():new Promise(function(d,D){var h=document.createElement("script");h.src=l,h.crossOrigin="anonymous",h.onload=d,h.onerror=D,document.head.appendChild(h)})}o("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){i()}).catch(function(l){console.error("[Graph] Failed to load libraries:",l);for(var r=document.querySelectorAll(".graph-container"),d=0;d<r.length;d++)r[d].textContent="Graph could not load. Check your network connection.",r[d].style.display="flex",r[d].style.alignItems="center",r[d].style.justifyContent="center",r[d].style.color="var(--gray)",r[d].style.fontSize="0.9rem"});function i(){var l=window.d3;if(!l){console.error("[Graph] Libraries not loaded");return}var r="graph-visited",d=null;function D(){return d||(d=fetch(ht("static/graphExternalLinks.json")).then(function(y){return y.ok?y.json():{}}).catch(function(y){return console.warn("[Graph] Could not load external links:",y),{}})),d}function h(){return new Set(JSON.parse(localStorage.getItem(r)||"[]"))}function f(y){var M=h();M.add(y),localStorage.setItem(r,JSON.stringify(Array.from(M)))}function u(y,M){if(!y)return M;var T=document.createElement("div");T.style.color=y,T.style.position="absolute",T.style.visibility="hidden",document.body.appendChild(T);var k=getComputedStyle(T).color;return T.remove(),k||M}function F(y){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(y).catch(function(){}),new Promise(function(M){setTimeout(M,1500)})])}function _(y,M){y.textContent=M,y.style.display="flex",y.style.alignItems="center",y.style.justifyContent="center",y.style.fontSize="0.9rem"}async function m(y,M,T){var k=de(M);k===""&&(k="index");var ie=h();Bn(y);function J(){return T!==void 0&&T!==p}if(J())return function(){};var j=JSON.parse(y.dataset.cfg||"{}"),G=j.display||{},Ie=j.forces||{},dr=j.drag,St=n(j.scale,1),Fr=n(j.fontSize,.6),hr=!!j.focusOnHover,Ze={organic:typeof G.organic=="boolean"?G.organic:O.organic,organicBlend:q(n(G.organicBlend,O.organicBlend),.05,10),organicGlow:q(n(G.organicGlow,O.organicGlow),0,1),linkThickness:Math.max(0,n(G.linkThickness,O.linkThickness)),arrows:typeof G.arrows=="boolean"?G.arrows:O.arrows,textFadeThreshold:n(G.textFadeThreshold,O.textFadeThreshold),focusOnHover:hr},Qe;try{var wt=await fetchData;Qe=new Map;for(var Lt in wt)Qe.set(de(Lt),wt[Lt])}catch(c){return console.error("[Graph] Error loading data:",c),function(){}}var Rt={};if(j.showExternalLinks!==!1&&(Rt=await D()||{}),J())return function(){};var ae=kn({data:Qe,externalLinks:Rt,slug:k,depth:j.depth,showTags:j.showTags,removeTags:j.removeTags||[],nodeSize:Math.max(0,n(G.nodeSize,O.nodeSize))}),he=ae.nodes,Tt=Math.max(0,n(Ie.linkDistance,Te.linkDistance)),K=Pn(l,ae,{centreStrength:_t(n(Ie.centreForce,Te.centreForce)),chargeStrength:Ln(n(Ie.repelForce,Te.repelForce)),linkStrength:_t(n(Ie.linkForce,Te.linkForce)),linkDistance:Tt}),pr=K.force("link");K.stop();var kt=getComputedStyle(document.documentElement);function me(c,E){return Sn(u(kt.getPropertyValue(c).trim(),E))}var _r=me("--secondary","#c792ea"),mr=me("--tertiary","#82aaff"),et={gray:me("--gray","#6c6c6c"),lightgray:me("--lightgray","#d4d4d4"),dark:me("--dark","#1a1a1a"),light:me("--light","#f5f5f5")},Mt=kt.getPropertyValue("--bodyFont").trim()||"sans-serif",Pt=Fr*15;if(await F(Pt+"px "+Mt),J())return K.stop(),function(){};var V=y.offsetWidth,z=Math.max(y.offsetHeight,250),It=window.devicePixelRatio||1,W=document.createElement("canvas");W.style.display="block",W.style.touchAction="none",y.appendChild(W);var le=null;try{le=fr(W,V,z,It)}catch(c){console.error("[Graph] Could not set up WebGL2:",c)}if(!le)return K.stop(),W.remove(),_(y,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Ze.organic=Ze.organic&&le.organicSupported;var te=G.lens==="focus"||G.lens==="scroll"?G.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",ve=q(n(G.lensMagnification,O.lensMagnification),1,16),vr=Math.max(0,n(G.lensReach,O.lensReach)),Er=q(n(G.lensPull,O.lensPull),0,.9),Gt=q(n(G.lensLinkPull,O.lensLinkPull),0,.9),gr=Math.max(0,n(G.lensLinkPullRadius,O.lensLinkPullRadius)),Wt=q(n(G.lensInset,O.lensInset),0,Math.min(V,z)/3),tt={hideScale:q(n(G.lensHideScale,O.lensHideScale),0,1),labelRadius:Math.max(0,n(G.lensLabelRadius,O.lensLabelRadius)),labelStrength:1},br=1-q(n(G.lensSmoothing,O.lensSmoothing),0,.95),Nt=wn(he.map(function(c){return c.text}),Pt,Mt,It,le.maxTextureSize,Me(ve*Ke(2)));le.setLabelAtlas(Nt.canvas);for(var re=[],nt=new Map,Ce=null,Ge=0;Ge<he.length;Ge++){var Z=he[Ge],rt=Z.id===k||Z.external?_r:ie.has(Z.id)||Z.tag?mr:et.gray,Ut=Z.tag||Z.external,Ot={sim:Z,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:Z.external?ur:rr,fill:Ut?et.light:rt,stroke:rt,strokeFactor:Ut?.25:0,color:rt,label:Nt.rects[Ge],active:!1};re.push(Ot),nt.set(Z.id,Ot),Z.id===k&&(Ce=Z)}var Xt=ae.links.map(function(c){var E=ae.linkKeys.has(c.target.id+`\n`+c.source.id);return{source:nt.get(c.source.id),target:nt.get(c.target.id),drawLine:!(E&&c.source.id.localeCompare(c.target.id)<0),active:!1}}),X={mode:te,width:V,height:z,margin:Wt,cx:V/2,cy:z/2,magnification:te==="focus"?1:ve},Be=[V/2,z/2],Ee=X.magnification,se=Ee,ce=te==="focus"?0:1,fe=ce,Se=new Map,Ht=!1,U={k:1,x:V/2,y:z/2},ut=!0,pe=null,$=[0,0];function jt(){for(var c={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},E=0;E<he.length;E++){var C=he[E];C.x<c.minX&&(c.minX=C.x),C.x>c.maxX&&(c.maxX=C.x),C.y<c.minY&&(c.minY=C.y),C.y>c.maxY&&(c.maxY=C.y)}return c}function ot(){if(Ce&&isFinite(Ce.x))return[Ce.x,Ce.y];var c=jt();return isFinite(c.minX)?[(c.minX+c.maxX)/2,(c.minY+c.maxY)/2]:[0,0]}function Vt(c,E){var C=2*(Wt+Math.min(E,Math.min(V,z)/8)),I=Math.max(V-C,1)/Math.max(c.maxX-c.minX,1),Y=Math.max(z-C,1)/Math.max(c.maxY-c.minY,1);return q(Math.min(I,Y,1)*St,e,t)}function xr(){var c=jt();if(!isFinite(c.minX))return{k:1,x:V/2,y:z/2};if(te==="focus"){for(var E=Vt(c,0),C=0,I=0;I<he.length;I++)C=Math.max(C,he[I].radius);return E=Vt(c,C*Ke(E)),{k:E,x:V/2-E*(c.minX+c.maxX)/2,y:z/2-E*(c.minY+c.maxY)/2}}for(var Y=0,ee=0;ee<ae.links.length;ee++){var ue=ae.links[ee];Y+=Math.hypot(ue.target.x-ue.source.x,ue.target.y-ue.source.y)}var ge=ae.links.length>0?Y/ae.links.length:100,be=q(.25*Math.min(V,z)/(ve*Math.max(ge,1))*St,e,t),Le=pe||ot();return{k:be,x:V/2-be*Le[0],y:z/2-be*Le[1]}}function Ar(c){var E=ut?1:1-Math.pow(1-br,c/16.666666666666668),C=xr(),I=!1;if(ut)U=C,I=!0;else if(!N){var Y=.15,ee=U.k+(C.k-U.k)*Y,ue,ge;if(te==="scroll"){var be=pe||ot();ue=V/2-ee*be[0],ge=z/2-ee*be[1]}else ue=U.x+(C.x-U.x)*Y,ge=U.y+(C.y-U.y)*Y;I=Math.abs(ee-U.k)>U.k*1e-4||Math.abs(ue-U.x)>.01||Math.abs(ge-U.y)>.01,U={k:ee,x:ue,y:ge}}if(te==="focus"){var Le=In(X,Be[0],Be[1]),un=N?1:E,on=X.cx+(Le[0]-X.cx)*un,an=X.cy+(Le[1]-X.cy)*un,Ue=ce+(fe-ce)*E;Math.abs(Ue-fe)<.001&&(Ue=fe);var Oe=Ee+(se-Ee)*E;Math.abs(Oe-se)<.001&&(Oe=se),(Math.abs(on-X.cx)>.01||Math.abs(an-X.cy)>.01||Ue!==ce||Oe!==Ee)&&(I=!0),X.cx=on,X.cy=an,ce=Ue,Ee=Oe,X.magnification=Ee,tt.labelStrength=ce}else if(!S&&($[0]!==0||$[1]!==0)){zt($[0]*c,$[1]*c);var ln=Math.pow(.94,c/16);$[0]*=ln,$[1]*=ln,Math.hypot($[0],$[1])<.01&&($=[0,0]),I=!0}return ut=!1,I}function zt(c,E){pe||(pe=ot());var C=1/(U.k*ve);pe=[pe[0]-c*C,pe[1]-E*C]}function $t(c,E){var C=Un(X,c,E);return[(C[0]-U.x)/U.k,(C[1]-U.y)/U.k]}var We=null,Q=!0,S=null,N=null;le.onRestored=function(){Q=!0};function we(c){c!==We&&(We=c,ir(re,Xt,c),W.style.cursor=c!==null?"pointer":"",Q=!0)}function yr(c){c.external?window.open(c.id,"_blank","noopener,noreferrer"):window.location.href=ht(c.id)}function it(c){var E=W.getBoundingClientRect();return[c.clientX-E.left,c.clientY-E.top]}function Cr(c){var E=Je(re,c[0],c[1]);return E?E.sim.id:null}function Yt(c){if(!(S||c.pointerType==="mouse"&&c.button!==0)){var E=it(c),C=Je(re,E[0],E[1]);if(S={id:c.pointerId,start:E,last:E,lastTime:c.timeStamp,startTime:c.timeStamp,moved:!1},$=[0,0],W.setPointerCapture)try{W.setPointerCapture(c.pointerId)}catch{}te==="focus"&&(Be=E,fe=1,se=ve,C&&dr&&(N=C.sim,N.fx=N.x,N.fy=N.y,K.alpha(Math.max(K.alpha(),.3)).alphaTarget(.3))),we(C?C.sim.id:null)}}function qt(c){var E=it(c);if(!S||c.pointerId!==S.id){if(c.pointerType==="touch")return;we(Cr(E));return}var C=E[0]-S.last[0],I=E[1]-S.last[1],Y=Math.max(c.timeStamp-S.lastTime,1);if(S.last=E,S.lastTime=c.timeStamp,Math.hypot(E[0]-S.start[0],E[1]-S.start[1])>6&&(S.moved=!0),te==="focus"){if(Be=E,N){var ee=$t(E[0],E[1]);N.fx=ee[0],N.fy=ee[1]}}else S.moved&&(zt(C,I),$=[.7*$[0]+.3*C/Y,.7*$[1]+.3*I/Y],We!==null&&we(null));Q=!0}function Ne(c){if(!(!S||c.pointerId!==S.id)){var E=it(c),C=!S.moved&&c.timeStamp-S.startTime<500;if(c.timeStamp-S.lastTime>80&&($=[0,0]),N&&(K.alphaTarget(0),N.fx=null,N.fy=null,N=null),S=null,te==="focus"&&c.pointerType!=="mouse"&&(fe=0,se=1),c.type==="pointerup"&&C){var I=Je(re,E[0],E[1]);I&&yr(I.sim)}c.pointerType==="touch"&&we(null),Q=!0}}function Kt(c){S||c.pointerType==="touch"||we(null)}function Jt(c){if(!(te!=="focus"||c.pointerType==="touch")&&!(S&&c.pointerId===S.id)){var E=W.getBoundingClientRect(),C=Xn(c.clientX,c.clientY,E.left,E.top,E.left+E.width,E.top+E.height),I=C>0?1-Er*Hn(C,vr):ve,Y=C>0?0:1;I===se&&I===1&&Y===fe||(Be=[c.clientX-E.left,c.clientY-E.top],se=I,fe=Y,Q=!0)}}function Zt(){S||(fe=0,se=1,Q=!0)}W.addEventListener("pointerdown",Yt),W.addEventListener("pointermove",qt),W.addEventListener("pointerup",Ne),W.addEventListener("pointercancel",Ne),W.addEventListener("pointerleave",Kt),window.addEventListener("pointermove",Jt,{passive:!0}),document.documentElement.addEventListener("mouseleave",Zt);var Qt=At(),en={nodes:re,links:Xt,hoveredId:null,options:Ze,palette:et,bounds:{width:V,height:z,padding:4}};function Br(){Se.clear(),Gt>0&&ce>0&&(yt(re,U,X,tt),or(re,X.cx,X.cy,gr,Se));var c=Se.size>0;(c||Ht)&&pr.distance(function(E){return Mn(Tt,Gt*ce,Se.get(E.source.id)||0,Se.get(E.target.id)||0)}),Ht=c,N||K.alphaTarget(c?.05:0)}var tn=!1,nn=performance.now();function rn(c){if(!tn){var E=Math.min(Math.max((c||performance.now())-nn,0),50);if(nn=c||performance.now(),Ar(E)&&(Q=!0),Br(),K.alpha()>=K.alphaMin()&&(K.tick(),Q=!0),N&&S){var C=$t(S.last[0],S.last[1]);N.fx=N.x=C[0],N.fy=N.y=C[1],Q=!0}Q&&(Q=!1,yt(re,U,X,tt),en.hoveredId=We,ar(en,Qt),le.render(Qt)),requestAnimationFrame(rn)}}return rn(),function(){tn=!0,K.stop(),W.removeEventListener("pointerdown",Yt),W.removeEventListener("pointermove",qt),W.removeEventListener("pointerup",Ne),W.removeEventListener("pointercancel",Ne),W.removeEventListener("pointerleave",Kt),window.removeEventListener("pointermove",Jt),document.documentElement.removeEventListener("mouseleave",Zt),le.destroy()}}var x=[],s=[],p=0;function v(){for(var y=0;y<x.length;y++)x[y]();x=[]}function A(){for(var y=0;y<s.length;y++)s[y]();s=[]}var b=[],B=[],L=null,g=null,R=null;function w(){A();for(var y=0;y<b.length;y++){b[y].classList.remove("active");var M=b[y].closest(".sidebar");M&&(M.style.zIndex="")}}function H(){for(var y=0;y<b.length;y++)if(b[y].classList.contains("active"))return!0;return!1}function ye(){A();for(var y=a(),M=0;M<b.length;M++){var T=b[M];T.classList.add("active");var k=T.closest(".sidebar");k&&(k.style.zIndex="1");var ie=T.querySelector(".global-graph-container");ie&&(function(J){m(J,y,void 0).then(function(j){s.push(j)}).catch(function(j){console.error("[Graph] Global render error:",j)})})(ie)}}function Ct(){H()?w():ye()}function Bt(){v();var y=++p,M=a();f(M);for(var T=document.querySelectorAll(".graph-container"),k=0;k<T.length;k++)(function(ie){m(ie,M,y).then(function(J){y===p&&x.push(J)}).catch(function(J){console.error("[Graph] Local render error:",J)})})(T[k])}function Pe(y){var M=y.detail?y.detail.url:a();if(f(de(M)),Bt(),b=Array.from(document.querySelectorAll(".global-graph-outer")),R)for(var T=0;T<B.length;T++)B[T].removeEventListener("click",R);B=Array.from(document.querySelectorAll(".global-graph-icon")),R=function(){Ct()};for(var T=0;T<B.length;T++)B[T].addEventListener("click",R);L&&document.removeEventListener("click",L),L=function(k){if(H()){var ie=k.target.closest(".global-graph-container"),J=k.target.closest(".global-graph-icon");!ie&&!J&&w()}},document.addEventListener("click",L),g&&document.removeEventListener("keydown",g),g=function(k){if(k.key==="Escape"){H()&&w();return}k.key==="g"&&(k.ctrlKey||k.metaKey)&&!k.shiftKey&&(k.preventDefault(),Ct())},document.addEventListener("keydown",g),H()&&ye()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){Pe({detail:{url:a()}})}):Pe({detail:{url:a()}}),document.addEventListener("prenav",function(){v(),A()}),document.addEventListener("nav",Pe),document.addEventListener("render",Pe);function Dr(){Bt(),H()&&ye()}document.addEventListener("themechange",Dr)}})();\n';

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