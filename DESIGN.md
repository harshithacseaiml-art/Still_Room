# Stillroom — design direction

## First idea

Build a home-goods brand around the feeling of making a little more room for everyday rituals. Stillroom sells small-batch ceramics, useful textiles and quietly beautiful objects. The brand is warm and editorial rather than clinical or trend-led: the product and its materials should do most of the talking.

## Visual system

- **Palette:** paper `#f7f6f1`, deep moss-ink `#30362e`, clay `#a55e42`, soft stone `#dfded7`.
- **Type:** Playfair Display for expressive, human headlines; DM Sans for navigation, product details and controls.
- **Composition:** generous breathing space, fine rules, natural-light photography and slightly asymmetrical editorial layouts.
- **Voice:** clear, grounded and gently warm. Focus on useful details and the feeling of an object in daily life.
- **Photography:** interiors and objects in warm natural light, with muted colour and tactile surfaces. Current image URLs are replaceable demo assets.

## Screen sketches

### Shop — desktop

```text
┌──────────────────────────────────────────────────────────────┐
│ considered things for everyday living          free shipping │
│ Shop   Our story   Journal       stillroom.          search bag│
├───────────────────────────┬──────────────────────────────────┤
│ MADE FOR YOUR EVERYDAY    │                                  │
│ Make room                 │       Large editorial room       │
│ for slower.               │       photograph                 │
│ A short brand invitation  │                      small stamp  │
│ [Find your everyday →]    │                                  │
├───────────────────────────┴──────────────────────────────────┤
│ small-batch promise       thoughtful materials       delivery │
│ THE EVERYDAY EDIT                 filters          sort       │
│       [object]       [object]       [object]                   │
└──────────────────────────────────────────────────────────────┘
```

### Shop — mobile

```text
┌──────────────────────────────┐
│ ☰          stillroom.      bag│
│ MADE FOR YOUR EVERYDAY       │
│ Make room                    │
│ for slower.                  │
│ [Find your everyday →]       │
│     full-width hero image    │
├──────────────────────────────┤
│ THE EVERYDAY EDIT     sort   │
│ category tabs                │
│    [object]    [object]      │
│    [object]    [object]      │
└──────────────────────────────┘
```

### Product, bag and checkout

```text
Product detail: image gallery | name, price, description, finish, stock, add to bag
Bag drawer:      image + selected finish + quantity | subtotal | shipping note | checkout
Checkout:        delivery details | clearly marked pretend payment | recoverable failure state
Confirmation:    order number | four-step progress timeline | delivery destination
```

### Maker's desk

```text
THE MAKER'S DESK                         object and order counts
Add to the collection                    Recent orders
name · category · price · stock          customer · status · advance →
optional image URL
[Add object]
```

## Interaction and accessibility

The collection has category filters, search and sorting. Product cards open a keyboard-operable detail dialog with image browsing, finish selection and stock-aware add-to-bag controls. The bag, checkout and confirmation have dedicated empty, failure and success states. Orders advance through visible tracking stages; inventory is reduced on successful demo checkout. Motion is brief and restrained, and CSS honors `prefers-reduced-motion`. Controls have accessible names, form fields have labels, keyboard focus is visible, and the layout adapts from phones up to wide screens.
