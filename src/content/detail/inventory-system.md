## The Problem & Solution

**The Problem:** Small shops often track stock in a spreadsheet. A quantity gets overwritten with no record of why it changed, nobody notices an item running low until it's gone, and two sales recorded at the same moment can issue stock that isn't there.

**The Solution:** **Inventory System** records every stock change as an entry in a ledger: what moved, by how much, when and why. The stock rules live in the database (SQL Server stored procedures with row locking), so an issue can never take stock below zero, even when two requests arrive together. The dashboard shows the total stock value and which products have fallen below their reorder level, and the reports answer the everyday questions: what to reorder, where the money sits, and what moves the most.

---

## Key Features

**Products**

- Add, edit and delete products with an SKU, category, supplier, price and reorder level.
- Deleting a product only hides it, so its stock history is kept.
- Search by ID, SKU, name, description or category, with sorting and pagination.
- A product is flagged as low stock when its quantity falls below its own reorder level.

**Stock**

- Receive and issue stock, each with an optional reason.
- Issuing more than is available is blocked both in the form and in the database. Row locking stops two simultaneous requests from overselling.
- Every quantity change is recorded in a stock ledger (`RECEIVE` / `ISSUE` / `ADJUST`) with the time and reason. Editing a quantity directly is recorded as an adjustment.

**Reports**

- **Low stock:** products below their reorder level, sorted by how many units are missing.
- **Inventory value by category:** totals per category, with bar charts.
- **Top issued per category:** the most-issued products in each category over the last 7, 30 or 90 days, with the top 3 or 5 shown.

**Public catalog**

- A server-rendered page (`/catalog`) with a category filter, stock status badges, Open Graph tags and schema.org JSON-LD for SEO.

---

## 📸 Preview

<table>
  <tr>
    <td width="50%">
      <b>Products dashboard</b><br/>
      <img src="images/inventory-system/products-dashboard.png" alt="Products dashboard: total products, stock value and low-stock count above a searchable product table (Thai interface)" />
    </td>
    <td width="50%">
      <b>Add / edit product</b><br/>
      <img src="images/inventory-system/product-form.png" alt="Edit product form with name, SKU, category, supplier, price, quantity and reorder level (Thai interface)" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <b>Receive / issue stock</b><br/>
      <img src="images/inventory-system/stock-dialog.png" alt="Issue stock dialog showing 8 units left, the quantity to issue and an optional reason (Thai interface)" />
    </td>
    <td width="50%">
      <b>Stock movement history</b><br/>
      <img src="images/inventory-system/movement-history.png" alt="Stock movement history for one product: each receive and issue with time, change, balance and reason (Thai interface)" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <b>Report: low stock</b><br/>
      <img src="images/inventory-system/report-low-stock.png" alt="Low stock report listing products below their reorder level and how many units are missing (Thai interface)" />
    </td>
    <td width="50%">
      <b>Report: inventory value by category</b><br/>
      <img src="images/inventory-system/report-value-by-category.png" alt="Inventory value by category with bar charts showing each category's share of the total (Thai interface)" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <b>Report: top issued per category</b><br/>
      <img src="images/inventory-system/report-top-issued.png" alt="Top issued products in each category over the last 30 days, top 3 shown (Thai interface)" />
    </td>
    <td width="50%">
      <b>Public catalog</b><br/>
      <img src="images/inventory-system/public-catalog.png" alt="Public catalog page with category filters and product cards showing price and stock status (Thai interface)" />
    </td>
  </tr>
</table>
