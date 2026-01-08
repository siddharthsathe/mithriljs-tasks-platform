import './style.css'
import m from 'mithril'
import { App } from './components/App'

// Mount the Mithril app (data will be loaded in App.oninit)
m.mount(document.querySelector<HTMLDivElement>('#app')!, App)
