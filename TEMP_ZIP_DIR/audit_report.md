# StockPilot AI — Full Project Loopholes & Bug Audit

A complete audit of every loophole, bug, inconsistency, security weakness, and UX issue found across the entire codebase.

---

## 🔴 CRITICAL BUGS

### 1. Duplicate Data Sources (Data Desync)
**Files:** `lib/mock-data.ts` + `lib/store.ts`

The same entities (invoices, customers, suppliers, purchases) are defined **in two separate places** — once in `mock-data.ts` (static arrays) and again in `store.ts` (initial state). Pages like `analytics/page.tsx` and `sales/page.tsx` import directly from `mock-data.ts`, meaning those pages show **completely different, disconnected data** from the Zustand store. Adding a customer in the app will NOT update the analytics page counts.

---

### 2. Invoice Number Auto-Generation is Wrong Year-Locked
**File:** `lib/store.ts` — `addInvoice()` (line 248)

```ts
const newId = `INV-2024-${String(lastNum + 1).padStart(3, '0')}`
```
Invoice IDs are hardcoded to "2024". Creating invoices in 2025/2026 will still generate IDs like `INV-2024-006`. Same problem in `addPurchase()` with `PO-2024-XXX`.

---

### 3. Invoice Number on Create-Invoice Page Is Hardcoded
**File:** `app/create-invoice/page.tsx` (line 27)

```ts
invoiceNumber: 'INV-2024-006',
```
The Invoice Number field in the form is **always defaulted to `INV-2024-006`** — it doesn't auto-calculate from the actual store invoice count. Users could create duplicate invoice numbers. The invoice number is also not stored in the Invoice model at all — it is lost on submit.

---

### 4. ID Generation Collision Risk (Products & Categories)
**File:** `lib/store.ts` — `addProduct()` (line 213)

```ts
const newId = String(state.products.length ? Math.max(...state.products.map(p => Number(p.id) || 0)) + 1 : 1)
```
If a product with a non-numeric ID like `"abc"` is ever added (which can happen), `Number("abc")` returns `NaN`, making `Math.max(…)` return `NaN` and breaking all future additions. Same issue in `addCategory()`.

---

### 5. Revenue Formula in Categories is Backwards / Wrong
**File:** `app/categories/page.tsx` — `getCategoryStats()` (line 41)

```ts
const revenue = catProducts.reduce((sum, p) => sum + (p.price * (100 - p.stock)), 0) || 0
```
This formula multiplies price by `(100 - stock)`. If stock = 45, it calculates `price × 55`. This is **not a real revenue formula** — it's a backwards, nonsensical calculation. A product with 0 stock shows the highest "revenue". Should be `price × unitsSold` but that data doesn't exist.

---

### 6. Logout Button Does Nothing
**File:** `components/sidebar.tsx` (line 45)

```ts
{ name: 'Logout', href: '#', icon: LogOut, onClick: () => {} },
```
The Logout button has an empty click handler. Clicking it does absolutely nothing — no session clear, no redirect, no toast.

---

### 7. Delete Account Does Not Delete Store Data
**File:** `app/settings/page.tsx` (lines 110–112)

```ts
onClick={() => {
  resetSettings()   // ← only resets settings store
```
"Delete Account" only resets the **settings store** (`lib/store/settings`). It does NOT clear the main store data (products, invoices, customers, etc.) from `localStorage`. The user's data is still fully accessible after "deleting" their account.

---

### 8. Category Edit Not Implemented
**File:** `app/categories/page.tsx`

Categories have no **Edit** functionality. There is no `updateCategory` action in the store, and the UI only shows a delete button in hover state. Once a category name is set wrong, the only option is to delete and recreate it.

---

### 9. Inventory Page Uses Completely Static Data
**File:** `app/inventory/page.tsx`

All KPI values (`Total Items: 1,045`, `Low Stock Items: 4`, etc.) and the low stock table are **hardcoded static arrays** defined directly in the file (lines 9–31). They have zero connection to the Zustand product store. Adding/removing products has no effect on inventory stats.

---

### 10. Dashboard KPI Cards Are All Hardcoded
**File:** `app/page.tsx` (lines 20–51)

```tsx
value="$45,231.89"
value="1,234"
value="324"
```
The main dashboard KPI cards display **hardcoded placeholder values** that never change and are completely disconnected from real store data.

---

### 11. Recent Activity on Dashboard is Hardcoded Fake Data
**File:** `app/page.tsx` (lines 67–77)

```tsx
{[1, 2, 3, 4].map((i) => (
  <p>Order #{1000 + i} — Completed 2 hours ago</p>
```
Renders fake placeholder orders. Real invoices/purchases from the store are completely ignored.

---

## 🟠 FUNCTIONAL BUGS

### 12. Search Filter in Invoices Page Doesn't Combine with Status Filter
**File:** `app/invoices/page.tsx`

