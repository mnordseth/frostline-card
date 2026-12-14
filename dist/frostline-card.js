function t(t,e,i,s){var n,o=arguments.length,r=o<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(n=t[a])&&(r=(o<3?n(r):o>3?n(e,i,r):n(e,i))||r);return o>3&&r&&Object.defineProperty(e,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),n=new WeakMap;let o=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(e,t))}return t}toString(){return this.cssText}};const r=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:a,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:d,getPrototypeOf:p}=Object,u=globalThis,f=u.trustedTypes,_=f?f.emptyScript:"",g=u.reactiveElementPolyfillSupport,m=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},$=(t,e)=>!a(t,e),w={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let A=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:n}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);n?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(m("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(m("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m("properties"))){const t=this.properties,e=[...h(t),...d(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),n=e.litNonce;void 0!==n&&s.setAttribute("nonce",n),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const n=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==n?this.removeAttribute(s):this.setAttribute(s,n),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=s;const o=n.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,n){if(void 0!==t){const o=this.constructor;if(!1===s&&(n=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??$)(n,e)||i.useDefault&&i.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:n},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};A.elementStyles=[],A.shadowRootOptions={mode:"open"},A[m("elementProperties")]=new Map,A[m("finalized")]=new Map,g?.({ReactiveElement:A}),(u.reactiveElementVersions??=[]).push("2.1.2");const C=globalThis,b=t=>t,v=C.trustedTypes,x=v?v.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,L="?"+S,E=`<${L}>`,H=document,k=()=>H.createComment(""),P=t=>null===t||"object"!=typeof t&&"function"!=typeof t,N=Array.isArray,O="[ \t\n\f\r]",U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,T=/-->/g,z=/>/g,D=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,V=/"/g,W=/^(?:script|style|textarea|title)$/i,Z=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),j=Z(1),B=Z(2),F=Symbol.for("lit-noChange"),I=Symbol.for("lit-nothing"),q=new WeakMap,G=H.createTreeWalker(H,129);function Y(t,e){if(!N(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==x?x.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,s=[];let n,o=2===e?"<svg>":3===e?"<math>":"",r=U;for(let e=0;e<i;e++){const i=t[e];let a,l,c=-1,h=0;for(;h<i.length&&(r.lastIndex=h,l=r.exec(i),null!==l);)h=r.lastIndex,r===U?"!--"===l[1]?r=T:void 0!==l[1]?r=z:void 0!==l[2]?(W.test(l[2])&&(n=RegExp("</"+l[2],"g")),r=D):void 0!==l[3]&&(r=D):r===D?">"===l[0]?(r=n??U,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?D:'"'===l[3]?V:R):r===V||r===R?r=D:r===T||r===z?r=U:(r=D,n=void 0);const d=r===D&&t[e+1].startsWith("/>")?" ":"";o+=r===U?i+E:c>=0?(s.push(a),i.slice(0,c)+M+i.slice(c)+S+d):i+S+(-2===c?e:d)}return[Y(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class K{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,o=0;const r=t.length-1,a=this.parts,[l,c]=J(t,e);if(this.el=K.createElement(l,i),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=G.nextNode())&&a.length<r;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(M)){const e=c[o++],i=s.getAttribute(t).split(S),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:r[2],strings:i,ctor:"."===r[1]?it:"?"===r[1]?st:"@"===r[1]?nt:et}),s.removeAttribute(t)}else t.startsWith(S)&&(a.push({type:6,index:n}),s.removeAttribute(t));if(W.test(s.tagName)){const t=s.textContent.split(S),e=t.length-1;if(e>0){s.textContent=v?v.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],k()),G.nextNode(),a.push({type:2,index:++n});s.append(t[e],k())}}}else if(8===s.nodeType)if(s.data===L)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=s.data.indexOf(S,t+1));)a.push({type:7,index:n}),t+=S.length-1}n++}}static createElement(t,e){const i=H.createElement("template");return i.innerHTML=t,i}}function X(t,e,i=t,s){if(e===F)return e;let n=void 0!==s?i._$Co?.[s]:i._$Cl;const o=P(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=n:i._$Cl=n),void 0!==n&&(e=X(t,n._$AS(t,e.values),n,s)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??H).importNode(e,!0);G.currentNode=s;let n=G.nextNode(),o=0,r=0,a=i[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new tt(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new ot(n,this,t)),this._$AV.push(e),a=i[++r]}o!==a?.index&&(n=G.nextNode(),o++)}return G.currentNode=H,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class tt{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=I,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=X(this,t,e),P(t)?t===I||null==t||""===t?(this._$AH!==I&&this._$AR(),this._$AH=I):t!==this._$AH&&t!==F&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>N(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==I&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(H.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Q(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new K(t)),e}k(t){N(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const n of t)s===e.length?e.push(i=new tt(this.O(k()),this.O(k()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=b(t).nextSibling;b(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class et{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=I,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=I}_$AI(t,e=this,i,s){const n=this.strings;let o=!1;if(void 0===n)t=X(this,t,e,0),o=!P(t)||t!==this._$AH&&t!==F,o&&(this._$AH=t);else{const s=t;let r,a;for(t=n[0],r=0;r<n.length-1;r++)a=X(this,s[i+r],e,r),a===F&&(a=this._$AH[r]),o||=!P(a)||a!==this._$AH[r],a===I?t=I:t!==I&&(t+=(a??"")+n[r+1]),this._$AH[r]=a}o&&!s&&this.j(t)}j(t){t===I?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends et{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===I?void 0:t}}class st extends et{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==I)}}class nt extends et{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=X(this,t,e,0)??I)===F)return;const i=this._$AH,s=t===I&&i!==I||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==I&&(i===I||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){X(this,t)}}const rt=C.litHtmlPolyfillSupport;rt?.(K,tt),(C.litHtmlVersions??=[]).push("3.3.3");const at=globalThis;class lt extends A{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let n=s._$litPart$;if(void 0===n){const t=i?.renderBefore??null;s._$litPart$=n=new tt(e.insertBefore(k(),t),t,void 0,i??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}}lt._$litElement$=!0,lt.finalized=!0,at.litElementHydrateSupport?.({LitElement:lt});const ct=at.litElementPolyfillSupport;ct?.({LitElement:lt}),(at.litElementVersions??=[]).push("4.2.2");const ht=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},dt={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:$},pt=(t=dt,e,i)=>{const{kind:s,metadata:n}=i;let o=globalThis.litPropertyMetadata.get(n);if(void 0===o&&globalThis.litPropertyMetadata.set(n,o=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const n=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,n,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const n=this[s];e.call(this,i),this.requestUpdate(s,n,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function ut(t){return(e,i)=>"object"==typeof i?pt(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function ft(t){return ut({...t,state:!0,attribute:!1})}const _t=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new o(i,t,s)})`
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
`;const gt={daily:1,hourly:2,twice_daily:4};function mt(t,e){return 0!==((t??0)&gt[e])}const yt={"clear-night":{path:"M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z",color:"#c5cae9"},cloudy:{path:"M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13Z",color:"#cfd8dc"},exceptional:{path:"M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z",color:"#ff7043"},fog:{path:"M3,15H13A1,1 0 0,1 14,16A1,1 0 0,1 13,17H3A1,1 0 0,1 2,16A1,1 0 0,1 3,15M16,15H21A1,1 0 0,1 22,16A1,1 0 0,1 21,17H16A1,1 0 0,1 15,16A1,1 0 0,1 16,15M1,12A5,5 0 0,1 6,7C7,4.65 9.3,3 12,3C15.43,3 18.24,5.66 18.5,9.03L19,9C21.19,9 22.97,10.76 23,13H21A2,2 0 0,0 19,11H17V10A5,5 0 0,0 12,5C9.5,5 7.45,6.82 7.06,9.19C6.73,9.07 6.37,9 6,9A3,3 0 0,0 3,12C3,12.35 3.06,12.69 3.17,13H1.1L1,12M3,19H5A1,1 0 0,1 6,20A1,1 0 0,1 5,21H3A1,1 0 0,1 2,20A1,1 0 0,1 3,19M8,19H21A1,1 0 0,1 22,20A1,1 0 0,1 21,21H8A1,1 0 0,1 7,20A1,1 0 0,1 8,19Z",color:"#b0bec5"},hail:{path:"M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M10,18A2,2 0 0,1 12,20A2,2 0 0,1 10,22A2,2 0 0,1 8,20A2,2 0 0,1 10,18M14.5,16A1.5,1.5 0 0,1 16,17.5A1.5,1.5 0 0,1 14.5,19A1.5,1.5 0 0,1 13,17.5A1.5,1.5 0 0,1 14.5,16M10.5,12A1.5,1.5 0 0,1 12,13.5A1.5,1.5 0 0,1 10.5,15A1.5,1.5 0 0,1 9,13.5A1.5,1.5 0 0,1 10.5,12Z",color:"#b3e5fc"},lightning:{path:"M6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14H7A1,1 0 0,1 8,15A1,1 0 0,1 7,16H6M12,11H15L13,15H15L11.25,22L12,17H9.5L12,11Z",color:"#ffd54f"},"lightning-rainy":{path:"M4.5,13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.44 4,15.6 3.5,15.33V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59M9.5,11H12.5L10.5,15H12.5L8.75,22L9.5,17H7L9.5,11M17.5,18.67C17.5,19.96 16.5,21 15.25,21C14,21 13,19.96 13,18.67C13,17.12 15.25,14.5 15.25,14.5C15.25,14.5 17.5,17.12 17.5,18.67Z",color:"#ffd54f"},partlycloudy:{path:"M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z",color:"#ffe082"},pouring:{path:"M9,12C9.53,12.14 9.85,12.69 9.71,13.22L8.41,18.05C8.27,18.59 7.72,18.9 7.19,18.76C6.65,18.62 6.34,18.07 6.5,17.54L7.78,12.71C7.92,12.17 8.47,11.86 9,12M13,12C13.53,12.14 13.85,12.69 13.71,13.22L11.64,20.95C11.5,21.5 10.95,21.8 10.41,21.66C9.88,21.5 9.56,20.97 9.7,20.43L11.78,12.71C11.92,12.17 12.47,11.86 13,12M17,12C17.53,12.14 17.85,12.69 17.71,13.22L16.41,18.05C16.27,18.59 15.72,18.9 15.19,18.76C14.65,18.62 14.34,18.07 14.5,17.54L15.78,12.71C15.92,12.17 16.47,11.86 17,12M17,10V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.43 4,15.6 3.5,15.32V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12C23,13.5 22.2,14.77 21,15.46V15.46C20.5,15.73 19.91,15.57 19.63,15.09C19.36,14.61 19.5,14 20,13.72V13.73C20.6,13.39 21,12.74 21,12A2,2 0 0,0 19,10H17Z",color:"#64b5f6"},rainy:{path:"M6,14.03A1,1 0 0,1 7,15.03C7,15.58 6.55,16.03 6,16.03C3.24,16.03 1,13.79 1,11.03C1,8.27 3.24,6.03 6,6.03C7,3.68 9.3,2.03 12,2.03C15.43,2.03 18.24,4.69 18.5,8.06L19,8.03A4,4 0 0,1 23,12.03C23,14.23 21.21,16.03 19,16.03H18C17.45,16.03 17,15.58 17,15.03C17,14.47 17.45,14.03 18,14.03H19A2,2 0 0,0 21,12.03A2,2 0 0,0 19,10.03H17V9.03C17,6.27 14.76,4.03 12,4.03C9.5,4.03 7.45,5.84 7.06,8.21C6.73,8.09 6.37,8.03 6,8.03A3,3 0 0,0 3,11.03A3,3 0 0,0 6,14.03M12,14.15C12.18,14.39 12.37,14.66 12.56,14.94C13,15.56 14,17.03 14,18C14,19.11 13.1,20 12,20A2,2 0 0,1 10,18C10,17.03 11,15.56 11.44,14.94C11.63,14.66 11.82,14.4 12,14.15M12,11.03L11.5,11.59C11.5,11.59 10.65,12.55 9.79,13.81C8.93,15.06 8,16.56 8,18A4,4 0 0,0 12,22A4,4 0 0,0 16,18C16,16.56 15.07,15.06 14.21,13.81C13.35,12.55 12.5,11.59 12.5,11.59",color:"#90caf9"},snowy:{path:"M6,14A1,1 0 0,1 7,15A1,1 0 0,1 6,16A5,5 0 0,1 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16H18A1,1 0 0,1 17,15A1,1 0 0,1 18,14H19A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11A3,3 0 0,0 6,14M7.88,18.07L10.07,17.5L8.46,15.88C8.07,15.5 8.07,14.86 8.46,14.46C8.85,14.07 9.5,14.07 9.88,14.46L11.5,16.07L12.07,13.88C12.21,13.34 12.76,13.03 13.29,13.17C13.83,13.31 14.14,13.86 14,14.4L13.41,16.59L15.6,16C16.14,15.86 16.69,16.17 16.83,16.71C16.97,17.24 16.66,17.79 16.12,17.93L13.93,18.5L15.54,20.12C15.93,20.5 15.93,21.15 15.54,21.54C15.15,21.93 14.5,21.93 14.12,21.54L12.5,19.93L11.93,22.12C11.79,22.66 11.24,22.97 10.71,22.83C10.17,22.69 9.86,22.14 10,21.6L10.59,19.41L8.4,20C7.86,20.14 7.31,19.83 7.17,19.29C7.03,18.76 7.34,18.21 7.88,18.07Z",color:"#e3f2fd"},"snowy-rainy":{path:"M18.5,18.67C18.5,19.96 17.5,21 16.25,21C15,21 14,19.96 14,18.67C14,17.12 16.25,14.5 16.25,14.5C16.25,14.5 18.5,17.12 18.5,18.67M4,17.36C3.86,16.82 4.18,16.25 4.73,16.11L7,15.5L5.33,13.86C4.93,13.46 4.93,12.81 5.33,12.4C5.73,12 6.4,12 6.79,12.4L8.45,14.05L9.04,11.8C9.18,11.24 9.75,10.92 10.29,11.07C10.85,11.21 11.17,11.78 11,12.33L10.42,14.58L12.67,14C13.22,13.83 13.79,14.15 13.93,14.71C14.08,15.25 13.76,15.82 13.2,15.96L10.95,16.55L12.6,18.21C13,18.6 13,19.27 12.6,19.67C12.2,20.07 11.54,20.07 11.15,19.67L9.5,18L8.89,20.27C8.75,20.83 8.18,21.14 7.64,21C7.08,20.86 6.77,20.29 6.91,19.74L7.5,17.5L5.26,18.09C4.71,18.23 4.14,17.92 4,17.36M1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12A4,4 0 0,1 19,16A1,1 0 0,1 18,15A1,1 0 0,1 19,14A2,2 0 0,0 21,12A2,2 0 0,0 19,10H17V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,11.85 3.35,12.61 3.91,13.16C4.27,13.55 4.26,14.16 3.88,14.54C3.5,14.93 2.85,14.93 2.47,14.54C1.56,13.63 1,12.38 1,11Z",color:"#bbdefb"},sunny:{path:"M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z",color:"#fdd835"},windy:{path:"M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z",color:"#cfd8dc"},"windy-variant":{path:"M6,6L6.69,6.06C7.32,3.72 9.46,2 12,2A5.5,5.5 0 0,1 17.5,7.5L17.42,8.45C17.88,8.16 18.42,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H6A4,4 0 0,1 2,10A4,4 0 0,1 6,6M6,8A2,2 0 0,0 4,10A2,2 0 0,0 6,12H19A1,1 0 0,0 20,11A1,1 0 0,0 19,10H15.5V7.5A3.5,3.5 0 0,0 12,4A3.5,3.5 0 0,0 8.5,7.5V8H6M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z",color:"#cfd8dc"}},$t={sunny:"clear-night",partlycloudy:"partlycloudy-night"};yt["partlycloudy-night"]={path:"M22,10.28C21.74,10.3 21.5,10.31 21.26,10.31C19.32,10.31 17.39,9.57 15.91,8.09C14.25,6.44 13.5,4.19 13.72,2C13.77,1.53 13.22,1 12.71,1C12.57,1 12.44,1.04 12.32,1.12C12,1.36 11.66,1.64 11.36,1.94C9.05,4.24 8.55,7.66 9.84,10.46C8.31,11.11 7.13,12.43 6.69,14.06L6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22H19A3,3 0 0,0 22,19A3,3 0 0,0 19,16C18.42,16 17.88,16.16 17.42,16.45L17.5,15.5C17.5,15.28 17.5,15.05 17.46,14.83C19.14,14.67 20.77,13.94 22.06,12.64C22.38,12.34 22.64,12 22.88,11.68C23.27,11.13 22.65,10.28 22.04,10.28M19,18A1,1 0 0,1 20,19A1,1 0 0,1 19,20H6A2,2 0 0,1 4,18A2,2 0 0,1 6,16H8.5V15.5C8.5,13.94 9.53,12.64 10.94,12.18C11.1,12.13 11.26,12.09 11.43,12.06C11.61,12.03 11.8,12 12,12C12.23,12 12.45,12.03 12.66,12.07C12.73,12.08 12.8,12.1 12.87,12.13C13,12.16 13.15,12.2 13.28,12.25C13.36,12.28 13.44,12.32 13.5,12.36C13.63,12.41 13.74,12.47 13.84,12.54C13.92,12.59 14,12.64 14.07,12.7C14.17,12.77 14.25,12.84 14.34,12.92C14.41,13 14.5,13.05 14.55,13.12C14.63,13.2 14.69,13.29 14.76,13.37C14.82,13.45 14.89,13.53 14.94,13.62C15,13.71 15.04,13.8 15.09,13.9C15.14,14 15.2,14.08 15.24,14.18C15.41,14.59 15.5,15.03 15.5,15.5V18M16.83,12.86C15.9,11.16 14.08,10 12,10H11.87C11.41,9.19 11.14,8.26 11.14,7.29C11.14,6.31 11.39,5.37 11.86,4.55C12.21,6.41 13.12,8.14 14.5,9.5C15.86,10.88 17.58,11.79 19.45,12.14C18.66,12.6 17.76,12.84 16.83,12.86Z",color:"#c5cae9"};const wt={"clear-night":"#7986cb","partlycloudy-night":"#7986cb",cloudy:"#90a4ae",fog:"#90a4ae",hail:"#4fc3f7",partlycloudy:"#ffb300",rainy:"#42a5f5",snowy:"#4fc3f7","snowy-rainy":"#64b5f6",sunny:"#f9a825",windy:"#90a4ae","windy-variant":"#90a4ae"};function At(t,e,i=!0){const s=t&&e&&$t[t]?$t[t]:t,n=s&&yt[s]||{path:"M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13M13,12H11V8H13V12M13,16H11V14H13",color:"#9e9e9e"};return!i&&s&&wt[s]?{...n,color:wt[s]}:n}function Ct(t){const e=t?.attributes.next_rising?new Date(t.attributes.next_rising):void 0,i=t?.attributes.next_setting?new Date(t.attributes.next_setting):void 0;if(!e||!i)return t=>t.getHours()<6||t.getHours()>=20;const s=60*e.getHours()+e.getMinutes(),n=60*i.getHours()+i.getMinutes();return t=>{const e=60*t.getHours()+t.getMinutes();return s<n?e<s||e>=n:e>=n&&e<s}}const bt={"clear-night":"Clear, night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Lightning","lightning-rainy":"Lightning, rainy",partlycloudy:"Partly cloudy",pouring:"Pouring",rainy:"Rainy",snowy:"Snowy","snowy-rainy":"Snowy, rainy",sunny:"Sunny",windy:"Windy","windy-variant":"Windy, cloudy"};function vt(t,e){const i=t.localize?.(`component.weather.entity_component._.state.${e}`);return i||bt[e]||e}const xt=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];const Mt=t=>t.temperature_unit??"°",St={temperature:{label:"Temperature",color:"#ff4d4d",style:"area",panel:"temperature",axis:"left",unit:Mt,colorBelowZero:"#3d8bff"},templow:{label:"Low temperature",color:"#4fc3f7",style:"line",panel:"temperature",axis:"left",unit:Mt},apparent_temperature:{label:"Feels like",color:"#ff9e80",style:"dashed",panel:"temperature",axis:"left",unit:Mt},dew_point:{label:"Dew point",color:"#4dd0e1",style:"dashed",panel:"temperature",axis:"left",unit:Mt},precipitation:{label:"Precipitation",color:"#2196f3",style:"bar",panel:"temperature",axis:"right",unit:t=>t.precipitation_unit??"mm",min:0,softMax:1,colorSnow:"#ffffff",colorSleet:"#b9dcff"},precipitation_probability:{label:"Precipitation probability",color:"#64b5f6",style:"line",panel:"percent",axis:"left",unit:()=>"%",min:0,max:100},humidity:{label:"Humidity",color:"#26a69a",style:"line",panel:"percent",axis:"left",unit:()=>"%",min:0,max:100},cloud_coverage:{label:"Cloud coverage",color:"#90a4ae",style:"area",panel:"percent",axis:"left",unit:()=>"%",min:0,max:100},pressure:{label:"Pressure",color:"#bcaaa4",style:"line",panel:"pressure",axis:"left",unit:t=>t.pressure_unit??"hPa"},wind_speed:{label:"Wind speed",color:"#b44dff",style:"line",panel:"wind",axis:"left",unit:t=>t.wind_speed_unit??"m/s",min:0,softMax:4},wind_gust_speed:{label:"Wind gust speed",color:"#f5d90a",style:"dashed",panel:"wind",axis:"left",unit:t=>t.wind_speed_unit??"m/s",min:0,softMax:4},uv_index:{label:"UV index",color:"#ffb300",style:"area",panel:"uv",axis:"left",unit:()=>"UV",min:0,softMax:3}},Lt=Object.keys(St),Et=["temperature","precipitation","wind_speed","wind_gust_speed"];const Ht={"m/s":1,"km/h":1/3.6,mph:.44704,kn:.514444,"ft/s":.3048};function kt(t){return"snowy"===t?"snow":"snowy-rainy"===t?"sleet":"rain"}function Pt(t){const e=10**Math.floor(Math.log10(t));for(const i of[1,2,5,10])if(i*e>=t*(1-1e-9))return Number((i*e).toPrecision(6));return 10*e}function Nt(t,e){let i=1/0,s=-1/0;for(const n of t){for(const t of e){const e=t[n.key];null!=e&&(i=Math.min(i,e),s=Math.max(s,e))}null!=n.min&&(i=Math.min(i,n.min)),null!=n.max&&(s=Math.max(s,n.max)),null!=n.softMax&&(s=Math.max(s,n.softMax))}if(!isFinite(i))return;const n=Math.max(...t.map(t=>t.min??-1/0)),o=Math.min(...t.map(t=>t.max??1/0));return isFinite(n)&&(i=Math.max(i,n)),isFinite(o)&&(s=Math.min(s,o)),s-i<1e-9&&(s=i+1),[i,s]}function Ot([t,e],i){const s=Pt((e-t)/i),n=Math.floor(t/s+1e-9)*s,o=Math.ceil(e/s-1e-9)*s;return{lo:n,hi:o,step:s,n:Math.max(1,Math.round((o-n)/s))}}function Ut(t,e,i){return e.top+e.height-(i-t.lo)/(t.hi-t.lo)*e.height}function Tt(t,e){const i=e.startsWith("°")?"°":"";return Array.from({length:t.n+1},(e,s)=>function(t,e){const i=Number.isInteger(e)?0:Math.min(2,(String(e).split(".")[1]??"").length);return String(Number(t.toFixed(i)))}(t.lo+s*t.step,t.step)+i)}function zt(t){const e=t.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(!e)return;const i=3===e[1].length?[...e[1]].map(t=>t+t).join(""):e[1];return[0,2,4].map(t=>parseInt(i.slice(t,t+2),16))}function Dt(t,e){if(!t.colorBelowZero)return t.color;const i="°F"===(s=t.unit)?32:"K"===s?273.15:0;var s;const n=t.colorTransition??("°F"===t.unit?3.6:2),o=zt(t.color),r=zt(t.colorBelowZero);if(!o||!r||n<=0)return e<i?t.colorBelowZero:t.color;const a=Math.min(1,Math.max(0,(e-i+n)/(2*n))),l=r.map((t,e)=>Math.round(t+(o[e]-t)*a));return`rgb(${l.join(",")})`}function Rt(t){const e=t.length;if(0===e)return"";if(1===e)return`M${t[0][0]},${t[0][1]}`;const i=[],s=[];for(let n=0;n<e-1;n++)i[n]=t[n+1][0]-t[n][0],s[n]=(t[n+1][1]-t[n][1])/i[n];const n=[s[0]];for(let t=1;t<e-1;t++)n[t]=s[t-1]*s[t]<=0?0:3*(i[t-1]+i[t])/((2*i[t]+i[t-1])/s[t-1]+(i[t]+2*i[t-1])/s[t]);n[e-1]=s[e-2];let o=`M${t[0][0]},${t[0][1]}`;for(let s=0;s<e-1;s++){const[e,r]=t[s],[a,l]=t[s+1],c=i[s]/3;o+=`C${e+c},${r+n[s]*c},${a-c},${l-n[s+1]*c},${a},${l}`}return o}function Vt(t){const{items:e,series:i,forecastType:s,showConditions:n,showWindDirection:o}=t,r="daily"!==s,a=e.some(t=>null!=t.wind_bearing),l=[];for(const t of i){let e=l.find(e=>e.name===t.panel);e||l.push(e={name:t.panel,series:[],top:0,height:0}),e.series.push(t)}let c=(r?18:0)+(n?26:0);l.forEach((t,i)=>{t.top=c+20,t.height=0===i?96:56,c=t.top+t.height+10;const s=0===i?4:3,n=Nt(t.series.filter(t=>"left"===t.axis),e),o=Nt(t.series.filter(t=>"right"===t.axis),e);n?(t.left=Ot(n,s),o&&(t.right=function([t,e],i){let s=Pt((e-t)/i);for(let n=0;n<20;n++){const n=Math.floor(t/s+1e-9)*s;if(n+i*s>=e-1e-9)return{lo:n,hi:n+i*s,step:s,n:i};s=Pt(1.001*s)}return{lo:t,hi:e,step:(e-t)/i,n:i}}(o,t.left.n))):o&&(t.right=Ot(o,s))}),c-=10;const h=c+4;o&&a&&(c+=18);const d=c+4;return c+=20,{panels:l,showDays:r,hasBearing:a,windY:h,timeY:d,height:c}}function Wt(t){const{width:e,items:i,forecastType:s,language:n,showConditions:o,showWindDirection:r,isNight:a,idPrefix:l,hoverIndex:c}=t,{panels:h,showDays:d,hasBearing:p,windY:u,timeY:f,height:_}=Vt(t),g=t=>{let e=0;for(const i of h){const s=i[t];if(!s)continue;const n=(i.series.find(e=>e.axis===t)??i.series[0]).unit;for(const t of[...Tt(s,n),n.startsWith("°")?"":n])e=Math.max(e,t.length)}return 6.5*e},m=Math.max(12,g("left")+10),y=Math.max(12,g("right")+10),$=i.length,w=Math.max(10,e-m-y),A=w/$,C=t=>m+(t+.5)*A,b=i.map(t=>new Date(t.datetime)),v=h.length?h[0].top:0,x=h.length?h[h.length-1].top+h[h.length-1].height:0,M="hourly"===s,S=(t,e)=>e.find(e=>e*A>=t)??e[e.length-1],L=M?S(34,[1,2,3,4,6,8,12,24]):S(30,[1,2,3,4,7]),E=S(24,M?[1,2,3,4,6,8,12]:[1,2,3,4]),H=(t,e)=>M?b[t].getHours()%e===0:t%e===0,k=i.map((t,e)=>e).filter(t=>H(t,L)),P=i.map((t,e)=>e).filter(t=>H(t,E)),N=[];d&&b.forEach((t,e)=>{const i=N[N.length-1];i&&i.date.toDateString()===t.toDateString()?i.end=e:N.push({start:e,end:e,date:t})});const O=B`
    <g class="grid">
      ${k.map(t=>B`<line x1=${C(t)} x2=${C(t)} y1=${v} y2=${x} />`)}
      ${h.map(t=>{const e=t.left??t.right;return Array.from({length:e.n+1},(i,s)=>{const n=Ut(e,t,e.lo+s*e.step);return B`<line x1=${m} x2=${m+w} y1=${n} y2=${n} />`})})}
    </g>
    <g class="day-separators">
      ${N.slice(1).map(t=>B`<line x1=${C(t.start)} x2=${C(t.start)} y1=${18} y2=${x} />`)}
    </g>
  `,U=N.map(t=>{const e=C(t.start)-A/2,i=C(t.end)+A/2;if(i-e<72)return null;const s=Math.min(Math.max((e+i)/2,e+36),i-36),o=t.date.toLocaleDateString(n,{weekday:"short",month:"short",day:"numeric"});return B`<text class="day" x=${s} y=${12} text-anchor="middle">${o}</text>`}),T=o?P.map(e=>{const s=i[e],n=null!=s.is_daytime?!s.is_daytime:M&&a(b[e]),o=At(s.condition,n,t.darkMode??!0),r=2+(d?18:0);return B`<path d=${o.path} fill=${o.color}
          transform="translate(${C(e)-10},${r}) scale(${20/24})" />`}):[],z=h.map(t=>{const e=[];for(const i of["left","right"]){const s=t[i];if(!s)continue;const n=t.series.find(t=>t.axis===i)??t.series[0],o=n.unit.startsWith("°"),r="left"===i?m-6:m+w+6,a="left"===i?"end":"start",l=t.series.length>1&&"right"===i?n.color:"";Tt(s,n.unit).forEach((i,n)=>{const o=s.lo+n*s.step;e.push(B`<text class="tick" x=${r} y=${Ut(s,t,o)+3.5} text-anchor=${a}
          style=${l?`fill:${l}`:""}>${i}</text>`)}),o||e.push(B`<text class="unit" x=${r} y=${t.top-10} text-anchor=${a}
          style=${l?`fill:${l}`:""}>${n.unit}</text>`)}return e}),D=[],R=h.map(t=>[...t.series].sort((t,e)=>Number("bar"===e.style)-Number("bar"===t.style)).map(s=>{const n="right"===s.axis?t.right??t.left:t.left??t.right,o=e=>Ut(n,t,e),r=t.top+t.height;if("bar"===s.style){const t=Math.min(14,Math.max(1,.65*A));return i.map((e,i)=>{const n=e[s.key];if(null==n||n<=0)return null;const a=o(n),l=function(t,e){const i=kt(e);return("snow"===i?t.colorSnow:"sleet"===i?t.colorSleet:void 0)??t.color}(s,e.condition),c=l!==s.color;return B`<rect class="bar ${c?"frozen":""}" x=${C(i)-t/2} y=${a} width=${t}
            height=${r-a} fill=${l} fill-opacity=${c?s.snowOpacity:1} />`})}const a=function(t,e,i,s){const n=[];let o=[];return t.forEach((t,r)=>{const a=t[e.key];null==a?(o.length&&n.push(o),o=[]):o.push([i(r),s(a)])}),o.length&&n.push(o),n}(i,s,C,o),c=`${l}-${s.key}`;let h=s.color;if(s.colorBelowZero){const t=m,e=[];i.forEach((i,n)=>{const o=i[s.key];null!=o&&e.push(B`<stop offset=${(C(n)-t)/w} stop-color=${Dt(s,o)} />`)}),D.push(B`<linearGradient id="${c}-split" gradientUnits="userSpaceOnUse"
            x1=${t} x2=${t+w} y1="0" y2="0">${e}</linearGradient>`),h=`url(#${c}-split)`}let d=null;return"area"===s.style&&(s.colorBelowZero?(D.push(B`
            <linearGradient id="${c}-fade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${t.top} y2=${r}>
              <stop offset="0" stop-color="white" stop-opacity="0.45" />
              <stop offset="1" stop-color="white" stop-opacity="0.06" />
            </linearGradient>
            <mask id="${c}-mask">
              <rect x="0" y=${t.top} width=${e} height=${t.height} fill="url(#${c}-fade)" />
            </mask>`),d=a.map(t=>{const e=`${Rt(t)}L${t[t.length-1][0]},${r}L${t[0][0]},${r}Z`;return B`<path d=${e} fill="url(#${c}-split)" mask="url(#${c}-mask)" stroke="none" />`})):(D.push(B`<linearGradient id=${c} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color=${s.color} stop-opacity="0.35" />
              <stop offset="1" stop-color=${s.color} stop-opacity="0.03" />
            </linearGradient>`),d=a.map(t=>{const e=`${Rt(t)}L${t[t.length-1][0]},${r}L${t[0][0]},${r}Z`;return B`<path d=${e} fill="url(#${c})" stroke="none" />`}))),B`${d}${a.map(t=>B`<path class="line" d=${Rt(t)} stroke=${h}
          stroke-dasharray=${"dashed"===s.style?"6 4":"none"} />`)}`})),V=r&&p?k.map(t=>{const e=i[t].wind_bearing;return null==e?null:B`<path class="wind" d=${"M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z"}
            transform="translate(${C(t)},${u+7}) rotate(${e+180}) translate(-7,-7) scale(${14/24})" />`}):[],W=k.map(t=>B`<text class="time" x=${C(t)} y=${f+11} text-anchor="middle">${((t,e)=>M?String(t.getHours()).padStart(2,"0"):"twice_daily"===s&&!1===e.is_daytime?"":t.toLocaleDateString(n,{weekday:"short"}))(b[t],i[t])}</text>`);let Z=null;if(null!=c&&c>=0&&c<$){const t=C(c),e=h.flatMap(e=>e.series.map(s=>{const n=i[c][s.key];if(null==n)return null;const o="right"===s.axis?e.right??e.left:e.left??e.right;return B`<circle class="dot" cx=${t} cy=${Ut(o,e,n)} r="4" fill=${Dt(s,n)} />`}));Z=B`<g class="hover">
      <line class="crosshair" x1=${t} x2=${t} y1=${v} y2=${x} />
      ${e}
    </g>`}return{svg:B`
    <svg width=${e} height=${_} viewBox="0 0 ${e} ${_}">
      <defs>${D}</defs>
      ${O}
      ${U}
      ${T}
      ${R}
      ${z}
      ${Z}
      ${V}
      ${W}
    </svg>
  `,slotAt:t=>Math.min($-1,Math.max(0,Math.floor((t-m)/A))),slotX:C,plotTop:v}}const Zt="frostline-card-editor",jt={forecast_type:"hourly",forecast_slots:48,snow_opacity:60,series:Et,show_current_condition:!1,show_current_temperature:!1,show_conditions:!0,show_wind_direction:!0,show_wind_speed:!0,show_wind_gust:!0,show_tooltip:!0,show_legend:!0,show_updated:!0},Bt={entity:"Weather entity",forecast_type:"Forecast type",forecast_slots:"Number of forecast entries",snow_opacity:"Snow bar opacity",wind_speed_unit:"Wind speed unit",series:"Data to show in the chart",show_current_condition:"Show current condition",show_current_temperature:"Show current temperature",current_temperature_entity:"Current temperature from sensor (optional)",show_conditions:"Show condition icons",show_wind_direction:"Show wind direction",show_wind_speed:"Show wind speed",show_wind_gust:"Show wind gusts",show_tooltip:"Show values on hover",show_legend:"Show legend",show_updated:"Show 'forecast received' time"},Ft=[{name:"entity",required:!0,selector:{entity:{domain:"weather"}}},{type:"grid",name:"",schema:[{name:"forecast_type",selector:{select:{mode:"dropdown",options:[{value:"hourly",label:"Hourly"},{value:"daily",label:"Daily"},{value:"twice_daily",label:"Twice daily"}]}}},{name:"forecast_slots",selector:{number:{min:1,max:168,mode:"box"}}}]},{name:"wind_speed_unit",selector:{select:{mode:"dropdown",options:[{value:"m/s",label:"m/s"},{value:"km/h",label:"km/h"},{value:"mph",label:"mph"},{value:"kn",label:"knots"},{value:"ft/s",label:"ft/s"}]}}},{name:"series",selector:{select:{multiple:!0,reorder:!0,options:Lt.map(t=>({value:t,label:St[t].label}))}}},{name:"snow_opacity",selector:{number:{min:10,max:100,step:5,mode:"slider",unit_of_measurement:"%"}}},{type:"grid",name:"",schema:[{name:"show_current_condition",selector:{boolean:{}}},{name:"show_current_temperature",selector:{boolean:{}}},{name:"show_conditions",selector:{boolean:{}}},{name:"show_wind_speed",selector:{boolean:{}}},{name:"show_wind_gust",selector:{boolean:{}}},{name:"show_wind_direction",selector:{boolean:{}}},{name:"show_tooltip",selector:{boolean:{}}},{name:"show_legend",selector:{boolean:{}}},{name:"show_updated",selector:{boolean:{}}}]},{name:"current_temperature_entity",selector:{entity:{filter:{domain:"sensor",device_class:"temperature"}}}}],It=(t,e)=>JSON.stringify(t)===JSON.stringify(e);let qt=class extends lt{setConfig(t){this._config=t}_entityWindUnit(t){const e="string"==typeof t.entity?this.hass?.states[t.entity]:void 0;return e?.attributes.wind_speed_unit}render(){if(!this.hass||!this._config)return I;const t={...jt,...this._config};return t.wind_speed_unit??=this._entityWindUnit(t),j`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${Ft}
        .computeLabel=${t=>Bt[t.name]??t.name}
        .computeHelper=${t=>"current_temperature_entity"===t.name?"Used when 'Show current temperature' is on. Leave empty to use the weather entity.":void 0}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){t.stopPropagation();const e=t.detail.value,i={type:this._config.type};for(const[t,s]of Object.entries(e))void 0!==s&&""!==s&&"type"!==t&&(t in jt&&It(s,jt[t])||"wind_speed_unit"===t&&s===this._entityWindUnit(e)||(i[t]=s));this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}};t([ut({attribute:!1})],qt.prototype,"hass",void 0),t([ft()],qt.prototype,"_config",void 0),qt=t([ht(Zt)],qt);const Gt="frostline-card";console.info("%c FROSTLINE %c v1.0.0 ","color: white; background: #039be5; font-weight: 700;","color: #039be5; background: white; font-weight: 700;"),window.customCards=window.customCards||[],window.customCards.push({type:Gt,name:"Frostline",description:"Forecast chart with freezing-point colours, snow/rain bars and configurable data series",preview:!0});let Yt=0,Jt=class extends lt{constructor(){super(...arguments),this._width=0,this._hidden=new Set,this._id="wc"+ ++Yt,this._onPointerMove=t=>{if("touch"===t.pointerType&&0===t.buttons)return;const e=this._slotFromEvent(t);e!==this._hover&&(this._hover=e)},this._onPointerDown=t=>{if("touch"!==t.pointerType)return;const e=this._slotFromEvent(t);this._hover=e===this._hover?void 0:e},this._onPointerLeave=t=>{"touch"!==t.pointerType&&(this._hover=void 0)}}setConfig(t){if(!t.entity||!t.entity.startsWith("weather."))throw new Error("You must specify a weather entity (weather.*)");const e=(t.series??[]).filter(t=>!Lt.includes(t));if(e.length)throw new Error(`Unknown series: ${e.join(", ")}. Valid: ${Lt.join(", ")}`);this._config={...jt,...t}}getCardSize(){return 2+(this._config?.series?.length??4)}getGridOptions(){return{columns:12,min_columns:6}}static getStubConfig(t){const e=Object.keys(t.states).find(t=>t.startsWith("weather."));return{entity:e??""}}static getConfigElement(){return document.createElement(Zt)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&(this._subscribe(),this._observeSize())}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe(),this._resizeObserver?.disconnect()}firstUpdated(){this._observeSize()}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;const e=t.get("hass");return!(e&&this._config&&this.hass)||(e.themes?.darkMode!==this.hass.themes?.darkMode||e.language!==this.hass.language||[this._config.entity,this._config.current_temperature_entity,"sun.sun"].some(t=>t&&e.states[t]!==this.hass.states[t]))}updated(t){(t.has("_config")||t.has("hass")&&!this._unsub)&&(this._unsubscribe(),this._subscribe())}_observeSize(){this._resizeObserver??=new ResizeObserver(t=>{const e=Math.floor(t[0].contentRect.width);e!==this._width&&(this._width=e)});const t=this.renderRoot.querySelector("ha-card");t&&this._resizeObserver.observe(t)}_subscribe(){if(!this.hass||!this._config||!this.isConnected)return;const t=this.hass.states[this._config.entity],e=this._config.forecast_type;var i,s,n,o;t&&mt(t.attributes.supported_features,e)&&(this._unsub=(i=this.hass,s=this._config.entity,n=e,o=t=>{this._forecast=t.forecast??void 0,this._received=new Date},i.connection.subscribeMessage(o,{type:"weather/subscribe_forecast",entity_id:s,forecast_type:n})).catch(t=>(console.error("frostline-card: forecast subscription failed",t),async()=>{})))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._forecast=void 0}render(){if(!this._config||!this.hass)return I;const t=this._config,e=this.hass.states[t.entity];if(!e)return j`<ha-card><div class="message warning">Entity not found: ${t.entity}</div></ha-card>`;if(!mt(e.attributes.supported_features,t.forecast_type))return j`<ha-card>
        <div class="message warning">${t.entity} does not provide a ${t.forecast_type} forecast.</div>
      </ha-card>`;const i=function(t,e,i){if(!(e&&i&&e!==i&&e in Ht&&i in Ht))return t;const s=Ht[e]/Ht[i],n=t=>null==t?t:Math.round(t*s*10)/10;return t.map(t=>({...t,wind_speed:n(t.wind_speed),wind_gust_speed:n(t.wind_gust_speed)}))}((this._forecast??[]).slice(0,t.forecast_slots),e.attributes.wind_speed_unit,t.wind_speed_unit),s=function(t,e){const i={...e.attributes,wind_speed_unit:t.wind_speed_unit??e.attributes.wind_speed_unit};return(t.series??Et).map(e=>{const s=St[e],n=t.series_options?.[e]??{};return{key:e,label:n.name??s.label,color:n.color??s.color,style:n.style??s.style,panel:n.panel??s.panel,axis:n.axis??s.axis,unit:s.unit(i),colorBelowZero:n.color_below_zero??s.colorBelowZero,colorTransition:n.color_transition,colorSnow:n.snow_color??s.colorSnow,colorSleet:n.sleet_color??s.colorSleet,snowOpacity:Math.min(100,Math.max(0,t.snow_opacity??60))/100,min:s.min,max:s.max,softMax:s.softMax}})}(t,e).filter(e=>!("wind_speed"===e.key&&!1===t.show_wind_speed||"wind_gust_speed"===e.key&&!1===t.show_wind_gust)),n=t=>i.some(e=>null!=e[t.key]),o=s.filter(t=>!this._hidden.has(t.key)&&n(t));return j`
      <ha-card>
        ${t.show_current_condition||t.show_current_temperature?this._renderHeader(e):I}
        ${i.length?this._renderChart(i,o):j`<div class="message">Waiting for forecast…</div>`}
        ${t.show_legend&&i.length?this._renderLegend(s,n,i):I}
        ${t.show_updated&&this._received?j`<div class="updated">
              Forecast received:
              ${this._received.toLocaleString(this._lang,{dateStyle:"short",timeStyle:"short"})}
            </div>`:I}
      </ha-card>
    `}get _hour12(){const t=this.hass?.locale?.time_format;return"12"===t||"24"!==t&&void 0}_renderHeader(t){const e=this._config;return j`
      <div class="current">
        ${e.show_current_condition?this._renderCurrentCondition(t):j`<span></span>`}
        ${e.show_current_temperature?this._renderCurrentTemperature(t):I}
      </div>
    `}_renderCurrentCondition(t){const e=t.state;if(!e||"unavailable"===e||"unknown"===e)return j`<span></span>`;const i=this.hass.states["sun.sun"],s=At(e,"clear-night"===e||"below_horizon"===i?.state,this.hass.themes?.darkMode??!0);return j`
      <button class="current-condition" title=${t.attributes.friendly_name??t.entity_id}
        @click=${()=>this._moreInfo(t.entity_id)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${s.path} style="fill:${s.color}" /></svg>
        <span>${vt(this.hass,e)}</span>
      </button>
    `}_renderCurrentTemperature(t){const e=this._config,i=e.current_temperature_entity?this.hass.states[e.current_temperature_entity]:void 0,s=i?Number(i.state):NaN,n=null!=i&&""!==i.state&&Number.isFinite(s),o=n?i:t,r=n?s:Number(t.attributes.temperature),a=n?i.attributes.unit_of_measurement??"":t.attributes.temperature_unit??"",l=Number.isFinite(r)?r.toLocaleString(this._lang,{minimumFractionDigits:1,maximumFractionDigits:1}):"–",c=e.current_temperature_entity&&!n?`${e.current_temperature_entity} is unavailable; showing ${e.entity}`:"";return j`
      <button
        class="current-temp"
        title=${c||o.attributes.friendly_name||o.entity_id}
        @click=${()=>this._moreInfo(o.entity_id)}
      >
        ${l}<span class="current-unit">${a.startsWith("°")?"°":a?` ${a}`:""}</span>
      </button>
    `}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}get _lang(){return this.hass?.locale?.language??this.hass?.language??"en"}_renderChart(t,e){const i=this._config,s={items:t,series:e,forecastType:i.forecast_type,language:this._lang,showConditions:!!i.show_conditions,showWindDirection:!!i.show_wind_direction,isNight:Ct(this.hass.states["sun.sun"]),idPrefix:this._id,darkMode:this.hass.themes?.darkMode??!0};if(!this._width)return j`<div class="chart" style="height:${function(t){return Vt({...t}).height}(s)}px"></div>`;const n=i.show_tooltip&&null!=this._hover&&this._hover<t.length?this._hover:void 0;return this._chart=Wt({...s,width:this._width,hoverIndex:n}),j`
      <div
        class="chart ${i.show_tooltip?"interactive":""}"
        @pointermove=${this._onPointerMove}
        @pointerdown=${this._onPointerDown}
        @pointerleave=${this._onPointerLeave}
      >
        ${this._chart.svg} ${null!=n?this._renderTooltip(t[n],n,e):I}
      </div>
    `}_slotFromEvent(t){if(!this._config?.show_tooltip||!this._chart)return;const e=t.currentTarget.getBoundingClientRect();return this._chart.slotAt(t.clientX-e.left)}_renderTooltip(t,e,i){const s=this._chart,n=this._config,o=new Date(t.datetime),r="hourly"===n.forecast_type?o.toLocaleString(this._lang,{weekday:"short",hour:"2-digit",minute:"2-digit",hour12:this._hour12}):o.toLocaleDateString(this._lang,{weekday:"short",month:"short",day:"numeric"})+("twice_daily"===n.forecast_type&&!1===t.is_daytime?" (night)":""),a=t=>t.toLocaleString(this._lang,{maximumFractionDigits:1}),l=s.slotX(e),c=l>this._width/2?`right:${this._width-l+10}px`:`left:${l+10}px`;return j`
      <div class="tooltip" style="${c};top:${s.plotTop}px">
        <div class="tt-time">${r}</div>
        ${t.condition?j`<div class="tt-condition">${vt(this.hass,t.condition)}</div>`:I}
        ${i.map(e=>{const i=t[e.key];return null==i?I:j`<div class="tt-row">
            ${this._swatch(e)}
            <span class="tt-label">${e.label}</span>
            <span class="tt-value"
              >${a(i)}${(t=>t.startsWith("°")||"%"===t?t:` ${t}`)(e.unit)}${"precipitation"===e.key&&i>0&&"rain"!==kt(t.condition)?` ${kt(t.condition)}`:""}</span
            >
          </div>`})}
        ${null!=t.wind_bearing&&(n.show_wind_direction||i.some(t=>"wind"===t.panel))?j`<div class="tt-row">
              <span class="swatch none"></span>
              <span class="tt-label">Wind direction</span>
              <span class="tt-value">${h=t.wind_bearing,xt[Math.round((h%360+360)%360/22.5)%16]}</span>
            </div>`:I}
      </div>
    `;var h}_renderLegend(t,e,i){const s=i.some(t=>(t.precipitation??0)>0&&"rain"!==kt(t.condition));return j`
      <div class="legend">
        ${t.map(t=>{const i=!e(t),n=this._hidden.has(t.key);return j`
            <button
              class=${i?"empty":n?"hidden":""}
              title=${i?"No data for this series from the weather entity":"Click to show/hide"}
              @click=${()=>!i&&this._toggle(t.key)}
            >
              ${this._swatch(t,s&&"precipitation"===t.key)}
              ${t.label}
            </button>
          `})}
      </div>
    `}_swatch(t,e=!1){return e&&"bar"===t.style&&t.colorSnow?j`<span class="swatch bar frozen"
        style="background:linear-gradient(90deg, ${t.color} 50%, ${t.colorSnow} 50%)"></span>`:t.colorBelowZero&&"bar"!==t.style?j`<span class="swatch split" style="border-image:linear-gradient(90deg, ${t.color}, ${t.colorBelowZero}) 1"></span>`:j`<span class="swatch ${t.style}" style="border-color:${t.color};background:${"bar"===t.style?t.color:"none"}"></span>`}_toggle(t){const e=new Set(this._hidden);e.has(t)?e.delete(t):e.add(t),this._hidden=e}};Jt.styles=_t,t([ut({attribute:!1})],Jt.prototype,"hass",void 0),t([ft()],Jt.prototype,"_config",void 0),t([ft()],Jt.prototype,"_forecast",void 0),t([ft()],Jt.prototype,"_received",void 0),t([ft()],Jt.prototype,"_width",void 0),t([ft()],Jt.prototype,"_hidden",void 0),t([ft()],Jt.prototype,"_hover",void 0),Jt=t([ht(Gt)],Jt);export{Jt as FrostlineCard};
