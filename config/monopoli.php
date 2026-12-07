<?php

/*
|--------------------------------------------------------------------------
| Konfigurasi Monopoli Digit
|--------------------------------------------------------------------------
| PENTING: Nilai pada bagian "economy" dan "price" di bawah ini adalah
| NILAI SEMENTARA agar permainan bisa dicoba. Sesuaikan dengan tabel mekanik
| pada proposal (harga properti, uang awal, bonus Mulai, sewa, nominal koin).
*/

return [

    'zones' => [
        'biner' => ['label' => 'Zona Biner',        'short' => 'Biner', 'base' => 2,  'color' => '#27A9D5'],
        'oktal' => ['label' => 'Zona Oktal',        'short' => 'Oktal', 'base' => 8,  'color' => '#F19A43'],
        'heksa' => ['label' => 'Zona Heksadesimal', 'short' => 'Heksa', 'base' => 16, 'color' => '#9166C5'],
    ],

    // 15 kota, tiga zona (sesuai dokumen rancangan UI).
    // 'price' = PLACEHOLDER, samakan dengan tabel mekanik proposal.
    'cities' => [
        'sabang'     => ['name' => 'Sabang',      'zone' => 'biner', 'price' => 100000, 'motif' => 'tugu'],
        'medan'      => ['name' => 'Medan',       'zone' => 'biner', 'price' => 110000, 'motif' => 'kubah'],
        'padang'     => ['name' => 'Padang',      'zone' => 'biner', 'price' => 120000, 'motif' => 'gadang'],
        'palembang'  => ['name' => 'Palembang',   'zone' => 'biner', 'price' => 130000, 'motif' => 'jembatan'],
        'pontianak'  => ['name' => 'Pontianak',   'zone' => 'biner', 'price' => 140000, 'motif' => 'khatulistiwa'],
        'bandung'    => ['name' => 'Bandung',     'zone' => 'oktal', 'price' => 160000, 'motif' => 'gedung'],
        'yogyakarta' => ['name' => 'Yogyakarta',  'zone' => 'oktal', 'price' => 170000, 'motif' => 'tugujogja'],
        'semarang'   => ['name' => 'Semarang',    'zone' => 'oktal', 'price' => 180000, 'motif' => 'lawang'],
        'surakarta'  => ['name' => 'Surakarta',   'zone' => 'oktal', 'price' => 190000, 'motif' => 'joglo'],
        'malang'     => ['name' => 'Malang',      'zone' => 'oktal', 'price' => 200000, 'motif' => 'apel'],
        'balikpapan' => ['name' => 'Balikpapan',  'zone' => 'heksa', 'price' => 220000, 'motif' => 'kilang'],
        'makassar'   => ['name' => 'Makassar',    'zone' => 'heksa', 'price' => 230000, 'motif' => 'phinisi'],
        'surabaya'   => ['name' => 'Surabaya',    'zone' => 'heksa', 'price' => 240000, 'motif' => 'suroboyo'],
        'denpasar'   => ['name' => 'Denpasar',    'zone' => 'heksa', 'price' => 250000, 'motif' => 'gapura'],
        'jakarta'    => ['name' => 'Jakarta',     'zone' => 'heksa', 'price' => 260000, 'motif' => 'monas'],
    ],

    // 26 petak, searah jarum jam dari pojok kanan bawah (Mulai).
    'board' => [
        ['t' => 'start'],                    //  0 pojok kanan-bawah
        ['t' => 'city', 'k' => 'sabang'],    //  1
        ['t' => 'city', 'k' => 'medan'],     //  2
        ['t' => 'takdir'],                   //  3
        ['t' => 'city', 'k' => 'padang'],    //  4
        ['t' => 'city', 'k' => 'palembang'], //  5
        ['t' => 'city', 'k' => 'pontianak'], //  6
        ['t' => 'jail'],                     //  7 pojok kiri-bawah
        ['t' => 'city', 'k' => 'bandung'],   //  8
        ['t' => 'city', 'k' => 'yogyakarta'],//  9
        ['t' => 'musibah'],                  // 10
        ['t' => 'city', 'k' => 'semarang'],  // 11
        ['t' => 'city', 'k' => 'surakarta'], // 12
        ['t' => 'rest'],                     // 13 pojok kiri-atas
        ['t' => 'city', 'k' => 'malang'],    // 14
        ['t' => 'takdir'],                   // 15
        ['t' => 'city', 'k' => 'balikpapan'],// 16
        ['t' => 'city', 'k' => 'makassar'],  // 17
        ['t' => 'musibah'],                  // 18
        ['t' => 'city', 'k' => 'surabaya'],  // 19
        ['t' => 'gojail'],                   // 20 pojok kanan-atas
        ['t' => 'city', 'k' => 'denpasar'],  // 21
        ['t' => 'takdir'],                   // 22
        ['t' => 'city', 'k' => 'jakarta'],   // 23
        ['t' => 'musibah'],                  // 24
        ['t' => 'bonus'],                    // 25
    ],

    // PLACEHOLDER ekonomi: samakan dengan proposal.
    'economy' => [
        'start_money'  => 1500000,
        'pass_start'   => 200000,
        'rent_percent' => 20,     // sewa = % harga properti
        'musibah_loss' => 100000,
        'takdir_gain'  => [50000, 100000, 150000],
    ],

    // Poin Belajar hanya dari jawaban benar.
    'points' => [1 => 10, 2 => 20, 3 => 30],

    'durations' => ['minutes' => 25, 'rounds' => 3],

    'mascots' => [
        'komodo'     => 'Komodo',
        'orangutan'  => 'Orangutan',
        'cendrawasih'=> 'Cendrawasih',
        'harimau'    => 'Harimau',
    ],

    'team_colors' => ['#3B9B68', '#F19A43', '#9166C5', '#27A9D5'],
];
