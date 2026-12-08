# Customizing the theme

Everything below is done in **Online Store → Themes → Customize**. Theme-wide settings live under the gear icon
(**Theme settings**). Page sections are in the left sidebar: add, remove and drag sections to change a page's layout.

## Colors

The site uses only the official brand colors, plus white and black. There are no lighter or darker variations of them.

**Brand colors:**

| Color | CMYK | Hex | Where it's used |
|---|---|---|---|
| Tan (logo) | 20/36/51/0 | `#CDA381` | Logo; tan sections; borders; buttons on espresso |
| Rust (logo) | 33/62/67/16 | `#9B6452` | Logo; buttons; icons; review stars; large heading highlights |
| Taupe (logo) | 44/51/59/15 | `#887162` | Logo; icons; form field borders |
| Navy (logo) | 85/64/52/43 | `#263E4A` | Logo; small accents only (focus outlines, the mineral icon, small notices) |
| Caramel (label) | 31/51/68/9 | `#A77B5A` | Caramel sections |
| Espresso (label) | 55/72/78/77 | `#2E190C` | All text, links and small labels; dark sections |
| Cream (label) | 5/12/18/0 | `#F0DDCC` | The page background |
| White | | `#FFFFFF` | Alternating sections, cards, image backgrounds, form fields |
| Black | | `#000000` | Panels inside dark sections |

**Rules the theme follows:**
- **Small text** (body text, links, small labels) is **espresso**. Rust and taupe are too light to read as small text on
  cream, so they're used for buttons, icons, stars, borders and large headings.
- **Links** are underlined, so they stand out from the espresso text around them.
- **Navy** is for small accents only. Keep it off backgrounds and large buttons.
- **One approved exception:** espresso text on caramel measures 4.46:1, just under the usual 4.5:1 readability minimum.

**Theme settings → Colors** holds five color schemes. Every section has a *Color scheme* setting that picks one.

| Scheme | Background | Cards and image backgrounds | Buttons | Used for |
|---|---|---|---|---|
| Scheme 1 | Cream | White | Rust, white label | Default for most pages |
| Scheme 2 | White | Cream | Rust, white label | Alternating bands: trust row, story, key ingredients, FAQ |
| Scheme 3 | Tan | Cream | Espresso, cream label | Newsletter, the "Compare our creams" card |
| Scheme 4 | Caramel | Cream | Espresso, cream label | Spare, for a feature band |
| Scheme 6 | Espresso | Black | Tan, espresso label | Announcement bar, footer, affiliate band |

Hovering a button turns it to the scheme's text color and underlines its label.

**Two automatic checks run on GitHub.** If a color picked in the editor breaks the rules, they flag it:
- The contrast check catches text that's hard to read.
- The brand check catches any color outside the palette above.

## Fonts

**Theme settings → Typography** has two font pickers:

| Pairing | Heading font | Body font |
|---|---|---|
| Jost + Karla (default) | Jost, weight **Medium (500)** | Karla, Regular |
| Josefin Sans + Work Sans | Josefin Sans, weight **Semi-bold (600)** | Work Sans, Regular |

To switch pairings, change both pickers and save. You can switch back and forth any time. **Heading size** and **Body
text size** scale all text up or down.

## Logo

**Theme settings → Logo and favicon**:
- **Without a logo image**, the theme shows the strata symbol with "Teraclay" typed in the heading font.
- **With a finished logo image** (PNG or SVG), upload it and turn off *Show shop name next to the logo* if the image
  already includes the name.
- **Logo height** controls the size.
- **Favicon:** upload a square image. Otherwise the strata symbol is used.

## Menus

Menus are edited in **Online Store → Navigation**, not in the theme.

- **Main menu** (`main-menu`) is the header menu. Suggested items: Shop all · Face Wash · Face Creams · Ingredients ·
  Our Story. Items with child links become dropdowns on desktop and expandable groups on mobile.
- **Footer menu** (`footer`) is the "Learn" column. Suggested items: Our Story · Ingredients · FAQ · Contact.
- The footer's "Shop" column also uses the main menu. In the footer section you can point it at another menu.
- The footer's "Affiliates" column fills itself from **Theme settings → Affiliate program**.

## Page templates

Each Shopify page (Online Store → Pages) can use a template. Pick it under **Theme template** on the page.

| Page | Template | Suggested URL handle |
|---|---|---|
| Our story | `about` | `story` (your existing page) |
| Contact | `contact` | `contact` |
| FAQ | `faq` | `faq` |
| Ingredients | `ingredients` | `ingredients` |
| Become an affiliate | `affiliates` | `affiliates` |
| Affiliate program terms | `affiliate-terms` | `affiliate-terms` |
| A review campaign | `reviews-campaign` | the campaign's slug |

The suggested handles matter: the theme links to `/pages/ingredients`, `/pages/affiliates` and `/pages/affiliate-terms`
by default.

## Sections you can add anywhere

- **Content:** Hero · Icon row · Featured products · Product comparison · Image with text · Ingredients · Columns ·
  Callout band · Newsletter · Rich text · Questions (FAQ) · Contact form · Apps · Custom section.
- **Product pages only:** Key ingredients · Product reviews · Also from Teraclay.

Every section has color scheme and top/bottom spacing settings.

## Product page

The product template (**Products → Default product** in the editor) has blocks you can reorder:
- label
- title
- review stars
- price
- description
- badges
- size picker
- buy buttons
- trust line
- collapsible tabs

The collapsible tabs read product fields (see [custom-data.md](custom-data.md)), so each product shows its own text. A
tab hides itself when that product's field is empty.

## Product cards

**Theme settings → Product cards**:
- image shape (square or 4:5)
- fit (show the whole product, or fill the frame)
- the "best for" badge
- quick add button
- review stars

## Where the default photos come from

The hero and "Our story" sections fall back to the climbing and fjord photos from the old site (they're stored in the
theme). Pick new images in each section to replace them.
