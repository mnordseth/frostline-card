function t(t,e,i,n){var o,s=arguments.length,r=s<3?e:null===n?n=Object.getOwnPropertyDescriptor(e,i):n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(r=(s<3?o(r):s>3?o(e,i,r):o(e,i))||r);return s>3&&r&&Object.defineProperty(e,i,r),r}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n=Symbol(),o=new WeakMap;let s=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const r=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new s(i,t,n)},a=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,n))(e)})(t):t,{is:l,defineProperty:c,getOwnPropertyDescriptor:h,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,f=globalThis,g=f.trustedTypes,_=g?g.emptyScript:"",m=f.reactiveElementPolyfillSupport,y=(t,e)=>t,w={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},$=(t,e)=>!l(t,e),b={attribute:!0,type:String,converter:w,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let v=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=b){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&c(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:o}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const s=n?.call(this);o?.call(this,e),this.requestUpdate(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...d(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,n)=>{if(i)t.adoptedStyleSheets=n.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of n){const n=document.createElement("style"),o=e.litNonce;void 0!==o&&n.setAttribute("nonce",o),n.textContent=i.cssText,t.appendChild(n)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:w).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:w;this._$Em=n;const s=o.fromAttribute(e,t.type);this[n]=s??this._$Ej?.get(n)??s,this._$Em=null}}requestUpdate(t,e,i,n=!1,o){if(void 0!==t){const s=this.constructor;if(!1===n&&(o=this[t]),i??=s.getPropertyOptions(t),!((i.hasChanged??$)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:o},s){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),!0!==o||void 0!==s)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[y("elementProperties")]=new Map,v[y("finalized")]=new Map,m?.({ReactiveElement:v}),(f.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,S=t=>t,A=x.trustedTypes,k=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+E,D=`<${C}>`,H=document,T=()=>H.createComment(""),P=t=>null===t||"object"!=typeof t&&"function"!=typeof t,L=Array.isArray,U="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,z=/>/g,B=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,W=/"/g,F=/^(?:script|style|textarea|title)$/i,j=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),I=j(1),V=j(2),Z=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),X=new WeakMap,G=H.createTreeWalker(H,129);function Y(t,e){if(!L(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,n=[];let o,s=2===e?"<svg>":3===e?"<math>":"",r=O;for(let e=0;e<i;e++){const i=t[e];let a,l,c=-1,h=0;for(;h<i.length&&(r.lastIndex=h,l=r.exec(i),null!==l);)h=r.lastIndex,r===O?"!--"===l[1]?r=N:void 0!==l[1]?r=z:void 0!==l[2]?(F.test(l[2])&&(o=RegExp("</"+l[2],"g")),r=B):void 0!==l[3]&&(r=B):r===B?">"===l[0]?(r=o??O,c=-1):void 0===l[1]?c=-2:(c=r.lastIndex-l[2].length,a=l[1],r=void 0===l[3]?B:'"'===l[3]?W:R):r===W||r===R?r=B:r===N||r===z?r=O:(r=B,o=void 0);const d=r===B&&t[e+1].startsWith("/>")?" ":"";s+=r===O?i+D:c>=0?(n.push(a),i.slice(0,c)+M+i.slice(c)+E+d):i+E+(-2===c?e:d)}return[Y(t,s+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]};class K{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let o=0,s=0;const r=t.length-1,a=this.parts,[l,c]=J(t,e);if(this.el=K.createElement(l,i),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=G.nextNode())&&a.length<r;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(M)){const e=c[s++],i=n.getAttribute(t).split(E),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:r[2],strings:i,ctor:"."===r[1]?nt:"?"===r[1]?ot:"@"===r[1]?st:it}),n.removeAttribute(t)}else t.startsWith(E)&&(a.push({type:6,index:o}),n.removeAttribute(t));if(F.test(n.tagName)){const t=n.textContent.split(E),e=t.length-1;if(e>0){n.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],T()),G.nextNode(),a.push({type:2,index:++o});n.append(t[e],T())}}}else if(8===n.nodeType)if(n.data===C)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=n.data.indexOf(E,t+1));)a.push({type:7,index:o}),t+=E.length-1}o++}}static createElement(t,e){const i=H.createElement("template");return i.innerHTML=t,i}}function Q(t,e,i=t,n){if(e===Z)return e;let o=void 0!==n?i._$Co?.[n]:i._$Cl;const s=P(e)?void 0:e._$litDirective$;return o?.constructor!==s&&(o?._$AO?.(!1),void 0===s?o=void 0:(o=new s(t),o._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=o:i._$Cl=o),void 0!==o&&(e=Q(t,o._$AS(t,e.values),o,n)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??H).importNode(e,!0);G.currentNode=n;let o=G.nextNode(),s=0,r=0,a=i[0];for(;void 0!==a;){if(s===a.index){let e;2===a.type?e=new et(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new rt(o,this,t)),this._$AV.push(e),a=i[++r]}s!==a?.index&&(o=G.nextNode(),s++)}return G.currentNode=H,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),P(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==Z&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>L(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T(H.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=K.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new tt(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=X.get(t.strings);return void 0===e&&X.set(t.strings,e=new K(t)),e}k(t){L(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const o of t)n===e.length?e.push(i=new et(this.O(T()),this.O(T()),this,this.options)):i=e[n],i._$AI(o),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=S(t).nextSibling;S(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}let it=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,o){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,n){const o=this.strings;let s=!1;if(void 0===o)t=Q(this,t,e,0),s=!P(t)||t!==this._$AH&&t!==Z,s&&(this._$AH=t);else{const n=t;let r,a;for(t=o[0],r=0;r<o.length-1;r++)a=Q(this,n[i+r],e,r),a===Z&&(a=this._$AH[r]),s||=!P(a)||a!==this._$AH[r],a===q?t=q:t!==q&&(t+=(a??"")+o[r+1]),this._$AH[r]=a}s&&!n&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}};class nt extends it{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class ot extends it{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class st extends it{constructor(t,e,i,n,o){super(t,e,i,n,o),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??q)===Z)return;const i=this._$AH,n=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==q&&(i===q||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const at=x.litHtmlPolyfillSupport;at?.(K,et),(x.litHtmlVersions??=[]).push("3.3.3");const lt=globalThis;class ct extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const n=i?.renderBefore??e;let o=n._$litPart$;if(void 0===o){const t=i?.renderBefore??null;n._$litPart$=o=new et(e.insertBefore(T(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Z}}ct._$litElement$=!0,ct.finalized=!0,lt.litElementHydrateSupport?.({LitElement:ct});const ht=lt.litElementPolyfillSupport;ht?.({LitElement:ct}),(lt.litElementVersions??=[]).push("4.2.2");const dt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},pt={attribute:!0,type:String,converter:w,reflect:!1,hasChanged:$},ut=(t=pt,e,i)=>{const{kind:n,metadata:o}=i;let s=globalThis.litPropertyMetadata.get(o);if(void 0===s&&globalThis.litPropertyMetadata.set(o,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=!0),s.set(i.name,t),"accessor"===n){const{name:n}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(n,o,t,!0,i)},init(e){return void 0!==e&&this.C(n,void 0,t,e),e}}}if("setter"===n){const{name:n}=i;return function(i){const o=this[n];e.call(this,i),this.requestUpdate(n,o,t,!0,i)}}throw Error("Unsupported decorator location: "+n)};function ft(t){return(e,i)=>"object"==typeof i?ut(t,e,i):((t,e,i)=>{const n=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),n?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function gt(t){return ft({...t,state:!0,attribute:!1})}const _t=r`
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

  /* ---- Long-term table dialog ---- */
  .chart.clickable:not(.interactive) { cursor: pointer; }
  dialog.ft-dialog {
    padding: 0;
    border: none;
    border-radius: var(--ha-card-border-radius, 12px);
    width: min(560px, 96vw);
    max-height: 90vh;
    background: var(--card-background-color, var(--ha-card-background, #fff));
    color: var(--primary-text-color);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
    overflow: hidden;
  }
  dialog.ft-dialog::backdrop {
    background: rgba(0, 0, 0, 0.55);
  }
  .ft-panel {
    display: flex;
    flex-direction: column;
    max-height: 90vh;
  }
  @media (max-width: 600px) {
    dialog.ft-dialog {
      width: 92vw;
      max-width: 92vw;
      height: 90dvh;
      max-height: 90dvh;
      margin: auto;
    }
    .ft-panel {
      height: 90dvh;
      max-height: 90dvh;
    }
  }
  .ft-header {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 10px 8px 6px 8px;
  }
  .ft-header h2 {
    flex: 1;
    margin: 0;
    font-size: 1.2em;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ft-header button {
    background: none;
    border: none;
    color: var(--secondary-text-color);
    padding: 8px;
    border-radius: 50%;
    cursor: pointer;
    line-height: 0;
  }
  .ft-header button:hover {
    background: var(--secondary-background-color);
  }
  .ft-header svg {
    width: 24px;
    height: 24px;
  }
  .ft-scroll {
    overflow-y: auto;
    overscroll-behavior: contain;
    outline: none;
    padding: 0 12px 16px;
  }
  .ft-row {
    display: grid;
    grid-template-columns: 4.6em 44px 1fr 1fr 1.25fr;
    align-items: center;
    gap: 8px;
    min-height: 48px;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    font-variant-numeric: tabular-nums;
  }
  .ft-head {
    position: sticky;
    top: 0;
    z-index: 1;
    min-height: 28px;
    margin: 0 4px;
    padding: 0 12px;
    border: none;
    background: var(--card-background-color, var(--ha-card-background, #fff));
    color: var(--secondary-text-color);
    font-size: 0.8em;
  }
  .ft-day {
    margin: 10px 4px 0;
    padding: 4px 12px 0;
    border-radius: 10px;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
  }
  .ft-day h3 {
    margin: 10px 0 4px;
    font-size: 0.95em;
    font-weight: 600;
    color: var(--secondary-text-color);
  }
  .ft-dayfoot {
    display: grid;
    grid-template-columns: 4.6em 44px 1fr 1fr 1.25fr;
    gap: 8px;
    align-items: center;
    min-height: 44px;
    font-variant-numeric: tabular-nums;
  }
  .ft-dayfoot > :first-child {
    grid-column: 1 / 4;
  }
  .ft-total {
    font-weight: 600;
  }
  .ft-day .ft-row:last-of-type {
    border-bottom: none;
  }
  .ft-time {
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  .ft-icon svg {
    width: 38px;
    height: 38px;
    display: block;
  }
  .ft-temp,
  .ft-precip,
  .ft-wind {
    text-align: right;
    white-space: nowrap;
  }
  .ft-temp {
    text-align: center;
    font-size: 1.05em;
  }
  .ft-temp span {
    color: color-mix(in srgb, var(--c, var(--ft-temp-above)) 80%, var(--primary-text-color));
  }
  .ft-sep {
    color: var(--secondary-text-color) !important;
  }
  .ft-precip {
    color: color-mix(in srgb, var(--ft-precip) 75%, var(--primary-text-color));
  }
  .ft-wind {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 6px;
  }
  .wind-arrow {
    width: 20px;
    height: 20px;
    flex: none;
  }
  .ft-details {
    display: flex;
    align-items: center;
    justify-self: start;
    gap: 4px;
    padding: 10px 0;
    border: none;
    background: none;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 0.9em;
    cursor: pointer;
  }
  .ft-details svg {
    width: 18px;
    height: 18px;
  }
  .ft-footer {
    margin: 14px 4px 0;
    font-size: 0.8em;
    color: var(--secondary-text-color);
  }
  .ft-footer a {
    color: inherit;
  }
`;const mt=V`<path class="sun" d="m 14.39303,8.4033507 c 0,3.3114723 -2.684145,5.9956173 -5.9956169,5.9956173 -3.3114716,0 -5.9956168,-2.684145 -5.9956168,-5.9956173 0,-3.311471 2.6841452,-5.995617 5.9956168,-5.995617 3.3114719,0 5.9956169,2.684146 5.9956169,5.995617" />`,yt=V`<path class="moon" d="m 13.502891,11.382935 c -1.011285,1.859223 -2.976664,3.121381 -5.2405751,3.121381 -3.289929,0 -5.953329,-2.663833 -5.953329,-5.9537625 0,-2.263911 1.261724,-4.228856 3.120948,-5.240575 -0.452782,0.842738 -0.712753,1.806363 -0.712753,2.832381 0,3.289928 2.663833,5.9533275 5.9533291,5.9533275 1.026017,0 1.989641,-0.259969 2.83238,-0.712752" />`,wt=V`<path class="sun" d="m14.981 4.2112c0 1.9244-1.56 3.4844-3.484 3.4844-1.9244 0-3.4844-1.56-3.4844-3.4844s1.56-3.484 3.4844-3.484c1.924 0 3.484 1.5596 3.484 3.484" />`,$t=V`<path class="moon" d="m14.981 4.2112c0 1.9244-1.56 3.4844-3.484 3.4844-1.9244 0-3.4844-1.56-3.4844-3.4844s1.56-3.484 3.4844-3.484c1.924 0 3.484 1.5596 3.484 3.484" />`,bt=V`
  <path class="cloud-back" d="m3.8863 5.035c-0.54892 0.16898-1.04 0.46637-1.4372 0.8636-0.63077 0.63041-1.0206 1.4933-1.0206 2.455 0 1.9251 1.5589 3.4682 3.4837 3.4682h6.9688c1.9251 0 3.484-1.5981 3.484-3.5232 0-1.9251-1.5589-3.5232-3.484-3.5232h-1.0834c-0.25294-1.6916-1.6986-2.9083-3.4463-2.9083-1.7995 0-3.2805 1.4153-3.465 3.1679" />
  <path class="cloud-front" d="m4.1996 7.6995c-0.33902 0.10407-0.64276 0.28787-0.88794 0.5334-0.39017 0.38982-0.63147 0.92322-0.63147 1.5176 0 1.1896 0.96414 2.1431 2.1537 2.1431h4.3071c1.1896 0 2.153-0.98742 2.153-2.1777 0-1.1896-0.96344-2.1777-2.153-2.1777h-0.66992c-0.15593-1.0449-1.0499-1.7974-2.1297-1.7974-1.112 0-2.0274 0.87524-2.1417 1.9586" />`,vt=V`
  <path class="rain" d="m5.2852 14.734c-0.22401 0.24765-0.57115 0.2988-0.77505 0.11395-0.20391-0.1845-0.18732-0.53481 0.036689-0.78281 0.14817-0.16298 0.59126-0.32914 0.87559-0.42369 0.12453-0.04092 0.22684 0.05186 0.19791 0.17956-0.065617 0.2921-0.18732 0.74965-0.33514 0.91299" />
  <path class="rain" d="m11.257 14.163c-0.22437 0.24765-0.57115 0.2988-0.77505 0.11395-0.2039-0.1845-0.18768-0.53481 0.03669-0.78281 0.14817-0.16298 0.59126-0.32914 0.8756-0.42369 0.12453-0.04092 0.22684 0.05186 0.19791 0.17956-0.06562 0.2921-0.18732 0.74965-0.33514 0.91299" />
  <path class="rain" d="m8.432 15.878c-0.15452 0.17039-0.3937 0.20567-0.53446 0.07867-0.14041-0.12735-0.12876-0.36865 0.025753-0.53975 0.10195-0.11218 0.40711-0.22684 0.60325-0.29175 0.085725-0.02858 0.15628 0.03563 0.13652 0.12382-0.045508 0.20108-0.12912 0.51647-0.23107 0.629" />
  <path class="rain" d="m7.9991 14.118c-0.19226 0.21237-0.49001 0.25612-0.66499 0.09737-0.17462-0.15804-0.16051-0.45861 0.03175-0.67098 0.12665-0.14005 0.50729-0.28293 0.75071-0.36336 0.10689-0.03563 0.19473 0.0441 0.17004 0.15346-0.056092 0.25082-0.16051 0.64347-0.28751 0.78352" />`,xt=V`
  <path class="rain" d="m10.648 16.448c-0.19226 0.21449-0.49001 0.25894-0.66499 0.09878-0.17498-0.16016-0.16087-0.4639 0.03175-0.67874 0.12665-0.14146 0.50694-0.2854 0.75071-0.36724 0.10689-0.03563 0.19473 0.0448 0.17004 0.15558-0.05645 0.25365-0.16051 0.65017-0.28751 0.79163" />
  <path class="rain" d="m5.9383 16.658c-0.22437 0.25012-0.5715 0.30162-0.77505 0.11501-0.20391-0.18627-0.18768-0.54046 0.036689-0.79093 0.14817-0.1651 0.59126-0.33267 0.87559-0.42827 0.12418-0.04127 0.22648 0.05221 0.19791 0.18168-0.065617 0.29528-0.18732 0.75741-0.33514 0.92251" />`,St=V`
  <path class="cloud-back" d="m 13.59616,15.30968 c 0,0 -0.09137,-0.0071 -0.250472,-0.0187 -0.158045,-0.01235 -0.381353,-0.02893 -0.64382,-0.05715 -0.262466,-0.02716 -0.564444,-0.06385 -0.877358,-0.124531 -0.156986,-0.03034 -0.315383,-0.06844 -0.473781,-0.111478 -0.157691,-0.04551 -0.313266,-0.09842 -0.463902,-0.161219 l -0.267406,-0.0949 c -0.09984,-0.02646 -0.205669,-0.04904 -0.305153,-0.06738 -0.193322,-0.02716 -0.3838218,-0.03316 -0.5640912,-0.02011 -0.3626556,0.02611 -0.6847417,0.119239 -0.94615,0.226483 -0.2617611,0.108656 -0.4642556,0.230364 -0.600075,0.324203 -0.1358195,0.09419 -0.2049639,0.160514 -0.2049639,0.160514 0,0 0.089958,-0.01623 0.24765,-0.04445 0.1559278,-0.02575 0.3764139,-0.06174 0.6367639,-0.08714 0.2596444,-0.02646 0.5591527,-0.0441 0.8678333,-0.02328 0.076905,0.0035 0.1538111,0.01658 0.2321278,0.02293 0.077611,0.01058 0.1534581,0.02893 0.2314221,0.04022 0.07267,0.01834 0.1397,0.03986 0.213078,0.05644 l 0.238125,0.08925 c 0.09207,0.03281 0.183444,0.07055 0.275872,0.09878 0.09243,0.0261 0.185208,0.05327 0.277636,0.07161 0.184856,0.0388 0.367947,0.06174 0.543983,0.0702 0.353131,0.01905 0.678745,-0.01341 0.951442,-0.06456 0.27305,-0.05292 0.494595,-0.123119 0.646642,-0.181681 0.152047,-0.05785 0.234597,-0.104069 0.234597,-0.104069" />
  <path class="cloud-back" d="m 4.7519154,13.905801 c 0,0 0.091369,-0.0032 0.2511778,-0.0092 0.1580444,-0.0064 0.3820583,-0.01446 0.6455833,-0.03281 0.2631722,-0.01729 0.5662083,-0.04269 0.8812389,-0.09137 0.1576916,-0.02434 0.3175,-0.05609 0.4776611,-0.09384 0.1591027,-0.03951 0.3167944,-0.08643 0.4699,-0.14358 l 0.2702277,-0.08467 c 0.1008945,-0.02222 0.2074334,-0.04127 0.3072695,-0.05574 0.1943805,-0.01976 0.3848805,-0.0187 0.5651499,0.0014 0.3608917,0.03951 0.67945,0.144639 0.936625,0.261761 0.2575278,0.118534 0.4554364,0.247297 0.5873754,0.346781 0.132291,0.09913 0.198966,0.168275 0.198966,0.168275 0,0 -0.08925,-0.01976 -0.245886,-0.05397 C 9.9423347,14.087088 9.7232597,14.042988 9.4639681,14.00736 9.2057347,13.97173 8.9072848,13.94245 8.5978986,13.95162 c -0.077258,7.06e-4 -0.1541638,0.01058 -0.2328333,0.01411 -0.077964,0.0078 -0.1545166,0.02328 -0.2331861,0.03175 -0.073025,0.01588 -0.1404055,0.03422 -0.2141361,0.04798 l -0.2420055,0.08008 c -0.093486,0.02963 -0.1859139,0.06421 -0.2794,0.0889 C 7.3028516,14.23666 7.2093653,14.2603 7.116232,14.27512 6.9303181,14.30722 6.7465209,14.3231 6.5697792,14.32486 6.2166487,14.33046 5.8924459,14.28605 5.6218654,14.224318 5.3505793,14.161565 5.1318571,14.082895 4.9822793,14.01869 4.8327015,13.95519 4.7519154,13.905801 4.7519154,13.905801" />`,At=V`
  <path class="snow" d="m 8.4319893,15.348341 c 0,0.257881 -0.209197,0.467079 -0.467078,0.467079 -0.258586,0 -0.46743,-0.209198 -0.46743,-0.467079 0,-0.258233 0.208844,-0.467431 0.46743,-0.467431 0.257881,0 0.467078,0.209198 0.467078,0.467431" />
  <path class="snow" d="m 11.263878,14.358553 c 0,0.364067 -0.295275,0.659694 -0.659695,0.659694 -0.364419,0 -0.6596937,-0.295627 -0.6596937,-0.659694 0,-0.364419 0.2952747,-0.659694 0.6596937,-0.659694 0.36442,0 0.659695,0.295275 0.659695,0.659694" />
  <path class="snow" d="m 5.3252173,13.69847 c 0,0.364419 -0.295275,0.660047 -0.659695,0.660047 -0.364067,0 -0.659694,-0.295628 -0.659694,-0.660047 0,-0.364067 0.295627,-0.659694 0.659694,-0.659694 0.36442,0 0.659695,0.295627 0.659695,0.659694" />`,kt=V`<path class="sun" d="m 9.9252695,10.935875 -1.6483986,2.341014 1.1170184,0.05929 -1.2169864,2.02141 3.0450261,-2.616159 H 9.8864918 L 10.97937,11.294651 10.700323,10.79794 h -0.508706 l -0.2663475,0.137936" />`,Mt=new Set(["partlycloudy","cloudy","fog","windy","windy-variant","hail","rainy","snowy","snowy-rainy","pouring","lightning","lightning-rainy"]),Et=new Set(["hail","rainy","pouring","lightning-rainy"]),Ct=new Set([...Mt,"sunny","clear-night"]);function Dt(t,e){const i="sunny"===t&&e?"clear-night":t;if(!i||!Ct.has(i)){return V`<path class="fallback" d=${"exceptional"===i?"M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z":"M6,19A5,5 0 0,1 1,14A5,5 0 0,1 6,9C7,6.65 9.3,5 12,5C15.43,5 18.24,7.66 18.5,11.03L19,11A4,4 0 0,1 23,15A4,4 0 0,1 19,19H6M19,13H17V12A5,5 0 0,0 12,7C9.5,7 7.45,8.82 7.06,11.19C6.73,11.07 6.37,11 6,11A3,3 0 0,0 3,14A3,3 0 0,0 6,17H19A2,2 0 0,0 21,15A2,2 0 0,0 19,13M13,12H11V8H13V12M13,16H11V14H13"} transform="scale(${17/24})" />`}return V`
    ${"sunny"===i?mt:null}
    ${"clear-night"===i?yt:null}
    ${"partlycloudy"===i?e?$t:wt:null}
    ${Mt.has(i)?bt:null}
    ${Et.has(i)?vt:null}
    ${"pouring"===i?xt:null}
    ${"windy"===i||"windy-variant"===i?St:null}
    ${"snowy"===i||"snowy-rainy"===i?At:null}
    ${"lightning"===i||"lightning-rainy"===i?kt:null}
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
`,Tt=t=>t.temperature_unit??"°",Pt={temperature:{label:"Temperature",color:"#ff4d4d",style:"area",panel:"temperature",axis:"left",unit:Tt,colorBelowZero:"#3d8bff"},templow:{label:"Low temperature",color:"#4fc3f7",style:"line",panel:"temperature",axis:"left",unit:Tt},apparent_temperature:{label:"Feels like",color:"#ff9e80",style:"dashed",panel:"temperature",axis:"left",unit:Tt},dew_point:{label:"Dew point",color:"#4dd0e1",style:"dashed",panel:"temperature",axis:"left",unit:Tt},precipitation:{label:"Precipitation",color:"#2196f3",style:"bar",panel:"temperature",axis:"right",unit:t=>t.precipitation_unit??"mm",min:0,softMax:1,colorSnow:"#ffffff",colorSleet:"#b9dcff"},precipitation_probability:{label:"Precipitation probability",color:"#64b5f6",style:"line",panel:"percent",axis:"left",unit:()=>"%",min:0,max:100},humidity:{label:"Humidity",color:"#26a69a",style:"line",panel:"percent",axis:"left",unit:()=>"%",min:0,max:100},cloud_coverage:{label:"Cloud coverage",color:"#90a4ae",style:"area",panel:"percent",axis:"left",unit:()=>"%",min:0,max:100},pressure:{label:"Pressure",color:"#bcaaa4",style:"line",panel:"pressure",axis:"left",unit:t=>t.pressure_unit??"hPa"},wind_speed:{label:"Wind speed",color:"#b44dff",style:"line",panel:"wind",axis:"left",unit:t=>t.wind_speed_unit??"m/s",min:0,softMax:4},wind_gust_speed:{label:"Wind gusts",color:"#c58cff",style:"band",panel:"wind",axis:"left",unit:t=>t.wind_speed_unit??"m/s",min:0,softMax:4,bandBase:"wind_speed"},uv_index:{label:"UV index",color:"#ffb300",style:"area",panel:"uv",axis:"left",unit:()=>"UV",min:0,softMax:3}},Lt=Object.keys(Pt),Ut=["temperature","precipitation","wind_speed","wind_gust_speed"];const Ot={"m/s":1,"km/h":1/3.6,mph:.44704,kn:.514444,"ft/s":.3048};function Nt(t,e,i){if(!(e&&i&&e!==i&&e in Ot&&i in Ot))return t;const n=Ot[e]/Ot[i],o=t=>null==t?t:Math.round(t*n*10)/10;return t.map(t=>({...t,wind_speed:o(t.wind_speed),wind_gust_speed:o(t.wind_gust_speed)}))}function zt(t){return"snowy"===t?"snow":"snowy-rainy"===t?"sleet":"rain"}function Bt(t){const e=10**Math.floor(Math.log10(t));for(const i of[1,2,5,10])if(i*e>=t*(1-1e-9))return Number((i*e).toPrecision(6));return 10*e}function Rt(t,e){let i=1/0,n=-1/0;for(const o of t){for(const t of e){const e=t[o.key];null!=e&&(i=Math.min(i,e),n=Math.max(n,e))}null!=o.min&&(i=Math.min(i,o.min)),null!=o.max&&(n=Math.max(n,o.max)),null!=o.softMax&&(n=Math.max(n,o.softMax))}if(!isFinite(i))return;const o=Math.max(...t.map(t=>t.min??-1/0)),s=Math.min(...t.map(t=>t.max??1/0));return isFinite(o)&&(i=Math.max(i,o)),isFinite(s)&&(n=Math.min(n,s)),n-i<1e-9&&(n=i+1),[i,n]}function Wt([t,e],i){const n=Bt((e-t)/i),o=Math.floor(t/n+1e-9)*n,s=Math.ceil(e/n-1e-9)*n;return{lo:o,hi:s,step:n,n:Math.max(1,Math.round((s-o)/n))}}function Ft(t,e,i){return e.top+e.height-(i-t.lo)/(t.hi-t.lo)*e.height}function jt(t,e){const i=e.startsWith("°")?"°":"";return Array.from({length:t.n+1},(e,n)=>function(t,e){const i=Number.isInteger(e)?0:Math.min(2,(String(e).split(".")[1]??"").length);return String(Number(t.toFixed(i)))}(t.lo+n*t.step,t.step)+i)}function It(t){const e=t.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);if(!e)return;const i=3===e[1].length?[...e[1]].map(t=>t+t).join(""):e[1];return[0,2,4].map(t=>parseInt(i.slice(t,t+2),16))}function Vt(t,e){if(!t.colorBelowZero)return t.color;const i="°F"===(n=t.unit)?32:"K"===n?273.15:0;var n;const o=t.colorTransition??("°F"===t.unit?3.6:2),s=It(t.color),r=It(t.colorBelowZero);if(!s||!r||o<=0)return e<i?t.colorBelowZero:t.color;const a=Math.min(1,Math.max(0,(e-i+o)/(2*o))),l=r.map((t,e)=>Math.round(t+(s[e]-t)*a));return`rgb(${l.join(",")})`}function Zt(t,e){return"band"!==t.style?t.style:t.bandBase&&e.series.some(e=>e.key===t.bandBase)?"band":"dashed"}function qt(t){return"bar"===t?0:"band"===t?1:2}function Xt(t){const e=t.length;if(e<2)return[];const i=[],n=[];for(let o=0;o<e-1;o++)i[o]=t[o+1][0]-t[o][0],n[o]=(t[o+1][1]-t[o][1])/i[o];const o=[n[0]];for(let t=1;t<e-1;t++)o[t]=n[t-1]*n[t]<=0?0:3*(i[t-1]+i[t])/((2*i[t]+i[t-1])/n[t-1]+(i[t]+2*i[t-1])/n[t]);o[e-1]=n[e-2];const s=[];for(let n=0;n<e-1;n++){const[e,r]=t[n],[a,l]=t[n+1],c=i[n]/3;s.push([e,r,e+c,r+o[n]*c,a-c,l-o[n+1]*c,a,l])}return s}function Gt(t){return 0===t.length?"":1===t.length?`M${t[0][0]},${t[0][1]}`:`M${t[0][0]},${t[0][1]}`+Xt(t).map(t=>`C${t[2]},${t[3]},${t[4]},${t[5]},${t[6]},${t[7]}`).join("")}function Yt(t){const{items:e,series:i,forecastType:n,showConditions:o,showWindDirection:s}=t,r="daily"!==n,a=e.some(t=>null!=t.wind_bearing),l=[];for(const t of i){let e=l.find(e=>e.name===t.panel);e||l.push(e={name:t.panel,series:[],top:0,height:0}),e.series.push(t)}let c=(r?18:0)+(o?26:0);l.forEach((t,i)=>{t.top=c+20,t.height=0===i?96:56,c=t.top+t.height+10;const n=0===i?4:3,o=Rt(t.series.filter(t=>"left"===t.axis),e),s=Rt(t.series.filter(t=>"right"===t.axis),e);o?(t.left=Wt(o,n),s&&(t.right=function([t,e],i){let n=Bt((e-t)/i);for(let o=0;o<20;o++){const o=Math.floor(t/n+1e-9)*n;if(o+i*n>=e-1e-9)return{lo:o,hi:o+i*n,step:n,n:i};n=Bt(1.001*n)}return{lo:t,hi:e,step:(e-t)/i,n:i}}(s,t.left.n))):s&&(t.right=Wt(s,n))}),c-=10;const h=c+4;s&&a&&(c+=18);const d=c+4;return c+=20,{panels:l,showDays:r,hasBearing:a,windY:h,timeY:d,height:c}}function Jt(t){const{width:e,items:i,forecastType:n,language:o,showConditions:s,showWindDirection:r,isNight:a,idPrefix:l,hoverIndex:c}=t,{panels:h,showDays:d,hasBearing:p,windY:u,timeY:f,height:g}=Yt(t),_=t=>{let e=0;for(const i of h){const n=i[t];if(!n)continue;const o=(i.series.find(e=>e.axis===t)??i.series[0]).unit;for(const t of[...jt(n,o),o.startsWith("°")?"":o])e=Math.max(e,t.length)}return 6.5*e},m=Math.max(12,_("left")+10),y=Math.max(12,_("right")+10),w=i.length,$=Math.max(10,e-m-y),b=$/w,v=t=>m+(t+.5)*b,x=i.map(t=>new Date(t.datetime)),S=h.length?h[0].top:0,A=h.length?h[h.length-1].top+h[h.length-1].height:0,k="hourly"===n,M=(t,e)=>e.find(e=>e*b>=t)??e[e.length-1],E=k?M(34,[1,2,3,4,6,8,12,24]):M(30,[1,2,3,4,7]),C=M(24,k?[1,2,3,4,6,8,12]:[1,2,3,4]),D=(t,e)=>k?x[t].getHours()%e===0:t%e===0,H=i.map((t,e)=>e).filter(t=>D(t,E)),T=i.map((t,e)=>e).filter(t=>D(t,C)),P=[];d&&x.forEach((t,e)=>{const i=P[P.length-1];i&&i.date.toDateString()===t.toDateString()?i.end=e:P.push({start:e,end:e,date:t})});const L=V`
    <g class="grid">
      ${H.map(t=>V`<line x1=${v(t)} x2=${v(t)} y1=${S} y2=${A} />`)}
      ${h.map(t=>{const e=t.left??t.right;return Array.from({length:e.n+1},(i,n)=>{const o=Ft(e,t,e.lo+n*e.step);return V`<line x1=${m} x2=${m+$} y1=${o} y2=${o} />`})})}
    </g>
    <g class="day-separators">
      ${P.slice(1).map(t=>V`<line x1=${v(t.start)} x2=${v(t.start)} y1=${18} y2=${A} />`)}
    </g>
  `,U=P.map(t=>{const e=v(t.start)-b/2,i=v(t.end)+b/2;if(i-e<72)return null;const n=Math.min(Math.max((e+i)/2,e+36),i-36),s=t.date.toLocaleDateString(o,{weekday:"short",month:"short",day:"numeric"});return V`<text class="day" x=${n} y=${12} text-anchor="middle">${s}</text>`}),O=s?T.map(t=>{const e=i[t],n=null!=e.is_daytime?!e.is_daytime:k&&a(x[t]),o=1+(d?18:0);return V`<svg x=${v(t)-11} y=${o} width=${22} height=${22} viewBox="0 0 17 17">
          ${Dt(e.condition,n)}
        </svg>`}):[],N=h.map(t=>{const e=[];for(const i of["left","right"]){const n=t[i];if(!n)continue;const o=t.series.find(t=>t.axis===i)??t.series[0],s=o.unit.startsWith("°"),r="left"===i?m-6:m+$+6,a="left"===i?"end":"start",l=t.series.length>1&&"right"===i?o.color:"";jt(n,o.unit).forEach((i,o)=>{const s=n.lo+o*n.step;e.push(V`<text class="tick" x=${r} y=${Ft(n,t,s)+3.5} text-anchor=${a}
          style=${l?`fill:${l}`:""}>${i}</text>`)}),s||e.push(V`<text class="unit" x=${r} y=${t.top-10} text-anchor=${a}
          style=${l?`fill:${l}`:""}>${o.unit}</text>`)}return e}),z=[],B=h.map(t=>[...t.series].sort((e,i)=>qt(Zt(e,t))-qt(Zt(i,t))).map(n=>{const o="right"===n.axis?t.right??t.left:t.left??t.right,s=e=>Ft(o,t,e),r=t.top+t.height,a=Zt(n,t);if("band"===a){const t=[];let e;return i.forEach((i,o)=>{const r=i[n.key],a=i[n.bandBase];null!=r&&null!=a?(e||t.push(e={upper:[],lower:[]}),e.upper.push([v(o),s(r)]),e.lower.push([v(o),s(a)])):e=void 0}),t.map(t=>V`<path class="band" d=${function(t,e){if(t.length<2)return"";const i=Xt(e).reverse().map(t=>`C${t[4]},${t[5]},${t[2]},${t[3]},${t[0]},${t[1]}`).join(""),n=e[e.length-1];return`${Gt(t)}L${n[0]},${n[1]}${i}Z`}(t.upper,t.lower)} fill=${n.color} />
            <path class="band-edge" d=${Gt(t.upper)} stroke=${n.color} />`)}if("bar"===n.style){const t=Math.min(14,Math.max(1,.65*b));return i.map((e,i)=>{const o=e[n.key];if(null==o||o<=0)return null;const a=s(o),l=function(t,e){const i=zt(e);return("snow"===i?t.colorSnow:"sleet"===i?t.colorSleet:void 0)??t.color}(n,e.condition),c=l!==n.color;return V`<rect class="bar ${c?"frozen":""}" x=${v(i)-t/2} y=${a} width=${t}
            height=${r-a} fill=${l} fill-opacity=${c?n.snowOpacity:1} />`})}const c=function(t,e,i,n){const o=[];let s=[];return t.forEach((t,r)=>{const a=t[e.key];null==a?(s.length&&o.push(s),s=[]):s.push([i(r),n(a)])}),s.length&&o.push(s),o}(i,n,v,s),h=`${l}-${n.key}`;let d=n.color;if(n.colorBelowZero){const t=m,e=[];i.forEach((i,o)=>{const s=i[n.key];null!=s&&e.push(V`<stop offset=${(v(o)-t)/$} stop-color=${Vt(n,s)} />`)}),z.push(V`<linearGradient id="${h}-split" gradientUnits="userSpaceOnUse"
            x1=${t} x2=${t+$} y1="0" y2="0">${e}</linearGradient>`),d=`url(#${h}-split)`}let p=null;return"area"===n.style&&(n.colorBelowZero?(z.push(V`
            <linearGradient id="${h}-fade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${t.top} y2=${r}>
              <stop offset="0" stop-color="white" stop-opacity="0.45" />
              <stop offset="1" stop-color="white" stop-opacity="0.06" />
            </linearGradient>
            <mask id="${h}-mask">
              <rect x="0" y=${t.top} width=${e} height=${t.height} fill="url(#${h}-fade)" />
            </mask>`),p=c.map(t=>{const e=`${Gt(t)}L${t[t.length-1][0]},${r}L${t[0][0]},${r}Z`;return V`<path d=${e} fill="url(#${h}-split)" mask="url(#${h}-mask)" stroke="none" />`})):(z.push(V`<linearGradient id=${h} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color=${n.color} stop-opacity="0.35" />
              <stop offset="1" stop-color=${n.color} stop-opacity="0.03" />
            </linearGradient>`),p=c.map(t=>{const e=`${Gt(t)}L${t[t.length-1][0]},${r}L${t[0][0]},${r}Z`;return V`<path d=${e} fill="url(#${h})" stroke="none" />`}))),V`${p}${c.map(t=>V`<path class="line" d=${Gt(t)} stroke=${d}
          stroke-dasharray=${"dashed"===a?"6 4":"none"} />`)}`})),R=r&&p?H.map(t=>{const e=i[t].wind_bearing;return null==e?null:V`<path class="wind" d=${"M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z"}
            transform="translate(${v(t)},${u+7}) rotate(${e+180}) translate(-7,-7) scale(${14/24})" />`}):[],W=H.map(t=>V`<text class="time" x=${v(t)} y=${f+11} text-anchor="middle">${((t,e)=>k?String(t.getHours()).padStart(2,"0"):"twice_daily"===n&&!1===e.is_daytime?"":t.toLocaleDateString(o,{weekday:"short"}))(x[t],i[t])}</text>`);let F=null;if(null!=c&&c>=0&&c<w){const t=v(c),e=h.flatMap(e=>e.series.map(n=>{const o=i[c][n.key];if(null==o)return null;const s="right"===n.axis?e.right??e.left:e.left??e.right;return V`<circle class="dot" cx=${t} cy=${Ft(s,e,o)} r="4" fill=${Vt(n,o)} />`}));F=V`<g class="hover">
      <line class="crosshair" x1=${t} x2=${t} y1=${S} y2=${A} />
      ${e}
    </g>`}return{svg:V`
    <svg width=${e} height=${g} viewBox="0 0 ${e} ${g}">
      <defs>${z}</defs>
      ${L}
      ${U}
      ${O}
      ${B}
      ${N}
      ${F}
      ${R}
      ${W}
    </svg>
  `,slotAt:t=>Math.min(w-1,Math.max(0,Math.floor((t-m)/b))),slotX:v,plotTop:S}}function Kt(t,e,i,n){return t.connection.subscribeMessage(n,{type:"weather/subscribe_forecast",entity_id:e,forecast_type:i})}const Qt={daily:1,hourly:2,twice_daily:4};function te(t,e){return 0!==((t??0)&Qt[e])}function ee(t){const e=t?.attributes.next_rising?new Date(t.attributes.next_rising):void 0,i=t?.attributes.next_setting?new Date(t.attributes.next_setting):void 0;if(!e||!i)return t=>t.getHours()<6||t.getHours()>=20;const n=60*e.getHours()+e.getMinutes(),o=60*i.getHours()+i.getMinutes();return t=>{const e=60*t.getHours()+t.getMinutes();return n<o?e<n||e>=o:e>=o&&e<n}}const ie={"clear-night":"Clear, night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Lightning","lightning-rainy":"Lightning, rainy",partlycloudy:"Partly cloudy",pouring:"Pouring",rainy:"Rainy",snowy:"Snowy","snowy-rainy":"Snowy, rainy",sunny:"Sunny",windy:"Windy","windy-variant":"Windy, cloudy"};function ne(t,e){const i=t.localize?.(`component.weather.entity_component._.state.${e}`);return i||ie[e]||e}const oe=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];const se=new Set(["rainy","pouring","snowy","snowy-rainy","hail","lightning-rainy","lightning"]),re={"clear-night":0,sunny:0,partlycloudy:1,cloudy:2,fog:3,windy:2,"windy-variant":2,rainy:4,"snowy-rainy":5,snowy:5,pouring:6,hail:7,lightning:7,"lightning-rainy":8},ae=t=>`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`,le=t=>{const e=t.filter(t=>null!=t);return e.length?Math.max(...e):void 0},ce=t=>{const e=t.filter(t=>null!=t);return e.length?e.reduce((t,e)=>t+e,0):void 0};function he(t){const e=t.filter(t=>t.condition&&se.has(t.condition)&&(t.precipitation??1)>0),i=e.length?e:t.filter(t=>t.condition),n=new Map;for(const t of i)n.set(t.condition,(n.get(t.condition)??0)+1);let o;for(const[t,e]of n){const i=o?n.get(o):-1;(e>i||e===i&&(re[t]??0)>(re[o]??0))&&(o=t)}return o}function de(t,e,i){const n=e.reduce((t,e)=>null!=e.wind_speed&&(null==t?.wind_speed||e.wind_speed>t.wind_speed)?e:t,void 0);return{label:t,condition:he(e),night:i,temperature:le(e.map(t=>t.temperature)),precipitation:ce(e.map(t=>t.precipitation)),wind:n?.wind_speed,gust:le(e.map(t=>t.wind_gust_speed)),bearing:n?.wind_bearing??e.find(t=>null!=t.wind_bearing)?.wind_bearing}}function pe(t,e,i){const n=t.toLocaleDateString(i,{day:"numeric",month:"long"}),o=0===Math.round((new Date(t).setHours(0,0,0,0)-new Date(e).setHours(0,0,0,0))/864e5)?new Intl.RelativeTimeFormat(i,{numeric:"auto"}).format(0,"day"):t.toLocaleDateString(i,{weekday:"long"});return`${o.charAt(0).toLocaleUpperCase(i)}${o.slice(1)} ${n}`}function ue(t,e){const i=(t,i=0)=>t.toLocaleString(e.language,{maximumFractionDigits:i,minimumFractionDigits:i}),n=t=>null==t?q:I`<span style="--c:var(--ft-temp-${t<0?"below":"above"})">${i(Math.round(t)+0)}°</span>`,o=t=>t<.05?"0":i(t,1),s=t=>{const e=t.precipitationMax??t.precipitation;if(null==e||e<.05)return"";const i=t.precipitationMin;return null!=i&&null!=t.precipitationMax&&o(i)!==o(e)?`${o(i)}–${o(e)}`:o(e)},r=t=>{return I`
    <div class="ft-row">
      <span class="ft-time">${t.label}</span>
      <span class="ft-icon">${t.condition?I`<svg viewBox="0 0 17 17" aria-hidden="true">${Dt(t.condition,t.night)}</svg>`:q}</span>
      <span class="ft-temp">${n(t.temperature)}${null!=t.templow?I`<span class="ft-sep"> / </span>${n(t.templow)}`:q}</span>
      <span class="ft-precip">${s(t)}</span>
      <span class="ft-wind">${null!=t.wind?i(t.wind):""}${null!=t.gust?` (${i(t.gust)})`:""}${e=t.bearing,null==e?q:I`<svg class="wind-arrow" viewBox="0 0 24 24" aria-hidden="true"
    style="transform:rotate(${(e+180)%360}deg)">
    <path d="M12 3 L17 11 H13.2 V21 H10.8 V11 H7 Z" fill="currentColor" />
  </svg>`}</span>
    </div>`;var e};return I`
    <div class="ft" style="--ft-temp-above:${e.colorAbove};--ft-temp-below:${e.colorBelow};--ft-precip:${e.colorPrecipitation}">
      <div class="ft-row ft-head">
        <span></span><span></span>
        <span class="ft-temp">${e.temperatureUnit}</span>
        <span class="ft-precip">${e.precipitationUnit}</span>
        <span class="ft-wind">${e.windUnit}</span>
      </div>
      ${t.map(t=>{const i=e.expanded.has(t.key);return I`
          <section class="ft-day">
            <h3>${t.title}</h3>
            ${(i&&t.hours?t.hours:t.rows).map(r)}
            ${((t,i)=>{const n=t.hours&&t.hours.length>t.rows.length,o="rest"===t.key?"":s(function(t){const e=t.map(t=>t.precipitation);return{label:"",night:!1,precipitation:e.some(t=>null!=t)?e.reduce((t,e)=>t+(e??0),0):void 0}}(t.rows));return n||o?I`<div class="ft-dayfoot">
      ${n?I`<button class="ft-details" aria-expanded=${i} @click=${()=>e.onToggle(t.key)}>
            ${e.detailsLabel}
            <svg viewBox="0 0 24 24" aria-hidden="true" style=${i?"transform:rotate(180deg)":""}>
              <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.2" />
            </svg>
          </button>`:I`<span></span>`}
      <span class="ft-precip ft-total" title=${e.totalLabel}>${o}</span>
    </div>`:q})(t,i)}
          </section>`})}
      ${e.footer?I`<div class="ft-footer">${e.footer}</div>`:q}
    </div>`}const fe=new Map;function ge(t){if(!t)return{night:!1};const e=t.endsWith("_night"),i=t.replace(/_(day|night|polartwilight)$/,"");return{condition:i.includes("thunder")?"lightning-rainy":"clearsky"===i?e?"clear-night":"sunny":"fair"===i||"partlycloudy"===i?"partlycloudy":"cloudy"===i?"cloudy":"fog"===i?"fog":i.includes("sleet")?"snowy-rainy":i.includes("snow")?"snowy":i.startsWith("heavyrain")?"pouring":i.includes("rain")?"rainy":void 0,night:e}}const _e={"clear-night":0,sunny:0,partlycloudy:1,cloudy:2,fog:3,rainy:4,"snowy-rainy":5,snowy:5,pouring:6,"lightning-rainy":8},me=new Set(["rainy","pouring","snowy","snowy-rainy","lightning-rainy"]),ye=36e5,we=t=>{const e=t.filter(t=>null!=t);return e.length?e.reduce((t,e)=>t+e,0):void 0},$e=t=>{const e=t.filter(t=>null!=t);return e.length?Math.max(...e):void 0};function be(t,e){const i=t.reduce((t,e)=>{const i=e.data.instant.details.wind_speed;return null!=i&&(null==t||i>(t.data.instant.details.wind_speed??-1))?e:t},void 0)?.data.instant.details,n=$e(t.map(t=>t.data.instant.details.wind_speed_of_gust));return{wind:null!=i?.wind_speed?i.wind_speed*e:void 0,gust:null!=n?n*e:void 0,bearing:i?.wind_from_direction}}function ve(t,e,i,n,o){const{condition:s,night:r}=ge(e.summary?.symbol_code),a=e.details??{};return{label:t,condition:s,night:r,temperature:o?i[0].data.instant.details.air_temperature:a.air_temperature_max??i[0].data.instant.details.air_temperature,precipitation:a.precipitation_amount,precipitationMin:a.precipitation_amount_min,precipitationMax:a.precipitation_amount_max,...be(i,n)}}function xe(t,e,i){const n=e.map(t=>({e:t,...ge(t.data.next_1_hours?.summary?.symbol_code)})),o=n.filter(t=>t.condition&&me.has(t.condition)&&(t.e.data.next_1_hours?.details?.precipitation_amount??0)>0),s=o.length?o:n.filter(t=>t.condition),r=new Map;for(const t of s)r.set(t.condition,(r.get(t.condition)??0)+1);let a;for(const[t,e]of r){const i=a?r.get(a):-1;(e>i||e===i&&(_e[t]??0)>(_e[a]??0))&&(a=t)}const l=s.find(t=>t.condition===a),c=e.map(t=>t.data.next_1_hours?.details);return{label:t,condition:a,night:l?.night??!1,temperature:$e(e.map(t=>t.data.instant.details.air_temperature)),precipitation:we(c.map(t=>t?.precipitation_amount)),precipitationMin:we(c.map(t=>t?.precipitation_amount_min)),precipitationMax:we(c.map(t=>t?.precipitation_amount_max)),...be(e,i)}}const Se="frostline-card-editor",Ae={forecast_type:"hourly",forecast_slots:48,snow_opacity:60,series:Ut,show_current_condition:!1,show_current_temperature:!1,show_conditions:!0,show_wind_direction:!0,show_wind_speed:!0,show_wind_gust:!0,show_tooltip:!0,show_legend:!0,show_updated:!0,forecast_table:!0,forecast_source:"metno"},ke={entity:"Weather entity",forecast_type:"Forecast type",forecast_slots:"Number of forecast entries",snow_opacity:"Snow bar opacity",wind_speed_unit:"Wind speed unit",series:"Data to show in the chart",show_current_condition:"Show current condition",show_current_temperature:"Show current temperature",current_temperature_entity:"Current temperature from sensor (optional)",show_conditions:"Show condition icons",show_wind_direction:"Show wind direction",show_wind_speed:"Show wind speed",show_wind_gust:"Show wind gusts",show_tooltip:"Show values on hover",show_legend:"Show legend",show_updated:"Show 'forecast received' time",forecast_table:"Open long-term table on click",forecast_source:"Long-term table data"},Me=[{name:"entity",required:!0,selector:{entity:{domain:"weather"}}},{type:"grid",name:"",schema:[{name:"forecast_type",selector:{select:{mode:"dropdown",options:[{value:"hourly",label:"Hourly"},{value:"daily",label:"Daily"},{value:"twice_daily",label:"Twice daily"}]}}},{name:"forecast_slots",selector:{number:{min:1,max:168,mode:"box"}}}]},{name:"wind_speed_unit",selector:{select:{mode:"dropdown",options:[{value:"m/s",label:"m/s"},{value:"km/h",label:"km/h"},{value:"mph",label:"mph"},{value:"kn",label:"knots"},{value:"ft/s",label:"ft/s"}]}}},{name:"series",selector:{select:{multiple:!0,reorder:!0,options:Lt.map(t=>({value:t,label:Pt[t].label}))}}},{name:"snow_opacity",selector:{number:{min:10,max:100,step:5,mode:"slider",unit_of_measurement:"%"}}},{type:"grid",name:"",schema:[{name:"show_current_condition",selector:{boolean:{}}},{name:"show_current_temperature",selector:{boolean:{}}},{name:"show_conditions",selector:{boolean:{}}},{name:"show_wind_speed",selector:{boolean:{}}},{name:"show_wind_gust",selector:{boolean:{}}},{name:"show_wind_direction",selector:{boolean:{}}},{name:"show_tooltip",selector:{boolean:{}}},{name:"show_legend",selector:{boolean:{}}},{name:"show_updated",selector:{boolean:{}}},{name:"forecast_table",selector:{boolean:{}}}]},{name:"forecast_source",selector:{select:{mode:"dropdown",options:[{value:"metno",label:"Met.no (10 days, 6-hour periods)"},{value:"entity",label:"Weather entity"}]}}},{name:"current_temperature_entity",selector:{entity:{filter:{domain:"sensor",device_class:"temperature"}}}}],Ee=(t,e)=>JSON.stringify(t)===JSON.stringify(e);let Ce=class extends ct{setConfig(t){this._config=t}_entityWindUnit(t){const e="string"==typeof t.entity?this.hass?.states[t.entity]:void 0;return e?.attributes.wind_speed_unit}render(){if(!this.hass||!this._config)return q;const t={...Ae,...this._config};return t.wind_speed_unit??=this._entityWindUnit(t),I`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${Me}
        .computeLabel=${t=>ke[t.name]??t.name}
        .computeHelper=${t=>"current_temperature_entity"===t.name?"Used when 'Show current temperature' is on. Leave empty to use the weather entity.":void 0}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){t.stopPropagation();const e=t.detail.value,i={type:this._config.type};for(const[t,n]of Object.entries(e))void 0!==n&&""!==n&&"type"!==t&&(t in Ae&&Ee(n,Ae[t])||"wind_speed_unit"===t&&n===this._entityWindUnit(e)||(i[t]=n));this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}};t([ft({attribute:!1})],Ce.prototype,"hass",void 0),t([gt()],Ce.prototype,"_config",void 0),Ce=t([dt(Se)],Ce);const De="frostline-card";console.info("%c FROSTLINE %c v1.4.0 ","color: white; background: #039be5; font-weight: 700;","color: #039be5; background: white; font-weight: 700;"),window.customCards=window.customCards||[],window.customCards.push({type:De,name:"Frostline",description:"Forecast chart with freezing-point colours, snow/rain bars and configurable data series",preview:!0});let He=0,Te=class extends ct{constructor(){super(...arguments),this._width=0,this._hidden=new Set,this._tableOpen=!1,this._expanded=new Set,this._tableUnsubs=[],this._scrubbing=!1,this._tapCloses=!1,this._id="wc"+ ++He,this._onChartClick=()=>{this._config?.forecast_table&&("touch"===this._pointerType&&this._config.show_tooltip||this._openTable())},this._onPointerMove=t=>{if("touch"===t.pointerType){if(0===t.buttons||null==this._touchStartX)return;if(!this._scrubbing&&Math.abs(t.clientX-this._touchStartX)<8)return;this._scrubbing=!0,this._tapCloses=!1}const e=this._slotFromEvent(t);e!==this._hover&&(this._hover=e)},this._onPointerDown=t=>{if(this._pointerType=t.pointerType,"touch"!==t.pointerType)return;const e=this._slotFromEvent(t);this._touchStartX=t.clientX,this._scrubbing=!1,this._tapCloses=null!=e&&e===this._hover,this._hover=e},this._onPointerUp=t=>{"touch"===t.pointerType&&(this._tapCloses&&(this._hover=void 0),this._touchStartX=void 0,this._tapCloses=this._scrubbing=!1)},this._onPointerLeave=t=>{"touch"!==t.pointerType&&(this._hover=void 0)}}setConfig(t){if(!t.entity||!t.entity.startsWith("weather."))throw new Error("You must specify a weather entity (weather.*)");const e=(t.series??[]).filter(t=>!Lt.includes(t));if(e.length)throw new Error(`Unknown series: ${e.join(", ")}. Valid: ${Lt.join(", ")}`);this._config={...Ae,...t}}getCardSize(){return 2+(this._config?.series?.length??4)}getGridOptions(){return{columns:12,min_columns:6}}static getStubConfig(t){const e=Object.keys(t.states).find(t=>t.startsWith("weather."));return{entity:e??""}}static getConfigElement(){return document.createElement(Se)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&(this._subscribe(),this._observeSize())}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe(),this._closeTable(),this._resizeObserver?.disconnect()}firstUpdated(){this._observeSize()}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;const e=t.get("hass");return!(e&&this._config&&this.hass)||(e.themes?.darkMode!==this.hass.themes?.darkMode||e.language!==this.hass.language||[this._config.entity,this._config.current_temperature_entity,"sun.sun"].some(t=>t&&e.states[t]!==this.hass.states[t]))}updated(t){const e=this.renderRoot.querySelector("dialog.ft-dialog");e&&!e.open&&e.showModal(),(t.has("_config")||t.has("hass")&&!this._unsub)&&(this._unsubscribe(),this._subscribe())}_observeSize(){this._resizeObserver??=new ResizeObserver(t=>{const e=Math.floor(t[0].contentRect.width);e!==this._width&&(this._width=e)});const t=this.renderRoot.querySelector("ha-card");t&&this._resizeObserver.observe(t)}_subscribe(){if(!this.hass||!this._config||!this.isConnected)return;const t=this.hass.states[this._config.entity],e=this._config.forecast_type;t&&te(t.attributes.supported_features,e)&&(this._unsub=Kt(this.hass,this._config.entity,e,t=>{this._forecast=t.forecast??void 0,this._received=new Date}).catch(t=>(console.error("frostline-card: forecast subscription failed",t),async()=>{})))}_unsubscribe(){this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0,this._forecast=void 0}render(){if(!this._config||!this.hass)return q;const t=this._config,e=this.hass.states[t.entity];if(!e)return I`<ha-card><div class="message warning">Entity not found: ${t.entity}</div></ha-card>`;if(!te(e.attributes.supported_features,t.forecast_type))return I`<ha-card>
        <div class="message warning">${t.entity} does not provide a ${t.forecast_type} forecast.</div>
      </ha-card>`;const i=Nt((this._forecast??[]).slice(0,t.forecast_slots),e.attributes.wind_speed_unit,t.wind_speed_unit),n=function(t,e){const i={...e.attributes,wind_speed_unit:t.wind_speed_unit??e.attributes.wind_speed_unit};return(t.series??Ut).map(e=>{const n=Pt[e],o=t.series_options?.[e]??{};return{key:e,label:o.name??n.label,color:o.color??n.color,style:o.style??n.style,panel:o.panel??n.panel,axis:o.axis??n.axis,unit:n.unit(i),colorBelowZero:o.color_below_zero??n.colorBelowZero,colorTransition:o.color_transition,colorSnow:o.snow_color??n.colorSnow,colorSleet:o.sleet_color??n.colorSleet,snowOpacity:Math.min(100,Math.max(0,t.snow_opacity??60))/100,bandBase:n.bandBase,min:n.min,max:n.max,softMax:n.softMax}})}(t,e).filter(e=>!("wind_speed"===e.key&&!1===t.show_wind_speed||"wind_gust_speed"===e.key&&!1===t.show_wind_gust)),o=t=>i.some(e=>null!=e[t.key]),s=n.filter(t=>!this._hidden.has(t.key)&&o(t));return I`
      <ha-card>
        ${t.show_current_condition||t.show_current_temperature?this._renderHeader(e):q}
        ${i.length?this._renderChart(i,s):I`<div class="message">Waiting for forecast…</div>`}
        ${t.show_legend&&i.length?this._renderLegend(n,o,i):q}
        ${t.show_updated&&this._received?I`<div class="updated">
              Forecast received:
              ${this._received.toLocaleString(this._lang,{dateStyle:"short",timeStyle:"short"})}
            </div>`:q}
      </ha-card>
      ${this._tableOpen?this._renderTableDialog(e):q}
    `}get _hour12(){const t=this.hass?.locale?.time_format;return"12"===t||"24"!==t&&void 0}_renderHeader(t){const e=this._config;return I`
      <div class="current">
        ${e.show_current_condition?this._renderCurrentCondition(t):I`<span></span>`}
        ${e.show_current_temperature?this._renderCurrentTemperature(t):q}
      </div>
    `}_renderCurrentCondition(t){const e=t.state;if(!e||"unavailable"===e||"unknown"===e)return I`<span></span>`;const i=this.hass.states["sun.sun"],n="clear-night"===e||"below_horizon"===i?.state;return I`
      <button class="current-condition" title=${t.attributes.friendly_name??t.entity_id}
        @click=${()=>this._primaryAction(t.entity_id)}>
        <svg viewBox="0 0 17 17" aria-hidden="true">${Dt(e,n)}</svg>
        <span>${ne(this.hass,e)}</span>
      </button>
    `}_renderCurrentTemperature(t){const e=this._config,i=e.current_temperature_entity?this.hass.states[e.current_temperature_entity]:void 0,n=i?Number(i.state):NaN,o=null!=i&&""!==i.state&&Number.isFinite(n),s=o?i:t,r=o?n:Number(t.attributes.temperature),a=o?i.attributes.unit_of_measurement??"":t.attributes.temperature_unit??"",l=Number.isFinite(r)?r.toLocaleString(this._lang,{minimumFractionDigits:1,maximumFractionDigits:1}):"–",c=e.current_temperature_entity&&!o?`${e.current_temperature_entity} is unavailable; showing ${e.entity}`:"";return I`
      <button
        class="current-temp"
        title=${c||s.attributes.friendly_name||s.entity_id}
        @click=${()=>this._moreInfo(s.entity_id)}
      >
        ${l}<span class="current-unit">${a.startsWith("°")?"°":a?` ${a}`:""}</span>
      </button>
    `}_primaryAction(t){this._config?.forecast_table?this._openTable():this._moreInfo(t)}_openTable(){if(this._tableOpen||!this.hass||!this._config)return;const t=this._config.entity,e=this.hass.states[t]?.attributes.supported_features,i=(i,n)=>{te(e,i)&&this._tableUnsubs.push(Kt(this.hass,t,i,t=>n(t.forecast??[])).catch(t=>(console.error(`frostline-card: ${i} forecast subscription failed`,t),async()=>{})))},n=()=>{i("hourly",t=>this._tableHourly=t),i("daily",t=>this._tableDaily=t)};this._expanded=new Set,this._metno=this._metnoError=void 0,this._tableOpen=!0;const o=this._position();return"entity"===this._config.forecast_source?n():o?void async function(t,e){const i=t.toFixed(4),n=e.toFixed(4),o=`${i},${n}`,s=fe.get(o);if(s&&s.expires>Date.now())return s.data;const r=await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=${i}&lon=${n}`);if(!r.ok)throw new Error(`api.met.no: HTTP ${r.status}`);const a=await r.json(),l={updated:a.properties?.meta?.updated_at,timeseries:a.properties?.timeseries??[]},c=Date.parse(r.headers.get("Expires")??"");return fe.set(o,{data:l,expires:Number.isFinite(c)?c:Date.now()+18e5}),l}(o.latitude,o.longitude).then(t=>{this._tableOpen&&(this._metno=t)}).catch(t=>{console.error("frostline-card: Met.no forecast failed",t),this._tableOpen&&(this._metnoError=String(t.message??t),n())}):(this._metnoError="No location: set latitude and longitude, or Home Assistant's home location",n())}_position(){const t=this._config,e=this.hass.states["zone.home"]?.attributes,i=Number(t.latitude??this.hass.config?.latitude??e?.latitude),n=Number(t.longitude??this.hass.config?.longitude??e?.longitude);return Number.isFinite(i)&&Number.isFinite(n)?{latitude:i,longitude:n}:void 0}_closeTable(){this._tableUnsubs.forEach(t=>t.then(t=>t()).catch(()=>{})),this._tableUnsubs=[],this._tableHourly=this._tableDaily=void 0,this._metno=void 0,this._tableOpen=!1}_renderTableDialog(t){const e=this._config,i=t.attributes.wind_speed_unit,n=Nt(this._tableHourly??[],i,e.wind_speed_unit),o=Nt(this._tableDaily??[],i,e.wind_speed_unit),s=e.wind_speed_unit??i??"m/s",r=!!this._metno,a=!r&&!this._tableHourly&&!this._tableDaily,l=r?function(t,e){const i=e.now??new Date,n=e.windFactor,o=t=>e.hour12?t.toLocaleTimeString(e.language,{hour:"numeric",hour12:!0}):String(t.getHours()).padStart(2,"0"),s=(t,e)=>`${o(new Date(t))}–${o(new Date(e))}`,r=t.timeseries.map(t=>({t:Date.parse(t.time),e:t})).filter(({t:t})=>t>i.getTime()-ye),a=new Map(r.map(({t:t,e:e})=>[t,e])),l=(t,e)=>r.filter(({t:i})=>i>=t&&i<e).map(({e:t})=>t),c=t=>{const e=new Date(t);return e.setHours(6*Math.floor(e.getHours()/6)+6,0,0,0),e.getTime()},h=[];let d=r[0]?.t;const p=r.length?r[r.length-1].t+6*ye:0;for(;null!=d&&d<p;){const t=a.get(d);if(t){if(t.data.next_1_hours){const e=c(d);if(new Date(d).getHours()%6==0&&t.data.next_6_hours){h.push({start:d,row:ve(s(d,d+6*ye),t.data.next_6_hours,l(d,d+6*ye),n,!1)}),d+=6*ye;continue}const i=l(d,e).filter(t=>t.data.next_1_hours),o=Date.parse(i[i.length-1].time)+ye;(0===h.length||o-d>2*ye||o===e)&&h.push({start:d,row:xe(s(d,o),i,n)}),d=o;continue}t.data.next_6_hours&&h.push({start:d,row:ve(s(d,d+6*ye),t.data.next_6_hours,[t],n,!1)}),d+=6*ye}else d=r.find(({t:t})=>t>d)?.t}const u=new Map;for(const{start:t,row:n}of h){const o=new Date(t),s=ae(o);u.has(s)||u.set(s,{key:s,title:pe(o,i,e.language),rows:[]}),u.get(s).rows.push(n)}for(const{t:t,e:e}of r){if(!e.data.next_1_hours)continue;const i=u.get(ae(new Date(t)));i&&(i.hours??=[]).push(ve(o(new Date(t)),e.data.next_1_hours,[e],n,!0))}return[...u.values()]}(this._metno,{language:this._lang,hour12:this._hour12,windFactor:1/(Ot[s]??1)}):function(t,e,i){const n=i.now??new Date,o=t=>i.hour12?new Date(2e3,0,1,t%24).toLocaleTimeString(i.language,{hour:"numeric",hour12:!0}):String(t%24).padStart(2,"0"),s=t.filter(t=>new Date(t.datetime).getTime()>n.getTime()-36e5),r=new Map;for(const t of s){const e=new Date(t.datetime),i=ae(e);r.has(i)||r.set(i,{date:e,items:[]}),r.get(i).items.push(t)}const a=new Map(e.map(t=>[ae(new Date(t.datetime)),t])),l=ae(n),c=[];for(const[t,{date:e,items:h}]of r){if(t!==l&&h.length<18&&a.has(t))continue;const r=new Map;for(const t of h){const e=Math.floor(new Date(t.datetime).getHours()/6);r.has(e)||r.set(e,[]),r.get(e).push(t)}const d=[...r].map(([t,e])=>{const n=new Date(e[0].datetime).getHours(),r=new Date(e[e.length-1].datetime).getHours(),a=e[e.length-1]===s[s.length-1]?Math.min(r+1,6*(t+1)):6*(t+1),l=new Date(e[Math.floor(e.length/2)].datetime);return de(`${o(n)}–${o(a)}`,e,i.isNight(l))}),p=h.map(t=>{const e=new Date(t.datetime);return de(o(e.getHours()),[t],i.isNight(e))});c.push({key:t,title:pe(e,n,i.language),rows:d,hours:p}),a.delete(t)}const h=new Date(n).setHours(0,0,0,0),d=[...a].filter(([,t])=>new Date(t.datetime).getTime()>=h);if(d.length){const t=d.map(([,t])=>new Date(t.datetime)),e=new Intl.DateTimeFormat(i.language,{day:"numeric",month:"long"}),o=t.length>1?e.formatRange(t[0],t[t.length-1]):pe(t[0],n,i.language);c.push({key:"rest",title:o.charAt(0).toLocaleUpperCase(i.language)+o.slice(1),rows:d.map(([,t])=>({...de(new Date(t.datetime).toLocaleDateString(i.language,{weekday:"short",day:"numeric"}),[t],!1),templow:t.templow}))})}return c}(n,o,{language:this._lang,hour12:this._hour12,isNight:ee(this.hass.states["sun.sun"])}),c=this._metno?.updated?new Date(this._metno.updated).toLocaleString(this._lang,{dateStyle:"short",timeStyle:"short",hour12:this._hour12}):"",h=r?I`Forecast from <a href="https://www.met.no/" target="_blank" rel="noreferrer">MET Norway</a> (CC BY 4.0)${c?`, updated ${c}`:""}`:this._metnoError?`Met.no unavailable (${this._metnoError}); showing ${t.attributes.friendly_name??e.entity}`:void 0,d=e.series_options?.temperature,p=e.series_options?.precipitation;return I`
      <dialog class="ft-dialog" aria-label=${t.attributes.friendly_name??e.entity}
        @close=${()=>this._closeTable()}
        @click=${t=>t.target===t.currentTarget&&t.currentTarget.close()}>
        <div class="ft-panel">
          <header class="ft-header">
            <button title="Close" @click=${()=>this.renderRoot.querySelector("dialog.ft-dialog")?.close()}>
              <svg viewBox="0 0 24 24"><path d=${"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"} fill="currentColor" /></svg>
            </button>
            <h2>${t.attributes.friendly_name??e.entity}</h2>
            <button title="More info" @click=${()=>this._moreInfo(e.entity)}>
              <svg viewBox="0 0 24 24"><path d=${"M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z"} fill="currentColor" /></svg>
            </button>
          </header>
          <div class="ft-scroll" tabindex="-1" autofocus>
            ${a?I`<div class="message">Loading forecast…</div>`:ue(l,{language:this._lang,temperatureUnit:t.attributes.temperature_unit??"°",precipitationUnit:t.attributes.precipitation_unit??"mm",windUnit:r?s:`${e.wind_speed_unit??i??""}`,footer:h,colorAbove:d?.color??Pt.temperature.color,colorBelow:d?.color_below_zero??Pt.temperature.colorBelowZero,colorPrecipitation:p?.color??Pt.precipitation.color,expanded:this._expanded,detailsLabel:this.hass.localize?.("ui.common.details")||"Details",totalLabel:"Expected precipitation for the day",onToggle:t=>{const e=new Set(this._expanded);e.delete(t)||e.add(t),this._expanded=e}})}
          </div>
        </div>
      </dialog>
    `}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}get _lang(){return this.hass?.locale?.language??this.hass?.language??"en"}_renderChart(t,e){const i=this._config,n={items:t,series:e,forecastType:i.forecast_type,language:this._lang,showConditions:!!i.show_conditions,showWindDirection:!!i.show_wind_direction,isNight:ee(this.hass.states["sun.sun"]),idPrefix:this._id};if(!this._width)return I`<div class="chart" style="height:${function(t){return Yt({...t}).height}(n)}px"></div>`;const o=i.show_tooltip&&null!=this._hover&&this._hover<t.length?this._hover:void 0;return this._chart=Jt({...n,width:this._width,hoverIndex:o}),I`
      <div
        class="chart ${i.show_tooltip?"interactive":""} ${i.forecast_table?"clickable":""}"
        @pointermove=${this._onPointerMove}
        @pointerdown=${this._onPointerDown}
        @pointerup=${this._onPointerUp}
        @pointercancel=${this._onPointerUp}
        @pointerleave=${this._onPointerLeave}
        @click=${this._onChartClick}
      >
        ${this._chart.svg} ${null!=o?this._renderTooltip(t[o],o,e):q}
      </div>
    `}_slotFromEvent(t){if(!this._config?.show_tooltip||!this._chart)return;const e=t.currentTarget.getBoundingClientRect();return this._chart.slotAt(t.clientX-e.left)}_renderTooltip(t,e,i){const n=this._chart,o=this._config,s=new Date(t.datetime),r="hourly"===o.forecast_type?s.toLocaleString(this._lang,{weekday:"short",hour:"2-digit",minute:"2-digit",hour12:this._hour12}):s.toLocaleDateString(this._lang,{weekday:"short",month:"short",day:"numeric"})+("twice_daily"===o.forecast_type&&!1===t.is_daytime?" (night)":""),a=t=>t.toLocaleString(this._lang,{maximumFractionDigits:1}),l=n.slotX(e),c=l>this._width/2?`right:${this._width-l+10}px`:`left:${l+10}px`;return I`
      <div class="tooltip" style="${c};top:${n.plotTop}px">
        <div class="tt-time">${r}</div>
        ${t.condition?I`<div class="tt-condition">${ne(this.hass,t.condition)}</div>`:q}
        ${i.map(e=>{const i=t[e.key];return null==i?q:I`<div class="tt-row">
            ${this._swatch(e)}
            <span class="tt-label">${e.label}</span>
            <span class="tt-value"
              >${a(i)}${(t=>t.startsWith("°")||"%"===t?t:` ${t}`)(e.unit)}${"precipitation"===e.key&&i>0&&"rain"!==zt(t.condition)?` ${zt(t.condition)}`:""}</span
            >
          </div>`})}
        ${null!=t.wind_bearing&&(o.show_wind_direction||i.some(t=>"wind"===t.panel))?I`<div class="tt-row">
              <span class="swatch none"></span>
              <span class="tt-label">Wind direction</span>
              <span class="tt-value">${h=t.wind_bearing,oe[Math.round((h%360+360)%360/22.5)%16]}</span>
            </div>`:q}
      </div>
    `;var h}_renderLegend(t,e,i){const n=i.some(t=>(t.precipitation??0)>0&&"rain"!==zt(t.condition));return I`
      <div class="legend">
        ${t.map(t=>{const i=!e(t),o=this._hidden.has(t.key);return I`
            <button
              class=${i?"empty":o?"hidden":""}
              title=${i?"No data for this series from the weather entity":"Click to show/hide"}
              @click=${()=>!i&&this._toggle(t.key)}
            >
              ${this._swatch(t,n&&"precipitation"===t.key)}
              ${t.label}
            </button>
          `})}
      </div>
    `}_swatch(t,e=!1){if(e&&"bar"===t.style&&t.colorSnow)return I`<span class="swatch bar frozen"
        style="background:linear-gradient(90deg, ${t.color} 50%, ${t.colorSnow} 50%)"></span>`;if(t.colorBelowZero&&"bar"!==t.style)return I`<span class="swatch split" style="border-image:linear-gradient(90deg, ${t.color}, ${t.colorBelowZero}) 1"></span>`;const i="bar"===t.style?t.color:"band"===t.style?`color-mix(in srgb, ${t.color} 35%, transparent)`:"none";return I`<span class="swatch ${t.style}" style="border-color:${t.color};background:${i}"></span>`}_toggle(t){const e=new Set(this._hidden);e.has(t)?e.delete(t):e.add(t),this._hidden=e}};Te.styles=[_t,Ht],t([ft({attribute:!1})],Te.prototype,"hass",void 0),t([gt()],Te.prototype,"_config",void 0),t([gt()],Te.prototype,"_forecast",void 0),t([gt()],Te.prototype,"_received",void 0),t([gt()],Te.prototype,"_width",void 0),t([gt()],Te.prototype,"_hidden",void 0),t([gt()],Te.prototype,"_hover",void 0),t([gt()],Te.prototype,"_tableOpen",void 0),t([gt()],Te.prototype,"_tableHourly",void 0),t([gt()],Te.prototype,"_tableDaily",void 0),t([gt()],Te.prototype,"_expanded",void 0),t([gt()],Te.prototype,"_metno",void 0),t([gt()],Te.prototype,"_metnoError",void 0),Te=t([dt(De)],Te);export{Te as FrostlineCard};
