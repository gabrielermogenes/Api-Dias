import { createRoot } from 'react-dom/client';
import GooeyNav from './GooeyNav.jsx';
import GlideSelect from './GlideSelect.jsx';
import SlingButton from './SlingButton.jsx';
import Antigravity from './Antigravity.jsx';
import { HugeiconsIcon } from '@hugeicons/react';
import { Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons';

const ICONS = { sun: Sun03Icon, moon: Moon02Icon };

function mountGooeyNav(target, props = {}) {
  const nav = typeof target === 'string' ? document.querySelector(target) : target;
  if (!nav) return null;

  const items = Array.from(nav.querySelectorAll('a')).map(link => ({
    label: link.textContent.trim(),
    href: link.getAttribute('href') || '#'
  }));

  const container = document.createElement('div');
  container.className = 'gooey-nav-mount';
  nav.replaceWith(container);

  const root = createRoot(container);
  let current = props;
  const render = () => root.render(<GooeyNav items={items} className={nav.className} {...current} />);
  render();

  return {
    update(next = {}) {
      current = { ...current, ...next };
      render();
    },
    unmount() {
      root.unmount();
      container.replaceWith(nav);
    }
  };
}

function mountGlideSelect(target, props = {}) {
  const select = typeof target === 'string' ? document.querySelector(target) : target;
  if (!select) return null;

  const options = Array.from(select.options).map(option => ({
    value: option.value,
    label: option.textContent.trim(),
    ...(option.dataset.tag ? { tag: option.dataset.tag } : {})
  }));

  const label = select.id ? document.querySelector(`label[for="${select.id}"]`) : null;
  const ariaLabel = props.ariaLabel || (label ? label.textContent.replace(/:\s*$/, '').trim() : select.name);

  const container = document.createElement('div');
  container.className = 'glide-select-mount';
  select.after(container);
  select.hidden = true;

  const onLabelClick = event => {
    event.preventDefault();
    container.querySelector('.glide-select__trigger')?.focus();
  };
  label?.addEventListener('click', onLabelClick);

  const { onChange, ...rest } = props;
  const handleChange = (value, option) => {
    select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    onChange?.(value, option);
  };

  const root = createRoot(container);
  root.render(
    <GlideSelect
      options={options}
      defaultValue={select.value}
      ariaLabel={ariaLabel}
      onChange={handleChange}
      {...rest}
    />
  );

  return {
    unmount() {
      root.unmount();
      container.remove();
      select.hidden = false;
      label?.removeEventListener('click', onLabelClick);
    }
  };
}

function mountSlingButton(target, props = {}) {
  const container = typeof target === 'string' ? document.querySelector(target) : target;
  if (!container) return null;

  const root = createRoot(container);
  let current = props;
  const render = () => {
    const { icon, ...rest } = current;
    const size = rest.size ?? 56;
    root.render(
      <SlingButton {...rest}>
        {ICONS[icon] ? <HugeiconsIcon icon={ICONS[icon]} size={Math.round(size * 0.4)} strokeWidth={2.2} /> : undefined}
      </SlingButton>
    );
  };
  render();

  return {
    update(next = {}) {
      current = { ...current, ...next };
      render();
    },
    unmount() {
      root.unmount();
    }
  };
}

function mountAntigravity(target, props = {}) {
  const container = typeof target === 'string' ? document.querySelector(target) : target;
  if (!container) return null;

  const root = createRoot(container);
  let current = props;
  const render = () => root.render(<Antigravity {...current} />);
  render();

  return {
    update(next = {}) {
      current = { ...current, ...next };
      render();
    },
    unmount() {
      root.unmount();
    }
  };
}

window.mountGooeyNav = mountGooeyNav;
window.mountGlideSelect = mountGlideSelect;
window.mountSlingButton = mountSlingButton;
window.mountAntigravity = mountAntigravity;