The `handleSearch` and `handleFilterChange` handlers independently overwrite `filteredInvoices`. If you first filter by "Pending" status and then search for a name, it searches **all invoices** (not just pending). Filters are not composable.

---

### 13. Same Problem Exists in Purchases, Suppliers, Customers
**Files:** `app/purchases/page.tsx`, `app/suppliers/page.tsx`, `app/customers/page.tsx`

All three pages have the same non-composable filter+search bug. When a user filters by category AND searches by name, one operation resets the other.

---

### 14. Reorder Button on Inventory Page Has No Action
**File:** `app/inventory/page.tsx` (line 174)

```tsx
<button>Reorder</button>
```
The "Reorder" button in the Low Stock Items table has no click handler. Clicking it does nothing.

---

### 15. Notification Bell Shows Nothing / Blank
**File:** `components/navbar.tsx` (lines 84–88)

When the notification bell is clicked, `setShowNotifications` is toggled but there is no dropdown panel rendered — just an invisible overlay that dismisses the open state. The user sees a notification dot but can never view the notifications.

---

### 16. Profile Avatar Upload Does Nothing
**File:** `components/settings/profile-settings.tsx`

There is an Upload button for the avatar but no `<input type="file">` or `FileReader` logic. Clicking it likely does nothing (depends on the underlying component implementation).

---

### 17. Command Palette (Cmd+K) Registered But Never Rendered
**File:** `components/navbar.tsx` (lines 35–43)

`showCommandPalette` state is set when Cmd+K is pressed, but the `CommandPalette` component is never conditionally rendered in the navbar JSX. Pressing Cmd+K does nothing visible.

---

### 18. Items Key in Invoice Line Items Uses Index
**File:** `app/create-invoice/page.tsx` (line 198)

```tsx
{items.map((item, idx) => (
  <div key={idx} ...>
```
Using array index as React key causes incorrect re-rendering when items are removed from the middle of the list (e.g., remove item at index 1 while 3 exist — the DOM states get mismatched).

---

### 19. DataTable Row Key Uses Index, Not Record ID
**File:** `components/data-table.tsx` (line 80)

```tsx
<tr key={idx} ...>
```
Row keys are array indices rather than unique record IDs. This causes React reconciliation bugs when rows are re-sorted or filtered.

---

### 20. InvoiceTemplate logoUrl Stored as Base64 in localStorage
**File:** `lib/store.ts` — `invoiceTemplate.logoUrl`

The uploaded brand logo (up to 2MB) is stored as a Base64 data URL and persisted to `localStorage` via Zustand persist. `localStorage` has a ~5-10MB limit. A 2MB image encoded as Base64 becomes ~2.7MB. Combined with other stored data, this can **hit the storage quota and crash the application**.

---

### 21. Tax Rate Is Hardcoded — Never Configurable
**File:** `app/create-invoice/page.tsx` (line 50)

```ts
const tax = subtotal * 0.1  // always 10%
```
Tax rate is hardcoded at 10%. There is no way to change it per invoice or globally. This is unusable for businesses in different tax regions.

---

### 22. Due Date Can Be Before Invoice Date
**File:** `app/create-invoice/page.tsx`

There is no validation preventing the user from setting a due date earlier than the invoice date. A user can create invalid invoices with negative payment windows.

---

### 23. Purchases Page Shows Year 2024 IDs Forever
**File:** `app/purchases/page.tsx` / `lib/store.ts`

Newly created purchase orders always get `PO-2024-XXX` IDs regardless of the current year.

---

### 24. Supplier Rating Accepts Invalid Values
**File:** `app/suppliers/page.tsx`

The rating input uses `min="1.0" max="5.0"` but HTML `min`/`max` attributes on `type="number"` only block form submission — users can still type `0` or `999` and the value will be accepted by the keyboard on some browsers. No JavaScript validation exists for the rating range.

---

### 25. Active Sidebar Link Matches Too Broadly
**File:** `components/sidebar.tsx` (line 53)

```ts
return pathname === href || pathname.startsWith(href + '/')
```
`isActive('/')` returns true for ALL routes because every path starts with `/`. The Dashboard link stays **highlighted on every page**. It should use `pathname === href` only for the root path.

---

### 26. Category Revenue Formula Can Go Negative
**File:** `app/categories/page.tsx` (line 41–42)

```ts
const revenue = catProducts.reduce((sum, p) => sum + (p.price * (100 - p.stock)), 0) || 0
return { productCount, revenue: Math.max(revenue, 0) }
```
If stock > 100 units (e.g., 250 units of USB-C Cable), `(100 - 250) = -150`, giving negative "revenue". `Math.max(revenue, 0)` masks it as 0 but the calculation is still fundamentally wrong.

---

## 🟡 DATA CONSISTENCY ISSUES

