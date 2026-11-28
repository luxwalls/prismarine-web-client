const { openURL, displayScreen } = require('./components/common')
const { LitElement, html, css } = require('lit')

class TitleScreen extends LitElement {
  static get styles () {
    return css`
      .minecraft {
        position: absolute;
        top: 30px;
        left: 50%;
        transform: translateX(-50%);
        text-align: center;
      }

      .logo {
        font-family: 'Courier New', monospace;
        font-weight: 900;
        font-size: 48px;
        letter-spacing: 0.12em;
        color: #fff;
        text-shadow: 0 0 18px rgba(34,197,94,.8), 0 0 60px rgba(34,197,94,.4), 3px 3px 0 #062;
        user-select: none;
      }

      .logo em {
        font-style: normal;
        color: #22c55e;
      }

      .edition {
        display: block;
        margin-top: 4px;
        font-family: 'Courier New', monospace;
        font-size: 11px;
        letter-spacing: 0.4em;
        color: #9a9aa5;
      }

      .splash {
        position: absolute;
        top: 32px;
        left: 227px;
        color: #ff0;
        transform: translate(-50%, -50%) rotateZ(-20deg) scale(1);
        width: max-content;
        text-shadow: 1px 1px #220;
        font-size: 10px;
        animation: splashAnim 400ms infinite alternate linear;
      }

      @keyframes splashAnim {
        to {
           transform: translate(-50%, -50%) rotateZ(-20deg) scale(1.07);
        }
      }

      .menu {
        display: flex;
        flex-direction: column;
        gap: 4px 0;
        position: absolute;
        top: calc(25% + 48px);
        left: 50%;
        width: 200px;
        transform: translate(-50%);
      }

      .menu-row {
        display: flex;
        flex-direction: row;
        gap: 0 4px;
        width: 100%;
      }

      .bottom-info {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        position: absolute;
        bottom: -1px;
        left: 1px;
        width: calc(100% - 2px);
        color: white;
        text-shadow: 1px 1px #222;
        font-size: 10px;
      }
    `
  }

  render () {
    return html`
      <div class="minecraft">
        <div class="logo">LUX<em>_WEB</em></div>
        <span class="edition">BROWSER EDITION</span>
        <span class="splash">Play right in your browser!</span>
      </div>

      <div class="menu">
        <pmui-button pmui-width="200px" pmui-label="Play" @pmui-click=${() => displayScreen(this, document.getElementById('play-screen'))}></pmui-button>
        <pmui-button pmui-width="200px" pmui-label="Options" @pmui-click=${() => displayScreen(this, document.getElementById('options-screen'))}></pmui-button>
        <div class="menu-row">
          <pmui-button pmui-width="98px" pmui-label="Lux Mods" @pmui-click=${() => openURL('https://github.com/luxwalls/luxmods')}></pmui-button>
          <pmui-button pmui-width="98px" pmui-label="Source" @pmui-click=${() => openURL('https://github.com/luxwalls/prismarine-web-client')}></pmui-button>
        </div>
      </div>

      <div class="bottom-info">
        <span>Lux Web Client</span>
        <span>Built on Prismarine Web Client (MIT)</span>
      </div>
    `
  }
}

window.customElements.define('pmui-titlescreen', TitleScreen)
