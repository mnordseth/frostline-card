function t(t,e,s,i){var n,o=arguments.length,r=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,s):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,s,i);else for(var a=t.length-1;a>=0;a--)(n=t[a])&&(r=(o<3?n(r):o>3?n(e,s,r):n(e,s))||r);return o>3&&r&&Object.defineProperty(e,s,r),r}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,s=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),n=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&n.set(e,t))}return t}toString(){return this.cssText}};const r=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new o(s,t,i)},a=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:l,defineProperty:c,getOwnPropertyDescriptor:h,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,f=globalThis,_=f.trustedTypes,m=_?_.emptyScript:"",g=f.reactiveElementPolyfillSupport,y=(t,e)=>t,$={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},w=(t,e)=>!l(t,e),b={attribute:!0,type:String,converter:$,reflect:!1,useDefault:!1,hasChanged:w};Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let v=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&c(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:n}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);n?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...d(t),...p(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(s)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of i){const i=document.createElement("style"),n=e.litNonce;void 0!==n&&i.setAttribute("nonce",n),i.textContent=s.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const n=(void 0!==s.converter?.toAttribute?s.converter:$).toAttribute(e,s.type);this._$Em=t,null==n?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:$;this._$Em=i;const o=n.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s,i=!1,n){if(void 0!==t){const o=this.constructor;if(!1===i&&(n=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??w)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:n},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[y("elementProperties")]=new Map,v[y("finalized")]=new Map,g?.({ReactiveElement:v}),(f.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,A=t=>t,S=x.trustedTypes,E=S?S.createPolicy("lit-html",{createHTML:t=>t}):void 0,k="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+M,P=`<${C}>`,H=document,O=()=>H.createComment(""),U=t=>null===t||"object"!=typeof t&&"function"!=typeof t,N=Array.isArray,T="[ \t\n\f\r]",L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,z=/-->/g,D=/>/g,R=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),W=/'/g,B=/"/g,j=/^(?:script|style|textarea|title)$/i,F=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),I=F(1),V=F(2),Z=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),G=new WeakMap,Y=H.createTreeWalker(H,129);function J(t,e){if(!N(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const K=(t,e)=>{const s=t.length-1,i=[];let n,o=2===e?"<svg>":3===e?"<math>":"",r=L;for(let e=0;e<s;e++){const s=t[e];let a,l,c=-1,h=0;for(;h<s.length&&(r.lastIndex=h,l=r.exec(s),null!==l);)h=r.lastIndex,r===L?"!--"===l[1]?r=z:void 0!==l[1]?r=D:void 0!==l[2]?(j.test(l[2])&&(n=RegExp("</"+l[2],"g")),r=R):void 0!==l[3]&&(r=R):r===R?">"===l[0]?(r=n??L,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?R:'"'===l[3]?B:W):r===B||r===W?r=R:r===z||r===D?r=L:(r=R,n=void 0);const d=r===R&&t[e+1].startsWith("/>")?" ":"";o+=r===L?s+P:c>=0?(i.push(a),s.slice(0,c)+k+s.slice(c)+M+d):s+M+(-2===c?e:d)}return[J(t,o+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class X{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let n=0,o=0;const r=t.length-1,a=this.parts,[l,c]=K(t,e);if(this.el=X.createElement(l,s),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=Y.nextNode())&&a.length<r;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(k)){const e=c[o++],s=i.getAttribute(t).split(M),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:r[2],strings:s,ctor:"."===r[1]?it:"?"===r[1]?nt:"@"===r[1]?ot:st}),i.removeAttribute(t)}else t.startsWith(M)&&(a.push({type:6,index:n}),i.removeAttribute(t));if(j.test(i.tagName)){const t=i.textContent.split(M),e=t.length-1;if(e>0){i.textContent=S?S.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],O()),Y.nextNode(),a.push({type:2,index:++n});i.append(t[e],O())}}}else if(8===i.nodeType)if(i.data===C)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=i.data.indexOf(M,t+1));)a.push({type:7,index:n}),t+=M.length-1}n++}}static createElement(t,e){const s=H.createElement("template");return s.innerHTML=t,s}}function Q(t,e,s=t,i){if(e===Z)return e;let n=void 0!==i?s._$Co?.[i]:s._$Cl;const o=U(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=n:s._$Cl=n),void 0!==n&&(e=Q(t,n._$AS(t,e.values),n,i)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??H).importNode(e,!0);Y.currentNode=i;let n=Y.nextNode(),o=0,r=0,a=s[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new et(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new rt(n,this,t)),this._$AV.push(e),a=s[++r]}o!==a?.index&&(n=Y.nextNode(),o++)}return Y.currentNode=H,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),U(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==Z&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>N(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(H.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=X.createElement(J(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new tt(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=G.get(t.strings);return void 0===e&&G.set(t.strings,e=new X(t)),e}k(t){N(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const n of t)i===e.length?e.push(s=new et(this.O(O()),this.O(O()),this,this.options)):s=e[i],s._$AI(n),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class st{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,n){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=q}_$AI(t,e=this,s,i){const n=this.strings;let o=!1;if(void 0===n)t=Q(this,t,e,0),o=!U(t)||t!==this._$AH&&t!==Z,o&&(this._$AH=t);else{const i=t;let r,a;for(t=n[0],r=0;r<n.length-1;r++)a=Q(this,i[s+r],e,r),a===Z&&(a=this._$AH[r]),o||=!U(a)||a!==this._$AH[r],a===q?t=q:t!==q&&(t+=(a??"")+n[r+1]),this._$AH[r]=a}o&&!i&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends st{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class nt extends st{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class ot extends st{constructor(t,e,s,i,n){super(t,e,s,i,n),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??q)===Z)return;const s=this._$AH,i=t===q&&s!==q||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==q&&(s===q||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const at=x.litHtmlPolyfillSupport;at?.(X,et),(x.litHtmlVersions??=[]).push("3.3.3");const lt=globalThis;class ct extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let n=i._$litPart$;if(void 0===n){const t=s?.renderBefore??null;i._$litPart$=n=new et(e.insertBefore(O(),t),t,void 0,s??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Z}}ct._$litElement$=!0,ct.finalized=!0,lt.litElementHydrateSupport?.({LitElement:ct});const ht=lt.litElementPolyfillSupport;ht?.({LitElement:ct}),(lt.litElementVersions??=[]).push("4.2.2");const dt=t=>(e,s)=>{void 0!==s?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},pt={attribute:!0,type:String,converter:$,reflect:!1,hasChanged:w},ut=(t=pt,e,s)=>{const{kind:i,metadata:n}=s;let o=globalThis.litPropertyMetadata.get(n);if(void 0===o&&globalThis.litPropertyMetadata.set(n,o=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),o.set(s.name,t),"accessor"===i){const{name:i}=s;return{set(s){const n=e.get.call(this);e.set.call(this,s),this.requestUpdate(i,n,t,!0,s)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=s;return function(s){const n=this[i];e.call(this,s),this.requestUpdate(i,n,t,!0,s)}}throw Error("Unsupported decorator location: "+i)};function ft(t){return(e,s)=>"object"==typeof s?ut(t,e,s):((t,e,s)=>{const i=e.hasOwnProperty(s);return e.constructor.createProperty(s,t),i?Object.getOwnPropertyDescriptor(e,s):void 0})(t,e,s)}function _t(t){return ft({...t,state:!0,attribute:!1})}const mt=r`
  ha-card {
    padding: 12px 12px 10px;
  }
  .current {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin: -2px 4px 4px 0;
  }
  .current-condition {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    font-size: 1.15em;
    color: var(--primary-text-color);
    cursor: pointer;
    text-align: left;
  }
  .current-condition svg {
    flex: none;
    width: 40px;
    height: 40px;
  }
  .current-condition span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .current-temp {
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    font-size: 2.2em;
    font-weight: 400;
    line-height: 1.1;
    color: var(--primary-text-color);
    cursor: pointer;
    font-variant-numeric: tabular-nums;
  }
  .current-unit {
    font-size: 0.8em;
    vertical-align: top;
  }
  .chart {
    position: relative;
    width: 100%;
  }
  .chart.interactive {
    cursor: crosshair;
    touch-action: pan-y;
    -webkit-tap-highlight-color: transparent;
  }
  .bar {
    opacity: 0.85;
  }
  /* Snow / sleet bars are light: outline them so they show on light themes too. */
  .bar.frozen {
    opacity: 1;
    stroke: var(--secondary-text-color);
    stroke-opacity: 0.5;
    stroke-width: 0.75;
  }
  .band {
    fill-opacity: 0.28;
    stroke: none;
  }
  .band-edge {
    fill: none;
    stroke-width: 1;
    stroke-opacity: 0.7;
  }
  .crosshair {
    stroke: var(--primary-text-color);
    stroke-opacity: 0.5;
    stroke-width: 1;
  }
  .dot {
    stroke: var(--card-background-color, var(--ha-card-background, #1c1c1c));
    stroke-width: 2;
  }
  .tooltip {
    position: absolute;
    z-index: 1;
    pointer-events: none;
    min-width: 150px;
    padding: 8px 10px;
    border-radius: 8px;
    background: var(--card-background-color, #1c1c1c);
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
    font-size: 12px;
    color: var(--primary-text-color);
    white-space: nowrap;
  }
  .tt-time {
    font-weight: 500;
  }
  .tt-condition {
    color: var(--secondary-text-color);
    margin-bottom: 4px;
  }
  .tt-row {
    display: flex;
    align-items: center;
    gap: 6px;
    line-height: 1.6;
  }
  .tt-label {
    flex: 1;
    color: var(--secondary-text-color);
  }
  .tt-value {
    font-variant-numeric: tabular-nums;
    margin-left: 12px;
  }
  svg {
    display: block;
    font-family: inherit;
  }
  .grid line {
    stroke: var(--divider-color, rgba(127, 127, 127, 0.25));
    stroke-dasharray: 3 3;
  }
  .day-separators line {
    stroke: var(--secondary-text-color);
    stroke-opacity: 0.6;
    stroke-dasharray: 4 3;
  }
  .line {
    fill: none;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  text {
    fill: var(--secondary-text-color);
    font-size: 10px;
  }
  text.day {
    fill: var(--primary-text-color);
    font-size: 11px;
    font-weight: 500;
  }
  text.time {
    fill: var(--primary-text-color);
    font-size: 11px;
  }
  text.unit {
    font-size: 9px;
  }
  .wind {
    fill: var(--primary-text-color);
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    font-size: 13px;
  }
  .legend button {
    display: flex;
    align-items: center;
    gap: 6px;
    background: none;
    border: none;
    padding: 2px 0;
    color: var(--primary-text-color);
    font: inherit;
    cursor: pointer;
  }
  .legend button.hidden {
    opacity: 0.4;
    text-decoration: line-through;
  }
  .legend button.empty {
    opacity: 0.4;
    cursor: default;
  }
  .swatch {
    width: 18px;
    height: 0;
    border-top: 3px solid;
    border-radius: 2px;
  }
  .swatch.dashed {
    border-top-style: dashed;
  }
  .swatch.none {
    border-color: transparent;
  }
  .swatch.bar.frozen {
    box-shadow: inset 0 0 0 1px rgba(127, 127, 127, 0.5);
  }
  .swatch.band {
    height: 8px;
    border-top-width: 1px;
    opacity: 0.8;
  }
  .swatch.bar {
    width: 10px;
    height: 10px;
    border: none;
  }
  .updated {
    margin-top: 10px;
    font-size: 11px;
    color: var(--secondary-text-color);
  }
  .message {
    padding: 8px;
    color: var(--secondary-text-color);
  }
  .warning {
    color: var(--error-color);
  }
`;const gt=V`<path class="sun" d="m 14.39303,8.4033507 c 0,3.3114723 -2.684145,5.9956173 -5.9956169,5.9956173 -3.3114716,0 -5.9956168,-2.684145 -5.9956168,-5.9956173 0,-3.311471 2.6841452,-5.995617 5.9956168,-5.995617 3.3114719,0 5.9956169,2.684146 5.9956169,5.995617" />`,yt=V`<path class="moon" d="m 13.502891,11.382935 c -1.011285,1.859223 -2.976664,3.121381 -5.2405751,3.121381 -3.289929,0 -5.953329,-2.663833 -5.953329,-5.9537625 0,-2.263911 1.261724,-4.228856 3.120948,-5.240575 -0.452782,0.842738 -0.712753,1.806363 -0.712753,2.832381 0,3.289928 2.663833,5.9533275 5.9533291,5.9533275 1.026017,0 1.989641,-0.259969 2.83238,-0.712752" />`,$t=V`<path class="sun" d="m14.981 4.2112c0 1.9244-1.56 3.4844-3.484 3.4844-1.9244 0-3.4844-1.56-3.4844-3.4844s1.56-3.484 3.4844-3.484c1.924 0 3.484 1.5596 3.484 3.484" />`,wt=V`<path class="moon" d="m14.981 4.2112c0 1.9244-1.56 3.4844-3.484 3.4844-1.9244 0-3.4844-1.56-3.4844-3.4844s1.56-3.484 3.4844-3.484c1.924 0 3.484 1.5596 3.484 3.484" />`,bt=V`
  <path class="cloud-back" d="m3.8863 5.035c-0.54892 0.16898-1.04 0.46637-1.4372 0.8636-0.63077 0.63041-1.0206 1.4933-1.0206 2.455 0 1.9251 1.5589 3.4682 3.4837 3.4682h6.9688c1.9251 0 3.484-1.5981 3.484-3.5232 0-1.9251-1.5589-3.5232-3.484-3.5232h-1.0834c-0.25294-1.6916-1.6986-2.9083-3.4463-2.9083-1.7995 0-3.2805 1.4153-3.465 3.1679" />
  <path class="cloud-front" d="m4.1996 7.6995c-0.33902 0.10407-0.64276 0.28787-0.88794 0.5334-0.39017 0.38982-0.63147 0.92322-0.63147 1.5176 0 1.1896 0.96414 2.1431 2.1537 2.1431h4.3071c1.1896 0 2.153-0.98742 2.153-2.1777 0-1.1896-0.96344-2.1777-2.153-2.1777h-0.66992c-0.15593-1.0449-1.0499-1.7974-2.1297-1.7974-1.112 0-2.0274 0.87524-2.1417 1.9586" />`,vt=V`
  <path class="rain" d="m5.2852 14.734c-0.22401 0.24765-0.57115 0.2988-0.77505 0.11395-0.20391-0.1845-0.18732-0.53481 0.036689-0.78281 0.14817-0.16298 0.59126-0.32914 0.87559-0.42369 0.12453-0.04092 0.22684 0.05186 0.19791 0.17956-0.065617 0.2921-0.18732 0.74965-0.33514 0.91299" />
  <path class="rain" d="m11.257 14.163c-0.22437 0.24765-0.57115 0.2988-0.77505 0.11395-0.2039-0.1845-0.18768-0.53481 0.03669-0.78281 0.14817-0.16298 0.59126-0.32914 0.8756-0.42369 0.12453-0.04092 0.22684 0.05186 0.19791 0.17956-0.06562 0.2921-0.18732 0.74965-0.33514 0.91299" />
  <path class="rain" d="m8.432 15.878c-0.15452 0.17039-0.3937 0.20567-0.53446 0.07867-0.14041-0.12735-0.12876-0.36865 0.025753-0.53975 0.10195-0.11218 0.40711-0.22684 0.60325-0.29175 0.085725-0.02858 0.15628 0.03563 0.13652 0.12382-0.045508 0.20108-0.12912 0.51647-0.23107 0.629" />
  <path class="rain" d="m7.9991 14.118c-0.19226 0.21237-0.49001 0.25612-0.66499 0.09737-0.17462-0.15804-0.16051-0.45861 0.03175-0.67098 0.12665-0.14005 0.50729-0.28293 0.75071-0.36336 0.10689-0.03563 0.19473 0.0441 0.17004 0.15346-0.056092 0.25082-0.16051 0.64347-0.28751 0.78352" />`,xt=V`
  <path class="rain" d="m10.648 16.448c-0.19226 0.21449-0.49001 0.25894-0.66499 0.09878-0.17498-0.16016-0.16087-0.4639 0.03175-0.67874 0.12665-0.14146 0.50694-0.2854 0.75071-0.36724 0.10689-0.03563 0.19473 0.0448 0.17004 0.15558-0.05645 0.25365-0.16051 0.65017-0.28751 0.79163" />
  <path class="rain" d="m5.9383 16.658c-0.22437 0.25012-0.5715 0.30162-0.77505 0.11501-0.20391-0.18627-0.18768-0.54046 0.036689-0.79093 0.14817-0.1651 0.59126-0.33267 0.87559-0.42827 0.12418-0.04127 0.22648 0.05221 0.19791 0.18168-0.065617 0.29528-0.18732 0.75741-0.33514 0.92251" />`,At=V`
  <path class="cloud-back" d="m 13.59616,15.30968 c 0,0 -0.09137,-0.0071 -0.250472,-0.0187 -0.158045,-0.01235 -0.381353,-0.02893 -0.64382,-0.05715 -0.262466,-0.02716 -0.564444,-0.06385 -0.877358,-0.124531 -0.156986,-0.03034 -0.315383,-0.06844 -0.473781,-0.111478 -0.157691,-0.04551 -0.313266,-0.09842 -0.463902,-0.161219 l -0.267406,-0.0949 c -0.09984,-0.02646 -0.205669,-0.04904 -0.305153,-0.06738 -0.193322,-0.02716 -0.3838218,-0.03316 -0.5640912,-0.02011 -0.3626556,0.02611 -0.6847417,0.119239 -0.94615,0.226483 -0.2617611,0.108656 -0.4642556,0.230364 -0.600075,0.324203 -0.1358195,0.09419 -0.2049639,0.160514 -0.2049639,0.160514 0,0 0.089958,-0.01623 0.24765,-0.04445 0.1559278,-0.02575 0.3764139,-0.06174 0.6367639,-0.08714 0.2596444,-0.02646 0.5591527,-0.0441 0.8678333,-0.02328 0.076905,0.0035 0.1538111,0.01658 0.2321278,0.02293 0.077611,0.01058 0.1534581,0.02893 0.2314221,0.04022 0.07267,0.01834 0.1397,0.03986 0.213078,0.05644 l 0.238125,0.08925 c 0.09207,0.03281 0.183444,0.07055 0.275872,0.09878 0.09243,0.0261 0.185208,0.05327 0.277636,0.07161 0.184856,0.0388 0.367947,0.06174 0.543983,0.0702 0.353131,0.01905 0.678745,-0.01341 0.951442,-0.06456 0.27305,-0.05292 0.494595,-0.123119 0.646642,-0.181681 0.152047,-0.05785 0.234597,-0.104069 0.234597,-0.104069" />
  <path class="cloud-back" d="m 4.7519154,13.905801 c 0,0 0.091369,-0.0032 0.2511778,-0.0092 0.1580444,-0.0064 0.3820583,-0.01446 0.6455833,-0.03281 0.2631722,-0.01729 0.5662083,-0.04269 0.8812389,-0.09137 0.1576916,-0.02434 0.3175,-0.05609 0.4776611,-0.09384 0.1591027,-0.03951 0.3167944,-0.08643 0.4699,-0.14358 l 0.2702277,-0.08467 c 0.1008945,-0.02222 0.2074334,-0.04127 0.3072695,-0.05574 0.1943805,-0.01976 0.3848805,-0.0187 0.5651499,0.0014 0.3608917,0.03951 0.67945,0.144639 0.936625,0.261761 0.2575278,0.118534 0.4554364,0.247297 0.5873754,0.346781 0.132291,0.09913 0.198966,0.168275 0.198966,0.168275 0,0 -0.08925,-0.01976 -0.245886,-0.05397 C 9.9423347,14.087088 9.7232597,14.042988 9.4639681,14.00736 9.2057347,13.97173 8.9072848,13.94245 8.5978986,13.95162 c -0.077258,7.06e-4 -0.1541638,0.01058 -0.2328333,0.01411 -0.077964,0.0078 -0.1545166,0.02328 -0.2331861,0.03175 -0.073025,0.01588 -0.1404055,0.03422 -0.2141361,0.04798 l -0.2420055,0.08008 c -0.093486,0.02963 -0.1859139,0.06421 -0.2794,0.0889 C 7.3028516,14.23666 7.2093653,14.2603 7.116232,14.27512 6.9303181,14.30722 6.7465209,14.3231 6.5697792,14.32486 6.2166487,14.33046 5.8924459,14.28605 5.6218654,14.224318 5.3505793,14.161565 5.1318571,14.082895 4.9822793,14.01869 4.8327015,13.95519 4.7519154,13.905801 4.7519154,13.905801" />`,St=V`
  <path class="snow" d="m 8.4319893,15.348341 c 0,0.257881 -0.209197,0.467079 -0.467078,0.467079 -0.258586,0 -0.46743,-0.209198 -0.46743,-0.467079 0,-0.258233 0.208844,-0.467431 0.46743,-0.467431 0.257881,0 0.467078,0.209198 0.467078,0.467431" />
  <path class="snow" d="m 11.263878,14.358553 c 0,0.364067 -0.295275,0.659694 -0.659695,0.659694 -0.364419,0 -0.6596937,-0.295627 -0.6596937,-0.659694 0,-0.364419 0.2952747,-0.659694 0.6596937,-0.659694 0.36442,0 0.659695,0.295275 0.659695,0.659694" />
  <path class="snow" d="m 5.3252173,13.69847 c 0,0.364419 -0.295275,0.660047 -0.659695,0.660047 -0.364067,0 -0.659694,-0.295628 -0.659694,-0.660047 0,-0.364067 0.295627,-0.659694 0.659694,-0.659694 0.36442,0 0.659695,0.295627 0.659695,0.659694" />`,Et=V`<path class="sun" d="m 9.9252695,10.935875 -1.6483986,2.341014 1.1170184,0.05929 -1.2169864,2.02141 3.0450261,-2.616159 H 9.8864918 L 10.97937,11.294651 10.700323,10.79794 h -0.508706 l -0.2663475,0.137936" />`,kt=new Set(["partlycloudy","cloudy","fog","windy","windy-variant","hail","rainy","snowy","snowy-rainy","pouring","lightning","lightning-rainy"]),Mt=new Set(["hail","rainy","pouring","lightning-rainy"]),Ct=new Set([...kt,"sunny","clear-night"]);function Pt(t,e){const s="sunny"===t&&e?"clear-night":t;if(!s||!Ct.has(s)){return V`<path class="fallback" d=${"exceptional"===s?"M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z":"M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13M13,12H11V8H13V12M13,16H11V14H13"} transform="scale(${17/24})" />`}return V`
    ${"sunny"===s?gt:null}
    ${"clear-night"===s?yt:null}
    ${"partlycloudy"===s?e?wt:$t:null}
    ${kt.has(s)?bt:null}
    ${Mt.has(s)?vt:null}
    ${"pouring"===s?xt:null}
    ${"windy"===s||"windy-variant"===s?At:null}
    ${"snowy"===s||"snowy-rainy"===s?St:null}
    ${"lightning"===s||"lightning-rainy"===s?Et:null}
  `}const Ht=r`
  .rain {
    fill: var(--weather-icon-rain-color, #30b3ff);
  }
  .sun {
    fill: var(--weather-icon-sun-color, #fdd93c);
  }
  .moon {
    fill: var(--weather-icon-moon-color, #fcf497);
  }
  .cloud-back {
    fill: var(--weather-icon-cloud-back-color, #d4d4d4);
  }
  .cloud-front {
    fill: var(--weather-icon-cloud-front-color, #f9f9f9);
  }
  .snow {
    fill: var(--weather-icon-snow-color, #f9f9f9);
    stroke: var(--weather-icon-snow-stroke-color, #d4d4d4);
    stroke-width: 1;
    paint-order: stroke;
  }
  .fallback {
    fill: var(--secondary-text-color);
  }
`,Ot=t=>t.temperature_unit??"°",Ut={temperature:{label:"Temperature",color:"#ff4d4d",style:"area",panel:"temperature",axis:"left",unit:Ot,colorBelowZero:"#3d8bff"},templow:{label:"Low temperature",color:"#4fc3f7",style:"line",panel:"temperature",axis:"left",unit:Ot},apparent_temperature:{label:"Feels like",color:"#ff9e80",style:"dashed",panel:"temperature",axis:"left",unit:Ot},dew_point:{label:"Dew point",color:"#4dd0e1",style:"dashed",panel:"temperature",axis:"left",unit:Ot},precipitation:{label:"Precipitation",color:"#2196f3",style:"bar",panel:"temperature",axis:"right",unit:t=>t.precipitation_unit??"mm",min:0,softMax:1,colorSnow:"#ffffff",colorSleet:"#b9dcff"},precipitation_probability:{label:"Precipitation probability",color:"#64b5f6",style:"line",panel:"percent",axis:"left",unit:()=>"%",min:0,max:100},humidity:{label:"Humidity",color:"#26a69a",style:"line",panel:"percent",axis:"left",unit:()=>"%",min:0,max:100},cloud_coverage:{label:"Cloud coverage",color:"#90a4ae",style:"area",panel:"percent",axis:"left",unit:()=>"%",min:0,max:100},pressure:{label:"Pressure",color:"#bcaaa4",style:"line",panel:"pressure",axis:"left",unit:t=>t.pressure_unit??"hPa"},wind_speed:{label:"Wind speed",color:"#b44dff",style:"line",panel:"wind",axis:"left",unit:t=>t.wind_speed_unit??"m/s",min:0,softMax:4},wind_gust_speed:{label:"Wind gusts",color:"#c58cff",style:"band",panel:"wind",axis:"left",unit:t=>t.wind_speed_unit??"m/s",min:0,softMax:4,bandBase:"wind_speed"},uv_index:{label:"UV index",color:"#ffb300",style:"area",panel:"uv",axis:"left",unit:()=>"UV",min:0,softMax:3}},Nt=Object.keys(Ut),Tt=["temperature","precipitation","wind_speed","wind_gust_speed"];const Lt={"m/s":1,"km/h":1/3.6,mph:.44704,kn:.514444,"ft/s":.3048};function zt(t){return"snowy"===t?"snow":"snowy-rainy"===t?"sleet":"rain"}function Dt(t){const e=10**Math.floor(Math.log10(t));for(const s of[1,2,5,10])if(s*e>=t*(1-1e-9))return Number((s*e).toPrecision(6));return 10*e}function Rt(t,e){let s=1/0,i=-1/0;for(const n of t){for(const t of e){const e=t[n.key];null!=e&&(s=Math.min(s,e),i=Math.max(i,e))}null!=n.min&&(s=Math.min(s,n.min)),null!=n.max&&(i=Math.max(i,n.max)),null!=n.softMax&&(i=Math.max(i,n.softMax))}if(!isFinite(s))return;const n=Math.max(...t.map(t=>t.min??-1/0)),o=Math.min(...t.map(t=>t.max??1/0));return isFinite(n)&&(s=Math.max(s,n)),isFinite(o)&&(i=Math.min(i,o)),i-s<1e-9&&(i=s+1),[s,i]}function Wt([t,e],s){const i=Dt((e-t)/s),n=Math.floor(t/i+1e-9)*i,o=Math.ceil(e/i-1e-9)*i;return{lo:n,hi:o,step:i,n:Math.max(1,Math.round((o-n)/i))}}function Bt(t,e,s){return e.top+e.height-(s-t.lo)/(t.hi-t.lo)*e.height}function jt(t,e){const s=e.startsWith("°")?"°":"";return Array.from({length:t.n+1},(e,i)=>function(t,e){const s=Number.isInteger(e)?0:Math.min(2,(String(e).split(".")[1]??"").length);return String(Number(t.toFixed(s)))}(t.lo+i*t.step,t.step)+s)}function Ft(t){const e=t.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(!e)return;const s=3===e[1].length?[...e[1]].map(t=>t+t).join(""):e[1];return[0,2,4].map(t=>parseInt(s.slice(t,t+2),16))}function It(t,e){if(!t.colorBelowZero)return t.color;const s="°F"===(i=t.unit)?32:"K"===i?273.15:0;var i;const n=t.colorTransition??("°F"===t.unit?3.6:2),o=Ft(t.color),r=Ft(t.colorBelowZero);if(!o||!r||n<=0)return e<s?t.colorBelowZero:t.color;const a=Math.min(1,Math.max(0,(e-s+n)/(2*n))),l=r.map((t,e)=>Math.round(t+(o[e]-t)*a));return`rgb(${l.join(",")})`}function Vt(t,e){return"band"!==t.style?t.style:t.bandBase&&e.series.some(e=>e.key===t.bandBase)?"band":"dashed"}function Zt(t){return"bar"===t?0:"band"===t?1:2}function qt(t){const e=t.length;if(e<2)return[];const s=[],i=[];for(let n=0;n<e-1;n++)s[n]=t[n+1][0]-t[n][0],i[n]=(t[n+1][1]-t[n][1])/s[n];const n=[i[0]];for(let t=1;t<e-1;t++)n[t]=i[t-1]*i[t]<=0?0:3*(s[t-1]+s[t])/((2*s[t]+s[t-1])/i[t-1]+(s[t]+2*s[t-1])/i[t]);n[e-1]=i[e-2];const o=[];for(let i=0;i<e-1;i++){const[e,r]=t[i],[a,l]=t[i+1],c=s[i]/3;o.push([e,r,e+c,r+n[i]*c,a-c,l-n[i+1]*c,a,l])}return o}function Gt(t){return 0===t.length?"":1===t.length?`M${t[0][0]},${t[0][1]}`:`M${t[0][0]},${t[0][1]}`+qt(t).map(t=>`C${t[2]},${t[3]},${t[4]},${t[5]},${t[6]},${t[7]}`).join("")}function Yt(t){const{items:e,series:s,forecastType:i,showConditions:n,showWindDirection:o}=t,r="daily"!==i,a=e.some(t=>null!=t.wind_bearing),l=[];for(const t of s){let e=l.find(e=>e.name===t.panel);e||l.push(e={name:t.panel,series:[],top:0,height:0}),e.series.push(t)}let c=(r?18:0)+(n?26:0);l.forEach((t,s)=>{t.top=c+20,t.height=0===s?96:56,c=t.top+t.height+10;const i=0===s?4:3,n=Rt(t.series.filter(t=>"left"===t.axis),e),o=Rt(t.series.filter(t=>"right"===t.axis),e);n?(t.left=Wt(n,i),o&&(t.right=function([t,e],s){let i=Dt((e-t)/s);for(let n=0;n<20;n++){const n=Math.floor(t/i+1e-9)*i;if(n+s*i>=e-1e-9)return{lo:n,hi:n+s*i,step:i,n:s};i=Dt(1.001*i)}return{lo:t,hi:e,step:(e-t)/s,n:s}}(o,t.left.n))):o&&(t.right=Wt(o,i))}),c-=10;const h=c+4;o&&a&&(c+=18);const d=c+4;return c+=20,{panels:l,showDays:r,hasBearing:a,windY:h,timeY:d,height:c}}function Jt(t){const{width:e,items:s,forecastType:i,language:n,showConditions:o,showWindDirection:r,isNight:a,idPrefix:l,hoverIndex:c}=t,{panels:h,showDays:d,hasBearing:p,windY:u,timeY:f,height:_}=Yt(t),m=t=>{let e=0;for(const s of h){const i=s[t];if(!i)continue;const n=(s.series.find(e=>e.axis===t)??s.series[0]).unit;for(const t of[...jt(i,n),n.startsWith("°")?"":n])e=Math.max(e,t.length)}return 6.5*e},g=Math.max(12,m("left")+10),y=Math.max(12,m("right")+10),$=s.length,w=Math.max(10,e-g-y),b=w/$,v=t=>g+(t+.5)*b,x=s.map(t=>new Date(t.datetime)),A=h.length?h[0].top:0,S=h.length?h[h.length-1].top+h[h.length-1].height:0,E="hourly"===i,k=(t,e)=>e.find(e=>e*b>=t)??e[e.length-1],M=E?k(34,[1,2,3,4,6,8,12,24]):k(30,[1,2,3,4,7]),C=k(24,E?[1,2,3,4,6,8,12]:[1,2,3,4]),P=(t,e)=>E?x[t].getHours()%e===0:t%e===0,H=s.map((t,e)=>e).filter(t=>P(t,M)),O=s.map((t,e)=>e).filter(t=>P(t,C)),U=[];d&&x.forEach((t,e)=>{const s=U[U.length-1];s&&s.date.toDateString()===t.toDateString()?s.end=e:U.push({start:e,end:e,date:t})});const N=V`
    <g class="grid">
      ${H.map(t=>V`<line x1=${v(t)} x2=${v(t)} y1=${A} y2=${S} />`)}
      ${h.map(t=>{const e=t.left??t.right;return Array.from({length:e.n+1},(s,i)=>{const n=Bt(e,t,e.lo+i*e.step);return V`<line x1=${g} x2=${g+w} y1=${n} y2=${n} />`})})}
    </g>
    <g class="day-separators">
      ${U.slice(1).map(t=>V`<line x1=${v(t.start)} x2=${v(t.start)} y1=${18} y2=${S} />`)}
    </g>
  `,T=U.map(t=>{const e=v(t.start)-b/2,s=v(t.end)+b/2;if(s-e<72)return null;const i=Math.min(Math.max((e+s)/2,e+36),s-36),o=t.date.toLocaleDateString(n,{weekday:"short",month:"short",day:"numeric"});return V`<text class="day" x=${i} y=${12} text-anchor="middle">${o}</text>`}),L=o?O.map(t=>{const e=s[t],i=null!=e.is_daytime?!e.is_daytime:E&&a(x[t]),n=1+(d?18:0);return V`<svg x=${v(t)-11} y=${n} width=${22} height=${22} viewBox="0 0 17 17">
          ${Pt(e.condition,i)}
        </svg>`}):[],z=h.map(t=>{const e=[];for(const s of["left","right"]){const i=t[s];if(!i)continue;const n=t.series.find(t=>t.axis===s)??t.series[0],o=n.unit.startsWith("°"),r="left"===s?g-6:g+w+6,a="left"===s?"end":"start",l=t.series.length>1&&"right"===s?n.color:"";jt(i,n.unit).forEach((s,n)=>{const o=i.lo+n*i.step;e.push(V`<text class="tick" x=${r} y=${Bt(i,t,o)+3.5} text-anchor=${a}
          style=${l?`fill:${l}`:""}>${s}</text>`)}),o||e.push(V`<text class="unit" x=${r} y=${t.top-10} text-anchor=${a}
          style=${l?`fill:${l}`:""}>${n.unit}</text>`)}return e}),D=[],R=h.map(t=>[...t.series].sort((e,s)=>Zt(Vt(e,t))-Zt(Vt(s,t))).map(i=>{const n="right"===i.axis?t.right??t.left:t.left??t.right,o=e=>Bt(n,t,e),r=t.top+t.height,a=Vt(i,t);if("band"===a){const t=[];let e;return s.forEach((s,n)=>{const r=s[i.key],a=s[i.bandBase];null!=r&&null!=a?(e||t.push(e={upper:[],lower:[]}),e.upper.push([v(n),o(r)]),e.lower.push([v(n),o(a)])):e=void 0}),t.map(t=>V`<path class="band" d=${function(t,e){if(t.length<2)return"";const s=qt(e).reverse().map(t=>`C${t[4]},${t[5]},${t[2]},${t[3]},${t[0]},${t[1]}`).join(""),i=e[e.length-1];return`${Gt(t)}L${i[0]},${i[1]}${s}Z`}(t.upper,t.lower)} fill=${i.color} />
            <path class="band-edge" d=${Gt(t.upper)} stroke=${i.color} />`)}if("bar"===i.style){const t=Math.min(14,Math.max(1,.65*b));return s.map((e,s)=>{const n=e[i.key];if(null==n||n<=0)return null;const a=o(n),l=function(t,e){const s=zt(e);return("snow"===s?t.colorSnow:"sleet"===s?t.colorSleet:void 0)??t.color}(i,e.condition),c=l!==i.color;return V`<rect class="bar ${c?"frozen":""}" x=${v(s)-t/2} y=${a} width=${t}
            height=${r-a} fill=${l} fill-opacity=${c?i.snowOpacity:1} />`})}const c=function(t,e,s,i){const n=[];let o=[];return t.forEach((t,r)=>{const a=t[e.key];null==a?(o.length&&n.push(o),o=[]):o.push([s(r),i(a)])}),o.length&&n.push(o),n}(s,i,v,o),h=`${l}-${i.key}`;let d=i.color;if(i.colorBelowZero){const t=g,e=[];s.forEach((s,n)=>{const o=s[i.key];null!=o&&e.push(V`<stop offset=${(v(n)-t)/w} stop-color=${It(i,o)} />`)}),D.push(V`<linearGradient id="${h}-split" gradientUnits="userSpaceOnUse"
            x1=${t} x2=${t+w} y1="0" y2="0">${e}</linearGradient>`),d=`url(#${h}-split)`}let p=null;return"area"===i.style&&(i.colorBelowZero?(D.push(V`
            <linearGradient id="${h}-fade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${t.top} y2=${r}>
              <stop offset="0" stop-color="white" stop-opacity="0.45" />
              <stop offset="1" stop-color="white" stop-opacity="0.06" />
            </linearGradient>
            <mask id="${h}-mask">
              <rect x="0" y=${t.top} width=${e} height=${t.height} fill="url(#${h}-fade)" />
            </mask>`),p=c.map(t=>{const e=`${Gt(t)}L${t[t.length-1][0]},${r}L${t[0][0]},${r}Z`;return V`<path d=${e} fill="url(#${h}-split)" mask="url(#${h}-mask)" stroke="none" />`})):(D.push(V`<linearGradient id=${h} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color=${i.color} stop-opacity="0.35" />
              <stop offset="1" stop-color=${i.color} stop-opacity="0.03" />
            </linearGradient>`),p=c.map(t=>{const e=`${Gt(t)}L${t[t.length-1][0]},${r}L${t[0][0]},${r}Z`;return V`<path d=${e} fill="url(#${h})" stroke="none" />`}))),V`${p}${c.map(t=>V`<path class="line" d=${Gt(t)} stroke=${d}
          stroke-dasharray=${"dashed"===a?"6 4":"none"} />`)}`})),W=r&&p?H.map(t=>{const e=s[t].wind_bearing;return null==e?null:V`<path class="wind" d=${"M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z"}
            transform="translate(${v(t)},${u+7}) rotate(${e+180}) translate(-7,-7) scale(${14/24})" />`}):[],B=H.map(t=>V`<text class="time" x=${v(t)} y=${f+11} text-anchor="middle">${((t,e)=>E?String(t.getHours()).padStart(2,"0"):"twice_daily"===i&&!1===e.is_daytime?"":t.toLocaleDateString(n,{weekday:"short"}))(x[t],s[t])}</text>`);let j=null;if(null!=c&&c>=0&&c<$){const t=v(c),e=h.flatMap(e=>e.series.map(i=>{const n=s[c][i.key];if(null==n)return null;const o="right"===i.axis?e.right??e.left:e.left??e.right;return V`<circle class="dot" cx=${t} cy=${Bt(o,e,n)} r="4" fill=${It(i,n)} />`}));j=V`<g class="hover">
      <line class="crosshair" x1=${t} x2=${t} y1=${A} y2=${S} />
      ${e}
    </g>`}return{svg:V`
    <svg width=${e} height=${_} viewBox="0 0 ${e} ${_}">
      <defs>${D}</defs>
      ${N}
      ${T}
      ${L}
      ${R}
      ${z}
      ${j}
      ${W}
      ${B}
    </svg>
  `,slotAt:t=>Math.min($-1,Math.max(0,Math.floor((t-g)/b))),slotX:v,plotTop:A}}const Kt={daily:1,hourly:2,twice_daily:4};function Xt(t,e){return 0!==((t??0)&Kt[e])}function Qt(t){const e=t?.attributes.next_rising?new Date(t.attributes.next_rising):void 0,s=t?.attributes.next_setting?new Date(t.attributes.next_setting):void 0;if(!e||!s)return t=>t.getHours()<6||t.getHours()>=20;const i=60*e.getHours()+e.getMinutes(),n=60*s.getHours()+s.getMinutes();return t=>{const e=60*t.getHours()+t.getMinutes();return i<n?e<i||e>=n:e>=n&&e<i}}const te={"clear-night":"Clear, night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Lightning","lightning-rainy":"Lightning, rainy",partlycloudy:"Partly cloudy",pouring:"Pouring",rainy:"Rainy",snowy:"Snowy","snowy-rainy":"Snowy, rainy",sunny:"Sunny",windy:"Windy","windy-variant":"Windy, cloudy"};function ee(t,e){const s=t.localize?.(`component.weather.entity_component._.state.${e}`);return s||te[e]||e}const se=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];const ie="frostline-card-editor",ne={forecast_type:"hourly",forecast_slots:48,snow_opacity:60,series:Tt,show_current_condition:!1,show_current_temperature:!1,show_conditions:!0,show_wind_direction:!0,show_wind_speed:!0,show_wind_gust:!0,show_tooltip:!0,show_legend:!0,show_updated:!0},oe={entity:"Weather entity",forecast_type:"Forecast type",forecast_slots:"Number of forecast entries",snow_opacity:"Snow bar opacity",wind_speed_unit:"Wind speed unit",series:"Data to show in the chart",show_current_condition:"Show current condition",show_current_temperature:"Show current temperature",current_temperature_entity:"Current temperature from sensor (optional)",show_conditions:"Show condition icons",show_wind_direction:"Show wind direction",show_wind_speed:"Show wind speed",show_wind_gust:"Show wind gusts",show_tooltip:"Show values on hover",show_legend:"Show legend",show_updated:"Show 'forecast received' time"},re=[{name:"entity",required:!0,selector:{entity:{domain:"weather"}}},{type:"grid",name:"",schema:[{name:"forecast_type",selector:{select:{mode:"dropdown",options:[{value:"hourly",label:"Hourly"},{value:"daily",label:"Daily"},{value:"twice_daily",label:"Twice daily"}]}}},{name:"forecast_slots",selector:{number:{min:1,max:168,mode:"box"}}}]},{name:"wind_speed_unit",selector:{select:{mode:"dropdown",options:[{value:"m/s",label:"m/s"},{value:"km/h",label:"km/h"},{value:"mph",label:"mph"},{value:"kn",label:"knots"},{value:"ft/s",label:"ft/s"}]}}},{name:"series",selector:{select:{multiple:!0,reorder:!0,options:Nt.map(t=>({value:t,label:Ut[t].label}))}}},{name:"snow_opacity",selector:{number:{min:10,max:100,step:5,mode:"slider",unit_of_measurement:"%"}}},{type:"grid",name:"",schema:[{name:"show_current_condition",selector:{boolean:{}}},{name:"show_current_temperature",selector:{boolean:{}}},{name:"show_conditions",selector:{boolean:{}}},{name:"show_wind_speed",selector:{boolean:{}}},{name:"show_wind_gust",selector:{boolean:{}}},{name:"show_wind_direction",selector:{boolean:{}}},{name:"show_tooltip",selector:{boolean:{}}},{name:"show_legend",selector:{boolean:{}}},{name:"show_updated",selector:{boolean:{}}}]},{name:"current_temperature_entity",selector:{entity:{filter:{domain:"sensor",device_class:"temperature"}}}}],ae=(t,e)=>JSON.stringify(t)===JSON.stringify(e);let le=class extends ct{setConfig(t){this._config=t}_entityWindUnit(t){const e="string"==typeof t.entity?this.hass?.states[t.entity]:void 0;return e?.attributes.wind_speed_unit}render(){if(!this.hass||!this._config)return q;const t={...ne,...this._config};return t.wind_speed_unit??=this._entityWindUnit(t),I`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${re}
        .computeLabel=${t=>oe[t.name]??t.name}
        .computeHelper=${t=>"current_temperature_entity"===t.name?"Used when 'Show current temperature' is on. Leave empty to use the weather entity.":void 0}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){t.stopPropagation();const e=t.detail.value,s={type:this._config.type};for(const[t,i]of Object.entries(e))void 0!==i&&""!==i&&"type"!==t&&(t in ne&&ae(i,ne[t])||"wind_speed_unit"===t&&i===this._entityWindUnit(e)||(s[t]=i));this._config=s,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:s},bubbles:!0,composed:!0}))}};t([ft({attribute:!1})],le.prototype,"hass",void 0),t([_t()],le.prototype,"_config",void 0),le=t([dt(ie)],le);const ce="frostline-card";console.info("%c FROSTLINE %c v1.2.0 ","color: white; background: #039be5; font-weight: 700;","color: #039be5; background: white; font-weight: 700;"),window.customCards=window.customCards||[],window.customCards.push({type:ce,name:"Frostline",description:"Forecast chart with freezing-point colours, snow/rain bars and configurable data series",preview:!0});let he=0,de=class extends ct{constructor(){super(...arguments),this._width=0,this._hidden=new Set,this._id="wc"+ ++he,this._onPointerMove=t=>{if("touch"===t.pointerType&&0===t.buttons)return;const e=this._slotFromEvent(t);e!==this._hover&&(this._hover=e)},this._onPointerDown=t=>{if("touch"!==t.pointerType)return;const e=this._slotFromEvent(t);this._hover=e===this._hover?void 0:e},this._onPointerLeave=t=>{"touch"!==t.pointerType&&(this._hover=void 0)}}setConfig(t){if(!t.entity||!t.entity.startsWith("weather."))throw new Error("You must specify a weather entity (weather.*)");const e=(t.series??[]).filter(t=>!Nt.includes(t));if(e.length)throw new Error(`Unknown series: ${e.join(", ")}. Valid: ${Nt.join(", ")}`);this._config={...ne,...t}}getCardSize(){return 2+(this._config?.series?.length??4)}getGridOptions(){return{columns:12,min_columns:6}}static getStubConfig(t){const e=Object.keys(t.states).find(t=>t.startsWith("weather."));return{entity:e??""}}static getConfigElement(){return document.createElement(ie)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&(this._subscribe(),this._observeSize())}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe(),this._resizeObserver?.disconnect()}firstUpdated(){this._observeSize()}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;const e=t.get("hass");return!(e&&this._config&&this.hass)||(e.themes?.darkMode!==this.hass.themes?.darkMode||e.language!==this.hass.language||[this._config.entity,this._config.current_temperature_entity,"sun.sun"].some(t=>t&&e.states[t]!==this.hass.states[t]))}updated(t){(t.has("_config")||t.has("hass")&&!this._unsub)&&(this._unsubscribe(),this._subscribe())}_observeSize(){this._resizeObserver??=new ResizeObserver(t=>{const e=Math.floor(t[0].contentRect.width);e!==this._width&&(this._width=e)});const t=this.renderRoot.querySelector("ha-card");t&&this._resizeObserver.observe(t)}_subscribe(){if(!this.hass||!this._config||!this.isConnected)return;const t=this.hass.states[this._config.entity],e=this._config.forecast_type;var s,i,n,o;t&&Xt(t.attributes.supported_features,e)&&(this._unsub=(s=this.hass,i=this._config.entity,n=e,o=t=>{this._forecast=t.forecast??void 0,this._received=new Date},s.connection.subscribeMessage(o,{type:"weather/subscribe_forecast",entity_id:i,forecast_type:n})).catch(t=>(console.error("frostline-card: forecast subscription failed",t),async()=>{})))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._forecast=void 0}render(){if(!this._config||!this.hass)return q;const t=this._config,e=this.hass.states[t.entity];if(!e)return I`<ha-card><div class="message warning">Entity not found: ${t.entity}</div></ha-card>`;if(!Xt(e.attributes.supported_features,t.forecast_type))return I`<ha-card>
        <div class="message warning">${t.entity} does not provide a ${t.forecast_type} forecast.</div>
      </ha-card>`;const s=function(t,e,s){if(!(e&&s&&e!==s&&e in Lt&&s in Lt))return t;const i=Lt[e]/Lt[s],n=t=>null==t?t:Math.round(t*i*10)/10;return t.map(t=>({...t,wind_speed:n(t.wind_speed),wind_gust_speed:n(t.wind_gust_speed)}))}((this._forecast??[]).slice(0,t.forecast_slots),e.attributes.wind_speed_unit,t.wind_speed_unit),i=function(t,e){const s={...e.attributes,wind_speed_unit:t.wind_speed_unit??e.attributes.wind_speed_unit};return(t.series??Tt).map(e=>{const i=Ut[e],n=t.series_options?.[e]??{};return{key:e,label:n.name??i.label,color:n.color??i.color,style:n.style??i.style,panel:n.panel??i.panel,axis:n.axis??i.axis,unit:i.unit(s),colorBelowZero:n.color_below_zero??i.colorBelowZero,colorTransition:n.color_transition,colorSnow:n.snow_color??i.colorSnow,colorSleet:n.sleet_color??i.colorSleet,snowOpacity:Math.min(100,Math.max(0,t.snow_opacity??60))/100,bandBase:i.bandBase,min:i.min,max:i.max,softMax:i.softMax}})}(t,e).filter(e=>!("wind_speed"===e.key&&!1===t.show_wind_speed||"wind_gust_speed"===e.key&&!1===t.show_wind_gust)),n=t=>s.some(e=>null!=e[t.key]),o=i.filter(t=>!this._hidden.has(t.key)&&n(t));return I`
      <ha-card>
        ${t.show_current_condition||t.show_current_temperature?this._renderHeader(e):q}
        ${s.length?this._renderChart(s,o):I`<div class="message">Waiting for forecast…</div>`}
        ${t.show_legend&&s.length?this._renderLegend(i,n,s):q}
        ${t.show_updated&&this._received?I`<div class="updated">
              Forecast received:
              ${this._received.toLocaleString(this._lang,{dateStyle:"short",timeStyle:"short"})}
            </div>`:q}
      </ha-card>
    `}get _hour12(){const t=this.hass?.locale?.time_format;return"12"===t||"24"!==t&&void 0}_renderHeader(t){const e=this._config;return I`
      <div class="current">
        ${e.show_current_condition?this._renderCurrentCondition(t):I`<span></span>`}
        ${e.show_current_temperature?this._renderCurrentTemperature(t):q}
      </div>
    `}_renderCurrentCondition(t){const e=t.state;if(!e||"unavailable"===e||"unknown"===e)return I`<span></span>`;const s=this.hass.states["sun.sun"],i="clear-night"===e||"below_horizon"===s?.state;return I`
      <button class="current-condition" title=${t.attributes.friendly_name??t.entity_id}
        @click=${()=>this._moreInfo(t.entity_id)}>
        <svg viewBox="0 0 17 17" aria-hidden="true">${Pt(e,i)}</svg>
        <span>${ee(this.hass,e)}</span>
      </button>
    `}_renderCurrentTemperature(t){const e=this._config,s=e.current_temperature_entity?this.hass.states[e.current_temperature_entity]:void 0,i=s?Number(s.state):NaN,n=null!=s&&""!==s.state&&Number.isFinite(i),o=n?s:t,r=n?i:Number(t.attributes.temperature),a=n?s.attributes.unit_of_measurement??"":t.attributes.temperature_unit??"",l=Number.isFinite(r)?r.toLocaleString(this._lang,{minimumFractionDigits:1,maximumFractionDigits:1}):"–",c=e.current_temperature_entity&&!n?`${e.current_temperature_entity} is unavailable; showing ${e.entity}`:"";return I`
      <button
        class="current-temp"
        title=${c||o.attributes.friendly_name||o.entity_id}
        @click=${()=>this._moreInfo(o.entity_id)}
      >
        ${l}<span class="current-unit">${a.startsWith("°")?"°":a?` ${a}`:""}</span>
      </button>
    `}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}get _lang(){return this.hass?.locale?.language??this.hass?.language??"en"}_renderChart(t,e){const s=this._config,i={items:t,series:e,forecastType:s.forecast_type,language:this._lang,showConditions:!!s.show_conditions,showWindDirection:!!s.show_wind_direction,isNight:Qt(this.hass.states["sun.sun"]),idPrefix:this._id};if(!this._width)return I`<div class="chart" style="height:${function(t){return Yt({...t}).height}(i)}px"></div>`;const n=s.show_tooltip&&null!=this._hover&&this._hover<t.length?this._hover:void 0;return this._chart=Jt({...i,width:this._width,hoverIndex:n}),I`
      <div
        class="chart ${s.show_tooltip?"interactive":""}"
        @pointermove=${this._onPointerMove}
        @pointerdown=${this._onPointerDown}
        @pointerleave=${this._onPointerLeave}
      >
        ${this._chart.svg} ${null!=n?this._renderTooltip(t[n],n,e):q}
      </div>
    `}_slotFromEvent(t){if(!this._config?.show_tooltip||!this._chart)return;const e=t.currentTarget.getBoundingClientRect();return this._chart.slotAt(t.clientX-e.left)}_renderTooltip(t,e,s){const i=this._chart,n=this._config,o=new Date(t.datetime),r="hourly"===n.forecast_type?o.toLocaleString(this._lang,{weekday:"short",hour:"2-digit",minute:"2-digit",hour12:this._hour12}):o.toLocaleDateString(this._lang,{weekday:"short",month:"short",day:"numeric"})+("twice_daily"===n.forecast_type&&!1===t.is_daytime?" (night)":""),a=t=>t.toLocaleString(this._lang,{maximumFractionDigits:1}),l=i.slotX(e),c=l>this._width/2?`right:${this._width-l+10}px`:`left:${l+10}px`;return I`
      <div class="tooltip" style="${c};top:${i.plotTop}px">
        <div class="tt-time">${r}</div>
        ${t.condition?I`<div class="tt-condition">${ee(this.hass,t.condition)}</div>`:q}
        ${s.map(e=>{const s=t[e.key];return null==s?q:I`<div class="tt-row">
            ${this._swatch(e)}
            <span class="tt-label">${e.label}</span>
            <span class="tt-value"
              >${a(s)}${(t=>t.startsWith("°")||"%"===t?t:` ${t}`)(e.unit)}${"precipitation"===e.key&&s>0&&"rain"!==zt(t.condition)?` ${zt(t.condition)}`:""}</span
            >
          </div>`})}
        ${null!=t.wind_bearing&&(n.show_wind_direction||s.some(t=>"wind"===t.panel))?I`<div class="tt-row">
              <span class="swatch none"></span>
              <span class="tt-label">Wind direction</span>
              <span class="tt-value">${h=t.wind_bearing,se[Math.round((h%360+360)%360/22.5)%16]}</span>
            </div>`:q}
      </div>
    `;var h}_renderLegend(t,e,s){const i=s.some(t=>(t.precipitation??0)>0&&"rain"!==zt(t.condition));return I`
      <div class="legend">
        ${t.map(t=>{const s=!e(t),n=this._hidden.has(t.key);return I`
            <button
              class=${s?"empty":n?"hidden":""}
              title=${s?"No data for this series from the weather entity":"Click to show/hide"}
              @click=${()=>!s&&this._toggle(t.key)}
            >
              ${this._swatch(t,i&&"precipitation"===t.key)}
              ${t.label}
            </button>
          `})}
      </div>
    `}_swatch(t,e=!1){if(e&&"bar"===t.style&&t.colorSnow)return I`<span class="swatch bar frozen"
        style="background:linear-gradient(90deg, ${t.color} 50%, ${t.colorSnow} 50%)"></span>`;if(t.colorBelowZero&&"bar"!==t.style)return I`<span class="swatch split" style="border-image:linear-gradient(90deg, ${t.color}, ${t.colorBelowZero}) 1"></span>`;const s="bar"===t.style?t.color:"band"===t.style?`color-mix(in srgb, ${t.color} 35%, transparent)`:"none";return I`<span class="swatch ${t.style}" style="border-color:${t.color};background:${s}"></span>`}_toggle(t){const e=new Set(this._hidden);e.has(t)?e.delete(t):e.add(t),this._hidden=e}};de.styles=[mt,Ht],t([ft({attribute:!1})],de.prototype,"hass",void 0),t([_t()],de.prototype,"_config",void 0),t([_t()],de.prototype,"_forecast",void 0),t([_t()],de.prototype,"_received",void 0),t([_t()],de.prototype,"_width",void 0),t([_t()],de.prototype,"_hidden",void 0),t([_t()],de.prototype,"_hover",void 0),de=t([dt(ce)],de);export{de as FrostlineCard};
