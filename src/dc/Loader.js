/* Imported from the design canvas artboard Loader.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Loader.html?raw';

class Component extends DCLogic {
  constructor(props) { super(props); this.state = { out: false, show: true }; }
  componentDidMount() { this.run(); }
  componentWillUnmount() { clearTimeout(this.t1); clearTimeout(this.t2); }
  run() {
    clearTimeout(this.t1); clearTimeout(this.t2);
    this.t1 = setTimeout(() => this.setState({ out: true }), 1900);
    this.t2 = setTimeout(() => { if (this.props.onDone) this.props.onDone(); else { this.setState({ show: false }); this.t1 = setTimeout(() => { this.setState({ show: true, out: false }); this.run(); }, 80); } }, 2600);
  }
  renderVals() {
    return { show: this.state.show, cls: 'ld' + (this.state.out ? ' out' : ''), skip: () => { clearTimeout(this.t1); clearTimeout(this.t2); this.setState({ out: true }); this.t2 = setTimeout(() => { if (this.props.onDone) this.props.onDone(); }, 600); } };
  }
}

export default define('Loader', tpl, Component, {});
