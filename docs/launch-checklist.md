# Launch checklist

Work through this with the theme connected but **unpublished** (see [install.md](install.md)). Everything up to
"Publish" can be done without shoppers seeing anything. Try it on the development store first if you like.

## 1. Pages

Create or update these in **Online Store → Pages** and pick each one's **Theme template**:

- [ ] Our story: your existing `story` page, template **about**
- [ ] Contact: handle `contact`, template **contact**
- [ ] FAQ: handle `faq`, template **faq**. Edit the questions in the theme editor.
- [ ] Ingredients: handle `ingredients`, template **ingredients**
- [ ] Become an affiliate: handle `affiliates`, template **affiliates** (see [affiliates.md](affiliates.md))
- [ ] Affiliate program terms: handle `affiliate-terms`, template **affiliate-terms**, with your terms as the page
  content
- [ ] Policies: check that **Settings → Policies** has refund, privacy, terms and shipping. They show in the footer.

## 2. Navigation

In **Online Store → Navigation**:

- [ ] **Main menu** (`main-menu`): Shop all · Face Wash · Face Creams · Ingredients · Our Story
  - Face Wash can link straight to the cleanser.
  - For Face Creams, create a collection with the two creams, or link to Shop all.
- [ ] **Footer menu** (`footer`): Our Story · Ingredients · FAQ · Contact
- [ ] Remove menu links to retired products and collections.

## 3. Products and collections

- [ ] Fill in the product fields and ingredient entries ([custom-data.md](custom-data.md)). Then delete the **Product
  details** tab and the `__tab1:` tags.
- [ ] Replace each product's description with the short version in custom-data.md.
- [ ] Sizes and prices for the new packaging. The variants still say "4.5 oz jar" / "2.2 oz jar" (creams) and "8.4 oz
  bottle" (cleanser). The new labels say **50 ml / 1.7 oz** for both creams and **175 ml / 6 oz** for the cleanser.
  Update the option values, prices, SKUs and weights. If a product now comes in one size, delete its other variants:
  the size picker hides itself, and its product cards get a quick-add button.
- [ ] Images: until real photos exist, you can upload the illustrations from `design/placeholders/` as each product's
  first image (`bottle-cream-hypo.png`, `bottle-cream-hydra.png`, `bottle-wash.png`). They show the new packaging;
  the current photos show the old jars.
- [ ] Make sure the **skincare** collection contains exactly the three products. The home page's product grid uses it.
- [ ] Retire the **Charcoal** and **Multi-piece sets** collections, and any discontinued products: set them to draft or
  archive them.
- [ ] Add redirects for the retired pages (**Online Store → Navigation → URL redirects**):
  - `/collections/charcoal` → `/collections/skincare`
  - `/collections/multi-piece-sets` → `/collections/skincare`
  - each retired product's URL → the closest current product
- [ ] **Check the claims** against the final formulas and labels:
  - The Hypoallergenic Facial Cream label carries the "Mineral Enriched" badge, but its ingredient list has no mineral.
    The announcement bar, footer and home page also describe the whole range as "mineral enriched".
  - If the formula has no mineral, adjust the copy (Theme editor → the announcement bar, the footer's brand block, and
    the Hero, trust row and *The collection* sections on the home page).

## 4. Theme settings

In **Online Store → Themes → Customize → Theme settings**:

- [ ] **Logo and favicon:** the strata mark and name show by default. Upload a favicon if you want something other than
  the mark.
- [ ] **Typography:** pick your final font pairing ([customizing.md](customizing.md#fonts)).
- [ ] **Social media:** add your profile links.
- [ ] **Reviews:** leave on ([reviews.md](reviews.md)).
- [ ] **Affiliate program:** check the page and URLs. Turn the links off if the program isn't launching with the site.
- [ ] Replace the `[X]` placeholders on the home and affiliate pages.
- [ ] Review the announcement bar, footer contact details and newsletter text.

## 5. Store settings

- [ ] **New customer accounts:** in **Settings → Customer accounts**, choose **Customer accounts** (the new version, not
  "Legacy"). The theme's account icon uses them, and the theme doesn't include the old account page templates.
- [ ] **Checkout branding:** go to **Settings → Checkout → Customize** and use:
  - Logo: the strata mark with the name
  - Main background: `#F0DDCC` (cream)
  - Order summary background: `#FFFFFF` (white)
  - Buttons: `#9B6452` (rust)
  - Accents and links: `#2E190C` (espresso)
  - Text: `#2E190C` (espresso)
  - Fonts: Jost for headings and Karla for body, if the editor offers them. Otherwise pick the closest plain sans-serif.
- [ ] **Search and social sharing:** in **Online Store → Preferences**, set:
  - the home page title and meta description
  - a social sharing image, 1200 × 628
- [ ] **Old reviews app:** the current theme still has the Yotpo reviews app embed switched on. Nothing in the new theme
  uses Yotpo. If you no longer use it, uninstall the app under **Settings → Apps**.

## 6. Domain (done)

`teraclay.com` is connected to Shopify and is the primary domain. `www.teraclay.com` and the old
`teraclay.myshopify.com` address redirect to it. The reviews server already accepts all three addresses, so nothing
here needs doing for the launch.

After launch, test an affiliate link (`promo.teraclay.com/SOMECODE`). It should land on `teraclay.com` with the
discount banner.

## 7. Test the preview

Open the theme preview (install.md, step 2) on a computer and a phone, and check:

- [ ] Home, a product, the collection, search, cart, and each page from step 1 look right.
- [ ] Choosing a size updates the price and the reviews.
- [ ] Add to cart opens the cart drawer. Change the quantity, remove an item, and go through to checkout.
- [ ] Reviews show on product pages; stars show on cards for reviewed products.
- [ ] Open `/discount/TEST` (with a real test code) and confirm the banner appears.
- [ ] Send yourself the contact form, a newsletter signup and a test affiliate application.
- [ ] The menus open and close on mobile.

Or send me a preview link and I'll run these checks on desktop and mobile.

## 8. Publish

- [ ] **Online Store → Themes → Teraclay → Publish.**
- [ ] Keep the old theme in the library for a few weeks. To roll back, publish it again.
- [ ] After launch, place a real order with a discount code, and check the store in Google Search Console.
