import React from 'react';
import ReactDOM from 'react-dom';
import * as ReactDOMClient from 'react-dom/client';
// The design system reads React from window (it is also published as a standalone bundle).
window.React = React;
window.ReactDOM = Object.assign({}, ReactDOM, ReactDOMClient);
await import('./design-system/index.js');
await import('./prototype/runtime.js');
