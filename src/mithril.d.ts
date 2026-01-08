declare module 'mithril' {
  export interface Vnode<Attrs = {}, State = {}> {
    tag: string | Component<Attrs, State>;
    attrs: Attrs;
    children?: Vnode.DOMChildren;
    state?: State;
    key?: string | number;
    dom?: Node;
  }

  export namespace Vnode {
    type DOMChildren = string | number | null | undefined | Vnode<any, any> | Array<string | number | Vnode<any, any>>;
  }

  export interface Component<Attrs = {}, State = {}> {
    oninit?(vnode: Vnode<Attrs, State>): void;
    oncreate?(vnode: Vnode<Attrs, State>): void;
    onupdate?(vnode: Vnode<Attrs, State>): void;
    onbeforeremove?(vnode: Vnode<Attrs, State>): Promise<any> | void;
    onremove?(vnode: Vnode<Attrs, State>): void;
    view(vnode: Vnode<Attrs, State>): Vnode<any, any> | Vnode<any, any>[] | null | void;
  }

  interface MithrilStatic {
    (selector: string | Component<any, any>, attrs?: any, ...children: any[]): Vnode<any, any>;
    (selector: string | Component<any, any>, ...children: any[]): Vnode<any, any>;
    mount(element: Element, component: Component<any, any>): void;
    redraw(): void;
  }

  const m: MithrilStatic & {
    Vnode: {
      new <Attrs = {}, State = {}>(): Vnode<Attrs, State>;
    };
  };
  export default m;
  export { Vnode };
}