### 27. Categories Store Has Stale productCount Field
**File:** `lib/store.ts` — Category interface

The `Category` object has a `productCount` field that is set to `0` on creation and **never updated** when products are added or deleted. The categories page dynamically recalculates count from products, but the underlying store `productCount` is always wrong.

---

### 28. Deleting a Category Doesn't Remove Products From That Category
**File:** `app/categories/page.tsx` / `lib/store.ts`

When a category is deleted, all products that belong to it retain their `category` field pointing to the now-deleted category. Products become "orphaned" with no valid category.

---

### 29. Deleting a Supplier Doesn't Update Purchase Orders
Deleting a supplier from the suppliers page leaves all their purchase orders intact with supplier names that no longer exist in the suppliers table.

---

### 30. Product SKU Uniqueness Not Enforced
**File:** `app/products/page.tsx`

There is no validation preventing duplicate SKUs. Two products can have identical SKU values, which breaks inventory management fundamentals.

---

### 31. Customer Email Uniqueness Not Enforced
**File:** `app/customers/page.tsx`

Two customers can be added with the same email address. No duplicate check exists.

---

### 32. Supplier Email Uniqueness Not Enforced
**File:** `app/suppliers/page.tsx`

Same issue — duplicate supplier email addresses are allowed.

---

## 🟡 UX / DESIGN ISSUES

### 33. Mobile Sidebar Overlay Has No Backdrop Dismiss on Main Content Tap
**File:** `components/sidebar.tsx`

On mobile, when the sidebar is open, tapping on a nav link closes it via `setIsOpen(false)`. But if the user taps on the main content area (not a nav link), the sidebar stays open with no overlay/backdrop behind it.

---

### 34. Invoice Builder Preview Is Not Responsive on Small Screens
**File:** `app/invoice-builder/page.tsx`

The preview card uses a fixed white `bg-white` with `p-12` padding on mobile screen sizes. On screens under 640px, the preview overflows its container because the control panel and preview share a single `lg:grid-cols-3` layout but no mobile breakpoint stacking.

---

### 35. Products Table Has No Pagination
**File:** `app/products/page.tsx` / `components/data-table.tsx`

With many products, all rows render at once with no pagination, virtual scrolling, or "load more" logic. This becomes a performance issue with hundreds of rows.

---

### 36. Empty State "No products found" Shows After Every Search With No Reset
**File:** `app/products/page.tsx` (line 287)

The empty state message says "No products found. Add a new product or adjust filters." but there is no "Clear Search" button alongside it. The user must manually delete their search text.

---

### 37. Growth Percentage in Categories Always Shows Positive
**File:** `app/categories/page.tsx` (line 144)

```tsx
<TrendingUp size={18} className="text-green-600" />
<p className="text-2xl font-bold text-green-600">
  {category.growth || (stats.productCount > 0 ? 12.5 : 0)}%
```
The growth icon is always `TrendingUp` with green coloring, even if growth is negative. There is no conditional to show `TrendingDown` in red for negative growth.

---

### 38. Hardcoded "Completed 2 hours ago" on Dashboard
**File:** `app/page.tsx` (line 72)

Every recent activity item says "Completed 2 hours ago" — the timestamps are completely fake and never update.

---

### 39. Settings "Delete Account" Confirms But Just Resets Settings
**File:** `app/settings/page.tsx`

The modal warns "All your data will be permanently deleted" but only calls `resetSettings()` — this misleads the user into thinking their account is deleted when actually just settings preferences are reset.

---

## 🔵 SECURITY & QUALITY ISSUES

### 40. No Input Sanitization on Any Form
All form inputs across the app accept and store raw user strings without any sanitization or XSS protection. If a rich text renderer is ever added, stored values like `<script>alert(1)</script>` in a product name could execute.

---

### 41. CSV Export Has No Quoting Logic for Commas
**File:** `app/products/page.tsx` — `handleDownloadAll()` (line 131)

```ts
.concat(products.map(p => `"${p.id}","${p.name}","${p.sku}","${p.category}",...`))
```
Fields are double-quoted but not escaped — if a product name contains `"` (e.g., `12" Monitor`), the generated CSV will be malformed and break in Excel/Sheets.

---

### 42. All State in localStorage — No Auth/Encryption
All sensitive business data (customer emails, order totals, supplier contacts, invoice amounts) is stored unencrypted in `localStorage`. Anyone with browser DevTools access can read, modify, or delete all business data.

---

### 43. `handleDownload` Creates DOM Elements Without Cleanup on Error
**File:** Multiple pages — `handleDownload` functions

```ts
document.body.appendChild(downloadAnchor)
downloadAnchor.click()
downloadAnchor.remove()
```
If `.click()` throws an exception (e.g., due to browser blocking), `downloadAnchor.remove()` is never called, leaking a DOM node. Should be wrapped in `try/finally`.

