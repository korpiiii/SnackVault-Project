<?php
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $snackPrices = [
        'pompoms' => 5.00,
        'chickadees' => 25.00,
        'cheezballs' => 100.00
    ];
    
    $snackNames = [
        'pompoms' => 'Pompoms',
        'chickadees' => 'Chickadees',
        'cheezballs' => 'Cheez Balls'
    ];
    
    $snack = isset($_POST['snack']) ? $_POST['snack'] : '';
    $cash = isset($_POST['cash']) ? $_POST['cash'] : '';
    $quantity = isset($_POST['quantity']) ? $_POST['quantity'] : '';
    
    if (!isset($snackPrices[$snack])) {
        echo json_encode([
            'success' => false,
            'message' => 'Invalid snack selected.'
        ]);
        exit;
    }
    
    if (empty($cash) || empty($quantity)) {
        echo json_encode([
            'success' => false,
            'message' => 'Please fill in both cash and quantity fields.'
        ]);
        exit;
    }
    
    $cash = floatval($cash);
    $quantity = intval($quantity);
    
    if ($quantity <= 0) {
        echo json_encode([
            'success' => false,
            'message' => 'Quantity must be at least 1.'
        ]);
        exit;
    }
    
    if ($cash <= 0) {
        echo json_encode([
            'success' => false,
            'message' => 'Cash amount must be greater than zero.'
        ]);
        exit;
    }
    
    $price = $snackPrices[$snack];
    $total = $price * $quantity;
    
    if ($cash < $total) {
        echo json_encode([
            'success' => false,
            'message' => sprintf(
                'Insufficient cash! You need ₱%.2f but only have ₱%.2f. Kulang ng ₱%.2f.',
                $total,
                $cash,
                $total - $cash
            )
        ]);
        exit;
    }
    
    $change = $cash - $total;
    
    echo json_encode([
        'success' => true,
        'snack' => $snackNames[$snack],
        'quantity' => $quantity,
        'total' => $total,
        'cash' => $cash,
        'change' => $change
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method.'
    ]);
}
?>
