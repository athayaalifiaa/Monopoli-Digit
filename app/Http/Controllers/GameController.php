<?php

namespace App\Http\Controllers;

use Illuminate\Contracts\View\View;

class GameController extends Controller
{
    public function index(): View
    {
        return view('game', [
            'gameConfig' => config('monopoli'),
        ]);
    }
}
