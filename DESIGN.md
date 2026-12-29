---
name: LUFCFANZONE
description: A straightforward Leeds phone case shop in royal blue, navy and yellow, with the logo's knitted scarf as its signature.
colors:
  royal: "#1D42A6"
  yellow: "#FFCD1C"
  navy: "#12203F"
  white: "#FFFFFF"
  tint: "#EEF2FA"
  line: "#D5DCEA"
  soft: "#4B5877"
  scarf-blue: "#12307F"
  tile-blue: "#CFE0F7"
  selected-cream: "#FFF8DA"
  footer-line: "#33436B"
  footer-text: "#C4CFE8"
  error: "#A3182B"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(2.7rem, 4.9vw, 4.375rem)"
    fontWeight: 780
    lineHeight: 0.98
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 116"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(2.2rem, 1.7rem + 2vw, 3rem)"
    fontWeight: 780
    lineHeight: 1.04
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 116"
  section-heading:
    fontFamily: "Archivo, sans-serif"
    fontSize: "clamp(1.8rem, 1.5rem + 1.3vw, 2.375rem)"
    fontWeight: 780
    lineHeight: 1.04
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 116"
  title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 780
    lineHeight: 1.25
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 104"
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1rem"
    fontWeight: 450
    lineHeight: 1.5
  button:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.1
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.5
  small:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  control: "8px"
  option: "10px"
  photo: "12px"
  panel: "14px"
spacing:
  grid-row: "2.25rem"
  grid-column: "1.25rem"
  heading-gap: "1.625rem"
  section-gap: "clamp(3.25rem, 6vw, 4.75rem)"
  page-margin: "clamp(18px, 4vw, 48px)"
components:
  button-primary:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.navy}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1.75rem"
    height: "54px"
  button-primary-hover:
    backgroundColor: "color-mix(in srgb, #FFCD1C, white 30%)"
  button-primary-disabled:
    backgroundColor: "{colors.line}"
    textColor: "{colors.navy}"
  button-buy-now:
    textColor: "{colors.navy}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    height: "54px"
  button-buy-now-hover:
    backgroundColor: "{colors.tint}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    padding: "0 1rem"
    height: "54px"
  chip:
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    padding: "0.625rem 0.9375rem"
  case-type-option:
    textColor: "{colors.soft}"
    rounded: "{rounded.option}"
    padding: "0.9375rem 1rem"
  case-type-option-selected:
    backgroundColor: "{colors.selected-cream}"
    textColor: "{colors.navy}"
  product-photo:
    backgroundColor: "{colors.tint}"
    rounded: "{rounded.photo}"
  quantity:
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    height: "58px"
    width: "128px"
  basket-total:
    backgroundColor: "{colors.tint}"
    rounded: "{rounded.panel}"
    padding: "1.75rem"
  scarf:
    height: "34px"
---

# Design System: LUFCFANZONE

## Overview

**Creative North Star: "The Modern Club Shop"**

LUFCFANZONE looks like a proper phone case shop that belongs to Leeds fans. The layout is familiar: a banner, a phone picker, categories, product rows and a clear basket. The character comes from royal blue, navy and yellow, wide heavy headings, and the knitted scarf taken from the logo.

The cases do the talking. They stand in front of the scarf in the banner, rise out of the category tiles, and sit large on pale blue everywhere else. Around them the page stays quiet: white background, navy text, thin pale lines and one yellow button per decision.

The phone is part of the design, not just a form field. The shopper picks it once, and the shop then says in plain words what fits and what does not.

**Key Characteristics:**

- Royal blue, navy and yellow on white, with pale blue behind product photos.
- One typeface, Archivo, set wide and heavy for headings.
- The knitted scarf band, used in two places only.
- Large product photos and very little decoration.
- Plain, short wording in sentence case.

## Colors

Club colours used in large, solid blocks, with pale blue and white giving the cases room.

### Primary

