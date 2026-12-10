# modular-ui-kit-react

[![NPM Version](https://img.shields.io/npm/v/modular-ui-kit-react?color=42b883)](https://www.npmjs.com/package/modular-ui-kit-react)
[![NPM Downloads](https://img.shields.io/npm/dm/modular-ui-kit-react?color=35495e)](https://www.npmjs.com/package/modular-ui-kit-react)
[![GitHub Clones](https://img.shields.io/badge/dynamic/json?color=success&label=Clone&query=count&url=https://gist.githubusercontent.com/eugenia-vitinschii/e3f532a4d6ca634ade757fa0cea0aea9/raw/clone.json&logo=github)](https://github.com/MShawon/github-clone-count-badge)

*Modular UI Kit React* A lightweight, modular React component library powered by SASS and unified design tokens. Built for seamless developer experience and modern web UI consistency.
_________

```import 'modular-ui-kit-react/modular-ui-kit-react.css'```


### 🔵 MukText 🔵
A flexible typography component designed to render consistent text elements (p, h1–h6, span, a, etc.) with standardized styling and semantic control via the as polymorphic prop.

#### Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `as` | `ElementType` | `'p'` | Polymorphic prop. The underlying HTML element or React component to render (`'p'`, `'h1'`–`'h6'`, `'span'`, `'a'`, etc.). |
| `type` | `UITextType` | `'muk-body-text'` | Applies typography preset styles (`muk-heading`, `muk-subheading`, `muk-body-text`, `muk-caption`). |
| `variant` | `UITextVariant` | `'secondary'` | Sets the text color theme (`primary`, `secondary`, `danger`, `warning`, `muted`). |
| `align` | `UITextAlign` | `'left'` | Text alignment (`left`, `center`, `right`). |
| `children` | `ReactNode` | — | Text or elements to be rendered inside the component. |

#### Usage Example

```ts
import { MukText } from 'modular-ui-kit-react';

// Heading
<MukText as="h1" type="muk-heading" variant="primary">
  Main Header
</MukText>

// Interactive Link
<MukText as="a" href="https://example.com" variant="primary">
  Read More
</MukText>

```

_________

### 🔵 MukButton 🔵
A customizable button component that supports various visual variants, sizes, and states (including dynamic loading indicators and disability). It extends standard HTML button attributes and seamlessly handles async states.

#### MukButton Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `UIButtonVariant` | `'primary'` | Visual style preset (`primary`, `secondary`, `danger`, `warning`, etc.). |
| `size` | `UISize` | `'lg'` | Button size dimensions (`sm`, `md`, `lg`). |
| `type` | `UIButtonType` | `'button'` | Native HTML button type (`button`, `submit`, `reset`). |
| `loading` | `boolean` | `false` | Displays a loading spinner and disables user interaction. |
| `disabled` | `boolean` | `false` | Disables the button and prevents click events. |
| `children` | `ReactNode` | — | Button label, icon, or nested content. |


_______

### 🔵 MukIconButton 🔵
An extension of the standard button component optimized for icon-first or icon-with-text layouts. It supports standard button variants, states, and sizes, with a dedicated slot for icons (children) and an optional text slot (text), automatically applying the has-text state class when label content is present.


#### MukIconButton Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | — | Primary slot for the SVG icon or visual content. |
| `text` | `ReactNode` | — | Optional slot for text label next to the icon. Triggers `has-text` class when provided. |
| `variant` | `UIButtonVariant` | `'primary'` | Visual style preset (`primary`, `secondary`, `danger`, `warning`, etc.). |
| `size` | `UISize` | `'lg'` | Button size dimensions (`sm`, `md`, `lg`). |
| `type` | `UIButtonType` | `'button'` | Native HTML button type (`button`, `submit`, `reset`). |
| `loading` | `boolean` | `false` | Displays a loading spinner and disables user interaction. |
| `disabled` | `boolean` | `false` | Disables the button and prevents click events. |
| `ariaLabel` | `string \| number` | — | Accessible label for screen readers (recommended when using icon-only mode). |

_________

### 🔵 MukInput 🔵
A flexible and accessible text input component that supports floating labels, error/hint messages, and an optional built-in password visibility toggle. It extends native input attributes and seamlessly handles custom change events and validation states.

#### MukInput Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `value` | `string \| number` | `''` | The current value of the input (controlled component state). |
| `onChange` | `(value: string) => void` | — | Callback function triggered when the input value changes. |
| `label` | `string` | — | Top floating label displayed above the input field. |
| `placeholder` | `string` | — | Placeholder text shown when the input is empty. |
| `hint` | `string` | — | Helper text displayed below the input (hidden if an error is present). |
| `error` | `string` | — | Error message string. Applies `is-error` style and takes precedence over hint. |
| `type` | `UIInputType` | `'text'` | Native HTML input type (`text`, `password`, `email`, etc.). |
| `showPasswordToggle` | `boolean` | `true` | Automatically adds a show/hide eye icon button when `type="password"`. |
| `id` | `string` | `useId()` | Unique identifier for the input, automatically generated if not provided. |
| `disabled` | `boolean` | `false` | Disables user interaction and applies disabled styles. |
| `autoComplete` | `string` | — | Native autocomplete attribute for browser autofill. |

_________

### 🔵 MukCheckbox 🔵

An accessible and customizable checkbox component with a custom visual box, flexible label positioning, and support for error and hint validation states. It handles boolean states (checked/unchecked) seamlessly while maintaining native HTML input accessibility (aria-invalid, aria-describedby).


#### MukCheckbox Props 

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `value` | `boolean` | `false` | Controls the checked state of the checkbox (`true` for checked, `false` for unchecked). |
| `onChange` | `(value: boolean) => void` | — | Callback function triggered when the state toggles, returning the new boolean value. |
| `label` | `string` | — | Side label text displayed next to the checkbox. |
| `hint` | `string` | — | Helper text displayed below the checkbox (hidden if an error is present). |
| `error` | `string` | — | Error message string. Applies `is-error` style and takes precedence over hint. |
| `id` | `string` | `useId()` | Unique identifier for the input, automatically generated if not provided. |
| `disabled` | `boolean` | `false` | Disables user interaction and applies disabled visual styles. |
_________

### 🔵 MukRadio 🔵

An accessible and customizable radio button component designed to work seamlessly within group selections. It supports custom selection states, side labels, and built-in error/hint validation messages, while fully respecting native HTML radio accessibility standards (aria-invalid, aria-describedby).


#### MukRadio Props 

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `value` | `string \| number \| boolean` | *Required* | The unique value associated with this specific radio button. |
| `selectedValue` | `string \| number \| boolean \| null` | — | The currently selected value of the entire radio group (used to determine `checked` state). |
| `onChange` | `(value: string \| number \| boolean) => void` | — | Callback function triggered when selected, returning this button's value. |
| `label` | `string` | — | Side label text displayed next to the radio circle. |
| `name` | `string` | — | Native HTML `name` attribute to group radio buttons together. |
| `hint` | `string` | — | Helper text displayed below the radio (hidden if an error is present). |
| `error` | `string` | — | Error message string. Applies `is-error` style and takes precedence over hint. |
| `id` | `string` | `useId()` | Unique identifier for the input, automatically generated if not provided. |
| `disabled` | `boolean` | `false` | Disables user interaction and applies disabled visual styles. |

_________

### 🔵 MukSelect 🔵

An accessible dropdown select component built over the native HTML `<select>` element. It accepts a list of options, supports custom placeholders, labels, built-in validation states (errors and hints), and maintains full accessibility standards (aria-invalid, aria-describedby).

#### MukSelect Props 

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `value` | `string \| number` | `''` | The currently selected option value (controlled state). |
| `onChange` | `(value: string) => void` | — | Callback function triggered when a new option is selected. |
| `options` | `MukSelectOption[]` | `[]` | Array of option objects (`{ value: string \| number, label: string }`). |
| `label` | `string` | — | Label displayed above the select element. |
| `placeholder` | `string` | — | Default unselectable option text shown when no value is selected. |
| `hint` | `string` | — | Helper text displayed below the select (hidden if an error is present). |
| `error` | `string` | — | Error message string. Applies `is-error` style and takes precedence over hint. |
| `id` | `string` | `useId()` | Unique identifier for the select, automatically generated if not provided. |
| `disabled` | `boolean` | `false` | Disables user interaction and applies disabled visual styles. |

_________

### 🔵 MukTextarea 🔵

A flexible and accessible multi-line text input component built over the native HTML `<textarea>`. It supports custom rows, auto-generated unique IDs, top labels, and built-in error/hint validation states while maintaining strict accessibility standards (`aria-invalid`, `aria-describedby`).

#### MukTextarea Props 

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `value` | `string \| number` | `''` | The current text value of the textarea (controlled component state). |
| `onChange` | `(value: string) => void` | — | Callback function triggered when the text changes, returning the new string. |
| `label` | `string` | — | Label displayed above the textarea element. |
| `placeholder` | `string` | — | Placeholder text shown when the textarea is empty. |
| `rows` | `number` | `6` | Number of visible text lines for the textarea control. |
| `hint` | `string` | — | Helper text displayed below the textarea (hidden if an error is present). |
| `error` | `string` | — | Error message string. Applies `is-error` style and takes precedence over hint. |
| `id` | `string` | `useId()` | Unique identifier for the textarea, automatically generated if not provided. |
| `disabled` | `boolean` | `false` | Disables user interaction and applies disabled visual styles. |

_________

### 🔵 MukEmptyState 🔵

A dedicated feedback component designed to display empty data states, missing content, or search results that yielded no matches. It supports customizable titles, descriptions, sizing constraints, visual variants, and a custom action slot for user recovery actions (such as buttons or links).


#### MukEmptyState Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` | `string` | `"No data available"` | The main heading of the empty state (rendered as an `h3` subheading). |
| `description` | `string` | `"There is nothing to display here at the moment. Please try refreshing the page"` | Explanatory text guiding the user on what happened or what to do next. |
| `variant` | `UIEmptyStateVariant` | `'secondary'` | Visual style preset (`secondary`, `primary`). |
| `width` | `string \| number` | — | Component width (handled by `formatSize`, supports numbers for `px` or string values like `"100%"`). |
| `height` | `string \| number` | — | Component height (also handled via `formatSize`). |
| `action` | `ReactNode` | — | Slot for interactive actions (e.g., a "Create Project" or "Refresh" button). |


_________

### 🔵 MukErrorState 🔵

A dedicated feedback component designed to handle error states, failed data fetching, or system crashes gracefully. It supports customizable titles, descriptions, sizing constraints, and a custom action slot for recovery operations (such as a "Retry" or "Reload" button).

#### MukErrorState Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` | `string` | `"Oops! Something went wrong"` | The main error heading (rendered as a centered danger subheading `h3`). |
| `description` | `string` | `"Failed to fetch data. Please try again."` | Explanatory text guiding the user on the failure and potential recovery. |
| `width` | `string \| number` | — | Component width (handled by `formatSize`, supports numbers for `px` or string values like `"100%"`). |
| `height` | `string \| number` | — | Component height (also handled via `formatSize`). |
| `action` | `ReactNode` | — | Slot for interactive recovery actions (e.g., a "Retry" button). |

_________

### 🔵 MukSkeleton 🔵

A lightweight loading placeholder component designed to mimic the layout of actual content while data is being fetched. It supports different preset shapes (`text`, `circle`, `rectangular`), custom sizing constraints, and an optional animation shimmer effect.

#### MukSkeleton Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `type` | `UISkeletonType` | `'text'` | Preset visual shape (`'text'`, `'circle'`, `'rectangular'`). Automatically matches `width` and `height` if set to `'circle'`. |
| `shimmer` | `boolean` | `true` | Enables or disables the glowing loading animation effect. |
| `width` | `string \| number` | — | Explicit width of the skeleton (supports numbers for `px` or custom CSS values like `"100%"`). |
| `height` | `string \| number` | — | Explicit height of the skeleton. |

_________

### 🔵 MukBadge 🔵
A compact status and indicator component used to highlight metadata, counts, or categorical states. It supports multiple visual variants, predefined sizing options, custom icon slots for SVGs or React elements, and automatic text styling via `MukText`.

#### MukBadge Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `UITextVariant` | `'primary'` | Visual style preset (`primary`, `secondary`, `danger`, `warning`, `success`, `muted`). |
| `size` | `UISize` | `'md'` | Component size scale (`'sm'`, `'md'`, `'lg'`). |
| `text` | `ReactNode` | — | The text content displayed inside the badge. |
| `icon` | `ReactNode` | — | Optional slot for an icon (SVG, graphic, or icon component) rendered before the text. |

_________

### 🔵 MukToast 🔵

A lightweight, decoupled notification system built using the **Observer (Subscription) Pattern**. It allows you to trigger toast notifications imperatively from anywhere in your application (components, handlers, or utility functions) without needing global state providers.

Add `MukToastContainer` at the App Root
Place the `<MukToastContainer />` once inside your top-level component (e.g., `App.tsx` or `layout.tsx`). You **do not** need to render individual toasts manually.

#### MukToast Props

| Prop | Type | Default | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `toast` | `Toast` | — | **Yes** | Toast data object containing `id`, `message`, `variant`, and `duration`. |
| `toast.id` | `string` | — | **Yes** | Unique identifier generated for the toast instance. |
| `toast.message` | `string` | — | **Yes** | Text content displayed inside the toast notification. |
| `toast.variant` | `UIVariant` | `'secondary'` | No | Visual style variant (`'primary'`, `'secondary'`, `'success'`, `'warning'`, `'danger'`). |
| `toast.duration` | `number` | `3000` | No | Auto-dismiss countdown timer duration in milliseconds. |

_________

### 🔵 MukModal 🔵

A portal-based modal dialog component rendered directly into `document.body` via React's `createPortal`. It supports backdrop click dismissal, `Escape` key closing, automatic body scroll locking, and customizable slots via `ReactNode` props.

#### MukModal Props

| Prop | Type | Default | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `open` | `boolean` | — | **Yes** | Controls the visibility state of the modal dialog. |
| `onClose` | `() => void` | — | **Yes** | Callback function triggered when the modal requests to close (backdrop click or `Escape` key). |
| `title` | `string` | `undefined` | No | Optional header title rendered at the top of the modal. |
| `variant` | `UIVariant` | `'secondary'` | No | Visual theme variant (`'primary'`, `'secondary'`, `'success'`, `'warning'`, `'danger'`). |
| `content` | `React.ReactNode` | `undefined` | No | Main body content rendered inside the modal container. |
| `actions` | `React.ReactNode` | `undefined` | No | Footer slot for action buttons (e.g., Confirm, Cancel). |


_________

### 🔵 MukCommentItem 🔵

A comment display component featuring a three-tier avatar fallback (custom React node -> image URL -> default SVG placeholder), optional author profile link, metadata subtitle, comment body, and custom action slots. Also forwards all standard HTML `<div>` attributes (`className`, `style`, `id`, `data-*`, etc.).

#### MukCommentItem Props

| Prop | Type | Default | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | — | Yes | Display name of the comment author (also used as `alt` text when `avatarSrc` is provided). |
| `created` | `string` | — | Yes | Formatted timestamp or relative date string (e.g., `'2 hours ago'`). |
| `text` | `string` | `undefined` | No | Main text content of the comment. |
| `about` | `string` | `undefined` | No | Optional secondary metadata or author role/subtitle displayed below the header. |
| `avatarSrc` | `string` | `undefined` | No | URL for the author's avatar image. Used if `avatar` node is not provided. |
| `avatar` | `React.ReactNode` | `undefined` | No | Custom avatar element taking priority over `avatarSrc`. |
| `authorProfile` | `string \| object` | `undefined` | No | Profile URL or route target; renders the author's name as an anchor (`<a>`) when provided. |
| `actions` | `React.ReactNode` | `undefined` | No | Slot for custom action elements (e.g., reply, edit, or delete buttons) at the bottom of the comment. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | — | No | Standard HTML `<div>` attributes (e.g., `className`, `style`, `id`) forwarded directly to the root container. |

_________

### 🔵 MukCommentForm 🔵

A controlled comment submission form component with built-in validation, keyboard shortcut support (`Ctrl + Enter` / `Cmd + Enter`), loading and disabled states, accessibility attributes (`aria-label`, `aria-busy`), and a three-tier avatar fallback system (custom React node -> image URL -> default SVG placeholder). Also forwards all standard HTML `<form>` attributes (`className`, `style`, `id`, `data-*`, etc.).

#### MukCommentForm Props

| Prop | Type | Default | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `avatarSrc` | `string` | `undefined` | No | URL for the current user's avatar image. Used if `avatar` node is not provided. |
| `avatarAlt` | `string` | `'User avatar'` | No | Alternative text for the avatar image rendered via `avatarSrc`. |
| `avatar` | `React.ReactNode` | `undefined` | No | Custom avatar element (e.g., custom `<img />`, badge, or initials) taking priority over `avatarSrc`. |
| `placeholder` | `string` | `'Type ...'` | No | Placeholder text displayed inside the comment textarea. |
| `ariaLabel` | `string` | `'Write a comment'` | No | Accessible label (`aria-label`) for the comment textarea field. |
| `submitLabel` | `string` | `'Send comment'` | No | Accessible label (`aria-label`) for the icon-only submit button. |
| `disabled` | `boolean` | `false` | No | Disables the textarea and submit button. |
| `loading` | `boolean` | `false` | No | Shows a loading spinner on the submit button, sets `aria-busy="true"` on the form, and disables interaction during submission. |
| `resetOnSubmit` | `boolean` | `true` | No | Automatically clears the textarea input after a successful submission. |
| `onSubmit` | `(payload: { content: string }) => void` | `undefined` | No | Callback triggered upon valid form submission via button click or `Ctrl/Cmd + Enter`, receiving the trimmed comment text. |
| `...rest` | `Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit'>` | — | No | Standard HTML form attributes (e.g., `className`, `style`, `id`) forwarded directly to the root `<form>` element. |

_________

_________

### 🔵 MukMetricCard 🔵

A dashboard KPI card component designed to display key metrics with automatic trend calculation, directional indicator badges, invert logic for negative-is-good metrics (such as bounce or error rates), custom icon support, and built-in skeleton loading states.

#### MukMetricCard Props

| Prop | Type | Default | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | — | Yes | The label or title of the metric displayed above the value. |
| `value` | `string \| null` | — | Yes | The primary metric figure or formatted value to display. |
| `change` | `number \| null` | `undefined` | No | Percentage change value used to automatically determine the trend status (`success`, `danger`, or `neutral`) and directional arrow. |
| `changePeriod` | `string` | `undefined` | No | Descriptive timeframe label accompanying the change badge (e.g., `'vs last month'`). |
| `invert` | `boolean` | `false` | No | Inverts the trend color logic so that positive changes render as `danger` and negative changes render as `success`. |
| `loading` | `boolean` | `false` | No | Replaces the value, change badge, and period text with skeleton placeholders while data is being fetched. |
| `icon` | `React.ReactNode` | Default SVG icon | No | Custom icon element rendered in the top-right corner of the card, overriding the default fallback icon. |

_________

### 🔵 MukPagination 🔵

A responsive pagination component that automatically calculates page ranges with ellipsis truncation for large page counts, provides previous/next navigation controls, and adapts cleanly between desktop page buttons and a compact mobile page indicator.

#### MukPaginatio Props

| Prop | Type | Default | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | — | Yes | The currently active page number (1-indexed). |
| `totalPages` | `number` | — | Yes | The total number of available pages. |
| `onChange` | `(page: number) => void` | `undefined` | No | Callback fired when the user selects a new page or clicks the previous/next buttons. |
_________

### 🔵 MukBreadcrumbs 🔵

A navigation breadcrumb trail component that renders the current page hierarchy with router links, a back-navigation icon button, and automatic hiding on the root path (`/`).

#### MukBreadcrumbs Props

| Prop | Type | Default | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `items` | `BreadcrumbItem[]` | — | Yes | Ordered array of breadcrumb objects (`{ label: string; to: string }`) representing the navigation path. |

_________

### 🔵 MukChart 🔵

A responsive data visualization wrapper built on Chart.js that supports multiple chart types and automatically handles loading skeletons and empty data states.

#### MukChart Props

| Prop | Type | Default | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `data` | `ChartData \| null` | — | Yes | Chart.js data object containing labels and datasets to render. |
| `title` | `string` | `undefined` | No | Optional heading text displayed above the chart container. |
| `type` | `ChartType` | `'bar'` | No | Type of chart to render (`'bar'`, `'line'`, `'pie'`, `'doughnut'`, etc.). |
| `options` | `ChartOptions` | `undefined` | No | Custom Chart.js configuration options merged with responsive defaults. |
| `height` | `string \| number` | `'300px'` | No | Height of the chart wrapper, loading skeleton, and empty state container. |
| `loading` | `boolean` | `false` | No | Displays a full-size skeleton placeholder while chart data is loading. |
| `emptyText` | `string` | `'No data available'` | No | Message displayed inside the empty state when no dataset values are provided. |