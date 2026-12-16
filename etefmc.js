(function () {
  'use strict';

  class DCLogic {
    constructor(props) {
      this.props = props || {};
      this.state = {};
    }
    setState(update) {
      const patch = typeof update === 'function' ? update(this.state, this.props) : update;
      this.state = Object.assign({}, this.state, patch);
      render();
    }
  }

class Component extends DCLogic {
  constructor(...args) {
    super(...args);
    this.state = { claro: false, on: false, vin: 9, r2: 20, rp: 350, ga: false, gb: false, gOr: false, rc: 10, tt: 1, btn: false };
  }
  renderVals() {
    const s = this.state;
    const accent = this.props.accent ?? '#2ee6a6';
    const shade = (h, f) => {
      const n = parseInt(h.slice(1), 16);
      return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((c) => Math.round(c * f).toString(16).padStart(2, '0')).join('');
    };
    const light = {
      bg: '#f5f7fb', panel: '#eaf0f8', surface: '#ffffff', border: 'rgba(15,23,42,.09)', border2: 'rgba(15,23,42,.18)',
      text: '#0b1220', body: '#43506a', muted: '#5b6786', pill: '#26324a', dots: '#cfd9ea', dot: shade(accent, 0.5),
      chip: '#1e2a44', contact: '#ffffff', code: '#ffffff', ink: shade(accent, 0.5)
    };
    const dark = {
      bg: '#0a0f1c', panel: '#0c1424', surface: '#0f1930', border: 'rgba(255,255,255,.08)', border2: 'rgba(255,255,255,.14)',
      text: '#f5f8ff', body: '#a9b4c8', muted: '#8593ab', pill: '#cdd6e6', dots: '#1f2d47', dot: '#c8fff0',
      chip: '#0e1a30', contact: '#0e1830', code: '#0a1222', ink: accent
    };
    const T = s.claro ? light : dark;
    const fmt = (x, d) => x.toFixed(d).replace('.', ',');
    const vout = (s.vin * s.r2) / (10 + s.r2);
    const imA = 7000 / s.rp;
    const out4 = s.gOr ? (s.ga || s.gb) : (s.ga && s.gb);
    const tau5 = s.rc * 0.1;
    const vc5 = 9 * (1 - Math.exp(-s.tt / tau5));
    const ratio5 = vc5 / 9;
    const barH5 = 130 * ratio5;
    return {
      ...T,
      accent,
      temaBtn: s.claro ? 'Modo escuro' : 'Modo claro',
      toggleTema: () => this.setState((p) => ({ claro: !p.claro })),
      swBtn: s.on ? 'Abrir interruptor' : 'Fechar interruptor',
      toggleSw: () => this.setState((p) => ({ on: !p.on })),
      iAtual: s.on ? '20 mA' : '0 mA',
      leverD: s.on ? 'M130 40L200 40' : 'M130 40L176 22',
      flowOp: s.on ? 1 : 0,
      ledOp: s.on ? 0.6 : 0,
      ledFill: s.on ? '#ffb347' : 'var(--panel)',
      vin: s.vin,
      setVin: (e) => this.setState({ vin: parseFloat(e.target.value) }),
      vinTxt: fmt(s.vin, 1) + ' V',
      r2: s.r2,
      setR2: (e) => this.setState({ r2: parseFloat(e.target.value) }),
      r2Txt: s.r2 + ' kΩ',
      voutTxt: fmt(vout, 1) + ' V',
      gaugeW: (250 * vout / s.vin).toFixed(1),
      rp: s.rp,
      setRp: (e) => this.setState({ rp: parseFloat(e.target.value) }),
      rTxt: s.rp + ' Ω',
      iTxt: Math.round(imA) + ' mA',
      glowOp: Math.min(1, Math.max(0.12, (imA - 4) / 18)).toFixed(2),
      flowDur: (s.rp / 175).toFixed(2) + 's',
      brilhoTxt: imA > 15 ? 'forte' : imA > 9 ? 'médio' : 'fraco',
      alertTxt: imA > 20 ? 'Atenção: acima de 20 mA o LED pode queimar.' : 'Corrente dentro do limite recomendado para o LED.',
      toggleGA: () => this.setState((p) => ({ ga: !p.ga })),
      toggleGB: () => this.setState((p) => ({ gb: !p.gb })),
      toggleGate: () => this.setState((p) => ({ gOr: !p.gOr })),
      aBtn: 'A = ' + (s.ga ? '1' : '0'),
      bBtn: 'B = ' + (s.gb ? '1' : '0'),
      gaFill: s.ga ? accent : 'none',
      gbFill: s.gb ? accent : 'none',
      gateTxt: s.gOr ? 'OU' : 'E',
      gateBtn: 'Porta: ' + (s.gOr ? 'OU' : 'E'),
      gateRegra: s.gOr ? 'Na porta OU, a saída vai a 1 quando A ou B (ou os dois) estão em 1.' : 'Na porta E, a saída só vai a 1 quando A e B estão ambos em 1.',
      outTxt: out4 ? '1' : '0',
      outOp: out4 ? 0.95 : 0,
      outFlowOp: out4 ? 1 : 0,
      rc: s.rc,
      setRc: (e) => this.setState({ rc: parseFloat(e.target.value) }),
      rcTxt: s.rc + ' kΩ',
      tt: s.tt,
      setTt: (e) => this.setState({ tt: parseFloat(e.target.value) }),
      ttTxt: fmt(s.tt, 1) + ' s',
      tauTxt: fmt(tau5, 1) + ' s',
      vcTxt: fmt(vc5, 1) + ' V',
      pctTxt: Math.round(ratio5 * 100) + '%',
      barY: (170 - barH5).toFixed(1),
      barH: barH5.toFixed(1),
      flowOp5: vc5 < 8.95 ? 1 : 0.25,
      toggleBtn: () => this.setState((p) => ({ btn: !p.btn })),
      btnLabel: s.btn ? 'Soltar botão' : 'Apertar botão',
      btnStateTxt: s.btn ? 'apertado' : 'solto',
      btnD: s.btn ? 'M120 130V170' : 'M120 130L146 112',
      pinBit: s.btn ? '0' : '1',
      pinFill: s.btn ? 'none' : accent,
      pinTxtFill: s.btn ? 'var(--text)' : '#04110c',
      pinVolt: s.btn ? '0 V (nível baixo)' : '5 V (nível alto)',
      flowOp6: s.btn ? 1 : 0
    };
  }
}

  const comp = new Component({});
  const HOLE = /\{\{\s*([\w$.]+)\s*\}\}/g;
  const EXACT = /^\{\{\s*([\w$.]+)\s*\}\}$/;
  const bindings = [];
  const events = [];
  let vals = {};

  function fill(tpl) {
    return tpl.replace(HOLE, (m, key) => {
      const v = vals[key];
      return v === undefined || v === null ? '' : String(v);
    });
  }

  function collect() {
    document.body.querySelectorAll('*').forEach((el) => {
      Array.from(el.attributes).forEach((attr) => {
        if (!attr.value.includes('{{')) return;
        const name = attr.name.toLowerCase();
        const exact = attr.value.trim().match(EXACT);
        if (name.startsWith('on') && exact) {
          const type = name === 'onchange' ? 'input' : name.slice(2);
          events.push({ el, type, fn: exact[1] });
          el.removeAttribute(attr.name);
        } else {
          bindings.push({ el, attr: attr.name, tpl: attr.value });
        }
      });
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue.includes('{{')) bindings.push({ node, tpl: node.nodeValue });
    }
    events.forEach((ev) => {
      ev.el.addEventListener(ev.type, (e) => {
        const fn = vals[ev.fn];
        if (typeof fn === 'function') fn(e);
      });
    });
  }

  function render() {
    vals = comp.renderVals();
    bindings.forEach((b) => {
      const text = fill(b.tpl);
      if (b.node) {
        b.node.nodeValue = text;
      } else {
        b.el.setAttribute(b.attr, text);
        if (b.attr === 'value') b.el.value = text;
      }
    });
  }

  collect();
  render();
})();
