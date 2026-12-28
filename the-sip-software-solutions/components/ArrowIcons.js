function ArrowIcon({ className = "", children }) {
  return (
    <svg
      className={`icon-arrow ${className}`.trim()}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function ArrowUpRight() {
  return (
    <ArrowIcon className="icon-arrow-up-right">
      <path d="M4.35 11.65 11.65 4.35" vectorEffect="non-scaling-stroke" />
      <path d="M6.2 4.35h5.45v5.45" vectorEffect="non-scaling-stroke" />
    </ArrowIcon>
  );
}

export function ArrowDown() {
  return (
    <ArrowIcon className="icon-arrow-down">
      <path d="M8 3.4v9.2" vectorEffect="non-scaling-stroke" />
      <path d="M4.45 8.85 8 12.6l3.55-3.75" vectorEffect="non-scaling-stroke" />
    </ArrowIcon>
  );
}

export function ArrowRight() {
  return (
    <ArrowIcon className="icon-arrow-right">
      <path d="M3.4 8h9.2" vectorEffect="non-scaling-stroke" />
      <path d="M8.85 4.45 12.6 8l-3.75 3.55" vectorEffect="non-scaling-stroke" />
    </ArrowIcon>
  );
}

export function ArrowLeft() {
  return (
    <ArrowIcon className="icon-arrow-left">
      <path d="M12.6 8H3.4" vectorEffect="non-scaling-stroke" />
      <path d="M7.15 4.45 3.4 8l3.75 3.55" vectorEffect="non-scaling-stroke" />
    </ArrowIcon>
  );
}

const icons = {
  "up-right": ArrowUpRight,
  down: ArrowDown,
  right: ArrowRight,
  left: ArrowLeft,
};

function textFromChildren(children) {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children) && children.every((child) => typeof child === "string" || typeof child === "number")) {
    return children.join("");
  }
  return null;
}

export function ArrowText({ children, direction = "up-right" }) {
  const Icon = icons[direction] || ArrowUpRight;
  const text = textFromChildren(children);

  if (text == null) {
    if (direction === "left") {
      return (
        <span className="arrow-text">
          <Icon />
          <span className="arrow-label">{children}</span>
        </span>
      );
    }
    return (
      <span className="arrow-text">
        <span className="arrow-label">{children}</span>
        <Icon />
      </span>
    );
  }

  const normalized = text.replace(/\s+/g, " ").trim();

  if (direction === "left") {
    const firstSpace = normalized.indexOf(" ");
    const first = firstSpace === -1 ? normalized : normalized.slice(0, firstSpace);
    const rest = firstSpace === -1 ? "" : normalized.slice(firstSpace);
    return (
      <span className="arrow-text">
        <span className="arrow-keep">
          <Icon />
          <span className="arrow-label">{first}</span>
        </span>
        {rest ? <span className="arrow-label">{rest}</span> : null}
      </span>
    );
  }

  const lastSpace = normalized.lastIndexOf(" ");
  const lead = lastSpace === -1 ? "" : normalized.slice(0, lastSpace + 1);
  const last = lastSpace === -1 ? normalized : normalized.slice(lastSpace + 1);

  return (
    <span className="arrow-text">
      {lead ? <span className="arrow-label">{lead}</span> : null}
      <span className="arrow-keep">
        <span className="arrow-label">{last}</span>
        <Icon />
      </span>
    </span>
  );
}
