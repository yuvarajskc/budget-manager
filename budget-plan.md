To use this plan dynamically every month, the absolute best solution is to build a **Personal Financial Dashboard** using a spreadsheet app (like Google Sheets or Microsoft Excel). This gives you a live, reusable template where you just update your numbers each month, and the colored matrix and charts recalculate instantly.

Alternatively, if you use a code editor or interactive notebook, you can run a **Python Automated Script** to print the breakdown on demand.

Here are your two customized options to turn this into a recurring skill:

---

Option 1: The Google Sheets / Excel Live Template (Recommended)

You can set this up in less than 5 minutes. It automatically highlights rows based on your entries and redraws your chart every month.

Step 1: Set Up Your Live Data Table

Copy this exact layout into cells **A1 to E6** of a blank sheet:

||**A**|**B**|**C**|**D**|**E**|
|---|---|---|---|---|---|
|**1**|**Status**|**Category**|**Type**|**Amount (INR)**|**Share (%)**|
|**2**|🟢 Inflow|Salary|Income|`10000`|`=D2/$D$2`|
|**3**|🔴 Outflow|Credit Card Bill|Expense|`1300`|`=D3/$D$2`|
|**4**|🔴 Outflow|Grocery|Expense|`1000`|`=D4/$D$2`|
|**5**|🔵 Future|PPF|Investment|`2000`|`=D5/$D$2`|
|**6**|🟡 Surplus|Unallocated Cash|Savings|`=D2-SUM(D3:D5)`|`=D6/$D$2`|

Step 2: Add the Visual Chart

1. Highlight your data from **B2 to D6**.
2. Click **Insert** > **Chart**.
3. Choose **Pie Chart** or **Donut Chart**. This will automatically track your changes.

Step 3: Enable Auto-Coloring (Conditional Formatting)

To make the rows change color automatically based on the status column:

1. Select rows **2 to 6**.
2. Click **Format** > **Conditional formatting**.
3. Set the rule: _Format cells if... Custom formula is_ `=$A2="🔴 Outflow"`, then select a **light red background**.
4. Repeat for `🟢 Inflow` (Light Green), `🔵 Future` (Light Blue), and `🟡 Surplus` (Light Yellow).

---

Option 2: The Python Automated Tracker

If you prefer running a script to generate your budget dynamically, you can use this lightweight script. It processes your monthly inputs, calculates your exact surplus pool, and formats it right in your terminal or app.

python

```
def generate_monthly_budget(salary, items):
    """
    Computes financial shares and dynamically prints a colored matrix.
    """
    total_outflow = sum(val for t, val in items if t == "Expense")
    total_invested = sum(val for t, val in items if t == "Investment")
    surplus = salary - (total_outflow + total_invested)
    
    # Text-based visual anchors
    matrix = [
        {"status": "🟢 Inflow", "cat": "Salary", "type": "Income", "amt": salary}
    ]
    
    for cat, t, val in [(c, t, v) for c, (t, v) in items.items()]:
        status = "🔴 Outflow" if t == "Expense" else "🔵 Future"
        matrix.append({"status": status, "cat": cat, "type": t, "amt": val})
        
    matrix.append({"status": "🟡 Surplus", "cat": "Unallocated Cash", "type": "Savings", "amt": surplus})
    
    print(f"\n{'Status':<12} | {'Category':<20} | {'Type':<12} | {'Amount (INR)':<13} | {'Share (%)'}")
    print("-" * 75)
    for row in matrix:
        share = (row["amt"] / salary) * 100
        print(f"{row['status']:<12} | {row['cat']:<20} | {row['type']:<12} | ₹{row['amt']:<12,} | {share:.1f}%")

# --- YOUR MONTHLY INPUTS ---
monthly_salary = 10000
monthly_items = {
    "Credit Card Bill": ("Expense", 1300),
    "Grocery": ("Expense", 1000),
    "PPF": ("Investment", 2000)
}

# Run the tracker
generate_monthly_budget(monthly_salary, monthly_items)
```

Use code with caution.

Would you prefer me to generate a downloadable **Excel spreadsheet (.xlsx) template** directly for you so you can open it immediately on your device?