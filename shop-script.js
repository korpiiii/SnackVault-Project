let transactionHistory = [];
let stats = {
    total: 0,
    revenue: 0,
    success: 0,
    failed: 0
};

document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('.transaction-form');
    const toggleDashboard = document.getElementById('toggleDashboard');
    const dashboard = document.getElementById('dashboard');
    const clearHistoryBtn = document.getElementById('clearHistory');
    
    loadFromLocalStorage();
    updateDashboard();
    renderHistory();
    
    forms.forEach(form => {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const snackName = this.dataset.snack;
            const price = parseFloat(this.dataset.price);
            const cashInput = this.querySelector('input[name="cash"]');
            const quantityInput = this.querySelector('input[name="quantity"]');
            const resultDiv = document.querySelector(`[data-result="${snackName}"]`);
            
            const cash = cashInput.value;
            const quantity = quantityInput.value;
            
            const formData = new FormData();
            formData.append('snack', snackName);
            formData.append('price', price);
            formData.append('cash', cash);
            formData.append('quantity', quantity);
            
            try {
                const response = await fetch('api.php', {
                    method: 'POST',
                    body: formData
                });
                
                const data = await response.json();
                
                const transaction = {
                    id: Date.now(),
                    snack: data.snack || snackName,
                    quantity: data.quantity || quantity,
                    total: data.total || 0,
                    cash: data.cash || cash,
                    change: data.change || 0,
                    success: data.success,
                    message: data.message || '',
                    timestamp: new Date().toLocaleString()
                };
                
                transactionHistory.unshift(transaction);
                
                if (data.success) {
                    stats.success++;
                    stats.revenue += data.total;
                    
                    resultDiv.className = 'result success';
                    resultDiv.innerHTML = `
                        <strong>✓ TRANSACTION SUCCESSFUL</strong><br>
                        <strong>Product:</strong> ${data.snack}<br>
                        <strong>Quantity:</strong> ${data.quantity}<br>
                        <strong>Total Amount:</strong> ₱${data.total.toFixed(2)}<br>
                        <strong>Cash Received:</strong> ₱${data.cash.toFixed(2)}<br>
                        <strong>Change:</strong> ₱${data.change.toFixed(2)}<br>
                        <strong>Status:</strong> APPROVED
                    `;
                    
                    displayReceipt(transaction);
                } else {
                    stats.failed++;
                    
                    resultDiv.className = 'result error';
                    resultDiv.innerHTML = `
                        <strong>✗ TRANSACTION FAILED</strong><br>
                        <strong>Status:</strong> DECLINED<br>
                        <strong>Reason:</strong> ${data.message}
                    `;
                }
                
                stats.total++;
                updateDashboard();
                renderHistory();
                saveToLocalStorage();
                
                cashInput.value = '';
                quantityInput.value = '';
                
            } catch (error) {
                resultDiv.className = 'result error';
                resultDiv.innerHTML = `
                    <strong>✗ SYSTEM ERROR</strong><br>
                    Unable to connect to PHP API. Please check your connection.
                `;
            }
        });
    });
    
    toggleDashboard.addEventListener('click', function() {
        if (dashboard.style.display === 'none') {
            dashboard.style.display = 'block';
            this.textContent = 'Hide Dashboard';
        } else {
            dashboard.style.display = 'none';
            this.textContent = 'Dashboard';
        }
    });
    
    clearHistoryBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to clear all transaction history?')) {
            transactionHistory = [];
            stats = { total: 0, revenue: 0, success: 0, failed: 0 };
            renderHistory();
            updateDashboard();
            saveToLocalStorage();
            document.getElementById('receiptSection').style.display = 'none';
        }
    });
});

function renderHistory() {
    const historyContainer = document.getElementById('transactionHistory');
    
    if (transactionHistory.length === 0) {
        historyContainer.innerHTML = '<p class="empty-state">No transactions yet</p>';
        return;
    }
    
    historyContainer.innerHTML = transactionHistory.map(t => `
        <div class="history-item ${t.success ? '' : 'failed'}">
            <div class="history-item-header">
                ${t.success ? '✓' : '✗'} ${t.snack}
            </div>
            <div class="history-item-details">
                Qty: ${t.quantity} | Total: ₱${t.total.toFixed(2)}<br>
                ${t.success ? `Change: ₱${t.change.toFixed(2)}` : 'Failed'}
            </div>
            <div class="history-item-time">${t.timestamp}</div>
        </div>
    `).join('');
}

function updateDashboard() {
    document.getElementById('totalTransactions').textContent = stats.total;
    document.getElementById('totalRevenue').textContent = `₱${stats.revenue.toFixed(2)}`;
    document.getElementById('successCount').textContent = stats.success;
    document.getElementById('failedCount').textContent = stats.failed;
}

function displayReceipt(transaction) {
    const receiptSection = document.getElementById('receiptSection');
    const receiptContent = document.getElementById('receiptContent');
    
    receiptContent.innerHTML = `
        <div class="receipt-header">
            <div class="receipt-title">OFFICIAL RECEIPT</div>
            <div>Transaction ID: #${transaction.id}</div>
            <div>${transaction.timestamp}</div>
        </div>
        
        <div class="receipt-body">
            <div class="receipt-row">
                <span>Product:</span>
                <span>${transaction.snack}</span>
            </div>
            <div class="receipt-row">
                <span>Unit Price:</span>
                <span>₱${(transaction.total / transaction.quantity).toFixed(2)}</span>
            </div>
            <div class="receipt-row">
                <span>Quantity:</span>
                <span>${transaction.quantity}</span>
            </div>
            <div class="receipt-row">
                <span>Subtotal:</span>
                <span>₱${transaction.total.toFixed(2)}</span>
            </div>
            <div class="receipt-row total">
                <span>TOTAL AMOUNT:</span>
                <span>₱${transaction.total.toFixed(2)}</span>
            </div>
            <div class="receipt-row">
                <span>Cash Received:</span>
                <span>₱${transaction.cash.toFixed(2)}</span>
            </div>
            <div class="receipt-row">
                <span>Change:</span>
                <span>₱${transaction.change.toFixed(2)}</span>
            </div>
        </div>
        
        <div class="receipt-footer">
            <div><strong>THANK YOU FOR YOUR PURCHASE!</strong></div>
            <div>Powered by PHP API Transaction System</div>
        </div>
    `;
    
    receiptSection.style.display = 'block';
}

function saveToLocalStorage() {
    localStorage.setItem('transactionHistory', JSON.stringify(transactionHistory));
    localStorage.setItem('stats', JSON.stringify(stats));
}

function loadFromLocalStorage() {
    const savedHistory = localStorage.getItem('transactionHistory');
    const savedStats = localStorage.getItem('stats');
    
    if (savedHistory) {
        transactionHistory = JSON.parse(savedHistory);
    }
    
    if (savedStats) {
        stats = JSON.parse(savedStats);
    }
}
