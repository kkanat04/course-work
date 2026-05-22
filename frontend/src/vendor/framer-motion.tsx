/* eslint-disable react-refresh/only-export-components */
import { createElement, forwardRef, type HTMLAttributes, type ReactNode } from 'react';

type MotionOnlyProps = {
  animate?: unknown;
  custom?: unknown;
  exit?: unknown;
  initial?: unknown;
  layout?: unknown;
  transition?: unknown;
  variants?: unknown;
  whileHover?: unknown;
  whileTap?: unknown;
};

type MotionProps<T extends HTMLElement> = HTMLAttributes<T> & MotionOnlyProps;

const motionProps = new Set([
  'animate',
  'custom',
  'exit',
  'initial',
  'layout',
  'transition',
  'variants',
  'whileHover',
  'whileTap',
]);

const createMotionElement = <T extends HTMLElement>(tag: string) =>
  forwardRef<T, MotionProps<T>>((props, ref) => {
    const domProps = Object.fromEntries(
      Object.entries(props).filter(([key]) => !motionProps.has(key)),
    );

    return createElement(tag, { ...domProps, ref });
  });

export const motion = {
  aside: createMotionElement<HTMLElement>('aside'),
  button: createMotionElement<HTMLButtonElement>('button'),
  div: createMotionElement<HTMLDivElement>('div'),
  form: createMotionElement<HTMLFormElement>('form'),
  header: createMotionElement<HTMLElement>('header'),
  main: createMotionElement<HTMLElement>('main'),
  nav: createMotionElement<HTMLElement>('nav'),
  section: createMotionElement<HTMLElement>('section'),
  tbody: createMotionElement<HTMLTableSectionElement>('tbody'),
  tr: createMotionElement<HTMLTableRowElement>('tr'),
};

export const AnimatePresence = ({ children }: { children: ReactNode }) => <>{children}</>;
