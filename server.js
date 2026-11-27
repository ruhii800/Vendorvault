<div><label class="text-xs font-bold">Bank Account Number or UPI ID</label><input required name="bankOrUpi" value="${v.bankOrUpi}" placeholder="e.g. 9876543210@upi" class="w-full border p-2 rounded"/></div>
      <div><label class="text-xs font-bold">IFSC Code (Optional if UPI)</label><input name="ifsc" value="${v.ifsc}" placeholder="e.g. HDFC0001234" class="w-full border p-2 rounded"/></div>
      <div><label class="text-xs font-bold">PAN Number</label><input required name="pan" value="${v.pan}" placeholder="e.g. ABCDE1234F" class="w-full border p-2 rounded"/></div>
      <button class="w-full bg-emerald-600 text-white py-2 rounded font-bold">Submit Details for Payout</button>
    </form>
  </body></html>);
});

app.post('/vendor/:id', (req, res) => {
  const vendors = getVendors();
  const idx = vendors.findIndex(x => x.id === req.params.id);
  if (idx !== -1) {
    vendors[idx] = { ...vendors[idx], ...req.body, status: 'Ready to Pay' };
    saveVendors(vendors);
  }
  res.send(<!DOCTYPE html><html><head><script src="https://tailwindcss.com"></script></head>
  <body class="bg-gray-100 p-10 text-center"><div class="max-w-md mx-auto bg-white p-8 rounded-xl shadow">
    <h2 class="text-2xl font-bold text-emerald-600 mb-2">Details Submitted!</h2>
    <p class="text-gray-600 text-sm">Thank you! Your payout details have been sent to the finance team for approval.</p>
  </div></body></html>);
});

app.post('/approve/:id', (req, res) => {
  const vendors = getVendors();
  const idx = vendors.findIndex(x => x.id === req.params.id);
  if (idx !== -1) {
    vendors[idx].status = 'Approved for Payout';
    saveVendors(vendors);
  }
  res.redirect('/');
});

app.get('/export', (req, res) => {
  const vendors = getVendors();
  const csv = ['ID,Vendor,Service,Amount,AccountName,BankOrUPI,IFSC,PAN,Status']
    .concat(vendors.map(v => ${v.id},"${v.vendorName}","${v.service}",${v.amount},"${v.accountName}","${v.bankOrUpi}",${v.ifsc},${v.pan},"${v.status}"`))
    .join('\n');
  res.header('Content-Type', 'text/csv');
  res.attachment('vendor-payouts.csv');
  res.send(csv);
});