- **Royal Blue** (#1D42A6): the banner, the royal category tile, the basket count, the "fits your phone" line and the keyboard focus outline on light backgrounds.

### Secondary

- **Scarf Yellow** (#FFCD1C): main buttons, the yellow category tile, the scarf's yellow bars, the underline on the current menu item, and the focus outline on royal and navy panels.

### Neutral

- **Navy Ink** (#12203F): all main text, field and quantity borders, the announcement bar, the artwork panel and the footer.
- **White** (#FFFFFF): the page background and text on royal or navy.
- **Photo Blue** (#EEF2FA): the bed behind product photos, plus the phone picker, collection toolbar and basket total.
- **Pale Line** (#D5DCEA): dividers, resting borders and disabled buttons.
- **Soft Navy** (#4B5877): secondary text, such as case type, old prices and breadcrumbs.

### Supporting colours

- **Scarf Blue** (#12307F): the blue bars in the scarf, and nowhere else.
- **Tile Blue** (#CFE0F7): the pale blue category tile.
- **Selected Cream** (#FFF8DA): the chosen case type on a product page.
- **Footer Line** (#33436B) and **Footer Text** (#C4CFE8): the bottom strip of the footer.
- **Error Red** (#A3182B): form errors on white. Footer errors are yellow because they sit on navy.

Navy, white, royal, yellow and photo blue can be changed in the theme editor. The other colours are fixed in the code.

### Named Rules

**The Yellow Means Go Rule.** A filled yellow button is the main action. Its text is navy, never white.

**The Pale Bed Rule.** Product photos sit on Photo Blue and are blended into it (`mix-blend-mode: multiply`), so white photo backgrounds disappear. Blog photos are not blended.

## Typography

**All text:** Archivo, with a plain sans-serif fallback. It is one variable font file stored in the theme. Headings use its wide, heavy end; reading text uses its normal width.

### Hierarchy

- **Display** (780 weight, 116% width, 43 to 70px, 0.98 line height): the homepage banner only.
- **Headline** (780, 116%, 35 to 48px, 1.04): page titles. Product titles are slightly smaller, 35 to 46px.
- **Section heading** (780, 116%, 29 to 38px, 1.04): headings above each homepage row. The artwork panel goes larger, 33 to 46px.
- **Title** (780, 104%, 18px, 1.25): product names on cards; 16px on phones.
- **Body** (450, 16px, 1.5): normal text. Long text is limited to 70 characters a line.
- **Button** (700, 17px, 1.1): button text.
- **Label** (700, 16px, 1.5): field labels and the drop-down headings on product pages.
- **Small** (600, 14px, 1.5): the announcement bar and fit lines. Breadcrumbs and the footer strip use the same size at normal weight.

Prices use bold, evenly spaced figures. The old price follows in Soft Navy with a line through it.

### Named Rules

**The One Typeface Rule.** Change Archivo's width and weight for emphasis. Do not add a second font.

**The Heading Speaks First Rule.** Sections open with the heading itself. There are no small eyebrow labels above headings; supporting text goes underneath.

## Layout

Content sits in a centred column, up to 90rem (1440px) wide including its margins. The side margin moves from 18px on phones to 48px on desktop. The banner, phone picker, announcement bar and footer run the full width of the window.

- **Homepage rows** have 52 to 76px of space above them, and 26px between a heading and its content.
- **Product grid** has four columns, or two at 760px and below.
- **Product page** has photos on the left at 1.2 parts and buying controls on the right at 1 part.
- **Basket** has a 380px total beside the items, and stacks at 1000px and below.
- **Category tiles** are 1.25, 1 and 1 parts wide on desktop, and stack on phones.

The main phone breakpoint is 760px. The full menu becomes a drawer at 1240px. Other breakpoints belong to single components: 1180px for case type prices, 1320px for tiles and 820px for the phone picker. The header also has small adjustments at 480, 385 and 350px.

On phones, collection links scroll sideways in one row and the phone picker stacks.

## Elevation & Depth

The page is flat. Colour blocks and thin lines separate things. Shadows are kept for two jobs: making cut-out cases look like real objects, and lifting menus above the page. Cards, buttons and panels have no shadow.

### Shadow Vocabulary

- **Banner case** (`filter: drop-shadow(0 18px 20px rgb(10 20 52 / 0.4))`): cut-out cases in the banner.
- **Tile case** (`filter: drop-shadow(0 14px 18px rgb(10 20 52 / 0.24))`): cut-out cases in category tiles.
- **Menu** (`box-shadow: 0 14px 32px rgb(18 32 63 / 0.22)`): drop-down menus.
- **Drawer** (`box-shadow: 0 18px 24px rgb(18 32 63 / 0.18)`): the open menu on smaller screens.

### Motion

Banner cases rise 110px from the scarf when the page loads, 0.9 seconds each and 0.09 seconds apart. Tile cases lift 12px on hover, and product photos grow by 4%. All three share one easing curve, `cubic-bezier(0.16, 1, 0.3, 1)`. All animation is turned off for shoppers who ask their device to reduce motion.

## Shapes

Corners are gently rounded and grow with the size of the item: 8px for buttons, fields and links in boxes; 10px for case type options, photo thumbnails and drop-down menus; 12px for product photos and the collection toolbar; 14px for tiles and large panels. Full-width bands have square corners.

Things the shopper operates have a 2px border. Dividers and quiet boxes use 1.5px. Icons are simple rounded line drawings, 24px with a 1.9 stroke.

### Named Rules

**The Two-Place Scarf Rule.** The scarf is the brand's signature. It appears along the bottom edge of the homepage banner, behind the cases, and along the top edge of the footer. It is not a general divider or background.

**The Flat Panel Rule.** Do not put a card inside a card. The case type comparison is one bordered panel split by thin lines, not three cards in a box.

## Components

### Buttons

Solid, plain and easy to hit.

- **Main button:** yellow with navy text, 8px corners, at least 54px tall. Hover lightens the yellow by 30%. Disabled buttons turn Pale Line.
- **Buy it now:** no fill and a 2px navy border, so it stays second to Add to basket. Hover fills it with Photo Blue. It is hidden until a phone is chosen.
- **Text link:** 650 weight with a 2px underline set 5px below. The underline turns yellow on hover.
- **Focus:** a 3px outline, 3px away. Royal on light backgrounds; yellow in the banner, artwork panel and footer.

### Fields and drop-downs

Clear boxes with a 2px navy border, 8px corners and a 54px height. Drop-downs use 650 weight text and the theme's own arrow. In the footer, the email field is white with no border. The quantity control matches, at 58px tall with minus and plus buttons.

### Collection links

Small boxes with a 1.5px Pale Line border and 8px corners. Hover and the current collection use a navy border.

### Product card

An open card: no border, no box and no shadow. A 4:5 photo sits above the design name, case type, price and, once a phone is saved, the fit line. The whole card is one link.

### Category tile

A solid yellow, pale blue or royal block with 14px corners and a cut-out case running off the bottom edge.

### Case type options

Two boxes side by side, each with the name, price and one line of plain description. The chosen one has a navy border and Selected Cream fill. They appear only when both versions of a design exist, and each links to its own product page.

### Navigation

White, 80px tall on desktop and 66px at 1240px and below. Menu items gain a 3px yellow underline on hover and when current. The basket count is a small royal badge.

### Scarf band

White knit drawn with fine navy stitches, crossed by blue, yellow and blue bars that repeat every 344px. It is 92px tall in the banner, 66px there on phones, and 34px above the footer.

### Phone picker and fit messages

The picker appears under the homepage banner, in the collection toolbar and on product pages. The list is grouped by brand and starts on "Choose your phone", or "Any phone" on collections.

- **Fits:** a royal tick and "Fits iPhone 16".
- **Does not fit:** "Not made for iPhone 16" in Soft Navy, with no tick.
- **Remembered:** the product page says the phone was remembered and invites the shopper to change it.
- **Remembered but not available:** the field stays empty. A Photo Blue message says so, and names the other case type if that one fits.

### Named Rules

**The Shopper Chooses Rule.** Never preselect a phone the shopper has not chosen. A wrong phone is a costly mistake, so an unknown phone always leaves the field empty.

**The Remembered Phone Rule.** The chosen phone is saved in the shopper's browser and applied to every collection. Cases that do not fit are hidden there; on other product rows they stay visible and say so. Choosing "Any phone" clears the saved phone.

**The No Dead Ends Rule.** Collection links in the page are hidden while a collection has no products. This covers the homepage links, the links on collection pages and the Collections page. Shopify menus and the three large tiles are not checked, so keep empty collections out of those by hand.

## Do's and Don'ts

### Do:

- **Do** use yellow (#FFCD1C) with navy text (#12203F) for the main action.
- **Do** show cases large on Photo Blue (#EEF2FA), or as cut-outs on a solid club colour.
- **Do** say in words whether a case fits; never rely on colour alone.
- **Do** ask for a phone before showing Buy it now.
- **Do** use a yellow focus outline inside royal or navy areas, where a royal one is hard to see.
- **Do** write headings, menus and buttons in sentence case.
- **Do** keep every new animation covered by the reduced motion setting.

### Don't:

- **Don't** preselect a phone the shopper has not chosen.
- **Don't** use the scarf anywhere except the homepage banner and the top of the footer.
- **Don't** put small eyebrow labels above headings.
- **Don't** put cards inside cards.
- **Don't** add a thick accent bar to one side of a box. Thin dividers and the menu's yellow underline are fine.
- **Don't** add shadows to cards, buttons or panels.
- **Don't** link to an empty collection.
