<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(){
        $products = [
            [
                'id' => 1,
                'name' => 'Kopi Susu Gula Aren',
                'price' => 18000,
                'stock' => 50,
                'created_at' => '2025-11-20 10:00:00'
            ],
            [
                'id' => 2,
                'name' => 'Teh Tarik',
                'price' => 15000,
                'stock' => 30,
                'created_at' => '2025-11-21 11:30:00'
            ],
            [
                'id' => 3,
                'name' => 'Roti Bakar Coklat',
                'price' => 20000,
                'stock' => 15,
                'created_at' => '2025-11-22 09:15:00'
            ],
        ];
        return view('product.index', compact('products'));
    }
}