---

### 44. Imports of Unused Variables in Navbar
**File:** `components/navbar.tsx` (line 3)

```ts
import { Search, Bell, Settings, Sun, Moon, ChevronDown, Home } from 'lucide-react'
```
`Search`, `Settings`, and `ChevronDown` are imported but never used in the final rendered JSX (they were part of the removed search bar and dropdown). Dead imports add to bundle size.

---

### 45. Print CSS Not Isolated — Entire App Prints
**File:** `app/invoice-builder/page.tsx`

The Export/Print button calls `window.print()` which prints the **entire page** including the sidebar and navbar. There is no `@media print` stylesheet to hide non-invoice elements, no print-only invoice wrapper, and no page break management.

---

## Summary Table

| # | Severity | Category | Description |
|---|----------|----------|-------------|
| 1 | 🔴 Critical | Data | Duplicate data sources — mock-data vs store desynced |
| 2 | 🔴 Critical | Bug | Invoice IDs hardcoded to year 2024 |
| 3 | 🔴 Critical | Bug | Invoice number form defaults to hardcoded INV-2024-006 |
| 4 | 🔴 Critical | Bug | NaN crash risk in product/category ID generation |
| 5 | 🔴 Critical | Logic | Category revenue formula is backwards |
| 6 | 🔴 Critical | UX | Logout button does nothing |
| 7 | 🔴 Critical | Security | Delete Account only resets settings, not store data |
| 8 | 🟠 High | Feature | No Edit functionality for Categories |
| 9 | 🟠 High | Data | Inventory page uses fully static hardcoded data |
| 10 | 🟠 High | Data | Dashboard KPI cards all hardcoded |
| 11 | 🟠 High | Data | Dashboard Recent Activity is fake placeholder |
| 12 | 🟠 High | Bug | Search + filter are not composable (invoices) |
| 13 | 🟠 High | Bug | Same search+filter bug on purchases, suppliers, customers |
| 14 | 🟠 High | UX | Inventory Reorder button has no action |
| 15 | 🟠 High | UX | Notification bell shows nothing |
| 16 | 🟠 High | UX | Profile avatar upload does nothing |
| 17 | 🟠 High | UX | Cmd+K shortcut fires but palette never renders |
| 18 | 🟡 Medium | Bug | Invoice line items use index as React key |
| 19 | 🟡 Medium | Bug | DataTable rows use index as React key |
| 20 | 🟡 Medium | Performance | Base64 logo in localStorage risks storage quota crash |
| 21 | 🟡 Medium | Feature | Tax rate hardcoded at 10% — not configurable |
| 22 | 🟡 Medium | Validation | Due date can be set before invoice date |
| 23 | 🟡 Medium | Bug | Purchase order IDs always show 2024 |
| 24 | 🟡 Medium | Validation | Supplier rating has no JS-level range validation |
| 25 | 🟡 Medium | UX | Dashboard always highlighted in sidebar (isActive bug) |
| 26 | 🟡 Medium | Logic | Category revenue can go negative with high stock items |
| 27 | 🟡 Medium | Data | Category.productCount never updates |
| 28 | 🟡 Medium | Data | Deleting category orphans its products |
| 29 | 🟡 Medium | Data | Deleting supplier doesn't clean up purchase orders |
| 30 | 🟡 Medium | Validation | Duplicate SKUs allowed |
| 31 | 🟡 Medium | Validation | Duplicate customer emails allowed |
| 32 | 🟡 Medium | Validation | Duplicate supplier emails allowed |
| 33 | 🟡 Medium | UX | Mobile sidebar has no backdrop overlay dismiss |
| 34 | 🟡 Medium | UX | Invoice builder preview overflows on small screens |
| 35 | 🟡 Medium | Performance | No pagination on any data table |
| 36 | 🟡 Medium | UX | No "Clear Search" button on empty state |
| 37 | 🟡 Medium | UX | Category growth always shows TrendingUp (never negative) |
| 38 | 🟡 Medium | UX | Dashboard shows fake "2 hours ago" timestamps |
| 39 | 🟡 Medium | UX | Delete Account modal misleads — doesn't delete real data |
| 40 | 🔵 Low | Security | No input sanitization (XSS risk if renderer added) |
| 41 | 🔵 Low | Bug | CSV export breaks on products with quotes in names |
| 42 | 🔵 Low | Security | All data in unencrypted localStorage |
| 43 | 🔵 Low | Quality | Download anchor not cleaned up on error |
| 44 | 🔵 Low | Quality | Dead imports in navbar.tsx |
| 45 | 🔵 Low | UX | Print exports entire app, not just the invoice |

---

> **Total Issues Found: 45**
> - 🔴 Critical: 7
> - 🟠 High: 10
> - 🟡 Medium: 19
> - 🔵 Low: 5+4 (quality)
